import type { ModuleManifest } from '@/data/schema';

export const g12BiologyModule3Manifest: ModuleManifest = {
  id: 'bio12-m3',
  courseId: 'grade12:biology',
  title: 'Chương III: Mở rộng học thuyết di truyền NST',
  slug: 'chuong-3-mo-rong-nst',
  orderIndex: 3,
  scope: 'core',
  topicIds: ['bio12-t03'],
  lessonIds: [
    'bio12-kntt-l12',
    'bio12-kntt-l13'
  ],
  prerequisiteModuleIds: ['bio12-m1', 'bio12-m2'],
  reviewStatus: 'source_checked'
};
