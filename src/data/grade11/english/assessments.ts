import type { AssessmentBlueprint, MockExam, Question, Solution } from '@/types';

const topics = (units: number[]) => units.map(unit => `eng11-topic-u${unit}`);
const outcomes = (units: number[]) => units.flatMap(unit =>
  ['pronunciation', 'vocabulary', 'grammar', 'reading', 'writing', 'communication']
    .map(kind => `eng11-out-u${unit}-${kind}`)
);
const sections = [
  { id: 'language', title: 'Language and Communication', itemCount: 24, points: 6, responseType: 'multiple_choice' as const },
  { id: 'reading', title: 'Reading', itemCount: 8, points: 2, responseType: 'multiple_choice' as const },
  { id: 'writing', title: 'Indirect Writing', itemCount: 8, points: 2, responseType: 'multiple_choice' as const }
];

export const g11EnglishAssessmentBlueprints: AssessmentBlueprint[] = [
  {
    id: 'eng11-bp-midterm1', subjectId: 'english',
    title: 'Blueprint giữa học kỳ I – Tiếng Anh 11 (Mã A/B)',
    kind: 'midterm', focus: 'mixed', difficultyBand: 'standard',
    targetScoreRange: { min: 0, max: 10 }, semester: 1, duration: 60,
    totalPoints: 10, scopeTopicIds: topics([1, 2, 3]), outcomeIds: outcomes([1, 2, 3]),
    competencyWeights: { english_language_knowledge: 0.6, english_reading: 0.2, english_writing: 0.2 },
    difficultyWeights: { easy: 0.35, medium: 0.4, hard: 0.25 }, sections
  },
  {
    id: 'eng11-bp-final1', subjectId: 'english',
    title: 'Blueprint cuối học kỳ I – Tiếng Anh 11 (Mã A/B)',
    kind: 'final', focus: 'mixed', difficultyBand: 'standard',
    targetScoreRange: { min: 0, max: 10 }, semester: 1, duration: 60,
    totalPoints: 10, scopeTopicIds: topics([1, 2, 3, 4, 5]), outcomeIds: outcomes([1, 2, 3, 4, 5]),
    competencyWeights: { english_language_knowledge: 0.6, english_reading: 0.2, english_writing: 0.2 },
    difficultyWeights: { easy: 0.35, medium: 0.4, hard: 0.25 }, sections
  },
  {
    id: 'eng11-bp-midterm2', subjectId: 'english',
    title: 'Blueprint giữa học kỳ II – Tiếng Anh 11 (Mã A/B)',
    kind: 'midterm', focus: 'mixed', difficultyBand: 'standard',
    targetScoreRange: { min: 0, max: 10 }, semester: 2, duration: 60,
    totalPoints: 10, scopeTopicIds: topics([6, 7, 8]), outcomeIds: outcomes([6, 7, 8]),
    competencyWeights: { english_language_knowledge: 0.6, english_reading: 0.2, english_writing: 0.2 },
    difficultyWeights: { easy: 0.35, medium: 0.4, hard: 0.25 }, sections
  },
  {
    id: 'eng11-bp-final2', subjectId: 'english',
    title: 'Blueprint cuối học kỳ II – Tiếng Anh 11 (Mã A/B)',
    kind: 'final', focus: 'mixed', difficultyBand: 'standard',
    targetScoreRange: { min: 0, max: 10 }, semester: 2, duration: 60,
    totalPoints: 10, scopeTopicIds: topics([6, 7, 8, 9, 10]), outcomeIds: outcomes([6, 7, 8, 9, 10]),
    competencyWeights: { english_language_knowledge: 0.6, english_reading: 0.2, english_writing: 0.2 },
    difficultyWeights: { easy: 0.35, medium: 0.4, hard: 0.25 }, sections
  }
];

// Đề học kỳ hệ thống đã được dọn; chỉ giữ ma trận đề để phục vụ bộ lọc phạm vi ở Lộ trình học.
export const g11EnglishAssessmentExams: MockExam[] = [];

// Đề tái sử dụng câu core đã được kiểm định; đáp án/lời giải lấy từ ngân hàng module.
export const g11EnglishAssessmentQuestions: Question[] = [];
export const g11EnglishAssessmentSolutions: Solution[] = [];

export const g11EnglishAssessmentPlan = {
  status: 'interim-core-bank' as const,
  currentVersions: ['2026.4', '2026.6'],
  currentExamCount: 0,
  currentItemModel: 'Các đề dùng lại câu core đã qua validator và lấy lời giải từ module.',
  targetVersion: '2027.1',
  targetIndependentQuestionCount: 320,
  releaseGates: [
    'Mỗi kỳ có đúng hai mã A/B, 40 câu và không trùng câu giữa hai mã.',
    'Mỗi đề giữ tỷ lệ 24 Language/Communication, 8 Reading và 8 Indirect Writing.',
    'Đáp án A/B/C/D cân bằng 10/10/10/10; độ khó 14 easy, 16 medium, 10 hard.',
    'Toàn bộ câu có lời giải độc lập, dẫn chứng đọc hiểu và qua biên tập chéo.'
  ]
} as const;
