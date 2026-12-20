import type { ModuleManifest } from '@/data/schema';

export const g12EnglishModule2Manifest: ModuleManifest = {
  id: 'eng12-m2',
  courseId: 'grade12:english',
  title: 'Unit 2: A multicultural world',
  slug: 'unit-2-a-multicultural-world',
  orderIndex: 2,
  scope: 'core',
  topicIds: ['eng12-t02'],
  lessonIds: [
    'eng12-gs-l4',
    'eng12-gs-l5',
    'eng12-gs-l6'
  ],
  prerequisiteModuleIds: ['eng12-m1'],
  reviewStatus: 'source_checked'
};
