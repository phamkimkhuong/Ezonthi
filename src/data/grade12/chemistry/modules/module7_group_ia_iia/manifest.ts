import type { ModuleManifest } from '@/data/schema';

export const g12ChemistryModule7Manifest: ModuleManifest = {
  id: 'chem12-m7',
  courseId: 'grade12:chemistry',
  title: 'Chương VII: Nguyên tố nhóm IA và nhóm IIA',
  slug: 'nguyen-to-nhom-ia-va-nhom-iia',
  orderIndex: 7,
  scope: 'core',
  topicIds: ['chem12-t07'],
  lessonIds: [
    'chem12-kntt-l18',
    'chem12-kntt-l19'
  ],
  prerequisiteModuleIds: ['chem12-m5', 'chem12-m6'],
  reviewStatus: 'source_checked'
};
