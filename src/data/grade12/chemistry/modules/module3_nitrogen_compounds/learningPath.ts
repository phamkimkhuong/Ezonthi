import type { LearningOutcome, LearningMisconception } from '@/types';

export const g12ChemistryModule3Outcomes: LearningOutcome[] = [
  {
    id: 'out-chem12-m3-01',
    topicId: 'chem12-t03',
    title: 'Amine',
    description: 'Xác định bậc và tên gọi amine, so sánh tính base (aniline vs alkylamine) và tính toán phản ứng trung hòa với acid.',
    scope: 'core',
    orderIndex: 1,
    questionTypeIds: ['chem12-qt06'],
    prerequisiteOutcomeIds: [],
    misconceptionIds: ['misc-chem12-m3-01'],
    evidenceTypes: ['recognition', 'explanation', 'calculation'],
    estimatedMinutes: 45,
    isCritical: true
  },
  {
    id: 'out-chem12-m3-02',
    topicId: 'chem12-t03',
    title: 'Amino acid và peptide',
    description: 'Dự đoán hướng di chuyển điện di, màu quỳ tím, phản ứng biuret và tính khối lượng muối khi thủy phân peptide.',
    scope: 'core',
    orderIndex: 2,
    questionTypeIds: ['chem12-qt07'],
    prerequisiteOutcomeIds: ['out-chem12-m3-01'],
    misconceptionIds: ['misc-chem12-m3-02'],
    evidenceTypes: ['recognition', 'representation', 'calculation'],
    estimatedMinutes: 50,
    isCritical: true
  },
  {
    id: 'out-chem12-m3-03',
    topicId: 'chem12-t03',
    title: 'Protein và enzyme',
    description: 'Giải thích hiện tượng đông tụ protein trong thực tế, nhận biết phản ứng màu và tính đặc hiệu của enzyme.',
    scope: 'core',
    orderIndex: 3,
    questionTypeIds: ['chem12-qt08'],
    prerequisiteOutcomeIds: ['out-chem12-m3-02'],
    misconceptionIds: ['misc-chem12-m3-03'],
    evidenceTypes: ['recognition', 'explanation', 'application'],
    estimatedMinutes: 35,
    isCritical: true
  }
];

export const g12ChemistryModule3Misconceptions: LearningMisconception[] = [
  {
    id: 'misc-chem12-m3-01',
    outcomeId: 'out-chem12-m3-01',
    statement: 'Bậc của amine bằng bậc của nguyên tử carbon liên kết trực tiếp với nitrogen.',
    correction: 'Bậc của amine bằng số gốc hydrocarbon liên kết trực tiếp với nguyên tử N (ví dụ $\\text{CH}_3\\text{NHCH}_3$ là amine bậc hai, còn $(\\text{CH}_3)_3\\text{C}-\\text{NH}_2$ là amine bậc một).',
    severity: 'critical'
  },
  {
    id: 'misc-chem12-m3-02',
    outcomeId: 'out-chem12-m3-02',
    statement: 'Mọi peptide kể cả dipeptide đều cho phản ứng màu biuret với $\\text{Cu(OH)}_2$.',
    correction: 'Phản ứng màu biuret (tạo màu tím) đòi hỏi ít nhất **2 liên kết peptide** trở lên, tức phải từ **tripeptide** trở lên; dipeptide chỉ có 1 liên kết peptide nên KHÔNG phản ứng.',
    severity: 'critical'
  },
  {
    id: 'misc-chem12-m3-03',
    outcomeId: 'out-chem12-m3-03',
    statement: 'Đun nóng đến $100^\\circ\\text{C}$ sẽ làm enzyme hoạt động mạnh nhất giống xúc tác vô cơ.',
    correction: 'Hầu hết enzyme có bản chất là protein nên ở nhiệt độ quá cao (thường trên $60$–$70^\\circ\\text{C}$) sẽ bị biến tính, đông tụ và mất hoàn toàn hoạt tính xúc tác.',
    severity: 'critical'
  }
];
