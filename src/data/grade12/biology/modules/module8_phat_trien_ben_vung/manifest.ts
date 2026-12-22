import type { ModuleManifest } from '@/data/schema';

export const g12BiologyModule8Manifest: ModuleManifest = {
  id: 'bio12-m8',
  courseId: 'grade12:biology',
  title: 'Chương VIII: Phục hồi, bảo tồn & phát triển bền vững',
  slug: 'chuong-8-bao-ton-phat-trien-ben-vung',
  orderIndex: 8,
  scope: 'core',
  topicIds: ['bio12-t08'],
  lessonIds: [
    'bio12-kntt-l23',
    'bio12-kntt-l24'
  ],
  prerequisiteModuleIds: ['bio12-m1', 'bio12-m2', 'bio12-m3', 'bio12-m4', 'bio12-m5', 'bio12-m6', 'bio12-m7'],
  reviewStatus: 'source_checked'
};
