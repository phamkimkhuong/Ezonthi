import type { Question, UserAttempt } from '../../../types';

const DIFFICULTY_RANK: Record<Question['difficulty'], number> = {
  easy: 0,
  medium: 1,
  hard: 2,
};

const LEARNING_ROLE_ORDER = [
  'guided',
  'near_transfer',
  'representation_switch',
  'misconception_check',
  'far_transfer',
  'retention',
] as const;

const ROLE_RANK = new Map<string, number>(
  LEARNING_ROLE_ORDER.map((role, index) => [role, index]),
);

export type PracticeSessionMode = 'sprint' | 'retry_wrong' | 'full';

export const DEFAULT_SPRINT_BATCH_SIZE = 5;
export const MAX_SPRINT_BATCH_SIZE = 6;
export const SMALL_POOL_NO_SPLIT_THRESHOLD = 7;

export interface PracticeSprintOptions {
  mode?: PracticeSessionMode;
  usesAdaptive?: boolean;
  retryQuestionIds?: readonly string[];
}

export interface PracticeSprintSession {
  mode: PracticeSessionMode;
  questions: Question[];
  totalBankCount: number;
  totalUnlockedCount: number;
  unseenRemainingAfterSprint: number;
  wrongAttemptedCount: number;
  correctAttemptedCount: number;
  hasMoreNewQuestions: boolean;
  adaptiveStatus: AdaptivePracticeSequenceResult | null;
}

export interface AdaptivePracticeReadiness {
  attemptedLearningCount: number;
  requiredAttemptCount: number;
  correctLearningCount: number;
  accuracy: number;
  coveredSubTypeCount: number;
  requiredSubTypeCount: number;
  enoughAttempts: boolean;
  enoughAccuracy: boolean;
  enoughSubTypeCoverage: boolean;
}

export interface AdaptivePracticeSequenceResult {
  questions: Question[];
  learningQuestionCount: number;
  holdoutQuestionCount: number;
  visibleHoldoutCount: number;
  attemptedHoldoutCount: number;
  correctHoldoutCount: number;
  holdoutUnlocked: boolean;
  readiness: AdaptivePracticeReadiness;
}

const getLatestAttempts = (attempts: UserAttempt[], questionIds: Set<string>) => {
  const latestByQuestionId = new Map<string, UserAttempt>();

  for (const attempt of attempts) {
    if (!questionIds.has(attempt.questionId)) continue;
    const existing = latestByQuestionId.get(attempt.questionId);
    if (!existing || new Date(attempt.createdAt).getTime() > new Date(existing.createdAt).getTime()) {
      latestByQuestionId.set(attempt.questionId, attempt);
    }
  }

  return latestByQuestionId;
};

/**
 * Xen kẽ dạng con trong cùng một tầng độ khó/vai trò để học sinh không phải
 * giải liên tiếp nhiều câu chỉ thay số của cùng một mẫu.
 */
const interleaveBySubType = (questions: Question[]): Question[] => {
  const groups = new Map<string, Question[]>();

  for (const question of questions) {
    const key = question.subTypeId ?? `question:${question.id}`;
    const group = groups.get(key) ?? [];
    group.push(question);
    groups.set(key, group);
  }

  const orderedGroups = [...groups.entries()]
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([, group]) => group.sort((left, right) => (
      (left.representationType ?? 'text').localeCompare(right.representationType ?? 'text')
      || left.id.localeCompare(right.id)
    )));

  const result: Question[] = [];
  let round = 0;
  let addedInRound = true;

  while (addedInRound) {
    addedInRound = false;
    for (const group of orderedGroups) {
      const question = group[round];
      if (!question) continue;
      result.push(question);
      addedInRound = true;
    }
    round += 1;
  }

  return result;
};

const orderUnseenLearningQuestions = (questions: Question[]): Question[] => {
  const result: Question[] = [];

  for (const difficulty of ['easy', 'medium', 'hard'] as const) {
    const questionsAtDifficulty = questions.filter(question => question.difficulty === difficulty);
    const knownRoles = [...questionsAtDifficulty]
      .sort((left, right) => (
        (ROLE_RANK.get(left.practiceRole ?? '') ?? LEARNING_ROLE_ORDER.length)
        - (ROLE_RANK.get(right.practiceRole ?? '') ?? LEARNING_ROLE_ORDER.length)
        || left.id.localeCompare(right.id)
      ));

    for (let roleIndex = 0; roleIndex <= LEARNING_ROLE_ORDER.length; roleIndex += 1) {
      const roleQuestions = knownRoles.filter(question => (
        (ROLE_RANK.get(question.practiceRole ?? '') ?? LEARNING_ROLE_ORDER.length) === roleIndex
      ));
      result.push(...interleaveBySubType(roleQuestions));
    }
  }

  return result;
};

const orderAttemptedQuestions = (
  questions: Question[],
  latestAttempts: Map<string, UserAttempt>,
): Question[] => [...questions].sort((left, right) => {
  const leftAttempt = latestAttempts.get(left.id);
  const rightAttempt = latestAttempts.get(right.id);
  const leftCorrectRank = leftAttempt?.isCorrect ? 1 : 0;
  const rightCorrectRank = rightAttempt?.isCorrect ? 1 : 0;

  return leftCorrectRank - rightCorrectRank
    || DIFFICULTY_RANK[left.difficulty] - DIFFICULTY_RANK[right.difficulty]
    || new Date(rightAttempt?.createdAt ?? 0).getTime() - new Date(leftAttempt?.createdAt ?? 0).getTime()
    || left.id.localeCompare(right.id);
});

/**
 * Tạo một snapshot thứ tự câu cho một phiên luyện tập thích nghi.
 *
 * Quy tắc:
 * - Câu chưa làm đi trước, tăng dần độ khó và xen kẽ dạng con.
 * - Câu holdout chưa từng làm bị ẩn cho tới khi học sinh đủ dữ liệu nền.
 * - Holdout chỉ mở khi đã thử tối thiểu 60% ngân hàng học (ít nhất 6 câu),
 *   đúng tối thiểu 70% theo lần làm gần nhất và đã chạm mọi dạng con.
 * - Nếu học sinh từng bắt đầu holdout, toàn bộ cụm holdout luôn được giữ mở.
 */
export const buildAdaptivePracticeSequence = (
  pool: Question[],
  attempts: UserAttempt[],
): AdaptivePracticeSequenceResult => {
  const questionIds = new Set(pool.map(question => question.id));
  const latestAttempts = getLatestAttempts(attempts, questionIds);
  const learningQuestions = pool.filter(question => !question.isMasteryHoldout);
  const holdoutQuestions = pool.filter(question => question.isMasteryHoldout);
  const attemptedLearning = learningQuestions.filter(question => latestAttempts.has(question.id));
  const correctLearningCount = attemptedLearning.filter(
    question => latestAttempts.get(question.id)?.isCorrect,
  ).length;
  const requiredSubTypeIds = new Set(
    learningQuestions.map(question => question.subTypeId).filter((id): id is string => Boolean(id)),
  );
  // Đồng bộ chuẩn mở khóa về mức vừa sức (~5-6 câu đại diện, tối thiểu phủ đủ dạng con) thay vì bắt làm 60% kho 45 câu
  const requiredAttemptCount = Math.min(
    learningQuestions.length,
    Math.max(6, requiredSubTypeIds.size),
  );
  const coveredSubTypeIds = new Set(
    attemptedLearning.map(question => question.subTypeId).filter((id): id is string => Boolean(id)),
  );
  const accuracy = attemptedLearning.length > 0
    ? correctLearningCount / attemptedLearning.length
    : 0;
  const readiness: AdaptivePracticeReadiness = {
    attemptedLearningCount: attemptedLearning.length,
    requiredAttemptCount,
    correctLearningCount,
    accuracy,
    coveredSubTypeCount: coveredSubTypeIds.size,
    requiredSubTypeCount: requiredSubTypeIds.size,
    enoughAttempts: attemptedLearning.length >= requiredAttemptCount,
    enoughAccuracy: attemptedLearning.length > 0 && accuracy >= 0.7,
    enoughSubTypeCoverage: [...requiredSubTypeIds].every(id => coveredSubTypeIds.has(id)),
  };
  const hasStartedHoldout = holdoutQuestions.some(question => latestAttempts.has(question.id));
  const holdoutUnlocked = holdoutQuestions.length === 0
    || hasStartedHoldout
    || (readiness.enoughAttempts && readiness.enoughAccuracy && readiness.enoughSubTypeCoverage);
  const visibleHoldouts = holdoutUnlocked ? holdoutQuestions : [];
  const attemptedHoldouts = holdoutQuestions.filter(question => latestAttempts.has(question.id));
  const correctHoldoutCount = attemptedHoldouts.filter(
    question => latestAttempts.get(question.id)?.isCorrect,
  ).length;

  const unseenLearning = learningQuestions.filter(question => !latestAttempts.has(question.id));
  const unseenHoldouts = visibleHoldouts.filter(question => !latestAttempts.has(question.id));
  const attemptedQuestions = [...learningQuestions, ...visibleHoldouts]
    .filter(question => latestAttempts.has(question.id));

  return {
    questions: [
      ...orderUnseenLearningQuestions(unseenLearning),
      ...orderUnseenLearningQuestions(unseenHoldouts),
      ...orderAttemptedQuestions(attemptedQuestions, latestAttempts),
    ],
    learningQuestionCount: learningQuestions.length,
    holdoutQuestionCount: holdoutQuestions.length,
    visibleHoldoutCount: visibleHoldouts.length,
    attemptedHoldoutCount: attemptedHoldouts.length,
    correctHoldoutCount,
    holdoutUnlocked,
    readiness,
  };
};

const selectBalancedSprintQuestions = (
  unseenPool: Question[],
  unlockedPool: Question[],
  batchSize: number,
): Question[] => {
  if (unseenPool.length === 0) {
    return unlockedPool.slice(0, batchSize);
  }

  if (unseenPool.length <= batchSize) {
    return unseenPool;
  }

  const unseenLearning = unseenPool.filter(q => !q.isMasteryHoldout);
  const unseenHoldouts = unseenPool.filter(q => q.isMasteryHoldout);
  const picked: Question[] = [];
  const pickedIds = new Set<string>();

  // Vòng 1: Lấy 1 câu đại diện ở mỗi dạng con chưa chạm (ưu tiên tầng cơ bản -> trung bình)
  const seenSubTypes = new Set<string>();
  for (const q of unseenLearning) {
    if (picked.length >= batchSize) break;
    if (!q.subTypeId || seenSubTypes.has(q.subTypeId)) continue;
    seenSubTypes.add(q.subTypeId);
    picked.push(q);
    pickedIds.add(q.id);
  }

  // Vòng 2: Bảo đảm có ít nhất 1 câu mức Trung bình hoặc Kiểm tra bẫy nếu còn chỗ trống
  const hasMediumOrTrap = picked.some(
    q => q.difficulty === 'medium' || q.practiceRole === 'misconception_check',
  );
  if (picked.length < batchSize && !hasMediumOrTrap) {
    const bridgeCandidate = unseenLearning.find(
      q => !pickedIds.has(q.id) && (q.difficulty === 'medium' || q.practiceRole === 'misconception_check'),
    );
    if (bridgeCandidate) {
      picked.push(bridgeCandidate);
      pickedIds.add(bridgeCandidate.id);
    }
  }

  // Vòng 3: Bổ sung đủ số câu theo thứ tự thích nghi chuẩn
  for (const q of unseenLearning) {
    if (picked.length >= batchSize) break;
    if (pickedIds.has(q.id)) continue;
    picked.push(q);
    pickedIds.add(q.id);
  }

  for (const q of unseenHoldouts) {
    if (picked.length >= batchSize) break;
    if (pickedIds.has(q.id)) continue;
    picked.push(q);
    pickedIds.add(q.id);
  }

  // Sắp xếp lại hiệp ngắn từ dễ đến khó, holdout để cuối hiệp
  return [...picked].sort((a, b) => (
    (a.isMasteryHoldout ? 1 : 0) - (b.isMasteryHoldout ? 1 : 0)
    || DIFFICULTY_RANK[a.difficulty] - DIFFICULTY_RANK[b.difficulty]
  ));
};

/**
 * Đóng gói kho câu hỏi lớn (20–49 câu) thành phiên luyện tập ngắn gọn 5–6 câu mỗi hiệp,
 * vẫn giữ toàn bộ kho câu ở chế độ `'full'` hoặc khi bấm học tiếp hiệp mới.
 */
export const buildPracticeSprintSession = (
  pool: Question[],
  attempts: UserAttempt[],
  options: PracticeSprintOptions = {},
): PracticeSprintSession => {
  const { mode = 'sprint', usesAdaptive = true, retryQuestionIds } = options;
  const uniquePool = [...new Map(pool.map(q => [q.id, q])).values()];
  const questionIds = new Set(uniquePool.map(q => q.id));
  const latestAttempts = getLatestAttempts(attempts, questionIds);

  const adaptiveStatus = usesAdaptive
    ? buildAdaptivePracticeSequence(uniquePool, attempts)
    : null;

  const unlockedPool = adaptiveStatus
    ? adaptiveStatus.questions
    : [
        ...uniquePool.filter(q => !latestAttempts.has(q.id)),
        ...uniquePool.filter(q => latestAttempts.has(q.id)),
      ];

  const totalBankCount = adaptiveStatus
    ? adaptiveStatus.learningQuestionCount + adaptiveStatus.holdoutQuestionCount
    : uniquePool.length;
  const totalUnlockedCount = unlockedPool.length;
  const unseenPool = unlockedPool.filter(q => !latestAttempts.has(q.id));

  let wrongAttemptedCount = 0;
  let correctAttemptedCount = 0;
  for (const q of unlockedPool) {
    const latest = latestAttempts.get(q.id);
    if (!latest) continue;
    if (latest.isCorrect) correctAttemptedCount += 1;
    else wrongAttemptedCount += 1;
  }

  let selectedQuestions: Question[] = unlockedPool;
  let effectiveMode: PracticeSessionMode = mode;

  if (mode === 'retry_wrong') {
    const retrySet = retryQuestionIds ? new Set(retryQuestionIds) : null;
    const wrongPool = retrySet
      ? unlockedPool.filter(q => retrySet.has(q.id))
      : unlockedPool.filter(q => latestAttempts.get(q.id)?.isCorrect === false);
    selectedQuestions = wrongPool.length > 0 ? wrongPool : unlockedPool.slice(0, DEFAULT_SPRINT_BATCH_SIZE);
  } else if (mode === 'sprint' && unlockedPool.length > SMALL_POOL_NO_SPLIT_THRESHOLD) {
    const distinctUnseenSubTypes = new Set(
      unseenPool.map(q => q.subTypeId).filter((id): id is string => Boolean(id)),
    );
    const batchSize = distinctUnseenSubTypes.size >= MAX_SPRINT_BATCH_SIZE
      ? MAX_SPRINT_BATCH_SIZE
      : DEFAULT_SPRINT_BATCH_SIZE;
    selectedQuestions = selectBalancedSprintQuestions(unseenPool, unlockedPool, batchSize);
  } else if (mode === 'sprint') {
    effectiveMode = 'full';
  }

  const selectedIds = new Set(selectedQuestions.map(q => q.id));
  const unseenRemainingAfterSprint = unseenPool.filter(q => !selectedIds.has(q.id)).length;

  return {
    mode: effectiveMode,
    questions: selectedQuestions,
    totalBankCount,
    totalUnlockedCount,
    unseenRemainingAfterSprint,
    wrongAttemptedCount,
    correctAttemptedCount,
    hasMoreNewQuestions: unseenRemainingAfterSprint > 0,
    adaptiveStatus,
  };
};
