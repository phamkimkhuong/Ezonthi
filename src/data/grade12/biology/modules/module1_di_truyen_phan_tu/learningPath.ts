import type { LearningOutcome, LearningMisconception } from '@/types';

export const g12BiologyModule1Outcomes: LearningOutcome[] = [
  {
    id: 'out-bio12-m1-01',
    topicId: 'bio12-t01',
    title: 'DNA và cơ chế tái bản DNA',
    description: 'Mô tả cấu trúc DNA, nguyên tắc bổ sung – bán bảo toàn và tính toán chính xác các đại lượng trong tái bản DNA.',
    scope: 'core',
    orderIndex: 1,
    questionTypeIds: ['bio12-qt01'],
    prerequisiteOutcomeIds: [],
    misconceptionIds: ['misc-bio12-m1-01'],
    evidenceTypes: ['recognition', 'calculation'],
    estimatedMinutes: 40,
    isCritical: true
  },
  {
    id: 'out-bio12-m1-02',
    topicId: 'bio12-t01',
    title: 'Gene, truyền đạt thông tin di truyền & hệ gene',
    description: 'Trình bày cấu trúc gene, cơ chế phiên mã – mã di truyền – dịch mã và khái niệm hệ gene.',
    scope: 'core',
    orderIndex: 2,
    questionTypeIds: ['bio12-qt02'],
    prerequisiteOutcomeIds: ['out-bio12-m1-01'],
    misconceptionIds: ['misc-bio12-m1-02'],
    evidenceTypes: ['recognition', 'representation'],
    estimatedMinutes: 40,
    isCritical: true
  },
  {
    id: 'out-bio12-m1-03',
    topicId: 'bio12-t01',
    title: 'Điều hoà biểu hiện gene (Operon lac)',
    description: 'Giải thích cơ chế điều hoà hoạt động operon lac ở E. coli và dự đoán hậu quả khi xảy ra đột biến điều hoà.',
    scope: 'core',
    orderIndex: 3,
    questionTypeIds: ['bio12-qt03'],
    prerequisiteOutcomeIds: ['out-bio12-m1-02'],
    misconceptionIds: ['misc-bio12-m1-03'],
    evidenceTypes: ['explanation', 'application'],
    estimatedMinutes: 40,
    isCritical: true
  },
  {
    id: 'out-bio12-m1-04',
    topicId: 'bio12-t01',
    title: 'Đột biến gene',
    description: 'Phân loại các dạng đột biến điểm, phân tích cơ chế tác nhân gây đột biến và biến đổi số liên kết hydrogen – chuỗi polypeptide.',
    scope: 'core',
    orderIndex: 4,
    questionTypeIds: ['bio12-qt04'],
    prerequisiteOutcomeIds: ['out-bio12-m1-03'],
    misconceptionIds: ['misc-bio12-m1-04'],
    evidenceTypes: ['recognition', 'calculation'],
    estimatedMinutes: 40,
    isCritical: true
  },
  {
    id: 'out-bio12-m1-05',
    topicId: 'bio12-t01',
    title: 'Công nghệ di truyền & ứng dụng',
    description: 'Trình bày nguyên lí tạo DNA tái tổ hợp, công nghệ CRISPR/PCR, sinh vật biến đổi gene và ứng dụng thực tiễn.',
    scope: 'core',
    orderIndex: 5,
    questionTypeIds: ['bio12-qt05'],
    prerequisiteOutcomeIds: ['out-bio12-m1-04'],
    misconceptionIds: ['misc-bio12-m1-05'],
    evidenceTypes: ['recognition', 'application'],
    estimatedMinutes: 40,
    isCritical: true
  }
];

export const g12BiologyModule1Misconceptions: LearningMisconception[] = [
  {
    id: 'misc-bio12-m1-01',
    outcomeId: 'out-bio12-m1-01',
    statement: 'Nhầm rằng enzyme DNA polymerase tổng hợp được cả hai mạch theo hai chiều khác nhau (5\'→3\' và 3\'→5\').',
    correction: 'DNA polymerase chỉ gắn nucleotide vào đầu 3\'-OH tự do nên MỌI mạch mới luôn được tổng hợp theo chiều 5\'→3\'.',
    severity: 'critical'
  },
  {
    id: 'misc-bio12-m1-02',
    outcomeId: 'out-bio12-m1-02',
    statement: 'Đọc codon trên mạch khuôn DNA hoặc lấy toàn bộ số bộ ba trên mRNA làm số amino acid hoàn chỉnh.',
    correction: 'Codon nằm trên mRNA (5\'→3\'); chuỗi polypeptide tạo thành có số amino acid bằng (số codon - 1) do bộ ba kết thúc không mã hóa, và thường trừ thêm 1 nếu cắt bỏ amino acid mở đầu.',
    severity: 'critical'
  },
  {
    id: 'misc-bio12-m1-03',
    outcomeId: 'out-bio12-m1-03',
    statement: 'Nhầm rằng gene điều hòa lacI nằm bên trong operon lac và chỉ phiên mã khi có lactose.',
    correction: 'Gene lacI nằm ngoài operon lac và luôn phiên mã liên tục tạo protein ức chế dù môi trường có hay không có lactose.',
    severity: 'critical'
  },
  {
    id: 'misc-bio12-m1-04',
    outcomeId: 'out-bio12-m1-04',
    statement: 'Nhầm rằng mọi đột biến điểm đều làm thay đổi trình tự amino acid của chuỗi polypeptide.',
    correction: 'Do tính thoái hóa của mã di truyền, đột biến thay thế 1 cặp nucleotide có thể là đột biến im lặng (không đổi amino acid).',
    severity: 'critical'
  },
  {
    id: 'misc-bio12-m1-05',
    outcomeId: 'out-bio12-m1-05',
    statement: 'Nhầm rằng chuyển gene trực tiếp đưa DNA trần vào tế bào chủ luôn không cần thể truyền.',
    correction: 'Trong quy trình tạo DNA tái tổ hợp cổ điển, cần thể truyền (như plasmid hoặc virus), enzyme cắt giới hạn và enzyme nối DNA ligase.',
    severity: 'critical'
  }
];
