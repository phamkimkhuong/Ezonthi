import type { ModuleManifest } from '@/data/schema';

export const g12EnglishModule5Manifest: ModuleManifest = {
  id: 'eng12-m5',
  courseId: 'grade12:english',
  title: 'Unit 5: The world of work',
  slug: 'unit-5-the-world-of-work',
  orderIndex: 5,
  scope: 'core',
  topicIds: ['eng12-t05'],
  lessonIds: [
    'eng12-gs-l13',
    'eng12-gs-l14',
    'eng12-gs-l15'
  ],
  prerequisiteModuleIds: ['eng12-m1', 'eng12-m2', 'eng12-m3', 'eng12-m4'],
  reviewStatus: 'source_checked'
};
