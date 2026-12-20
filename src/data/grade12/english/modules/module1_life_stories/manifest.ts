import type { ModuleManifest } from '@/data/schema';

export const g12EnglishModule1Manifest: ModuleManifest = {
  id: 'eng12-m1',
  courseId: 'grade12:english',
  title: 'Unit 1: Life stories we admire',
  slug: 'unit-1-life-stories-we-admire',
  orderIndex: 1,
  scope: 'core',
  topicIds: ['eng12-t01'],
  lessonIds: [
    'eng12-gs-l1',
    'eng12-gs-l2',
    'eng12-gs-l3'
  ],
  prerequisiteModuleIds: [],
  reviewStatus: 'source_checked'
};
