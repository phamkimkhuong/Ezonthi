import type { ModuleManifest } from '@/data/schema';

export const g12BiologyModule5Manifest: ModuleManifest = {
  id: 'bio12-m5',
  courseId: 'grade12:biology',
  title: 'Chương V: Bằng chứng & các học thuyết tiến hóa',
  slug: 'chuong-5-tien-hoa',
  orderIndex: 5,
  scope: 'core',
  topicIds: ['bio12-t05'],
  lessonIds: [
    'bio12-kntt-l15',
    'bio12-kntt-l16',
    'bio12-kntt-l17'
  ],
  prerequisiteModuleIds: ['bio12-m1', 'bio12-m2', 'bio12-m3', 'bio12-m4'],
  reviewStatus: 'source_checked'
};
