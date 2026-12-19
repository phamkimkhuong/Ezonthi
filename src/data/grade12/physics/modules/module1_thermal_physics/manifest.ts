import type { ModuleManifest } from '@/data/schema';

export const g12PhysicsModule1Manifest: ModuleManifest = {
  id: 'phy12-m1',
  courseId: 'grade12:physics',
  title: 'Chương I: Vật lí nhiệt',
  slug: 'vat-li-nhiet',
  orderIndex: 1,
  scope: 'core',
  topicIds: ['phy12-t01'],
  lessonIds: [
    'phy12-kntt-l1',
    'phy12-kntt-l2',
    'phy12-kntt-l3',
    'phy12-kntt-l4',
    'phy12-kntt-l5',
    'phy12-kntt-l6'
  ],
  prerequisiteModuleIds: [],
  reviewStatus: 'source_checked'
};
