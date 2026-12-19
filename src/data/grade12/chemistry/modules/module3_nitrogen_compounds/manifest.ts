import type { ModuleManifest } from '@/data/schema';

export const g12ChemistryModule3Manifest: ModuleManifest = {
  id: 'chem12-m3',
  courseId: 'grade12:chemistry',
  title: 'Chương III: Hợp chất chứa nitrogen',
  slug: 'hop-chat-chua-nitrogen',
  orderIndex: 3,
  scope: 'core',
  topicIds: ['chem12-t03'],
  lessonIds: [
    'chem12-kntt-l6',
    'chem12-kntt-l7',
    'chem12-kntt-l8'
  ],
  prerequisiteModuleIds: ['chem12-m1', 'chem12-m2'],
  reviewStatus: 'source_checked'
};
