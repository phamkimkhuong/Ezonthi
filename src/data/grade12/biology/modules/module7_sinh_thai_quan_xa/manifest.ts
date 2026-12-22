import type { ModuleManifest } from '@/data/schema';

export const g12BiologyModule7Manifest: ModuleManifest = {
  id: 'bio12-m7',
  courseId: 'grade12:biology',
  title: 'Chương VII: Sinh thái học quần xã & hệ sinh thái',
  slug: 'chuong-7-sinh-thai-quan-xa',
  orderIndex: 7,
  scope: 'core',
  topicIds: ['bio12-t07'],
  lessonIds: [
    'bio12-kntt-l20',
    'bio12-kntt-l21',
    'bio12-kntt-l22'
  ],
  prerequisiteModuleIds: ['bio12-m1', 'bio12-m2', 'bio12-m3', 'bio12-m4', 'bio12-m5', 'bio12-m6'],
  reviewStatus: 'source_checked'
};
