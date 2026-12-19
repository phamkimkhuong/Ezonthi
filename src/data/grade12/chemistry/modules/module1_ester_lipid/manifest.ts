import type { ModuleManifest } from '@/data/schema';

export const g12ChemistryModule1Manifest: ModuleManifest = {
  id: 'chem12-m1',
  courseId: 'grade12:chemistry',
  title: 'Chương I: Ester – Lipid',
  slug: 'ester-lipid',
  orderIndex: 1,
  scope: 'core',
  topicIds: ['chem12-t01'],
  lessonIds: [
    'chem12-kntt-l1',
    'chem12-kntt-l2'
  ],
  prerequisiteModuleIds: [],
  reviewStatus: 'source_checked'
};
