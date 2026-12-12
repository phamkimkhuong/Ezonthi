import type { Question, Solution, SubjectCode } from '@/types';
import type { RoadmapQuestionType, RoadmapSubType } from '@/types/roadmapContract';

export type LessonMode = 'theory' | 'formula';

export interface ParsedTheorySection {
  title: string | null;
  body: string;
  hasFormula: boolean;
}

export interface FormulaHighlight {
  label: string;
  formulaText: string;
}

export interface SubTypeWithSample {
  subType: RoadmapSubType;
  sampleQuestion: Question | null;
  sampleSolution: Solution | null;
  hasRealSample: boolean;
}

export interface ConceptualSample {
  question: Question;
  solution: Solution | null;
}

export interface AdaptedLessonModel {
  mode: LessonMode;
  isEnglishGrammar: boolean;
  primarySections: ParsedTheorySection[];
  deepDiveSections: ParsedTheorySection[];
  formulaHighlights: FormulaHighlight[];
  mistakes: string[];
  solvingSteps: string[];
  subTypeExamples: SubTypeWithSample[];
  conceptualSamples: ConceptualSample[];
  fallbackExample: ConceptualSample | null;
}

const ENGLISH_THEORY_TOPIC_REGEX =
  /từ vựng|phát âm|trọng âm|ngữ điệu|giao tiếp|kĩ năng|kỹ năng|đọc hiểu|nghe|viết đoạn|vocabulary|pronunciation|contracted/i;

const EXPLICIT_FORMULA_REGEX =
  /\$\$|\\frac|\\Delta|\\vec|\\sqrt|\\begin\{array\}|\\sum|\\int|\\Longleftrightarrow/;

const CALC_QUESTION_REGEX =
  /\\frac|\\sqrt|\d+[.,]?\d*\s*(?:mol|kg|km\/h|m\/s|kJ|J|N|W|Hz|rad|cm²|m²|g\/cm³|M)\b/i;

const ERROR_BLOCK_HEADING_REGEX = /^\*{0,2}(?:\d+\s*[.)]\s*)?lỗi cần tránh\*{0,2}\s*:?\s*$/i;
const INLINE_ERROR_HEADING_REGEX = /^\*{0,2}(?:\d+\s*[.)]\s*)?lỗi cần tránh\*{0,2}\s*:?\s*\n([\s\S]+)$/i;
const NUMBERED_HEADING_REGEX = /^\*\*(.+?)\*\*\s*:?\s*(?:\n([\s\S]*))?$/;

const normalizeComparisonText = (text: string): string =>
  text
    .replace(/\\Delta|Δ/g, ' delta ')
    .replace(/\\le(?:q)?|≤/g, ' <= ')
    .replace(/\\ge(?:q)?|≥/g, ' >= ')
    .replace(/²/g, ' 2 ')
    .replace(/³/g, ' 3 ')
    .replace(/\^([0-9])/g, ' $1 ')
    .toLocaleLowerCase('vi')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();

/**
 * Phân loại dạng bài thành hai mẫu sư phạm:
 * - `'theory'`: Bài lý thuyết thuần (khái niệm, lịch sử, sinh học mô tả, từ vựng/ngữ âm, mở đầu lý/hóa)
 * - `'formula'`: Bài công thức, quy tắc ngữ pháp hoặc kỹ năng tính toán/biến đổi
 */
export const classifyLessonMode = (
  detail: RoadmapQuestionType,
  subject: SubjectCode,
  typeQuestions: Question[]
): { mode: LessonMode; isEnglishGrammar: boolean } => {
  if (subject === 'history') {
    return { mode: 'theory', isEnglishGrammar: false };
  }

  if (subject === 'english') {
    const isVocabOrSkill = ENGLISH_THEORY_TOPIC_REGEX.test(detail.name);
    return {
      mode: isVocabOrSkill ? 'theory' : 'formula',
      isEnglishGrammar: !isVocabOrSkill,
    };
  }

  if (subject === 'math') {
    return { mode: 'formula', isEnglishGrammar: false };
  }

  const theoryJoined = (detail.theory || []).join('\n');
  const hasExplicitFormula =
    Boolean(detail.keyFormulas?.length) ||
    EXPLICIT_FORMULA_REGEX.test(theoryJoined) ||
    /2n\^2|n\^2|\b(?:C_M|m\s*=\s*n|n\s*=\s*\\?frac|v\s*=\s*\\?frac|F\s*=|a\s*=|W\s*=|P\s*=)/i.test(theoryJoined);

  const nonHoldout = typeQuestions.filter(q => !q.isMasteryHoldout);
  const calcCount = nonHoldout.filter(
    q => q.validatorType === 'number' || Boolean(q.answerSchema) || CALC_QUESTION_REGEX.test(q.content)
  ).length;
  const calcRatio = nonHoldout.length > 0 ? calcCount / nonHoldout.length : 0;

  // Sinh học mô tả thường không có tỷ lệ câu tính toán cao như Toán/Lý/Hóa bài tập
  const minCalcRatio = subject === 'biology' ? 0.35 : 0.25;
  const isFormula = hasExplicitFormula || calcRatio >= minCalcRatio;

  return {
    mode: isFormula ? 'formula' : 'theory',
    isEnglishGrammar: false,
  };
};

const parseTheoryBlock = (block: string): ParsedTheorySection => {
  const trimmed = block.trim();
  const match = trimmed.match(NUMBERED_HEADING_REGEX);
  if (match) {
    const title = match[1].trim();
    const body = (match[2] ?? '').trim();
    return {
      title,
      body: body || trimmed,
      hasFormula: EXPLICIT_FORMULA_REGEX.test(trimmed),
    };
  }
  return {
    title: null,
    body: trimmed,
    hasFormula: EXPLICIT_FORMULA_REGEX.test(trimmed),
  };
};

const extractFormulaSnippets = (
  sections: ParsedTheorySection[],
  explicitKeyFormulas?: string[]
): FormulaHighlight[] => {
  if (explicitKeyFormulas && explicitKeyFormulas.length > 0) {
    return explicitKeyFormulas.map((formula, idx) => ({
      label: `Công thức ${idx + 1}`,
      formulaText: formula,
    }));
  }

  const highlights: FormulaHighlight[] = [];
  sections.forEach(section => {
    const displayMatches = section.body.match(/\$\$[\s\S]+?\$\$/g);
    if (!displayMatches || displayMatches.length === 0) return;
    highlights.push({
      label: section.title || 'Công thức trọng tâm',
      formulaText: displayMatches.join('\n'),
    });
  });
  return highlights;
};

const toTokenSet = (normalized: string): Set<string> =>
  new Set(normalized.split(' ').filter(Boolean));

const deduplicateMistakes = (
  explicitMistakes: string[],
  extractedMistakes: string[]
): string[] => {
  const seen = new Set<string>();
  const merged: string[] = [];
  const mergedTokens: Set<string>[] = [];

  for (const raw of [...explicitMistakes, ...extractedMistakes]) {
    const clean = raw.replace(/^[-•*]\s*/, '').trim();
    if (!clean) continue;
    const key = normalizeComparisonText(clean);
    if (!key || seen.has(key)) continue;

    const tokens = toTokenSet(key);
    // Bỏ qua nếu một câu trùng hoàn toàn hoặc diễn đạt lại >= 55% từ khóa của câu đã có
    const isNearDuplicate = merged.some((existing, idx) => {
      const existingKey = normalizeComparisonText(existing);
      if (existingKey.includes(key) || key.includes(existingKey)) return true;

      const existingTokens = mergedTokens[idx];
      const minSize = Math.min(tokens.size, existingTokens.size);
      if (minSize < 3) return false;

      let overlap = 0;
      tokens.forEach(token => {
        if (existingTokens.has(token)) overlap++;
      });
      return overlap / minSize >= 0.55;
    });
    if (isNearDuplicate) continue;

    seen.add(key);
    merged.push(clean);
    mergedTokens.push(tokens);
  }
  return merged;
};

const pickBestSampleQuestion = (
  candidates: Question[],
  solutionByQId: Map<string, Solution>,
  preferredQuestionId?: string
): Question | null => {
  const eligible = candidates.filter(q => !q.isMasteryHoldout);
  if (eligible.length === 0) return null;

  if (preferredQuestionId) {
    const exact = eligible.find(q => q.id === preferredQuestionId);
    if (exact) return exact;
  }

  const scored = eligible.map(q => {
    let score = 0;
    if (solutionByQId.has(q.id)) score += 50;
    if (q.practiceRole === 'guided') score += 20;
    else if (q.practiceRole === 'near_transfer') score += 10;
    if (q.difficulty === 'easy') score += 5;
    if (q.options && q.options.length === 4) score += 3;
    return { q, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored[0]?.q ?? null;
};

/**
 * Xây dựng dữ liệu hiển thị sư phạm thống nhất cho `QuestionTypeDetail`,
 * tách gọn nội dung đọc, khử trùng lặp lỗi sai và ghép câu hỏi thật vào từng dạng con.
 */
export const buildAdaptedLessonModel = (
  detail: RoadmapQuestionType,
  subject: SubjectCode,
  routeQuestions: Question[],
  routeSolutions: Solution[]
): AdaptedLessonModel => {
  const typeQuestions = routeQuestions.filter(q => q.questionTypeId === detail.id);
  const solutionByQId = new Map(routeSolutions.map(s => [s.questionId, s]));
  const { mode, isEnglishGrammar } = classifyLessonMode(detail, subject, typeQuestions);

  // Tách block "Lỗi cần tránh" khỏi `theory` để không lặp lại 2 lần với `commonMistakes`
  const extractedErrorBullets: string[] = [];
  const cleanRawTheory: string[] = [];

  for (const rawBlock of detail.theory || []) {
    const trimmed = rawBlock.trim();
    if (!trimmed) continue;

    const inlineErrMatch = trimmed.match(INLINE_ERROR_HEADING_REGEX);
    if (inlineErrMatch) {
      inlineErrMatch[1]
        .split('\n')
        .map(line => line.trim())
        .filter(Boolean)
        .forEach(line => extractedErrorBullets.push(line));
      continue;
    }

    const firstLine = trimmed.split('\n')[0]?.trim() || '';
    if (ERROR_BLOCK_HEADING_REGEX.test(firstLine)) {
      trimmed
        .split('\n')
        .slice(1)
        .map(line => line.trim())
        .filter(Boolean)
        .forEach(line => extractedErrorBullets.push(line));
      continue;
    }

    cleanRawTheory.push(trimmed);
  }

  const parsedSections = cleanRawTheory.map(parseTheoryBlock);
  const mistakes = deduplicateMistakes(detail.commonMistakes || [], extractedErrorBullets);

  // Giữ phần cốt lõi (<= 4 mục đầu hoặc ngắn <= 1400 ký tự), phần giải thích sâu đưa vào khung mở rộng
  const totalTheoryChars = cleanRawTheory.join(' ').length;
  const shouldCollapseExtra = parsedSections.length > 5 && totalTheoryChars > 1400;
  const visibleCount = shouldCollapseExtra ? 4 : parsedSections.length;
  const primarySections = parsedSections.slice(0, visibleCount);
  const deepDiveSections = parsedSections.slice(visibleCount);

  // Nếu có công thức nằm trong `deepDiveSections` (như bài Tam thức bậc hai), đưa nổi lên card công thức ở trên
  const formulaHighlights = shouldCollapseExtra && mode === 'formula'
    ? extractFormulaSnippets(parsedSections, detail.keyFormulas)
    : detail.keyFormulas?.length
      ? extractFormulaSnippets(parsedSections, detail.keyFormulas)
      : [];

  // Ghép câu hỏi + lời giải thật cho từng dạng con qua `subTypeId`
  const subTypeExamples: SubTypeWithSample[] = (detail.subTypes || []).map(subType => {
    if (subType.id) {
      const candidates = typeQuestions.filter(q => q.subTypeId === subType.id);
      const preferredId =
        detail.exampleQuestionId && candidates.some(q => q.id === detail.exampleQuestionId)
          ? detail.exampleQuestionId
          : undefined;
      const sampleQuestion = pickBestSampleQuestion(candidates, solutionByQId, preferredId);

      return {
        subType,
        sampleQuestion,
        sampleSolution: sampleQuestion ? (solutionByQId.get(sampleQuestion.id) ?? null) : null,
        hasRealSample: Boolean(sampleQuestion),
      };
    }

    return {
      subType,
      sampleQuestion: null,
      sampleSolution: null,
      hasRealSample: false,
    };
  });

  const explicitExampleQ = detail.exampleQuestionId
    ? routeQuestions.find(q => q.id === detail.exampleQuestionId && !q.isMasteryHoldout) ?? null
    : null;
  const primaryExampleQ = explicitExampleQ ?? pickBestSampleQuestion(typeQuestions, solutionByQId);

  const fallbackExample: ConceptualSample | null = primaryExampleQ
    ? {
        question: primaryExampleQ,
        solution: solutionByQId.get(primaryExampleQ.id) ?? null,
      }
    : null;

  // Chọn 1–2 câu hỏi mẫu đại diện cho bài Lý thuyết thuần
  const conceptualSamples: ConceptualSample[] = [];
  if (fallbackExample) {
    conceptualSamples.push(fallbackExample);
  }
  const distinctSubSample = subTypeExamples
    .map(item => item.sampleQuestion)
    .find(q => q && q.id !== fallbackExample?.question.id);
  if (distinctSubSample) {
    conceptualSamples.push({
      question: distinctSubSample,
      solution: solutionByQId.get(distinctSubSample.id) ?? null,
    });
  }

  return {
    mode,
    isEnglishGrammar,
    primarySections,
    deepDiveSections,
    formulaHighlights,
    mistakes,
    solvingSteps: detail.solvingSteps || [],
    subTypeExamples,
    conceptualSamples,
    fallbackExample,
  };
};

/**
 * Tạo mảng văn bản cho tính năng đọc bài giảng tương ứng với nội dung đang hiển thị.
 */
export const buildLessonSpeechTextArray = (
  detail: RoadmapQuestionType,
  model: AdaptedLessonModel
): string[] => {
  const lines: string[] = [detail.name, detail.description];

  if (model.formulaHighlights.length > 0) {
    lines.push('Công thức cần nhớ:');
    model.formulaHighlights.forEach(item => {
      lines.push(`${item.label}. ${item.formulaText}`);
    });
  }

  [...model.primarySections, ...model.deepDiveSections].forEach(section => {
    if (section.title) lines.push(section.title);
    if (section.body) lines.push(section.body);
  });

  if (model.mode === 'formula') {
    if (model.mistakes.length > 0) {
      lines.push('Lưu ý và lỗi thường gặp:', ...model.mistakes);
    }
    if (model.solvingSteps.length > 0) {
      lines.push('Các bước giải:', ...model.solvingSteps);
    }
  } else if (model.mistakes.length > 0) {
    lines.push('Điểm dễ nhầm:', ...model.mistakes.slice(0, 2));
  }

  const firstSample =
    model.mode === 'theory'
      ? model.conceptualSamples[0]
      : model.subTypeExamples.find(item => item.sampleQuestion)?.sampleQuestion
        ? {
            question: model.subTypeExamples.find(item => item.sampleQuestion)!.sampleQuestion!,
            solution: model.subTypeExamples.find(item => item.sampleQuestion)!.sampleSolution,
          }
        : model.fallbackExample;

  if (firstSample) {
    lines.push('Ví dụ minh họa:', firstSample.question.content);
    if (firstSample.solution) {
      lines.push(`Đáp án đúng: ${firstSample.solution.finalAnswer}`);
    }
  }

  return lines.filter(Boolean);
};
