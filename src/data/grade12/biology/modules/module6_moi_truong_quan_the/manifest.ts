import type { ModuleManifest } from '@/data/schema';

export const g12BiologyModule6Manifest: ModuleManifest = {
  id: 'bio12-m6',
  courseId: 'grade12:biology',
  title: 'Chương VI: Môi trường & sinh thái học quần thể',
  slug: 'chuong-6-moi-truong-sinh-thai-quan-the',
  orderIndex: 6,
  scope: 'core',
  topicIds: ['bio12-t06'],
  lessonIds: [
    'bio12-kntt-l18',
    'bio12-kntt-l19'
  ],
  prerequisiteModuleIds: ['bio12-m1', 'bio12-m2', 'bio12-m3', 'bio12-m4', 'bio12-m5'],
  reviewStatus: 'source_checked'
};
