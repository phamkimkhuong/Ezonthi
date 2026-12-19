import type { LearningOutcome, LearningMisconception } from '@/types';

export const g12ChemistryModule4Outcomes: LearningOutcome[] = [
  {
    id: 'out-chem12-m4-01',
    topicId: 'chem12-t04',
    title: 'Đại cương về polymer',
    description: 'Phân biệt đúng trùng hợp với trùng ngưng, xác định mạch polymer và tính hệ số trùng hợp trung bình.',
    scope: 'core',
    orderIndex: 1,
    questionTypeIds: ['chem12-qt09'],
    prerequisiteOutcomeIds: [],
    misconceptionIds: ['misc-chem12-m4-01'],
    evidenceTypes: ['recognition', 'representation', 'calculation'],
    estimatedMinutes: 40,
    isCritical: true
  },
  {
    id: 'out-chem12-m4-02',
    topicId: 'chem12-t04',
    title: 'Vật liệu polymer',
    description: 'Phân loại chính xác vật liệu polymer phổ biến, gọi đúng monomer tương ứng và giải bài toán sản xuất nhựa.',
    scope: 'core',
    orderIndex: 2,
    questionTypeIds: ['chem12-qt10'],
    prerequisiteOutcomeIds: ['out-chem12-m4-01'],
    misconceptionIds: ['misc-chem12-m4-02'],
    evidenceTypes: ['recognition', 'application', 'calculation'],
    estimatedMinutes: 40,
    isCritical: true
  }
];

export const g12ChemistryModule4Misconceptions: LearningMisconception[] = [
  {
    id: 'misc-chem12-m4-01',
    outcomeId: 'out-chem12-m4-01',
    statement: 'Nylon-6,6 được điều chế bằng phản ứng trùng hợp từ hai monomer.',
    correction: 'Nylon-6,6 được điều chế bằng phản ứng **trùng ngưng** (tách $\\text{H}_2\\text{O}$) giữa adipic acid và hexamethylenediamine, không phải trùng hợp.',
    severity: 'critical'
  },
  {
    id: 'misc-chem12-m4-02',
    outcomeId: 'out-chem12-m4-02',
    statement: 'Tơ visco và tơ cellulose acetate thuộc loại tơ tổng hợp.',
    correction: 'Tơ visco và tơ cellulose acetate được chế biến hóa học từ cellulose thiên nhiên nên thuộc loại **tơ bán tổng hợp (tơ nhân tạo)**, không phải tơ tổng hợp.',
    severity: 'critical'
  }
];
