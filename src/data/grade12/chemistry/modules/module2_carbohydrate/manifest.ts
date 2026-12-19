import type { ModuleManifest } from '@/data/schema';

export const g12ChemistryModule2Manifest: ModuleManifest = {
  id: 'chem12-m2',
  courseId: 'grade12:chemistry',
  title: 'Chương II: Carbohydrate',
  slug: 'carbohydrate',
  orderIndex: 2,
  scope: 'core',
  topicIds: ['chem12-t02'],
  lessonIds: [
    'chem12-kntt-l3',
    'chem12-kntt-l4',
    'chem12-kntt-l5'
  ],
  prerequisiteModuleIds: ['chem12-m1'],
  reviewStatus: 'source_checked'
};
