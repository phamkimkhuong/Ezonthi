import type { ModuleManifest } from '@/data/schema';

export const g12EnglishModule3Manifest: ModuleManifest = {
  id: 'eng12-m3',
  courseId: 'grade12:english',
  title: 'Unit 3: Green living',
  slug: 'unit-3-green-living',
  orderIndex: 3,
  scope: 'core',
  topicIds: ['eng12-t03'],
  lessonIds: [
    'eng12-gs-l7',
    'eng12-gs-l8',
    'eng12-gs-l9'
  ],
  prerequisiteModuleIds: ['eng12-m1', 'eng12-m2'],
  reviewStatus: 'source_checked'
};
