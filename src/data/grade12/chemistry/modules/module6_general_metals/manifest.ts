import type { ModuleManifest } from '@/data/schema';

export const g12ChemistryModule6Manifest: ModuleManifest = {
  id: 'chem12-m6',
  courseId: 'grade12:chemistry',
  title: 'Chương VI: Đại cương về kim loại',
  slug: 'dai-cuong-ve-kim-loai',
  orderIndex: 6,
  scope: 'core',
  topicIds: ['chem12-t06'],
  lessonIds: [
    'chem12-kntt-l13',
    'chem12-kntt-l14',
    'chem12-kntt-l15',
    'chem12-kntt-l16',
    'chem12-kntt-l17'
  ],
  prerequisiteModuleIds: ['chem12-m5'],
  reviewStatus: 'source_checked'
};
