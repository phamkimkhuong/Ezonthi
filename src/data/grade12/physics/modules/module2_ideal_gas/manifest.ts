import type { ModuleManifest } from '@/data/schema';

export const g12PhysicsModule2Manifest: ModuleManifest = {
  id: 'phy12-m2',
  courseId: 'grade12:physics',
  title: 'Chương II: Khí lí tưởng',
  slug: 'khi-li-tuong',
  orderIndex: 2,
  scope: 'core',
  topicIds: ['phy12-t02'],
  lessonIds: [
    'phy12-kntt-l7',
    'phy12-kntt-l8',
    'phy12-kntt-l9',
    'phy12-kntt-l10',
    'phy12-kntt-l11'
  ],
  prerequisiteModuleIds: ['phy12-m1'],
  reviewStatus: 'source_checked'
};
