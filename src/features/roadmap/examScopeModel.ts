import type {
  AssessmentBlueprint,
  GradeCode,
  MockExam,
  Question,
  SubjectCode,
  UserAttempt,
} from '@/types';
import type { RoadmapQuestionType, RoadmapTopic } from '@/types/roadmapContract';
import {
  isOptionalEnglishListeningTopic,
  isQuestionTypePremiumLocked,
} from '@/utils/subject';
import { calculateMasteryEvidence, MIN_MASTERY_EVIDENCE } from '@/utils/theme';

export type RoadmapExamScopeKey =
  | 'all'
  | 'midterm1'
  | 'final1'
  | 'midterm2'
  | 'final2'
  | `topic:${string}`;

export type RoadmapExamScopeKind = 'all' | 'midterm' | 'final' | 'topic';

export interface RoadmapExamScopeOption {
  key: RoadmapExamScopeKey;
  label: string;
  title: string;
  kind: RoadmapExamScopeKind;
  semester: 1 | 2 | null;
  scopeTopicIds: string[];
  blueprint?: AssessmentBlueprint;
  matchingExam?: MockExam;
}

export interface CoreFoundationStatus {
  coreTarget: number;
  coreDoneCount: number;
  coreAccuracyPercent: number;
  hasCoreFoundation: boolean;
}

export interface QuickScanSessionResult {
  scope: RoadmapExamScopeOption;
  questions: Question[];
  targetCount: number;
  totalAvailableCount: number;
  remainingFreshCount: number;
  hasMoreNewQuestions: boolean;
  coveredTypeCount: number;
  coveredTopicCount: number;
  freshQuestionIdsToReset: string[];
}

export const CORE_FOUNDATION_TARGET = MIN_MASTERY_EVIDENCE;
export const CORE_FOUNDATION_MIN_ACCURACY = 0.7;
export const EXAM_QUICK_SCAN_SIZE = 15;
export const CHAPTER_QUICK_SCAN_SIZE = 12;

const HK1_REGEX = /(?:mid(?:term)?|final)[-_ ]?1\b|học\s*k[ỳi]\s*i\b(?!i)/i;
const HK2_REGEX = /(?:mid(?:term)?|final)[-_ ]?2\b|học\s*k[ỳi]\s*ii\b/i;

const STANDARD_EXAM_DEFINITIONS: ReadonlyArray<{
  key: 'midterm1' | 'final1' | 'midterm2' | 'final2';
  kind: 'midterm' | 'final';
  semester: 1 | 2;
  label: string;
}> = [
  { key: 'midterm1', kind: 'midterm', semester: 1, label: 'Giữa kỳ I' },
  { key: 'final1', kind: 'final', semester: 1, label: 'Cuối kỳ I' },
  { key: 'midterm2', kind: 'midterm', semester: 2, label: 'Giữa kỳ II' },
  { key: 'final2', kind: 'final', semester: 2, label: 'Cuối kỳ II' },
];

/**
 * Suy ra học kỳ của blueprint hoặc đề thi thử từ `semester` hoặc tên/id khi dữ liệu gốc chưa gắn cờ rõ ràng.
 */
export const inferAssessmentSemester = (
  item: Pick<AssessmentBlueprint | MockExam, 'id' | 'title' | 'semester'>
): 1 | 2 | null => {
  if (item.semester === 1 || item.semester === 2) return item.semester;
  const label = `${item.id} ${item.title}`;
  if (HK2_REGEX.test(label)) return 2;
  if (HK1_REGEX.test(label)) return 1;
  return null;
};

/**
 * Trích xuất danh sách topicId nằm trong phạm vi của một ma trận đề kiểm tra.
 */
export const getBlueprintScopeTopicIds = (bp: AssessmentBlueprint): string[] => {
  if (bp.scopeTopicIds && bp.scopeTopicIds.length > 0) {
    return bp.scopeTopicIds;
  }
  return Object.keys(bp.topicWeights || {});
};

/**
 * Tìm đề thi thử phù hợp nhất (không tính đề thuần lý thuyết) ứng với ma trận hoặc kỳ kiểm tra.
 */
const findMatchingMockExam = (
  mockExams: readonly MockExam[],
  blueprint: AssessmentBlueprint | undefined,
  kind: 'midterm' | 'final' | 'module_checkpoint',
  semester: 1 | 2 | null
): MockExam | undefined => {
  const nonTheoryExams = mockExams.filter(exam => exam.focus !== 'theory');

  if (blueprint) {
    const byBlueprint = nonTheoryExams.find(exam => exam.blueprintId === blueprint.id);
    if (byBlueprint) return byBlueprint;
  }

  return nonTheoryExams.find(exam => (
    exam.kind === kind
    && (semester === null || inferAssessmentSemester(exam) === semester)
  ));
};

/**
 * Xây dựng danh sách các phạm vi kiểm tra có thật trong môn học (Giữa kỳ I/II, Cuối kỳ I/II)
 * dựa trên ma trận đề sẵn có.
 */
export const buildExamScopeOptions = (
  topics: readonly Pick<RoadmapTopic, 'id' | 'name' | 'orderIndex' | 'tier'>[],
  blueprints: readonly AssessmentBlueprint[],
  mockExams: readonly MockExam[] = []
): RoadmapExamScopeOption[] => {
  const topicIdSet = new Set(topics.map(t => t.id));
  const nonTheoryBlueprints = blueprints.filter(bp => bp.focus !== 'theory');
  const options: RoadmapExamScopeOption[] = [];

  for (const def of STANDARD_EXAM_DEFINITIONS) {
    const matchedBlueprint = nonTheoryBlueprints.find(bp => (
      bp.kind === def.kind
      && inferAssessmentSemester(bp) === def.semester
    ));
    if (!matchedBlueprint) continue;

    const rawScopeIds = getBlueprintScopeTopicIds(matchedBlueprint).filter(id => topicIdSet.has(id));
    if (rawScopeIds.length === 0) continue;

    options.push({
      key: def.key,
      label: def.label,
      title: `Ôn tập ${def.label}`,
      kind: def.kind,
      semester: def.semester,
      scopeTopicIds: rawScopeIds,
      blueprint: matchedBlueprint,
      matchingExam: findMatchingMockExam(mockExams, matchedBlueprint, def.kind, def.semester),
    });
  }

  return options;
};

/**
 * Tạo cấu hình phạm vi cho một chương/chuyên đề đơn lẻ ("Kiểm tra 1 Chương") hoặc toàn lộ trình.
 */
export const resolveTopicExamScope = (
  topic: Pick<RoadmapTopic, 'id' | 'name' | 'orderIndex' | 'tier'>,
  blueprints: readonly AssessmentBlueprint[],
  mockExams: readonly MockExam[] = []
): RoadmapExamScopeOption => {
  const nonTheoryCheckpoints = blueprints.filter(bp => (
    bp.focus !== 'theory'
    && bp.kind === 'module_checkpoint'
    && getBlueprintScopeTopicIds(bp).includes(topic.id)
    && getBlueprintScopeTopicIds(bp).length === 1
  ));

  const preferredBlueprint =
    nonTheoryCheckpoints.find(bp => bp.difficultyBand === 'foundation')
    || nonTheoryCheckpoints[0];

  const matchingExam = preferredBlueprint
    ? mockExams.find(exam => exam.focus !== 'theory' && exam.blueprintId === preferredBlueprint.id)
    : undefined;

  return {
    key: `topic:${topic.id}`,
    label: 'Kiểm tra 1 Chương',
    title: topic.name,
    kind: 'topic',
    semester: null,
    scopeTopicIds: [topic.id],
    blueprint: preferredBlueprint,
    matchingExam,
  };
};

/**
 * Phân tích an toàn tham số `scope` từ URL hoặc sessionStorage thành cấu hình phạm vi hợp lệ.
 */
export const parseExamScopeParam = (
  rawScope: string | null | undefined,
  topics: readonly Pick<RoadmapTopic, 'id' | 'name' | 'orderIndex' | 'tier'>[],
  blueprints: readonly AssessmentBlueprint[],
  mockExams: readonly MockExam[] = []
): RoadmapExamScopeOption | null => {
  if (!rawScope || rawScope === 'all') return null;

  if (rawScope.startsWith('topic:')) {
    const topicId = rawScope.slice('topic:'.length);
    const topic = topics.find(t => t.id === topicId);
    if (!topic) return null;
    return resolveTopicExamScope(topic, blueprints, mockExams);
  }

  const standardOptions = buildExamScopeOptions(topics, blueprints, mockExams);
  return standardOptions.find(opt => opt.key === rawScope) || null;
};

/**
 * Đánh giá mức độ đạt chuẩn nền tảng 5 câu (đồng bộ `MIN_MASTERY_EVIDENCE = 5` và ngưỡng ≥70% chính xác).
 */
export const evaluateCoreFoundation = (
  attempts: UserAttempt[],
  totalQuestionsInType: number,
  isRead: boolean
): CoreFoundationStatus => {
  if (totalQuestionsInType <= 0) {
    return {
      coreTarget: 0,
      coreDoneCount: 0,
      coreAccuracyPercent: isRead ? 100 : 0,
      hasCoreFoundation: isRead,
    };
  }

  const evidence = calculateMasteryEvidence(attempts, totalQuestionsInType);
  const coreTarget = evidence.requiredEvidence;
  const coreDoneCount = Math.min(evidence.evidenceCount, coreTarget);
  const coreAccuracyPercent = Math.round(evidence.accuracy * 100);
  const hasCoreFoundation =
    evidence.hasEnoughEvidence && evidence.accuracy >= CORE_FOUNDATION_MIN_ACCURACY;

  return {
    coreTarget,
    coreDoneCount,
    coreAccuracyPercent,
    hasCoreFoundation,
  };
};

const getLatestAttemptsMap = (attempts: readonly UserAttempt[]): Map<string, UserAttempt> => {
  const latestByQuestion = new Map<string, UserAttempt>();
  for (const attempt of attempts) {
    if (!attempt?.questionId) continue;
    const prev = latestByQuestion.get(attempt.questionId);
    const prevTime = prev ? Date.parse(prev.createdAt) : Number.NEGATIVE_INFINITY;
    const nextTime = Date.parse(attempt.createdAt);
    if (!prev || nextTime > prevTime || (nextTime === prevTime && attempt.id.localeCompare(prev.id) > 0)) {
      latestByQuestion.set(attempt.questionId, attempt);
    }
  }
  return latestByQuestion;
};

const DIFFICULTY_QUICK_SCAN_RANK: Record<Question['difficulty'], number> = {
  medium: 0,
  easy: 1,
  hard: 2,
};

const rotateArray = <T,>(items: readonly T[], offset: number): T[] => {
  if (items.length <= 1) return [...items];
  const shift = ((offset % items.length) + items.length) % items.length;
  if (shift === 0) return [...items];
  return [...items.slice(shift), ...items.slice(0, shift)];
};

export interface BuildQuickScanParams {
  scope: RoadmapExamScopeOption;
  topics: readonly Pick<RoadmapTopic, 'id' | 'name' | 'orderIndex' | 'tier'>[];
  questionTypes: readonly Pick<RoadmapQuestionType, 'id' | 'topicId' | 'name'>[];
  questions: readonly Question[];
  attempts: readonly UserAttempt[];
  grade: GradeCode;
  subject: SubjectCode;
  isPremium: boolean;
  excludeQuestionIds?: ReadonlySet<string>;
  batchSeed?: number;
}

/**
 * Đóng gói một phiên "Ôn quét nhanh" (15 câu cho kỳ thi / 12 câu cho 1 chương)
 * rải đều qua tất cả các chương và các dạng bài trong phạm vi đã chọn, tránh hoàn toàn câu holdout.
 */
export const buildScopedQuickScanSession = ({
  scope,
  topics,
  questionTypes,
  questions,
  attempts,
  grade,
  subject,
  isPremium,
  excludeQuestionIds = new Set<string>(),
  batchSeed = 0,
}: BuildQuickScanParams): QuickScanSessionResult => {
  const targetCount = scope.kind === 'topic' ? CHAPTER_QUICK_SCAN_SIZE : EXAM_QUICK_SCAN_SIZE;
  const scopeTopicSet = new Set(scope.scopeTopicIds);
  const topicMap = new Map(topics.map(t => [t.id, t]));

  // Lọc các dạng bài hợp lệ nằm trong phạm vi kỳ thi/chương
  const eligibleTypes = questionTypes.filter(qt => {
    if (!scopeTopicSet.has(qt.topicId)) return false;
    if (isOptionalEnglishListeningTopic(qt.topicId, grade, subject)) return false;
    const topicTier = topicMap.get(qt.topicId)?.tier ?? 1;
    const locked = isQuestionTypePremiumLocked(qt.id, topicTier, subject, grade) && !isPremium;
    return !locked;
  });

  const eligibleTypeIdSet = new Set(eligibleTypes.map(qt => qt.id));
  const latestAttempts = getLatestAttemptsMap(attempts);

  // Deduplicate câu hỏi luyện tập & loại bỏ câu holdout
  const uniquePoolById = new Map<string, Question>();
  for (const question of questions) {
    if (question.isMasteryHoldout) continue;
    if (!eligibleTypeIdSet.has(question.questionTypeId)) continue;
    if (!uniquePoolById.has(question.id)) {
      uniquePoolById.set(question.id, question);
    }
  }

  const allEligibleQuestions = [...uniquePoolById.values()];
  if (allEligibleQuestions.length === 0) {
    return {
      scope,
      questions: [],
      targetCount,
      totalAvailableCount: 0,
      remainingFreshCount: 0,
      hasMoreNewQuestions: false,
      coveredTypeCount: 0,
      coveredTopicCount: 0,
      freshQuestionIdsToReset: [],
    };
  }

  const sortBucket = (list: Question[]): Question[] => {
    const sorted = [...list].sort((a, b) => (
      DIFFICULTY_QUICK_SCAN_RANK[a.difficulty] - DIFFICULTY_QUICK_SCAN_RANK[b.difficulty]
      || a.id.localeCompare(b.id)
    ));
    return rotateArray(sorted, batchSeed);
  };

  // Phân loại ưu tiên theo từng dạng bài
  const buildTypeQueue = (qtId: string): Question[] => {
    const typeQuestions = allEligibleQuestions.filter(q => q.questionTypeId === qtId);
    const wrongLatest: Question[] = [];
    const unseen: Question[] = [];
    const alreadyCorrect: Question[] = [];
    const excludedFallback: Question[] = [];

    for (const q of typeQuestions) {
      if (excludeQuestionIds.has(q.id)) {
        excludedFallback.push(q);
        continue;
      }
      const latest = latestAttempts.get(q.id);
      if (!latest) {
        unseen.push(q);
      } else if (!latest.isCorrect) {
        wrongLatest.push(q);
      } else {
        alreadyCorrect.push(q);
      }
    }

    return [
      ...sortBucket(wrongLatest),
      ...sortBucket(unseen),
      ...sortBucket(alreadyCorrect),
      ...sortBucket(excludedFallback),
    ];
  };

  const orderedTopics = [...topics]
    .filter(t => scopeTopicSet.has(t.id))
    .sort((a, b) => (a.orderIndex ?? 0) - (b.orderIndex ?? 0));

  interface TopicTypeCursor {
    topicId: string;
    typeQueues: Array<{ typeId: string; queue: Question[]; pointer: number }>;
    nextTypeCursor: number;
  }

  const topicCursors: TopicTypeCursor[] = orderedTopics
    .map(topic => {
      const topicTypes = eligibleTypes
        .filter(qt => qt.topicId === topic.id)
        .map(qt => ({
          typeId: qt.id,
          queue: buildTypeQueue(qt.id),
          pointer: 0,
        }))
        .filter(entry => entry.queue.length > 0);

      return {
        topicId: topic.id,
        typeQueues: rotateArray(topicTypes, batchSeed),
        nextTypeCursor: 0,
      };
    })
    .filter(tc => tc.typeQueues.length > 0);

  const selected: Question[] = [];
  const selectedIdSet = new Set<string>();
  const effectiveTarget = Math.min(targetCount, allEligibleQuestions.length);

  // Vòng lặp lấy câu kiểu round-robin theo từng Chương -> Dạng bài để đảm bảo phủ đều ma trận đề
  let progressMade = true;
  while (selected.length < effectiveTarget && progressMade) {
    progressMade = false;
    for (const tc of topicCursors) {
      if (selected.length >= effectiveTarget) break;

      const totalQueues = tc.typeQueues.length;
      for (let offset = 0; offset < totalQueues; offset += 1) {
        const idx = (tc.nextTypeCursor + offset) % totalQueues;
        const entry = tc.typeQueues[idx];

        while (entry.pointer < entry.queue.length && selectedIdSet.has(entry.queue[entry.pointer].id)) {
          entry.pointer += 1;
        }

        if (entry.pointer < entry.queue.length) {
          const picked = entry.queue[entry.pointer];
          entry.pointer += 1;
          selected.push(picked);
          selectedIdSet.add(picked.id);
          tc.nextTypeCursor = (idx + 1) % totalQueues;
          progressMade = true;
          break;
        }
      }
    }
  }

  const remainingFreshCount = allEligibleQuestions.filter(q => {
    if (selectedIdSet.has(q.id) || excludeQuestionIds.has(q.id)) return false;
    const latest = latestAttempts.get(q.id);
    return !latest || !latest.isCorrect;
  }).length;

  const coveredTypeCount = new Set(selected.map(q => q.questionTypeId)).size;
  const coveredTopicCount = new Set(selected.map(q => q.topicId)).size;
  const freshQuestionIdsToReset = selected
    .filter(q => latestAttempts.has(q.id))
    .map(q => q.id);

  return {
    scope,
    questions: selected,
    targetCount: effectiveTarget,
    totalAvailableCount: allEligibleQuestions.length,
    remainingFreshCount,
    hasMoreNewQuestions: remainingFreshCount > 0,
    coveredTypeCount,
    coveredTopicCount,
    freshQuestionIdsToReset,
  };
};
