import type { AssessmentBlueprint } from '@/types';

export const physicsProvincialBlueprints: AssessmentBlueprint[] = [
  {
    id: 'phy10-blueprint-hau-loc-1-2025-ck1',
    subjectId: 'physics',
    title: 'Đề kiểm tra Cuối học kỳ I – THPT Hậu Lộc I, Thanh Hóa (2025–2026)',
    kind: 'final',
    focus: 'mixed',
    semester: 1,
    duration: 45,
    totalPoints: 10,
    scopeTopicIds: ['phy10-t1', 'phy10-t2'],
    topicWeights: {
      'phy10-t1': 0.7,
      'phy10-t2': 0.3
    },
    outcomeIds: [
      'PHY10-M1-O02',
      'PHY10-M1-O03',
      'PHY10-M1-O04',
      'PHY10-M1-O06',
      'PHY10-M1-O07',
      'PHY10-M1-O08',
      'PHY10-M1-O09',
      'PHY10-M1-O10',
      'PHY10-M2-O01',
      'PHY10-M2-O03',
      'PHY10-M2-O04',
      'PHY10-M2-O06',
      'PHY10-M2-O08'
    ],
    competencyWeights: {
      physical_cognition: 0.375,
      physical_application: 0.625
    },
    difficultyWeights: {
      easy: 0.57,
      medium: 0.36,
      hard: 0.07
    },
    sections: [
      { id: 'mcq', title: 'Phần I. Trắc nghiệm nhiều lựa chọn', itemCount: 18, points: 4.5, responseType: 'multiple_choice' },
      { id: 'tf', title: 'Phần II. Trắc nghiệm Đúng/Sai', itemCount: 4, points: 4, responseType: 'true_false_cluster' },
      { id: 'short', title: 'Phần III. Trắc nghiệm trả lời ngắn', itemCount: 6, points: 1.5, responseType: 'short_answer' }
    ]
  }
];
