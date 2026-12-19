import type { ModuleManifest } from '@/data/schema';

export const g12ChemistryModule4Manifest: ModuleManifest = {
  id: 'chem12-m4',
  courseId: 'grade12:chemistry',
  title: 'Chương IV: Polymer',
  slug: 'polymer',
  orderIndex: 4,
  scope: 'core',
  topicIds: ['chem12-t04'],
  lessonIds: [
    'chem12-kntt-l9',
    'chem12-kntt-l10'
  ],
  prerequisiteModuleIds: ['chem12-m1', 'chem12-m2', 'chem12-m3'],
  reviewStatus: 'source_checked'
};
