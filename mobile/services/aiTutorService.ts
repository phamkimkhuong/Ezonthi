import { httpsCallable } from 'firebase/functions';
import { auth, functions } from './firebase';
import { buildAiTutorSystemInstruction, SubjectCode, SUBJECT_NAME_MAP } from './aiTutorPrompts';

export type AiTutorErrorCode =
  | 'unauthenticated'
  | 'quota'
  | 'network'
  | 'unavailable'
  | 'invalid'
  | 'unknown';

export interface ChatMessage {
  id: string;
  sender: 'user' | 'tutor';
  text: string;
  timestamp: number;
  source?: 'ai' | 'local_hint' | 'error';
  errorCode?: AiTutorErrorCode;
  retryPrompt?: string;
}

export interface QuestionContext {
  questionId?: string;
  questionText?: string;
  options?: string[];
  correctAnswer?: string | number;
  explanation?: string;
  subjectId?: string;
  subjectName?: string;
  topicName?: string;
  gradeId?: string;
}

export interface AiTutorResponse {
  ok: boolean;
  text: string;
  source: 'ai' | 'error';
  errorCode?: AiTutorErrorCode;
  requestId?: string;
  quotaRemaining?: number;
}

/**
 * Chuẩn hóa mã môn học theo quy chuẩn hệ thống (Web & Cloud Function)
 */
export function normalizeSubjectCode(raw?: string): SubjectCode {
  if (!raw) return 'math';
  const lower = raw.toLowerCase().trim();
  if (lower === 'math' || lower === 'toan' || lower.includes('toán')) return 'math';
  if (lower === 'english' || lower === 'tieng-anh' || lower.includes('anh')) return 'english';
  if (lower === 'chemistry' || lower === 'hoa-hoc' || lower.includes('hóa') || lower.includes('hoa')) return 'chemistry';
  if (lower === 'physics' || lower === 'vat-ly' || lower.includes('lý') || lower.includes('lí')) return 'physics';
  if (lower === 'biology' || lower === 'sinh-hoc' || lower.includes('sinh')) return 'biology';
  if (lower === 'history' || lower === 'lich-su' || lower.includes('sử') || lower.includes('su')) return 'history';
  return 'math';
}

export function stripOptionPrefix(option: string): string {
  return option.replace(/^[A-D][.)]\s*/i, '').trim();
}

/**
 * Gợi ý học tập cục bộ trên máy (chỉ dùng khi người dùng chủ động bấm xem gợi ý offline,
 * tuyệt đối không giả danh câu trả lời từ AI).
 */
export function generateLocalHint(
  prompt: string,
  context?: QuestionContext,
  subjectCode: SubjectCode = 'math'
): string {
  const pLower = prompt.toLowerCase();
  const subName = SUBJECT_NAME_MAP[subjectCode] || 'Toán học';

  if (context?.questionText) {
    if (pLower.includes('gợi ý') || pLower.includes('bước 1') || pLower.includes('làm sao')) {
      return `Gợi ý có sẵn trên máy (${subName}):\n\n- Xác định dữ kiện đề bài cho và đại lượng cần tìm.\n- Nhớ lại định lý/công thức trọng tâm của chuyên đề **${context.topicName || 'này'}**.\n- Loại trừ các phương án sai rõ ràng về đơn vị hoặc điều kiện trước khi tính.`;
    }

    if (pLower.includes('giải thích') || pLower.includes('vì sao') || pLower.includes('tại sao')) {
      const explain = context.explanation ? `\n\n**Lời giải tham khảo đã lưu:**\n${context.explanation}` : '';
      return `Gợi ý có sẵn trên máy (${subName}):${explain || '\n\nChưa có lời giải lưu sẵn cho câu hỏi này.'}`;
    }

    if (pLower.includes('lý thuyết') || pLower.includes('công thức')) {
      return `Gợi ý có sẵn trên máy (${context.topicName || subName}):\n\n- Đọc kỹ định nghĩa, điều kiện áp dụng và phạm vi kiến thức.\n- Kiểm tra kỹ đơn vị và dấu trong phép biến đổi.`;
    }
  }

  return `Chưa có dữ liệu trả lời tự động cho câu hỏi này khi ngoại tuyến. Bạn có thể mở tab **Môn học → Lộ trình** để xem lý thuyết và phương pháp giải đã lưu trên máy.`;
}

function classifyAiError(error: any): { code: AiTutorErrorCode; message: string } {
  const rawCode = String(error?.code || '').toLowerCase();
  const rawMessage = String(error?.message || '').toLowerCase();

  if (rawCode.includes('unauthenticated')) {
    return {
      code: 'unauthenticated',
      message: 'Bạn cần đăng nhập để sử dụng Gia sư AI.',
    };
  }
  if (rawCode.includes('resource-exhausted') || rawMessage.includes('hạn mức') || rawMessage.includes('quota')) {
    return {
      code: 'quota',
      message: error?.message || 'Bạn đã dùng hết hạn mức AI hôm nay. Hãy quay lại vào ngày mai.',
    };
  }
  if (rawCode.includes('invalid-argument')) {
    return {
      code: 'invalid',
      message: error?.message || 'Yêu cầu chưa hợp lệ. Hãy rút gọn hoặc diễn đạt lại câu hỏi.',
    };
  }
  if (rawCode.includes('failed-precondition')) {
    return {
      code: 'unavailable',
      message: 'Máy chủ AI hiện tạm thời chưa sẵn sàng cấu hình. Vui lòng thử lại sau.',
    };
  }
  if (
    rawCode.includes('unavailable') ||
    rawCode.includes('deadline-exceeded') ||
    rawMessage.includes('network') ||
    rawMessage.includes('timeout') ||
    rawMessage.includes('fetch')
  ) {
    return {
      code: 'network',
      message: 'Không kết nối được máy chủ AI. Kiểm tra mạng và bấm thử lại.',
    };
  }
  return {
    code: 'unknown',
    message: error?.message || 'Không thể nhận phản hồi từ AI lúc này. Vui lòng thử lại.',
  };
}

/**
 * Gửi tin nhắn đến AI Gia Sư (Cloud Function callGeminiProxy)
 * Trả về lỗi thật rõ ràng thay vì giả danh fallback là lời AI.
 */
export async function askAiTutor(
  prompt: string,
  context?: QuestionContext,
  chatHistory: ChatMessage[] = [],
  gradeId = 'grade9'
): Promise<AiTutorResponse> {
  const subjectCode = normalizeSubjectCode(context?.subjectId);
  const resolvedGradeId = context?.gradeId || gradeId || 'grade9';

  if (!auth.currentUser || auth.currentUser.isAnonymous) {
    return {
      ok: false,
      source: 'error',
      errorCode: 'unauthenticated',
      text: 'Bạn cần đăng nhập tài khoản để sử dụng Gia sư AI.',
    };
  }

  try {
    const systemInstruction = buildAiTutorSystemInstruction(subjectCode, resolvedGradeId);

    let contextPrompt = '';
    if (context?.questionText) {
      const formattedOptions =
        context.options && context.options.length > 0
          ? `Các phương án lựa chọn:\n${context.options
              .map((opt, idx) => `  ${String.fromCharCode(65 + idx)}. ${stripOptionPrefix(opt)}`)
              .join('\n')}`
          : '';
      contextPrompt = `[NGỮ CẢNH BÀI TẬP]:
Môn học: ${context.subjectName || SUBJECT_NAME_MAP[subjectCode]}
Chuyên đề: ${context.topicName || 'Chung'}
Đề bài: "${context.questionText}"
${formattedOptions}
${context.explanation ? `Lời giải tham khảo: "${context.explanation}"` : ''}
---
Học sinh hỏi: "${prompt}"`;
    }

    const contents = chatHistory
      .filter((msg) => msg.source !== 'error' && msg.source !== 'local_hint')
      .slice(-8)
      .map((msg) => ({
        role: (msg.sender === 'user' ? 'user' : 'model') as 'user' | 'model',
        parts: [{ text: msg.text }],
      }));

    contents.push({
      role: 'user',
      parts: [{ text: contextPrompt || prompt }],
    });

    const callGeminiProxy = httpsCallable<
      any,
      { text?: string; requestId?: string; quota?: { remaining?: number } }
    >(functions, 'callGeminiProxy', { timeout: 30_000 });

    const result = await callGeminiProxy({
      contents,
      systemInstruction,
      useRag: true,
      subjectId: subjectCode,
      gradeId: resolvedGradeId,
      ragVersion: '2026.09',
      taskType: 'tutor',
      temperature: 0.7,
      topicName: context?.topicName,
    });

    const text = result.data?.text?.trim();
    if (!text) {
      return {
        ok: false,
        source: 'error',
        errorCode: 'unavailable',
        text: 'Máy chủ AI trả về phản hồi trống. Vui lòng thử lại.',
      };
    }

    return {
      ok: true,
      source: 'ai',
      text,
      requestId: result.data?.requestId,
      quotaRemaining: result.data?.quota?.remaining,
    };
  } catch (error: any) {
    const classified = classifyAiError(error);
    console.warn('[AI Tutor] Cloud Function error:', classified.code, error?.message || error);
    return {
      ok: false,
      source: 'error',
      errorCode: classified.code,
      text: classified.message,
    };
  }
}
