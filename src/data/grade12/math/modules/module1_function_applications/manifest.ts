import type { ModuleManifest } from '@/data/schema';

export const g12MathModule1Manifest: ModuleManifest = {
  id: 'math12-m1',
  courseId: 'grade12:math',
  title: 'Chương I: Ứng dụng đạo hàm để khảo sát và vẽ đồ thị hàm số',
  slug: 'ung-dung-dao-ham-khao-sat-do-thi',
  orderIndex: 1,
  scope: 'core',
  topicIds: ['math12-t01'],
  lessonIds: [
    'math12-kntt-l1',
    'math12-kntt-l2',
    'math12-kntt-l3',
    'math12-kntt-l4',
    'math12-kntt-l5'
  ],
  prerequisiteModuleIds: [],
  reviewStatus: 'source_checked'
};
