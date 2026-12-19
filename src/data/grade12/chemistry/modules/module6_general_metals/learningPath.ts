import type { LearningOutcome, LearningMisconception } from '@/types';

export const g12ChemistryModule6Outcomes: LearningOutcome[] = [
  {
    id: 'out-chem12-m6-01',
    topicId: 'chem12-t06',
    title: 'Cấu tạo và liên kết kim loại',
    description: 'Giải thích vị trí kim loại trong bảng tuần hoàn, mô hình biển electron và các kiểu mạng tinh thể kim loại phổ biến.',
    scope: 'core',
    orderIndex: 1,
    questionTypeIds: ['chem12-qt13'],
    prerequisiteOutcomeIds: [],
    misconceptionIds: ['misc-chem12-m6-01'],
    evidenceTypes: ['recognition', 'explanation'],
    estimatedMinutes: 35,
    isCritical: true
  },
  {
    id: 'out-chem12-m6-02',
    topicId: 'chem12-t06',
    title: 'Tính chất vật lí và hoá học kim loại',
    description: 'Xếp đúng thứ tự độ dẫn điện, nhiệt độ nóng chảy, độ cứng; dự đoán sản phẩm và tính toán khối lượng khi kim loại phản ứng.',
    scope: 'core',
    orderIndex: 2,
    questionTypeIds: ['chem12-qt14'],
    prerequisiteOutcomeIds: ['out-chem12-m6-01'],
    misconceptionIds: ['misc-chem12-m6-02'],
    evidenceTypes: ['recognition', 'representation', 'calculation'],
    estimatedMinutes: 50,
    isCritical: true
  },
  {
    id: 'out-chem12-m6-03',
    topicId: 'chem12-t06',
    title: 'Kim loại tự nhiên và phương pháp tách',
    description: 'Gọi đúng thành phần quặng chính, chọn phương pháp tách phù hợp với từng kim loại và tính khối lượng quặng/kim loại.',
    scope: 'core',
    orderIndex: 3,
    questionTypeIds: ['chem12-qt15'],
    prerequisiteOutcomeIds: ['out-chem12-m6-02'],
    misconceptionIds: ['misc-chem12-m6-03'],
    evidenceTypes: ['recognition', 'representation', 'calculation'],
    estimatedMinutes: 45,
    isCritical: true
  },
  {
    id: 'out-chem12-m6-04',
    topicId: 'chem12-t06',
    title: 'Hợp kim',
    description: 'Giải thích vì sao hợp kim cứng hơn nhưng dẫn điện kém hơn kim loại gốc và nhận diện đúng gang, thép, inox, duralumin, đồng thau, đồng thanh.',
    scope: 'core',
    orderIndex: 4,
    questionTypeIds: ['chem12-qt16'],
    prerequisiteOutcomeIds: ['out-chem12-m6-03'],
    misconceptionIds: ['misc-chem12-m6-04'],
    evidenceTypes: ['recognition', 'explanation', 'application'],
    estimatedMinutes: 35,
    isCritical: true
  },
  {
    id: 'out-chem12-m6-05',
    topicId: 'chem12-t06',
    title: 'Sự ăn mòn kim loại',
    description: 'Xác định cặp điện cực nào bị ăn mòn điện hoá nhanh hơn và chọn biện pháp chống gỉ đúng cho vỏ tàu biển, tôn mạ kẽm, sắt tây.',
    scope: 'core',
    orderIndex: 5,
    questionTypeIds: ['chem12-qt17'],
    prerequisiteOutcomeIds: ['out-chem12-m6-04'],
    misconceptionIds: ['misc-chem12-m6-05'],
    evidenceTypes: ['recognition', 'explanation', 'application'],
    estimatedMinutes: 45,
    isCritical: true
  }
];

export const g12ChemistryModule6Misconceptions: LearningMisconception[] = [
  {
    id: 'misc-chem12-m6-01',
    outcomeId: 'out-chem12-m6-01',
    statement: 'Mọi nguyên tố có 1, 2 hoặc 3 electron ở lớp ngoài cùng đều là kim loại.',
    correction: 'H (1e), He (2e) và B (3e) là phi kim/á kim; ngoài ra hầu hết kim loại có 1–3 electron ở lớp ngoài cùng.',
    severity: 'critical'
  },
  {
    id: 'misc-chem12-m6-02',
    outcomeId: 'out-chem12-m6-02',
    statement: 'Sắt (Fe) phản ứng với $\\text{HCl}$ và với $\\text{Cl}_2$ đều chỉ tạo muối sắt(II) ($\\{FeCl}_2$).',
    correction: 'Với acid loãng không có tính oxi hoá mạnh ($\\text{HCl}$), Fe lên $\\text{FeCl}_2$; nhưng với chất oxi hoá mạnh như $\\text{Cl}_2$, Fe bị oxi hoá thẳng lên $\\text{FeCl}_3$.',
    severity: 'critical'
  },
  {
    id: 'misc-chem12-m6-03',
    outcomeId: 'out-chem12-m6-03',
    statement: 'Trong công nghiệp có thể dùng khí CO ở nhiệt độ cao để khử $\\text{Al}_2\\text{O}_3$ thành nhôm.',
    correction: 'Al có tính khử rất mạnh nên CO KHÔNG khử được $\\text{Al}_2\\text{O}_3$; phải điều chế Al bằng phương pháp **điện phân nóng chảy** $\\text{Al}_2\\text{O}_3$ trong cryolite.',
    severity: 'critical'
  },
  {
    id: 'misc-chem12-m6-04',
    outcomeId: 'out-chem12-m6-04',
    statement: 'Hợp kim luôn có độ dẫn điện cao hơn và nhiệt độ nóng chảy cao hơn các kim loại nguyên chất tạo nên nó.',
    correction: 'Hợp kim thường **cứng hơn**, nhưng lại có **nhiệt độ nóng chảy thấp hơn** và **dẫn điện/dẫn nhiệt kém hơn** kim loại nguyên chất thành phần.',
    severity: 'critical'
  },
  {
    id: 'misc-chem12-m6-05',
    outcomeId: 'out-chem12-m6-05',
    statement: 'Khi tấm sắt tráng thiếc (Sn) bị trầy xước trong không khí ẩm, thiếc sẽ bị ăn mòn thay để bảo vệ sắt.',
    correction: 'Vì Fe có tính khử **mạnh hơn Sn**, nên khi xước lộ cả 2 kim loại trong không khí ẩm, **Fe là anode và bị ăn mòn NHANH HƠN**; chỉ có mạ kẽm (Zn mạnh hơn Fe) mới hi sinh bảo vệ sắt.',
    severity: 'critical'
  }
];
