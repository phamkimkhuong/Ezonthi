import type {
  AssessmentBlueprint,
  GradeCode,
  Question,
  SubjectCode,
  Topic,
  UserMistake
} from '../../types';
import type { RoadmapQuestionType, RoadmapTopic } from '../../types/roadmapContract';
import { getSubjectFromQuestionTypeId } from '../../utils/subject';

export type SemesterNumber = 1 | 2;
export type SemesterFilter = 'all' | 'sem1' | 'sem2';

export interface TopicMetadata {
  topicId: string;
  topicName: string;
  topicOrder: number;
  semester: SemesterNumber | null;
}

export interface EnrichedMistake extends UserMistake {
  question: Question;
  typeName: string;
  topicId: string;
  topicName: string;
  topicOrder: number;
  semester: SemesterNumber | null;
}

export interface MistakeTypeGroup {
  typeId: string;
  typeName: string;
  topicId: string;
  topicName: string;
  semester: SemesterNumber | null;
  subject: SubjectCode;
  mistakes: EnrichedMistake[];
  dueMistakes: EnrichedMistake[];
  dueCount: number;
  upcomingCount: number;
  earliestNextReviewAt: string | null;
}

export interface ChapterMistakeGroup {
  topicId: string;
  topicName: string;
  topicOrder: number;
  semester: SemesterNumber | null;
  mistakes: EnrichedMistake[];
  dueMistakes: EnrichedMistake[];
  dueCount: number;
  upcomingCount: number;
  dueTypeGroups: MistakeTypeGroup[];
  upcomingTypeGroups: MistakeTypeGroup[];
  earliestNextReviewAt: string | null;
}

export interface GroupedMistakesSummary {
  dueGroups: MistakeTypeGroup[];
  upcomingGroups: MistakeTypeGroup[];
  dueChapters: ChapterMistakeGroup[];
  upcomingChapters: ChapterMistakeGroup[];
  totalDueCount: number;
  totalUpcomingCount: number;
}

export const DAILY_REVIEW_BATCH_SIZE = 5;

const HK1_BLUEPRINT_REGEX = /(?:midterm|final|mid)[-_ ]?1\b|học kỳ\s*i\b|học kì\s*i\b/i;
const HK2_BLUEPRINT_REGEX = /(?:midterm|final|mid)[-_ ]?2\b|học kỳ\s*ii\b|học kì\s*ii\b/i;

const parseTimeMs = (iso?: string): number => {
  if (!iso) return Number.NaN;
  return Date.parse(iso);
};

/**
 * Suy ra Học kỳ (`1` hoặc `2`) cho từng Chương học dựa trên ma trận kiểm tra HK1/HK2.
 * Khóa học ôn thi vào 10 tổng hợp cả năm (không chia blueprint HK1/HK2) giữ `semester = null`.
 */
export const buildTopicMetadataMap = (
  topics: readonly (Topic | RoadmapTopic)[],
  blueprints: readonly AssessmentBlueprint[] = [],
  grade?: GradeCode
): {
  byTopicId: Map<string, TopicMetadata>;
  hasSemesterSplit: boolean;
} => {
  const byTopicId = new Map<string, TopicMetadata>();

  if (grade === 'grade9') {
    topics.forEach((topic, idx) => {
      byTopicId.set(topic.id, {
        topicId: topic.id,
        topicName: topic.name,
        topicOrder: topic.orderIndex ?? idx + 1,
        semester: null,
      });
    });
    return { byTopicId, hasSemesterSplit: false };
  }

  const hk1Ids = new Set<string>();
  const hk2Ids = new Set<string>();

  for (const bp of blueprints) {
    const label = `${bp.id} ${bp.title}`;
    const scope = bp.scopeTopicIds?.length
      ? bp.scopeTopicIds
      : Object.keys(bp.topicWeights || {});

    if (HK1_BLUEPRINT_REGEX.test(label)) {
      scope.forEach(id => hk1Ids.add(id));
    } else if (HK2_BLUEPRINT_REGEX.test(label)) {
      scope.forEach(id => hk2Ids.add(id));
    }
  }

  const hasSemesterSplit = hk1Ids.size > 0 || hk2Ids.size > 0;

  topics.forEach((topic, idx) => {
    let semester: SemesterNumber | null = null;
    if (hasSemesterSplit) {
      if (hk1Ids.has(topic.id)) {
        semester = 1;
      } else if (hk2Ids.has(topic.id)) {
        semester = 2;
      } else if (/-t0$/i.test(topic.id) || (topic.orderIndex ?? idx + 1) <= 1) {
        semester = 1;
      } else if (!topic.id.includes('listening')) {
        semester = 2;
      }
    }

    byTopicId.set(topic.id, {
      topicId: topic.id,
      topicName: topic.name,
      topicOrder: topic.orderIndex ?? idx + 1,
      semester,
    });
  });

  return { byTopicId, hasSemesterSplit };
};

export const enrichQuestionWithTopic = (
  questionType: RoadmapQuestionType | undefined,
  topicMetaMap: ReadonlyMap<string, TopicMetadata>,
  fallbackTopicId?: string
): TopicMetadata => {
  const topicId = questionType?.topicId || fallbackTopicId || 'unclassified';
  const meta = topicMetaMap.get(topicId);
  if (meta) return meta;
  return {
    topicId,
    topicName: 'Chuyên đề tổng hợp',
    topicOrder: 999,
    semester: null,
  };
};

/**
 * Chọn bộ lọc Học kỳ mặc định hợp tâm lý học sinh:
 * Khi học sinh đã làm bài ở HK II gần nhất, mặc định mở HK II để tránh bị ngợp bởi lỗi cũ HK I.
 */
export const inferDefaultSemesterFilter = (
  mistakes: EnrichedMistake[],
  hasSemesterSplit: boolean
): SemesterFilter => {
  if (!hasSemesterSplit || mistakes.length === 0) return 'all';

  const sem1Count = mistakes.filter(m => m.semester === 1).length;
  const sem2Count = mistakes.filter(m => m.semester === 2).length;

  if (sem2Count > 0 && sem1Count === 0) return 'sem2';
  if (sem1Count > 0 && sem2Count === 0) return 'sem1';
  if (sem1Count === 0 && sem2Count === 0) return 'all';

  // Dựa theo câu làm sai gần nhất để bám đúng học kỳ học sinh đang ôn
  const withSemester = mistakes
    .filter(m => m.semester === 1 || m.semester === 2)
    .sort((a, b) => {
      const bMs = parseTimeMs(b.lastAttemptedAt);
      const aMs = parseTimeMs(a.lastAttemptedAt);
      return (Number.isFinite(bMs) ? bMs : 0) - (Number.isFinite(aMs) ? aMs : 0);
    });

  const latestSemester = withSemester[0]?.semester;
  return latestSemester === 2 ? 'sem2' : 'sem1';
};

export const filterMistakesBySemester = (
  mistakes: EnrichedMistake[],
  filter: SemesterFilter
): EnrichedMistake[] => {
  if (filter === 'all') return mistakes;
  const target: SemesterNumber = filter === 'sem1' ? 1 : 2;
  return mistakes.filter(m => m.semester === target || m.semester === null);
};

export const getSemesterCounts = (mistakes: EnrichedMistake[]) => {
  let sem1 = 0;
  let sem2 = 0;
  for (const m of mistakes) {
    if (m.semester === 1) sem1++;
    else if (m.semester === 2) sem2++;
  }
  return {
    all: mistakes.length,
    sem1,
    sem2,
  };
};

/**
 * Xác định câu sai đã đến lịch ôn tập theo Spaced Repetition hay chưa.
 */
export const isMistakeDue = (
  mistake: Pick<UserMistake, 'nextReviewAt'>,
  nowMs: number = Date.now()
): boolean => {
  const scheduledMs = parseTimeMs(mistake.nextReviewAt);
  if (!Number.isFinite(scheduledMs)) return true;
  return scheduledMs <= nowMs;
};

/**
 * Sắp xếp câu sai theo độ ưu tiên sư phạm:
 * 1) Câu đã đến hạn ôn trước, quá hạn lâu hơn lên đầu
 * 2) Câu hay vướng lại (`reviewCount` cao) ưu tiên trước
 * 3) Câu mới làm gần đây lên trước để duy trì trí nhớ ngắn hạn
 */
export const sortMistakesByPriority = (
  mistakes: EnrichedMistake[],
  nowMs: number = Date.now()
): EnrichedMistake[] => {
  return [...mistakes].sort((a, b) => {
    const aDue = isMistakeDue(a, nowMs);
    const bDue = isMistakeDue(b, nowMs);
    if (aDue !== bDue) return aDue ? -1 : 1;

    const aNext = parseTimeMs(a.nextReviewAt);
    const bNext = parseTimeMs(b.nextReviewAt);
    const aNextSafe = Number.isFinite(aNext) ? aNext : 0;
    const bNextSafe = Number.isFinite(bNext) ? bNext : 0;
    if (aNextSafe !== bNextSafe) return aNextSafe - bNextSafe;

    const countDiff = (b.reviewCount || 1) - (a.reviewCount || 1);
    if (countDiff !== 0) return countDiff;

    const aLast = parseTimeMs(a.lastAttemptedAt);
    const bLast = parseTimeMs(b.lastAttemptedAt);
    return (Number.isFinite(bLast) ? bLast : 0) - (Number.isFinite(aLast) ? aLast : 0);
  });
};

export const buildDailyReviewQueue = (
  mistakes: EnrichedMistake[],
  batchSize: number = DAILY_REVIEW_BATCH_SIZE,
  nowMs: number = Date.now()
): EnrichedMistake[] => {
  const due = mistakes.filter(m => isMistakeDue(m, nowMs));
  return sortMistakesByPriority(due, nowMs).slice(0, batchSize);
};

export const buildUpcomingPreviewQueue = (
  mistakes: EnrichedMistake[],
  batchSize: number = DAILY_REVIEW_BATCH_SIZE,
  nowMs: number = Date.now()
): EnrichedMistake[] => {
  return sortMistakesByPriority(mistakes, nowMs).slice(0, batchSize);
};

const createTypeGroup = (
  mistakes: EnrichedMistake[],
  fallbackSubject: SubjectCode,
  nowMs: number
): MistakeTypeGroup => {
  const first = mistakes[0];
  const sorted = sortMistakesByPriority(mistakes, nowMs);
  const dueMistakes = sorted.filter(m => isMistakeDue(m, nowMs));
  let earliestUpcoming: string | null = null;

  for (const m of sorted) {
    if (isMistakeDue(m, nowMs)) continue;
    const ms = parseTimeMs(m.nextReviewAt);
    const currMs = parseTimeMs(earliestUpcoming ?? undefined);
    if (Number.isFinite(ms) && (!Number.isFinite(currMs) || ms < currMs)) {
      earliestUpcoming = m.nextReviewAt;
    }
  }

  return {
    typeId: first.questionTypeId,
    typeName: first.typeName,
    topicId: first.topicId,
    topicName: first.topicName,
    semester: first.semester,
    subject: getSubjectFromQuestionTypeId(first.questionTypeId) ?? fallbackSubject,
    mistakes: sorted,
    dueMistakes,
    dueCount: dueMistakes.length,
    upcomingCount: sorted.length - dueMistakes.length,
    earliestNextReviewAt: earliestUpcoming,
  };
};

/**
 * Gom nhóm câu sai theo 2 cấp: Chương (`Topic`) -> Dạng bài (`QuestionType`),
 * sắp xếp Chương theo đúng trình tự SGK (`topicOrder`) để học sinh luôn có bản đồ kiến thức rõ ràng.
 */
export const groupMistakesByType = (
  mistakes: EnrichedMistake[],
  fallbackSubject: SubjectCode,
  nowMs: number = Date.now()
): GroupedMistakesSummary => {
  const byTypeMap = new Map<string, EnrichedMistake[]>();

  for (const mistake of mistakes) {
    const list = byTypeMap.get(mistake.questionTypeId) ?? [];
    list.push(mistake);
    byTypeMap.set(mistake.questionTypeId, list);
  }

  const allTypeGroups = [...byTypeMap.values()].map(list =>
    createTypeGroup(list, fallbackSubject, nowMs)
  );

  const dueGroups = allTypeGroups
    .filter(g => g.dueCount > 0)
    .sort((a, b) => b.dueCount - a.dueCount || b.mistakes.length - a.mistakes.length);

  const upcomingGroups = allTypeGroups
    .filter(g => g.dueCount === 0)
    .sort((a, b) => {
      const aMs = parseTimeMs(a.earliestNextReviewAt ?? undefined);
      const bMs = parseTimeMs(b.earliestNextReviewAt ?? undefined);
      if (Number.isFinite(aMs) && Number.isFinite(bMs) && aMs !== bMs) return aMs - bMs;
      return a.mistakes.length - b.mistakes.length;
    });

  // Gom cấp Chương (Topic) theo đúng thứ tự SGK (`topicOrder`)
  const chapterMap = new Map<string, EnrichedMistake[]>();
  for (const m of mistakes) {
    const list = chapterMap.get(m.topicId) ?? [];
    list.push(m);
    chapterMap.set(m.topicId, list);
  }

  const dueChapters: ChapterMistakeGroup[] = [];
  const upcomingChapters: ChapterMistakeGroup[] = [];

  for (const chapterMistakes of chapterMap.values()) {
    const first = chapterMistakes[0];
    const sortedMistakes = sortMistakesByPriority(chapterMistakes, nowMs);
    const dueMistakes = sortedMistakes.filter(m => isMistakeDue(m, nowMs));

    const chapterTypeMap = new Map<string, EnrichedMistake[]>();
    for (const m of sortedMistakes) {
      const list = chapterTypeMap.get(m.questionTypeId) ?? [];
      list.push(m);
      chapterTypeMap.set(m.questionTypeId, list);
    }

    const chapterTypeGroups = [...chapterTypeMap.values()].map(list =>
      createTypeGroup(list, fallbackSubject, nowMs)
    );
    const dueTypeGroups = chapterTypeGroups
      .filter(g => g.dueCount > 0)
      .sort((a, b) => b.dueCount - a.dueCount || b.mistakes.length - a.mistakes.length);
    const upcomingTypeGroups = chapterTypeGroups
      .filter(g => g.dueCount === 0)
      .sort((a, b) => b.mistakes.length - a.mistakes.length);

    let earliestUpcoming: string | null = null;
    for (const m of sortedMistakes) {
      if (isMistakeDue(m, nowMs)) continue;
      const ms = parseTimeMs(m.nextReviewAt);
      const currMs = parseTimeMs(earliestUpcoming ?? undefined);
      if (Number.isFinite(ms) && (!Number.isFinite(currMs) || ms < currMs)) {
        earliestUpcoming = m.nextReviewAt;
      }
    }

    const chapterGroup: ChapterMistakeGroup = {
      topicId: first.topicId,
      topicName: first.topicName,
      topicOrder: first.topicOrder,
      semester: first.semester,
      mistakes: sortedMistakes,
      dueMistakes,
      dueCount: dueMistakes.length,
      upcomingCount: sortedMistakes.length - dueMistakes.length,
      dueTypeGroups,
      upcomingTypeGroups,
      earliestNextReviewAt: earliestUpcoming,
    };

    if (chapterGroup.dueCount > 0) {
      dueChapters.push(chapterGroup);
    } else {
      upcomingChapters.push(chapterGroup);
    }
  }

  dueChapters.sort((a, b) => a.topicOrder - b.topicOrder);
  upcomingChapters.sort((a, b) => a.topicOrder - b.topicOrder);

  const totalDueCount = dueGroups.reduce((sum, g) => sum + g.dueCount, 0);
  const totalUpcomingCount = mistakes.length - totalDueCount;

  return {
    dueGroups,
    upcomingGroups,
    dueChapters,
    upcomingChapters,
    totalDueCount,
    totalUpcomingCount,
  };
};
