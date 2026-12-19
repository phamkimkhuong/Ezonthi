import type { LearningOutcome, LearningMisconception } from '@/types';

export const g12PhysicsModule4Outcomes: LearningOutcome[] = [
  {
    id: 'out-phy12-m4-01',
    topicId: 'phy12-t04',
    title: 'Cấu trúc hạt nhân',
    description: 'Đọc kí hiệu ${}_Z^A X$, xác định số proton, neutron, nucleon, đồng vị, đơn vị amu và bán kính hạt nhân.',
    scope: 'core',
    orderIndex: 1,
    questionTypeIds: ['phy12-qt18'],
    prerequisiteOutcomeIds: [],
    misconceptionIds: ['misc-phy12-m4-01'],
    evidenceTypes: ['recognition', 'calculation', 'representation'],
    estimatedMinutes: 35,
    isCritical: true
  },
  {
    id: 'out-phy12-m4-02',
    topicId: 'phy12-t04',
    title: 'Phản ứng hạt nhân và năng lượng liên kết',
    description: 'Tính độ hụt khối, năng lượng liên kết, năng lượng liên kết riêng, cân bằng phương trình phản ứng và xác định tỏa/thu năng lượng.',
    scope: 'core',
    orderIndex: 2,
    questionTypeIds: ['phy12-qt19'],
    prerequisiteOutcomeIds: ['out-phy12-m4-01'],
    misconceptionIds: ['misc-phy12-m4-02'],
    evidenceTypes: ['calculation', 'explanation', 'application'],
    estimatedMinutes: 55,
    isCritical: true
  },
  {
    id: 'out-phy12-m4-03',
    topicId: 'phy12-t04',
    title: 'Hiện tượng phóng xạ',
    description: 'Phân biệt tia $\\alpha, \\beta^-, \\beta^+, \\gamma$, vận dụng định luật phóng xạ $N(t) = N_0 2^{-t/T}$, độ phóng xạ $H = \\lambda N$ và định tuổi cổ vật.',
    scope: 'core',
    orderIndex: 3,
    questionTypeIds: ['phy12-qt20'],
    prerequisiteOutcomeIds: ['out-phy12-m4-01', 'out-phy12-m4-02'],
    misconceptionIds: ['misc-phy12-m4-03'],
    evidenceTypes: ['recognition', 'calculation', 'application'],
    estimatedMinutes: 55,
    isCritical: true
  },
  {
    id: 'out-phy12-m4-04',
    topicId: 'phy12-t04',
    title: 'Công nghiệp hạt nhân',
    description: 'Phân biệt phản ứng phân hạch, nhiệt hạch, nêu nguyên lí nhà máy điện hạt nhân, ứng dụng y học và an toàn bức xạ.',
    scope: 'core',
    orderIndex: 4,
    questionTypeIds: ['phy12-qt21'],
    prerequisiteOutcomeIds: ['out-phy12-m4-02', 'out-phy12-m4-03'],
    misconceptionIds: ['misc-phy12-m4-04'],
    evidenceTypes: ['recognition', 'application', 'explanation'],
    estimatedMinutes: 40,
    isCritical: true
  }
];

export const g12PhysicsModule4Misconceptions: LearningMisconception[] = [
  {
    id: 'misc-phy12-m4-01',
    outcomeId: 'out-phy12-m4-01',
    statement: 'Trong kí hiệu hạt nhân ${}_Z^A X$, số khối $A$ chính là số neutron.',
    correction: 'Số khối $A = Z + N$ là tổng số nucleon; số neutron phải tính bằng $N = A - Z$.',
    severity: 'critical'
  },
  {
    id: 'misc-phy12-m4-02',
    outcomeId: 'out-phy12-m4-02',
    statement: 'Hạt nhân nào có năng lượng liên kết tổng $E_{\\text{lk}}$ lớn hơn thì luôn bền vững hơn.',
    correction: 'Độ bền vững hạt nhân được quyết định bởi năng lượng liên kết RIÊNG $\\varepsilon = E_{\\text{lk}} / A$, không phải $E_{\\text{lk}}$ tổng.',
    severity: 'critical'
  },
  {
    id: 'misc-phy12-m4-03',
    outcomeId: 'out-phy12-m4-03',
    statement: 'Sau $2$ chu kì bán rã $T$ thì toàn bộ lượng chất phóng xạ ban đầu phân rã hết.',
    correction: 'Sau mỗi chu kì $T$, số hạt giảm một nửa theo hàm mũ: sau $2T$ còn $N_0/4$ (phân rã $75\\%$), không bao giờ về $0$ tuyệt đối trong hữu hạn bước.',
    severity: 'critical'
  },
  {
    id: 'misc-phy12-m4-04',
    outcomeId: 'out-phy12-m4-04',
    statement: 'Năng lượng tỏa ra của nhà máy điện hạt nhân đến từ sự đốt cháy hóa học uranium trong oxy.',
    correction: 'Nhà máy điện hạt nhân khai thác năng lượng tỏa ra từ phản ứng phân hạch dây chuyền có kiểm soát của hạt nhân uranium ($^{235}\\text{U}$).',
    severity: 'normal'
  }
];
