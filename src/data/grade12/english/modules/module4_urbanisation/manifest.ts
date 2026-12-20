import type { ModuleManifest } from '@/data/schema';

export const g12EnglishModule4Manifest: ModuleManifest = {
  id: 'eng12-m4',
  courseId: 'grade12:english',
  title: 'Unit 4: Urbanisation',
  slug: 'unit-4-urbanisation',
  orderIndex: 4,
  scope: 'core',
  topicIds: ['eng12-t04'],
  lessonIds: [
    'eng12-gs-l10',
    'eng12-gs-l11',
    'eng12-gs-l12'
  ],
  prerequisiteModuleIds: ['eng12-m1', 'eng12-m2', 'eng12-m3'],
  reviewStatus: 'source_checked'
};
