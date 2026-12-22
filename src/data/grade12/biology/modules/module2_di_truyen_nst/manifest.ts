import type { ModuleManifest } from '@/data/schema';

export const g12BiologyModule2Manifest: ModuleManifest = {
  id: 'bio12-m2',
  courseId: 'grade12:biology',
  title: 'Chương II: Di truyền nhiễm sắc thể',
  slug: 'chuong-2-di-truyen-nst',
  orderIndex: 2,
  scope: 'core',
  topicIds: ['bio12-t02'],
  lessonIds: [
    'bio12-kntt-l6',
    'bio12-kntt-l7',
    'bio12-kntt-l8',
    'bio12-kntt-l9',
    'bio12-kntt-l10',
    'bio12-kntt-l11'
  ],
  prerequisiteModuleIds: ['bio12-m1'],
  reviewStatus: 'source_checked'
};
