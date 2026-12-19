import type { ModuleManifest } from '@/data/schema';

export const g12ChemistryModule5Manifest: ModuleManifest = {
  id: 'chem12-m5',
  courseId: 'grade12:chemistry',
  title: 'Chương V: Pin điện và điện phân',
  slug: 'pin-dien-va-dien-phan',
  orderIndex: 5,
  scope: 'core',
  topicIds: ['chem12-t05'],
  lessonIds: [
    'chem12-kntt-l11',
    'chem12-kntt-l12'
  ],
  prerequisiteModuleIds: ['chem12-m1', 'chem12-m2', 'chem12-m3', 'chem12-m4'],
  reviewStatus: 'source_checked'
};
