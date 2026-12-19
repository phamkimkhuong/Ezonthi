import type { LearningOutcome, LearningMisconception } from '@/types';

export const g12ChemistryModule5Outcomes: LearningOutcome[] = [
  {
    id: 'out-chem12-m5-01',
    topicId: 'chem12-t05',
    title: 'Thế điện cực và nguồn điện hoá học',
    description: 'So sánh tính oxi hoá/khử từ bảng $E^\\circ$, dự đoán chiều phản ứng theo quy tắc alpha và tính $E^\\circ_{\\text{pin}}$ của pin Galvani.',
    scope: 'core',
    orderIndex: 1,
    questionTypeIds: ['chem12-qt11'],
    prerequisiteOutcomeIds: [],
    misconceptionIds: ['misc-chem12-m5-01'],
    evidenceTypes: ['recognition', 'representation', 'calculation'],
    estimatedMinutes: 50,
    isCritical: true
  },
  {
    id: 'out-chem12-m5-02',
    topicId: 'chem12-t05',
    title: 'Điện phân',
    description: 'Viết đúng bán phản ứng tại điện cực khi điện phân và tính khối lượng kim loại/thể tích khí theo công thức Faraday.',
    scope: 'core',
    orderIndex: 2,
    questionTypeIds: ['chem12-qt12'],
    prerequisiteOutcomeIds: ['out-chem12-m5-01'],
    misconceptionIds: ['misc-chem12-m5-02'],
    evidenceTypes: ['recognition', 'representation', 'calculation'],
    estimatedMinutes: 55,
    isCritical: true
  }
];

export const g12ChemistryModule5Misconceptions: LearningMisconception[] = [
  {
    id: 'misc-chem12-m5-01',
    outcomeId: 'out-chem12-m5-01',
    statement: 'Khi nhân hệ số cân bằng phương trình pin lên 2 lần thì phải nhân đôi giá trị thế điện cực chuẩn $E^\\circ$.',
    correction: 'Thế điện cực chuẩn $E^\\circ$ là đại lượng cường độ, KHÔNG phụ thuộc vào hệ số cân bằng phương trình hay lượng chất.',
    severity: 'critical'
  },
  {
    id: 'misc-chem12-m5-02',
    outcomeId: 'out-chem12-m5-02',
    statement: 'Trong bình điện phân, cathode luôn mang dấu dương (+) giống như trong pin Galvani.',
    correction: 'Ngược với pin Galvani, trong bình điện phân: **anode là cực dương (+)** (nơi oxi hoá), **cathode là cực âm (−)** (nơi khử).',
    severity: 'critical'
  }
];
