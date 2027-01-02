import { httpsCallable } from 'firebase/functions';
import { functions, auth } from './firebase';
import { Question, Solution, AiEvaluation } from '../types';
import { getSubjectName } from '../utils/subject';
import { logger } from '../utils/logger';

export interface CallGeminiParams {
  prompt?: string;
  contents?: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }>;
  systemInstruction?: string;
  useRag?: boolean;
  subjectId?: string;
  gradeId?: string;
  ragVersion?: string;
  image?: { data: string; mimeType: string };
  responseMimeType?: string;
  responseSchema?: any;
  temperature?: number;
  skipDiagnosis?: boolean;
  topicName?: string;
  chatId?: string;
  taskType?: 'tutor' | 'proof_grading';
}

const normalizeAiEvaluation = (parsed: any, maxPoints = 10): AiEvaluation => {
  const targetScale = Number.isFinite(maxPoints) && maxPoints > 0 ? maxPoints : 10;
  if (!parsed || typeof parsed !== 'object') {
    return {
      isCorrect: false,
      score: 0,
      summaryFeedback: 'Đã hoàn thành chấm bài.',
      stepsEvaluation: []
    };
  }

  const keys = Object.keys(parsed);

  // Tự động tìm nhận xét tổng quan (Là String dài nhất ở root)
  const summaryFeedback =
    parsed.summaryFeedback ||
    parsed.comment ||
    parsed.feedback ||
    keys.find(k => typeof parsed[k] === 'string' && parsed[k].length > 20) ||
    'Đã hoàn thành chấm bài.';

  // Tự động tìm mảng chứa các bước chấm điểm (Là Array duy nhất ở root)
  const stepsArray =
    parsed.stepsEvaluation ||
    parsed.steps ||
    Object.values(parsed).find(val => Array.isArray(val)) ||
    [];

  // Chuẩn hóa từng phần tử trong mảng bước giải
  const stepsEvaluation = stepsArray.map((s: any, idx: number) => {
    if (!s || typeof s !== 'object') {
      return {
        stepOrder: idx + 1,
        title: `Bước ${idx + 1}`,
        status: 'incorrect' as const,
        feedback: String(s || 'Đã hoàn thành.')
      };
    }
    const sKeys = Object.keys(s);
    const title = s.title || s.step || s.name || sKeys.find(k => typeof s[k] === 'string' && s[k].length < 50) || `Bước ${idx + 1}`;
    const feedback = s.feedback || s.comment || s.desc || sKeys.find(k => typeof s[k] === 'string' && s[k].length >= 50) || 'Không có nhận xét chi tiết.';

    const status: 'correct' | 'incorrect' | 'missing' = ['correct', 'incorrect', 'missing'].includes(s.status)
      ? s.status
      : 'incorrect';

    return {
      stepOrder: typeof s.stepOrder === 'number' ? s.stepOrder : (idx + 1),
      title,
      status,
      // Bước bị thiếu thì không trích nhầm đoạn văn bản khác trong bài làm
      studentContent: status === 'missing' ? '' : (typeof s.studentContent === 'string' ? s.studentContent : ''),
      feedback
    };
  });

  const rawScore = typeof parsed.score === 'number' && Number.isFinite(parsed.score) ? parsed.score : 0;
  const clampedScore = Math.min(targetScale, Math.max(0, Math.round(rawScore * 100) / 100));

  return {
    // Khóa logic isCorrect theo điểm số thật (>= 50% thang điểm), không tin boolean do LLM tự trả
    isCorrect: clampedScore >= targetScale * 0.5,
    score: clampedScore,
    summaryFeedback,
    stepsEvaluation
  };
};

export const aiService = {
  /**
   * Gọi AI Tutor theo cơ chế Streaming (Server-Sent Events)
   * Giúp văn bản hiển thị tức thì (dưới 1 giây) với hiệu ứng gõ chữ,
   * tự động fallback sang callGeminiProxy nếu không thể mở stream.
   */
  async streamGemini(
    params: CallGeminiParams,
    onChunk: (chunk: string, fullText: string) => void,
    signal?: AbortSignal
  ): Promise<string> {
    const cleanPayload: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== null) {
        cleanPayload[key] = value;
      }
    }

    // 1. Lấy token xác thực
    let idToken: string | null = null;
    try {
      const currentUser = auth.currentUser;
      if (currentUser) {
        idToken = await currentUser.getIdToken();
      }
    } catch (tokenErr) {
      console.warn('[streamGemini] Không thể lấy ID Token:', tokenErr);
    }

    if (!idToken) {
      // Fallback gọi callGeminiProxy nếu chưa lấy được token
      const res = await this.callGemini(params);
      onChunk(res, res);
      return res;
    }

    // 2. Xác định URL Stream
    let streamUrl = '/api/ai/stream';
    if (typeof window !== 'undefined') {
      const isDev = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
      if (isDev && !import.meta.env.VITE_AI_STREAM_URL) {
        streamUrl = '/api/ai/stream';
      } else if (import.meta.env.VITE_AI_STREAM_URL) {
        streamUrl = import.meta.env.VITE_AI_STREAM_URL;
      }
    }

    let accumulatedText = '';
    let hasEmittedChunk = false;

    try {
      const response = await fetch(streamUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${idToken}`,
        },
        body: JSON.stringify(cleanPayload),
        signal,
      });

      // Nếu endpoint stream trả về lỗi trước khi stream:
      // Tự động chuyển đổi sang callGeminiProxy truyền thống
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        const errMsg = errorData?.message || `HTTP ${response.status}`;

        if (response.status === 401) {
          throw new Error('Yêu cầu đăng nhập để sử dụng tính năng AI.');
        }
        if (response.status === 400 && errMsg.includes('hạn mức')) {
          throw new Error('Bạn đã dùng hết hạn mức AI hàng ngày.');
        }

        console.warn(`[streamGemini] Endpoint stream không sẵn sàng (${errMsg}), chuyển sang callGeminiProxy...`);
        const fallbackText = await this.callGemini(params);
        onChunk(fallbackText, fallbackText);
        return fallbackText;
      }

      if (!response.body) {
        throw new Error('ReadableStream không được hỗ trợ bởi trình duyệt này.');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder('utf-8');
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split(/\r?\n/);
        buffer = lines.pop() ?? '';

        let currentEvent = '';
        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed || trimmed.startsWith(':')) continue;
          if (trimmed.startsWith('event:')) {
            currentEvent = trimmed.slice(6).trim();
          } else if (trimmed.startsWith('data:')) {
            const dataStr = trimmed.slice(5).trim();
            if (currentEvent === 'chunk' || !currentEvent) {
              try {
                const parsed = JSON.parse(dataStr);
                const chunkText = parsed.text || '';
                if (chunkText) {
                  hasEmittedChunk = true;
                  accumulatedText += chunkText;
                  onChunk(chunkText, accumulatedText);
                }
              } catch {
                // Ignore partial JSON
              }
            } else if (currentEvent === 'done') {
              try {
                const parsed = JSON.parse(dataStr);
                if (parsed.text && !accumulatedText) {
                  accumulatedText = parsed.text;
                  onChunk(parsed.text, accumulatedText);
                }
              } catch {
                // Ignore
              }
            } else if (currentEvent === 'error') {
              try {
                const parsed = JSON.parse(dataStr);
                throw new Error(parsed.message || 'Lỗi xử lý từ Gia sư AI.');
              } catch (parseErr: any) {
                throw new Error(parseErr.message || 'Lỗi xử lý từ Gia sư AI.');
              }
            }
            currentEvent = '';
          }
        }
      }

      if (accumulatedText.trim().length > 0) {
        return accumulatedText;
      }

      console.warn('[streamGemini] Stream kết thúc rỗng, fallback sang callGeminiProxy...');
      const fallbackText = await this.callGemini(params);
      onChunk(fallbackText, fallbackText);
      return fallbackText;
    } catch (streamErr: any) {
      if (hasEmittedChunk) {
        console.warn('[streamGemini] Bị đứt đoạn giữa stream, giữ lại phần đã nhận:', streamErr);
        return accumulatedText;
      }

      const msg = String(streamErr?.message || '');
      if (msg.includes('hạn mức') || msg.includes('resource-exhausted') || msg.includes('đăng nhập')) {
        throw streamErr;
      }

      console.warn('[streamGemini] Lỗi kết nối stream, tự động fallback sang callGeminiProxy:', streamErr);
      const fallbackText = await this.callGemini(params);
      onChunk(fallbackText, fallbackText);
      return fallbackText;
    }
  },

  async callGemini(params: CallGeminiParams): Promise<string> {
    const callGeminiProxy = httpsCallable<CallGeminiParams, { text: string }>(
      functions,
      'callGeminiProxy'
    );

    const cleanPayload: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== null) {
        cleanPayload[key] = value;
      }
    }

    let lastError: any = null;
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        if (attempt > 0) {
          await new Promise(res => setTimeout(res, 1200));
        }
        const result = await callGeminiProxy(cleanPayload as CallGeminiParams);
        return result.data.text;
      } catch (err: any) {
        lastError = err;
        const msg = String(err?.message || '');
        const code = String(err?.code || '');
        const isTransientNetwork =
          msg.includes('network') ||
          msg.includes('Failed to fetch') ||
          msg.includes('internal') ||
          code === 'internal' ||
          code === 'unavailable';

        if (!isTransientNetwork || attempt >= 1) break;
        console.warn(`[callGemini] Gặp sự cố kết nối (${msg}), tự động thử lại...`);
      }
    }

    console.error("Lỗi khi gọi callGeminiProxy:", lastError);
    let message = lastError?.message || 'Không nhận được câu trả lời từ AI.';
    if (
      message.includes('internal') ||
      message.includes('Failed to fetch') ||
      lastError?.code === 'internal' ||
      lastError?.code === 'unavailable'
    ) {
      message = 'Đường truyền mạng bị gián đoạn hoặc thay đổi kết nối (ERR_NETWORK_CHANGED). Bạn vui lòng kiểm tra mạng và bấm gửi lại nhé!';
    }
    throw new Error(message, { cause: lastError });
  },

  async gradeProofAttempt(
    question: Question,
    solution: Solution | undefined,
    studentAnswer: string,
    image?: { data: string; mimeType: string },
    options?: { maxPoints?: number }
  ): Promise<AiEvaluation> {
    const isMath = question.subjectId === 'math';
    const isPhysics = question.subjectId === 'physics';
    const isChemistry = question.subjectId === 'chemistry';
    const subjectName = getSubjectName(question.subjectId);
    const targetScale = options?.maxPoints && options.maxPoints > 0 ? options.maxPoints : 10;

    const rubricSection = solution?.rubric && solution.rubric.length > 0
      ? `\n[BAREM CHẤM ĐIỂM TỪNG Ý (TỔNG ${targetScale} ĐIỂM)]\n${solution.rubric.map((item, idx) => `- Ý ${idx + 1} (${item.points}đ): ${item.description} (Bằng chứng cần có: ${item.evidence.join('; ')})`).join('\n')}`
      : '';

    const requiresDiagram = /(vẽ\s+hình|biểu\s+diễn(\s+các)?\s+lực|sơ\s+đồ|phác\s+họa|vẽ\s+đồ\s+thị|minh\s+họa\s+bằng\s+hình)/i.test(question.content);
    const diagramHint = requiresDiagram && !image
      ? '\n- Vì đề có yêu cầu vẽ hình / biểu diễn lực / sơ đồ / đồ thị nhưng học sinh chưa đính kèm ảnh, hãy thêm 1 câu nhắc thân thiện trong summaryFeedback: gợi ý học sinh vẽ ra giấy nháp và chụp ảnh đính kèm để được chấm phần hình vẽ.'
      : '';

    const criteria = (isMath || isPhysics || isChemistry)
      ? `Nhiệm vụ chấm môn ${subjectName} tự luận (thang điểm tối đa: ${targetScale} điểm):
1. Đọc và phân tích kỹ chữ viết tay hoặc văn bản trong bài làm của học sinh (đọc hiểu công thức toán học, vật lí, hóa học, ký hiệu vectơ, ion, phương trình phản ứng từ ảnh hoặc chữ).
2. So sánh từng ý lập luận của học sinh với hướng dẫn chấm và Barem dưới đây (LƯU Ý QUAN TRỌNG: Học sinh có thể dùng cách giải khác; nếu lập luận khoa học, chính xác bản chất và đi đến đúng kết luận vẫn cho đủ điểm tối đa):
${solution && solution.detailedSteps.length > 0 ? solution.detailedSteps.map(s => `- Bước ${s.order} (${s.title}): ${s.explanation}`).join('\n') : '- Đề bài không có bước giải mẫu cụ thể. Hãy tự phân tích các bước hợp lý.'}${rubricSection}
3. Chỉ ra ý nào đúng (status: 'correct'), ý nào sai/nhầm bản chất/sai công thức (status: 'incorrect'), và ý nào bị thiếu so với barem (status: 'missing').
4. Nếu status là 'missing', bắt buộc để 'studentContent' là chuỗi rỗng "" — tuyệt đối không trích nhầm phần văn bản của ý khác.
5. Trả về 'score' chính xác trên thang 0 đến ${targetScale} điểm và đặt 'isCorrect' = true khi score >= ${Math.round(targetScale * 50) / 100} (từ 50% điểm tối đa trở lên).${diagramHint}`
      : `Nhiệm vụ chấm môn ${subjectName} (thang điểm tối đa: ${targetScale} điểm):
1. Đọc và phân tích kỹ câu trả lời của học sinh theo yêu cầu đề bài và Barem.${rubricSection}
2. Đánh giá độ chính xác kiến thức, lập luận, từ khóa hoặc ngữ pháp.
3. Nếu status là 'missing', bắt buộc để 'studentContent' là chuỗi rỗng "".
4. Trả về từng bước đánh giá, 'score' trên thang từ 0 đến ${targetScale} điểm, và đặt 'isCorrect' = true khi score >= ${Math.round(targetScale * 50) / 100}.${diagramHint}`;

    const prompt = `Bạn là một giáo viên chấm thi môn ${subjectName} tại Việt Nam, công tâm, chuẩn xác theo Barem Sở GD&ĐT và sẵn sàng công nhận các cách giải khác nếu đúng bản chất.
Hãy chấm bài làm của học sinh cho câu hỏi sau đây:

[ĐỀ BÀI (${targetScale} điểm)]
${question.content}
Đáp án / Ý chính chuẩn: ${solution?.finalAnswer || question.correctAnswer}

[BÀI LÀM CỦA HỌC SINH]
- Văn bản nộp: ${studentAnswer || '(Không ghi đáp án bằng chữ)'}
${image ? '- Ảnh chụp bài làm đính kèm bên dưới.' : ''}

[YÊU CẦU CHẤM ĐIỂM]
${criteria}

[YÊU CẦU ĐẦU RA]
Bạn phải trả về kết quả dưới định dạng JSON chính xác theo Schema đã cho. Nhận xét bằng tiếng Việt, thân thiện, chỉ rõ điểm đạt được trên thang ${targetScale} điểm và lý do cộng/trừ từng ý.`;

    const textResponse = await this.callGemini({
      prompt,
      image,
      taskType: 'proof_grading',
      responseMimeType: 'application/json',
      responseSchema: {
        type: 'OBJECT',
        properties: {
          isCorrect: { type: 'BOOLEAN' },
          score: { type: 'NUMBER', description: `Điểm số của học sinh trên thang từ 0 đến ${targetScale} (tối đa ${targetScale})` },
          summaryFeedback: { type: 'STRING', description: 'Lời nhận xét tổng quan ngắn gọn (2-4 câu)' },
          stepsEvaluation: {
            type: 'ARRAY',
            items: {
              type: 'OBJECT',
              properties: {
                stepOrder: { type: 'INTEGER' },
                title: { type: 'STRING' },
                status: {
                  type: 'STRING',
                  enum: ['correct', 'incorrect', 'missing']
                },
                studentContent: { type: 'STRING', description: 'Nội dung học sinh viết tương ứng với bước này (để chuỗi rỗng "" nếu status là missing)' },
                feedback: { type: 'STRING', description: 'Nhận xét chi tiết cho ý/bước này, chỉ rõ lỗi sai hoặc lý do thiếu' }
              },
              required: ['stepOrder', 'title', 'status', 'feedback']
            }
          }
        },
        required: ['isCorrect', 'score', 'summaryFeedback', 'stepsEvaluation']
      },
      temperature: 0.1
    });
    
    const cleanJson = (str: string) => {
      return str.replace(/(?<!\\)\\([a-zA-Z]+)/g, (match, p1) => {
        if (p1 === 'n') {
          return match;
        }
        return '\\\\' + p1;
      });
    };

    try {
      const cleanedText = cleanJson(textResponse.trim());
      const parsed = JSON.parse(cleanedText);
      return normalizeAiEvaluation(parsed, targetScale);
    } catch (err) {
      console.error("Lỗi parse JSON kết quả chấm của Gemini:", textResponse, err);
      try {
        const cleaned = cleanJson(textResponse.replace(/```json/g, '').replace(/```/g, '').trim());
        const parsed = JSON.parse(cleaned);
        return normalizeAiEvaluation(parsed, targetScale);
      } catch {
        const fallbackPass = textResponse.toLowerCase().includes('"iscorrect": true') || textResponse.toLowerCase().includes('"iscorrect":true');
        return {
          isCorrect: fallbackPass,
          score: fallbackPass ? targetScale : 0,
          summaryFeedback: textResponse.substring(0, 200) || 'Đã chấm bài làm.',
          stepsEvaluation: [
            {
              stepOrder: 1,
              title: "Đánh giá bài làm",
              status: fallbackPass ? 'correct' : 'incorrect',
              feedback: 'Đã hoàn thành phân tích bài làm.'
            }
          ]
        };
      }
    }
  },

  async diagnoseSession(chatHistory: Array<{ role: 'user' | 'model'; text: string }>, subjectId: string): Promise<void> {
    try {
      const diagnoseSessionFn = httpsCallable<{ chatHistory: typeof chatHistory; subjectId: string }, { success: boolean }>(
        functions,
        'diagnoseSession'
      );
      await diagnoseSessionFn({ chatHistory: chatHistory.slice(-20), subjectId });
      logger.debug(`[diagnoseSession] Session diagnosis triggered successfully for ${subjectId}`);
    } catch (err) {
      logger.error('Thực thi diagnoseSession', err);
    }
  }
};
