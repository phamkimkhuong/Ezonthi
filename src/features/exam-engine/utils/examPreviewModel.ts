import type {
  AssessmentBlueprint,
  GradeCode,
  MockExam,
  Question,
  QuestionType,
  SubjectCode,
  Topic,
  UserAttempt,
} from '@/types';
import { buildExamSections, buildQuestionPointMap } from './examMatrix';
import { formatExamSummaryTitle } from './examFormatters';
import {
  evaluateCoreFoundation,
  inferAssessmentSemester,
  parseExamScopeParam,
  type CoreFoundationStatus,
  type RoadmapExamScopeOption,
} from '@/features/roadmap/examScopeModel';
import { isQuestionTypePremiumLocked } from '@/utils/subject';

export type ExamDifficultyTierKey = 'easy' | 'medium' | 'hard';

export interface ExamDifficultyTierSummary {
  key: ExamDifficultyTierKey;
  label: string;
  targetScoreHint: string;
  count: number;
  points: number;
  percentOfQuestions: number;
  percentOfPoints: number;
}

export interface ExamSectionSplitBadge {
  sectionLabel: string;
  count: number;
}

export interface ExamPreviewQuestionTypeItem {
  typeId: string;
  name: string;
  difficulty: QuestionType['difficulty'];
  questionCount: number;
  estimatedPoints: number;
  difficultyCounts: Record<ExamDifficultyTierKey, number>;
  sectionBreakdown: ExamSectionSplitBadge[];
  coreStatus: CoreFoundationStatus;
  practicePoolCount: number;
  isTheoryRead: boolean;
  isLocked: boolean;
}

export interface ExamPreviewTopicGroup {
  topicId: string;
  topicName: string;
  orderIndex: number;
  questionCount: number;
  estimatedPoints: number;
  questionTypes: ExamPreviewQuestionTypeItem[];
}

export interface ExamPreviewSummary {
  examId: string;
  examTitle: string;
  formCode: string;
  duration: number;
  totalQuestions: number;
  totalPoints: number;
  topicCount: number;
  questionTypeCount: number;
  readyQuestionTypeCount: number;
  difficultyTiers: ExamDifficultyTierSummary[];
  topicGroups: ExamPreviewTopicGroup[];
  quickScanScope: RoadmapExamScopeOption | null;
}

const DIFFICULTY_TIER_META: ReadonlyArray<{
  key: ExamDifficultyTierKey;
  label: string;
  targetScoreHint: string;
}> = [
  {
    key: 'easy',
    label: 'Cơ bản (Nhận biết)',
    targetScoreHint: 'Nắm chắc vùng 5–6 điểm',
  },
  {
    key: 'medium',
    label: 'Trung bình (Thông hiểu)',
    targetScoreHint: 'Vươn tới vùng 7–8 điểm',
  },
  {
    key: 'hard',
    label: 'Vận dụng / Nâng cao',
    targetScoreHint: 'Bứt phá mốc 8.5–10 điểm',
  },
];

const roundScore = (value: number): number => Math.round(value * 100) / 100;

export const formatExamPoints = (value: number): string => {
  const rounded = roundScore(value);
  if (Number.isInteger(rounded)) return `${rounded}`;
  return rounded.toFixed(2).replace(/0+$/, '').replace(/\.$/, '');
};

const shortenSectionLabel = (title?: string): string => {
  if (!title) return 'Đề thi';
  const partMatch = title.match(/^Phần\s+[IVX]+/i);
  if (partMatch) return partMatch[0];
  return title.split(/[.:–-]/)[0]?.trim() || title;
};

const normalizeDifficultyTier = (question: Question): ExamDifficultyTierKey => {
  if (question.difficulty === 'easy' || question.difficulty === 'medium' || question.difficulty === 'hard') {
    return question.difficulty;
  }
  if (question.cognitiveLevel === 'recognition') return 'easy';
  if (question.cognitiveLevel === 'application') return 'hard';
  return 'medium';
};

/**
 * Suy ra khóa phạm vi ôn quét nhanh (`midterm1` / `final2` / `topic:<id>`) tương ứng với đề thi đang xem trước.
 */
const resolveQuickScanScopeForExam = (
  exam: MockExam,
  blueprint: AssessmentBlueprint | undefined,
  topics: readonly Topic[],
  blueprints: readonly AssessmentBlueprint[],
  mockExams: readonly MockExam[]
): RoadmapExamScopeOption | null => {
  if (exam.focus === 'theory') return null;

  const sem = inferAssessmentSemester(blueprint ?? exam);
  if (exam.kind === 'midterm' && sem === 1) {
    return parseExamScopeParam('midterm1', topics, blueprints, mockExams);
  }
  if (exam.kind === 'final' && sem === 1) {
    return parseExamScopeParam('final1', topics, blueprints, mockExams);
  }
  if (exam.kind === 'midterm' && sem === 2) {
    return parseExamScopeParam('midterm2', topics, blueprints, mockExams);
  }
  if (exam.kind === 'final' && sem === 2) {
    return parseExamScopeParam('final2', topics, blueprints, mockExams);
  }
  if (exam.kind === 'module_checkpoint' && blueprint?.scopeTopicIds?.length === 1) {
    return parseExamScopeParam(`topic:${blueprint.scopeTopicIds[0]}`, topics, blueprints, mockExams);
  }
  return null;
};

export interface BuildExamPreviewParams {
  exam: MockExam;
  blueprint?: AssessmentBlueprint;
  allSubjectQuestions: readonly Question[];
  allPracticeQuestions: readonly Question[];
  topics: readonly Topic[];
  questionTypes: readonly QuestionType[];
  blueprints: readonly AssessmentBlueprint[];
  mockExams: readonly MockExam[];
  attempts: readonly UserAttempt[];
  readLessonsSet: ReadonlySet<string>;
  grade: GradeCode;
  subject: SubjectCode;
  isPremium: boolean;
}

/**
 * Tổng hợp cấu trúc phân cấp độ khó và cây Chương -> Dạng bài của một đề thi
 * (tuyệt đối không xuất nội dung câu hỏi thật để bảo toàn tính khách quan khi bấm giờ thi).
 */
export const buildExamPreviewSummary = ({
  exam,
  blueprint,
  allSubjectQuestions,
  allPracticeQuestions,
  topics,
  questionTypes,
  blueprints,
  mockExams,
  attempts,
  readLessonsSet,
  grade,
  subject,
  isPremium,
}: BuildExamPreviewParams): ExamPreviewSummary => {
  const questionById = new Map(allSubjectQuestions.map(q => [q.id, q]));
  const previewMetaById = new Map((exam.previewQuestionSummaries ?? []).map(meta => [meta.id, meta]));
  const topicById = new Map(topics.map(t => [t.id, t]));
  const questionTypeById = new Map(questionTypes.map(qt => [qt.id, qt]));

  const examQuestions = exam.questionIds
    .map(id => {
      const fullQuestion = questionById.get(id);
      if (fullQuestion) return fullQuestion;
      const meta = previewMetaById.get(id);
      if (!meta) return undefined;
      return {
        id: meta.id,
        subjectId: exam.subjectId,
        topicId: meta.topicId,
        questionTypeId: meta.questionTypeId,
        responseType: meta.responseType,
        cognitiveLevel: meta.cognitiveLevel,
        difficulty: meta.difficulty ?? 'medium',
        points: meta.points,
        competency: meta.competency,
        content: '',
        correctAnswer: '',
        sourceType: 'official_exam',
      } satisfies Question;
    })
    .filter((q): q is Question => Boolean(q));

  const sections = buildExamSections(examQuestions, blueprint);
  const pointMap = buildQuestionPointMap(sections);
  const hasMultipleSections = sections.length > 1;

  const sectionLabelByQuestionId = new Map<string, string>();
  const sectionOrder: string[] = [];
  for (const section of sections) {
    const label = shortenSectionLabel(section.title);
    if (!sectionOrder.includes(label)) sectionOrder.push(label);
    for (const entry of section.entries) {
      sectionLabelByQuestionId.set(entry.question.id, label);
    }
  }

  const tierTotals: Record<ExamDifficultyTierKey, { count: number; points: number }> = {
    easy: { count: 0, points: 0 },
    medium: { count: 0, points: 0 },
    hard: { count: 0, points: 0 },
  };

  interface MutableTypeStats {
    typeId: string;
    topicId: string;
    count: number;
    points: number;
    difficultyCounts: Record<ExamDifficultyTierKey, number>;
    sectionMap: Map<string, number>;
  }

  const topicBuckets = new Map<
    string,
    {
      topicId: string;
      topicName: string;
      orderIndex: number;
      tier: number;
      questionCount: number;
      estimatedPoints: number;
      typeMap: Map<string, MutableTypeStats>;
    }
  >();

  let totalPoints = 0;

  for (const question of examQuestions) {
    const pts = pointMap.get(question.id) ?? question.points ?? 1;
    const diffTier = normalizeDifficultyTier(question);
    const secLabel = sectionLabelByQuestionId.get(question.id) ?? 'Đề thi';

    totalPoints += pts;
    tierTotals[diffTier].count += 1;
    tierTotals[diffTier].points += pts;

    const qt = questionTypeById.get(question.questionTypeId);
    const resolvedTopicId = qt?.topicId || question.topicId || 'unclassified';
    const topic = topicById.get(resolvedTopicId);

    let tBucket = topicBuckets.get(resolvedTopicId);
    if (!tBucket) {
      tBucket = {
        topicId: resolvedTopicId,
        topicName: topic?.name ?? resolvedTopicId,
        orderIndex: topic?.orderIndex ?? Number.MAX_SAFE_INTEGER,
        tier: topic?.tier ?? 1,
        questionCount: 0,
        estimatedPoints: 0,
        typeMap: new Map(),
      };
      topicBuckets.set(resolvedTopicId, tBucket);
    }

    tBucket.questionCount += 1;
    tBucket.estimatedPoints += pts;

    let typeBucket = tBucket.typeMap.get(question.questionTypeId);
    if (!typeBucket) {
      typeBucket = {
        typeId: question.questionTypeId,
        topicId: resolvedTopicId,
        count: 0,
        points: 0,
        difficultyCounts: { easy: 0, medium: 0, hard: 0 },
        sectionMap: new Map(),
      };
      tBucket.typeMap.set(question.questionTypeId, typeBucket);
    }

    typeBucket.count += 1;
    typeBucket.points += pts;
    typeBucket.difficultyCounts[diffTier] += 1;
    typeBucket.sectionMap.set(secLabel, (typeBucket.sectionMap.get(secLabel) ?? 0) + 1);
  }

  // Nhóm trước các câu luyện tập & lần làm bài theo questionTypeId để tránh lọc lặp nhiều lần
  const practiceCountByType = new Map<string, number>();
  for (const q of allPracticeQuestions) {
    practiceCountByType.set(q.questionTypeId, (practiceCountByType.get(q.questionTypeId) ?? 0) + 1);
  }

  const attemptsByType = new Map<string, UserAttempt[]>();
  for (const att of attempts) {
    const list = attemptsByType.get(att.questionTypeId) ?? [];
    list.push(att);
    attemptsByType.set(att.questionTypeId, list);
  }

  let questionTypeCount = 0;
  let readyQuestionTypeCount = 0;

  const topicGroups: ExamPreviewTopicGroup[] = [...topicBuckets.values()]
    .sort((a, b) => a.orderIndex - b.orderIndex || a.topicName.localeCompare(b.topicName))
    .map(tBucket => {
      const items: ExamPreviewQuestionTypeItem[] = [...tBucket.typeMap.values()]
        .map(typeBucket => {
          const qt = questionTypeById.get(typeBucket.typeId);
          const practicePoolCount = practiceCountByType.get(typeBucket.typeId) ?? 0;
          const typeAttempts = attemptsByType.get(typeBucket.typeId) ?? [];
          const isRead = readLessonsSet.has(typeBucket.typeId);
          const coreStatus = evaluateCoreFoundation(typeAttempts, practicePoolCount, isRead);
          const isLocked =
            isQuestionTypePremiumLocked(typeBucket.typeId, tBucket.tier, subject, grade) && !isPremium;

          questionTypeCount += 1;
          if (coreStatus.hasCoreFoundation) {
            readyQuestionTypeCount += 1;
          }

          const sectionBreakdown: ExamSectionSplitBadge[] = hasMultipleSections
            ? sectionOrder
                .map(label => ({
                  sectionLabel: label,
                  count: typeBucket.sectionMap.get(label) ?? 0,
                }))
                .filter(entry => entry.count > 0)
            : [];

          return {
            typeId: typeBucket.typeId,
            name: qt?.name ?? typeBucket.typeId,
            difficulty: qt?.difficulty ?? 'medium',
            questionCount: typeBucket.count,
            estimatedPoints: roundScore(typeBucket.points),
            difficultyCounts: typeBucket.difficultyCounts,
            sectionBreakdown,
            coreStatus,
            practicePoolCount,
            isTheoryRead: isRead,
            isLocked,
          };
        })
        // Dạng chiếm nhiều điểm / nhiều câu nhất trong chương hiện lên đầu để học sinh ưu tiên ôn
        .sort((a, b) => b.estimatedPoints - a.estimatedPoints || b.questionCount - a.questionCount);

      return {
        topicId: tBucket.topicId,
        topicName: tBucket.topicName,
        orderIndex: tBucket.orderIndex,
        questionCount: tBucket.questionCount,
        estimatedPoints: roundScore(tBucket.estimatedPoints),
        questionTypes: items,
      };
    });

  const totalQuestions = examQuestions.length;
  const safeTotalPoints = totalPoints > 0 ? roundScore(totalPoints) : 10;

  const difficultyTiers: ExamDifficultyTierSummary[] = DIFFICULTY_TIER_META.map(meta => {
    const stat = tierTotals[meta.key];
    return {
      key: meta.key,
      label: meta.label,
      targetScoreHint: meta.targetScoreHint,
      count: stat.count,
      points: roundScore(stat.points),
      percentOfQuestions: totalQuestions > 0 ? Math.round((stat.count / totalQuestions) * 100) : 0,
      percentOfPoints: safeTotalPoints > 0 ? Math.round((stat.points / safeTotalPoints) * 100) : 0,
    };
  });

  return {
    examId: exam.id,
    examTitle: formatExamSummaryTitle(exam),
    formCode: exam.formCode || '',
    duration: exam.duration,
    totalQuestions,
    totalPoints: safeTotalPoints,
    topicCount: topicGroups.length,
    questionTypeCount,
    readyQuestionTypeCount,
    difficultyTiers,
    topicGroups,
    quickScanScope: resolveQuickScanScopeForExam(exam, blueprint, topics, blueprints, mockExams),
  };
};
