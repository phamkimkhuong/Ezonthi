import type { ModuleManifest } from '@/data/schema';

export const g12BiologyModule1Manifest: ModuleManifest = {
  id: 'bio12-m1',
  courseId: 'grade12:biology',
  title: 'Chương I: Di truyền phân tử',
  slug: 'chuong-1-di-truyen-phan-tu',
  orderIndex: 1,
  scope: 'core',
  topicIds: ['bio12-t01'],
  lessonIds: [
    'bio12-kntt-l1',
    'bio12-kntt-l2',
    'bio12-kntt-l3',
    'bio12-kntt-l4',
    'bio12-kntt-l5'
  ],
  prerequisiteModuleIds: [],
  reviewStatus: 'source_checked'
};
