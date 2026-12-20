import type { ModuleManifest } from '@/data/schema';

export const g12EnglishModule6Manifest: ModuleManifest = {
  id: 'eng12-m6',
  courseId: 'grade12:english',
  title: 'Unit 6: Artificial intelligence',
  slug: 'unit-6-artificial-intelligence',
  orderIndex: 6,
  scope: 'core',
  topicIds: ['eng12-t06'],
  lessonIds: [
    'eng12-gs-l16',
    'eng12-gs-l17',
    'eng12-gs-l18'
  ],
  prerequisiteModuleIds: ['eng12-m1', 'eng12-m2', 'eng12-m3', 'eng12-m4', 'eng12-m5'],
  reviewStatus: 'source_checked'
};
