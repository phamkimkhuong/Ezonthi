import type { AssessmentBlueprint, MockExam, Question } from '@/types';
import type { CourseSolution } from '@/data/schema';

interface ExamSpec {
  key: string;
  title: string;
  kind: 'midterm' | 'final';
  semester: 1 | 2;
  scopeTopicIds: string[];
  pool: number[];
}

const range = (start: number, end: number) =>
  Array.from({ length: end - start + 1 }, (_, index) => index + start);

const specs: ExamSpec[] = [
  { key: 'mid1', title: 'Giữa học kỳ I', kind: 'midterm', semester: 1, scopeTopicIds: ['bio11-t01'], pool: range(1, 12) },
  { key: 'final1', title: 'Cuối học kỳ I', kind: 'final', semester: 1, scopeTopicIds: ['bio11-t01', 'bio11-t02'], pool: range(1, 29) },
  { key: 'mid2', title: 'Giữa học kỳ II', kind: 'midterm', semester: 2, scopeTopicIds: ['bio11-t03'], pool: range(30, 38) },
  { key: 'final2', title: 'Cuối học kỳ II', kind: 'final', semester: 2, scopeTopicIds: ['bio11-t03', 'bio11-t04', 'bio11-t05'], pool: range(30, 52) }
];

const outcomeId = (number: number) => `out-bio11-${String(number).padStart(2, '0')}`;

const sections: AssessmentBlueprint['sections'] = [
  { id: 'mcq', title: 'Phần I. Trắc nghiệm nhiều lựa chọn', itemCount: 20, points: 5, responseType: 'multiple_choice' },
  { id: 'tf', title: 'Phần II. Trắc nghiệm Đúng/Sai', itemCount: 2, points: 2, responseType: 'true_false_cluster' },
  { id: 'short', title: 'Phần III. Trả lời ngắn', itemCount: 2, points: 3, responseType: 'short_answer' }
];

export const g11BiologyAssessmentBlueprints: AssessmentBlueprint[] = specs.map(spec => ({
  id: `bio11-blueprint-${spec.key}-v1`,
  subjectId: 'biology',
  title: `Ma trận ${spec.title} – Sinh học 11`,
  kind: spec.kind,
  focus: 'mixed',
  semester: spec.semester,
  duration: 45,
  totalPoints: 10,
  scopeTopicIds: spec.scopeTopicIds,
  outcomeIds: spec.pool.map(outcomeId),
  competencyWeights: { biological_cognition: 0.4, biological_inquiry: 0.3, biological_application: 0.3 },
  difficultyWeights: { easy: 0.25, medium: 0.5, hard: 0.25 },
  sections
}));

// Đề học kỳ hệ thống đã được dọn; chỉ giữ ma trận đề để phục vụ bộ lọc phạm vi ở Lộ trình học.
export const g11BiologyAssessmentExams: MockExam[] = [];
export const g11BiologyAssessmentQuestions: Question[] = [];
export const g11BiologyAssessmentSolutions: CourseSolution[] = [];
