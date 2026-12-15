import type { AssessmentBlueprint } from '@/types';

export const provincialBlueprints: AssessmentBlueprint[] = [
  {
    id: 'chem10-blueprint-bac-ninh-2025-ck1',
    subjectId: 'chemistry',
    title: 'Đề kiểm tra Cuối học kỳ I – Sở GD&ĐT Bắc Ninh (2025–2026)',
    kind: 'final',
    focus: 'mixed',
    semester: 1,
    duration: 45,
    totalPoints: 10,
    scopeTopicIds: ['chem10-t0', 'chem10-t1', 'chem10-t2', 'chem10-t3'],
    topicWeights: {
      'chem10-t0': 0.025,
      'chem10-t1': 0.275,
      'chem10-t2': 0.30,
      'chem10-t3': 0.40
    },
    outcomeIds: [
      'chem10-atom-particles',
      'chem10-atom-symbol',
      'chem10-atom-isotope',
      'chem10-atom-orbital',
      'chem10-atom-configuration',
      'chem10-periodic-structure',
      'chem10-periodic-position',
      'chem10-periodic-character',
      'chem10-periodic-compounds',
      'chem10-bond-octet-ion',
      'chem10-bond-ionic',
      'chem10-bond-covalent'
    ],
    competencyWeights: {
      chemical_cognition: 0.65,
      chemical_inquiry: 0.05,
      chemical_application: 0.30
    },
    difficultyWeights: {
      easy: 0.275,
      medium: 0.65,
      hard: 0.075
    },
    sections: [
      { id: 'mcq', title: 'Phần I.1. Trắc nghiệm nhiều lựa chọn', itemCount: 18, points: 4.5, responseType: 'multiple_choice' },
      { id: 'tf', title: 'Phần I.2. Trắc nghiệm Đúng/Sai', itemCount: 2, points: 2, responseType: 'true_false_cluster' },
      { id: 'short', title: 'Phần I.3. Trắc nghiệm trả lời ngắn', itemCount: 2, points: 0.5, responseType: 'short_answer' },
      { id: 'essay', title: 'Phần II. Tự luận', itemCount: 3, points: 3, responseType: 'constructed_response' }
    ]
  }
];
