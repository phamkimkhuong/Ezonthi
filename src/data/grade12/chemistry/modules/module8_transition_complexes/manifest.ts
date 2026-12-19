import type { ModuleManifest } from '@/data/schema';

export const g12ChemistryModule8Manifest: ModuleManifest = {
  id: 'chem12-m8',
  courseId: 'grade12:chemistry',
  title: 'Chương VIII: Kim loại chuyển tiếp dãy thứ nhất và phức chất',
  slug: 'kim-loai-chuyen-tiep-va-phuc-chat',
  orderIndex: 8,
  scope: 'core',
  topicIds: ['chem12-t08'],
  lessonIds: [
    'chem12-kntt-l20',
    'chem12-kntt-l21',
    'chem12-kntt-l22'
  ],
  prerequisiteModuleIds: ['chem12-m6', 'chem12-m7'],
  reviewStatus: 'source_checked'
};
