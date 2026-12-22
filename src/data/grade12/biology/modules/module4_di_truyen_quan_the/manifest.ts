import type { ModuleManifest } from '@/data/schema';

export const g12BiologyModule4Manifest: ModuleManifest = {
  id: 'bio12-m4',
  courseId: 'grade12:biology',
  title: 'Chương IV: Di truyền quần thể',
  slug: 'chuong-4-di-truyen-quan-the',
  orderIndex: 4,
  scope: 'core',
  topicIds: ['bio12-t04'],
  lessonIds: [
    'bio12-kntt-l14'
  ],
  prerequisiteModuleIds: ['bio12-m1', 'bio12-m2', 'bio12-m3'],
  reviewStatus: 'source_checked'
};
