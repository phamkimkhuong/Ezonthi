import type { LearningOutcome, LearningMisconception } from '@/types';

export const g12PhysicsModule1Outcomes: LearningOutcome[] = [
  {
    id: 'out-phy12-m1-01',
    topicId: 'phy12-t01',
    title: 'Cấu trúc của chất và sự chuyển thể',
    description: 'Giải thích cấu trúc chất rắn, lỏng, khí bằng mô hình động học phân tử và đặc điểm các quá trình chuyển thể.',
    scope: 'core',
    orderIndex: 1,
    questionTypeIds: ['phy12-qt01'],
    prerequisiteOutcomeIds: [],
    misconceptionIds: ['misc-phy12-m1-01'],
    evidenceTypes: ['recognition', 'explanation', 'representation'],
    estimatedMinutes: 40,
    isCritical: true
  },
  {
    id: 'out-phy12-m1-02',
    topicId: 'phy12-t01',
    title: 'Nội năng và định luật I nhiệt động lực học',
    description: 'Phân biệt công và nhiệt lượng, vận dụng chính xác quy ước dấu trong định luật I nhiệt động lực học $\\Delta U = A + Q$.',
    scope: 'core',
    orderIndex: 2,
    questionTypeIds: ['phy12-qt02'],
    prerequisiteOutcomeIds: ['out-phy12-m1-01'],
    misconceptionIds: ['misc-phy12-m1-02'],
    evidenceTypes: ['recognition', 'calculation', 'explanation'],
    estimatedMinutes: 45,
    isCritical: true
  },
  {
    id: 'out-phy12-m1-03',
    topicId: 'phy12-t01',
    title: 'Nhiệt độ, thang nhiệt độ và nhiệt kế',
    description: 'Hiểu bản chất cân bằng nhiệt, độ không tuyệt đối và chuyển đổi thành thạo giữa các thang Celsius, Kelvin, Fahrenheit.',
    scope: 'core',
    orderIndex: 3,
    questionTypeIds: ['phy12-qt03'],
    prerequisiteOutcomeIds: ['out-phy12-m1-01'],
    misconceptionIds: ['misc-phy12-m1-03'],
    evidenceTypes: ['recognition', 'calculation', 'explanation'],
    estimatedMinutes: 40,
    isCritical: true
  },
  {
    id: 'out-phy12-m1-04',
    topicId: 'phy12-t01',
    title: 'Nhiệt dung riêng',
    description: 'Tính nhiệt lượng thu vào hoặc tỏa ra bằng $Q = mc\\Delta T$, lập phương trình cân bằng nhiệt và xử lí dữ liệu đo $c$.',
    scope: 'core',
    orderIndex: 4,
    questionTypeIds: ['phy12-qt04'],
    prerequisiteOutcomeIds: ['out-phy12-m1-02', 'out-phy12-m1-03'],
    misconceptionIds: ['misc-phy12-m1-04'],
    evidenceTypes: ['calculation', 'experiment', 'data'],
    estimatedMinutes: 50,
    isCritical: true
  },
  {
    id: 'out-phy12-m1-05',
    topicId: 'phy12-t01',
    title: 'Nhiệt nóng chảy riêng',
    description: 'Vận dụng $Q = \\lambda m$ và kết hợp $Q = mc\\Delta T$ trên đồ thị nhiệt độ – thời gian khi chất rắn nóng chảy hoặc đông đặc.',
    scope: 'core',
    orderIndex: 5,
    questionTypeIds: ['phy12-qt05'],
    prerequisiteOutcomeIds: ['out-phy12-m1-04'],
    misconceptionIds: ['misc-phy12-m1-05'],
    evidenceTypes: ['calculation', 'representation', 'experiment'],
    estimatedMinutes: 50,
    isCritical: true
  },
  {
    id: 'out-phy12-m1-06',
    topicId: 'phy12-t01',
    title: 'Nhiệt hóa hơi riêng',
    description: 'Vận dụng $Q = Lm$ cho quá trình sôi, hóa hơi, ngưng tụ và xử lí thí nghiệm xác định nhiệt hóa hơi riêng của nước.',
    scope: 'core',
    orderIndex: 6,
    questionTypeIds: ['phy12-qt06'],
    prerequisiteOutcomeIds: ['out-phy12-m1-04'],
    misconceptionIds: ['misc-phy12-m1-06'],
    evidenceTypes: ['calculation', 'experiment', 'application'],
    estimatedMinutes: 50,
    isCritical: true
  }
];

export const g12PhysicsModule1Misconceptions: LearningMisconception[] = [
  {
    id: 'misc-phy12-m1-01',
    outcomeId: 'out-phy12-m1-01',
    statement: 'Sự bay hơi và sự sôi đều chỉ diễn ra khi chất lỏng đạt đến nhiệt độ sôi.',
    correction: 'Sự bay hơi xảy ra ở mọi nhiệt độ và chỉ trên mặt thoáng chất lỏng; còn sự sôi xảy ra ở một nhiệt độ xác định (nhiệt độ sôi) cả trong lòng và trên mặt thoáng chất lỏng.',
    severity: 'normal'
  },
  {
    id: 'misc-phy12-m1-02',
    outcomeId: 'out-phy12-m1-02',
    statement: 'Khi vật thực hiện công ra ngoài thì $A > 0$, và khi vật tỏa nhiệt thì $Q > 0$.',
    correction: 'Theo quy ước SGK GDPT 2018 ($\\Delta U = A + Q$): hệ NHẬN công ($A > 0$), hệ THỰC HIỆN công ($A < 0$); hệ NHẬN nhiệt ($Q > 0$), hệ TỎA nhiệt ($Q < 0$).',
    severity: 'critical'
  },
  {
    id: 'misc-phy12-m1-03',
    outcomeId: 'out-phy12-m1-03',
    statement: 'Muốn tính độ tăng nhiệt độ $\\Delta T$ theo thang Kelvin phải cộng thêm $273$ vào $\\Delta t$ theo thang Celsius.',
    correction: 'Độ lớn mỗi độ chia trên thang Kelvin bằng đúng mỗi độ chia trên thang Celsius nên $\\Delta T\\text{ (K)} = \\Delta t\\text{ }(^\\circ\\text{C})$, không cộng $273$.',
    severity: 'critical'
  },
  {
    id: 'misc-phy12-m1-04',
    outcomeId: 'out-phy12-m1-04',
    statement: 'Vật có nhiệt lượng lớn hơn thì luôn nóng hơn khi tiếp xúc với vật có nhiệt lượng nhỏ hơn.',
    correction: 'Chiều truyền nhiệt tự nhiên chỉ phụ thuộc vào chênh lệch nhiệt độ (từ vật nhiệt độ cao sang nhiệt độ thấp), không phụ thuộc vào khối lượng hay nhiệt dung riêng.',
    severity: 'normal'
  },
  {
    id: 'misc-phy12-m1-05',
    outcomeId: 'out-phy12-m1-05',
    statement: 'Khi đá $0^\\circ\\text{C}$ tan thành nước $0^\\circ\\text{C}$ thì nội năng không đổi vì nhiệt độ không đổi.',
    correction: 'Trong suốt quá trình nóng chảy, chất rắn vẫn thu nhiệt $Q = \\lambda m$ để phá vỡ cấu trúc mạng tinh thể nên thế năng phân tử tăng, do đó nội năng tăng dù nhiệt độ giữ nguyên.',
    severity: 'critical'
  },
  {
    id: 'misc-phy12-m1-06',
    outcomeId: 'out-phy12-m1-06',
    statement: 'Có thể tính nhiệt lượng làm bay hơi nước từ $20^\\circ\\text{C}$ bằng công thức $Q = Lm$ mà bỏ qua bước đun nóng lên $100^\\circ\\text{C}$.',
    correction: 'Phải cộng cả hai giai đoạn: $Q = mc(100 - 20) + Lm$ (đun sôi trước rồi mới chuyển thể hóa hơi).',
    severity: 'critical'
  }
];
