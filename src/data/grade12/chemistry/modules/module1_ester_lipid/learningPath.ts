import type { LearningOutcome, LearningMisconception } from '@/types';

export const g12ChemistryModule1Outcomes: LearningOutcome[] = [
  {
    id: 'out-chem12-m1-01',
    topicId: 'chem12-t01',
    title: 'Ester – Lipid',
    description: 'Gọi tên đúng ester, viết phương trình thủy phân/xà phòng hoá và tính toán khối lượng chất béo, ester.',
    scope: 'core',
    orderIndex: 1,
    questionTypeIds: ['chem12-qt01'],
    prerequisiteOutcomeIds: [],
    misconceptionIds: ['misc-chem12-m1-01'],
    evidenceTypes: ['recognition', 'representation', 'calculation'],
    estimatedMinutes: 50,
    isCritical: true
  },
  {
    id: 'out-chem12-m1-02',
    topicId: 'chem12-t01',
    title: 'Xà phòng và chất giặt rửa',
    description: 'Giải thích cơ chế làm sạch vết dầu mỡ của xà phòng/chất giặt rửa và ưu – nhược điểm khi dùng trong nước cứng.',
    scope: 'core',
    orderIndex: 2,
    questionTypeIds: ['chem12-qt02'],
    prerequisiteOutcomeIds: ['out-chem12-m1-01'],
    misconceptionIds: ['misc-chem12-m1-02'],
    evidenceTypes: ['recognition', 'explanation', 'application'],
    estimatedMinutes: 40,
    isCritical: true
  }
];

export const g12ChemistryModule1Misconceptions: LearningMisconception[] = [
  {
    id: 'misc-chem12-m1-01',
    outcomeId: 'out-chem12-m1-01',
    statement: 'Khi thủy phân hoàn toàn chất béo luôn thu được muối acid béo và ethyl alcohol.',
    correction: 'Chất béo là triester của glycerol nên phản ứng thủy phân luôn tạo ra glycerol ($\\text{C}_3\\text{H}_5(\\text{OH})_3$), không phải ethyl alcohol.',
    severity: 'critical'
  },
  {
    id: 'misc-chem12-m1-02',
    outcomeId: 'out-chem12-m1-02',
    statement: 'Xà phòng tạo nhiều bọt và làm sạch rất hiệu quả trong nước cứng.',
    correction: 'Trong nước cứng chứa $\\text{Ca}^{2+}, \\text{Mg}^{2+}$, xà phòng tạo muối không tan (kết tủa) bám lên vải, làm giảm khả năng giặt rửa.',
    severity: 'critical'
  }
];
