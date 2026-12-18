import type { LearningOutcome, LearningMisconception } from '@/types';

export const g12MathModule5Outcomes: LearningOutcome[] = [
  {
    id: 'out-math12-m5-01',
    topicId: 'math12-t05',
    title: 'Phương trình mặt phẳng trong không gian Oxyz',
    description: 'Lập phương trình tổng quát, phương trình đoạn chắn của mặt phẳng; xét vị trí tương đối và tính khoảng cách từ điểm đến mặt phẳng.',
    scope: 'core',
    orderIndex: 1,
    questionTypeIds: ['math12-qt14'],
    prerequisiteOutcomeIds: [],
    misconceptionIds: ['misc-math12-m5-01'],
    evidenceTypes: ['representation', 'calculation'],
    estimatedMinutes: 55,
    isCritical: true
  },
  {
    id: 'out-math12-m5-02',
    topicId: 'math12-t05',
    title: 'Phương trình đường thẳng trong không gian Oxyz',
    description: 'Lập phương trình tham số và chính tắc của đường thẳng, tìm giao điểm và xét hai đường thẳng song song, cắt nhau, chéo nhau.',
    scope: 'core',
    orderIndex: 2,
    questionTypeIds: ['math12-qt15'],
    prerequisiteOutcomeIds: ['out-math12-m5-01'],
    misconceptionIds: ['misc-math12-m5-02'],
    evidenceTypes: ['representation', 'calculation'],
    estimatedMinutes: 60,
    isCritical: true
  },
  {
    id: 'out-math12-m5-03',
    topicId: 'math12-t05',
    title: 'Công thức tính góc trong không gian',
    description: 'Tính góc giữa hai đường thẳng, giữa đường thẳng với mặt phẳng và giữa hai mặt phẳng thông qua tích vô hướng vectơ.',
    scope: 'core',
    orderIndex: 3,
    questionTypeIds: ['math12-qt16'],
    prerequisiteOutcomeIds: ['out-math12-m5-02'],
    misconceptionIds: ['misc-math12-m5-03'],
    evidenceTypes: ['calculation', 'application'],
    estimatedMinutes: 50,
    isCritical: true
  },
  {
    id: 'out-math12-m5-04',
    topicId: 'math12-t05',
    title: 'Phương trình mặt cầu trong không gian Oxyz',
    description: 'Xác định tâm, bán kính từ phương trình chính tắc hoặc tổng quát, nhận diện mặt cầu tiếp xúc và lập phương trình mặt cầu.',
    scope: 'core',
    orderIndex: 4,
    questionTypeIds: ['math12-qt17'],
    prerequisiteOutcomeIds: ['out-math12-m5-01'],
    misconceptionIds: ['misc-math12-m5-04'],
    evidenceTypes: ['representation', 'calculation'],
    estimatedMinutes: 50,
    isCritical: true
  }
];

export const g12MathModule5Misconceptions: LearningMisconception[] = [
  {
    id: 'misc-math12-m5-01',
    outcomeId: 'out-math12-m5-01',
    statement: 'Viết phương trình đoạn chắn $\\frac{x}{a} + \\frac{y}{b} + \\frac{z}{c} = 0$ hoặc quên chia cho $\\sqrt{A^2 + B^2 + C^2}$ khi tính khoảng cách từ điểm đến mặt phẳng.',
    correction: 'Phương trình mặt chắn có vế phải bằng $1$: $\\frac{x}{a} + \\frac{y}{b} + \\frac{z}{c} = 1$; khoảng cách phải có cả trị tuyệt đối trên tử và chuẩn hóa độ dài vectơ pháp tuyến ở mẫu.',
    severity: 'critical'
  },
  {
    id: 'misc-math12-m5-02',
    outcomeId: 'out-math12-m5-02',
    statement: 'Viết phương trình chính tắc $\\frac{x-x_0}{a} = \\frac{y-y_0}{b} = \\frac{z-z_0}{c}$ ngay cả khi có thành phần vectơ chỉ phương bằng $0$, hoặc đọc ngược dấu tọa độ điểm đi qua.',
    correction: 'Chỉ viết phương trình chính tắc khi cả $a, b, c$ đều khác $0$; nếu có thành phần bằng $0$ phải dùng phương trình tham số.',
    severity: 'critical'
  },
  {
    id: 'misc-math12-m5-03',
    outcomeId: 'out-math12-m5-03',
    statement: 'Dùng $\\cos$ thay cho $\\sin$ khi tính góc giữa đường thẳng và mặt phẳng, hoặc bỏ quên giá trị tuyệt đối ở tử số khiến kết quả mang dấu âm.',
    correction: 'Góc giữa đường thẳng và mặt phẳng dùng $\\sin\\alpha = |\\cos(\\vec{u}, \\vec{n})|$; góc hình học luôn nằm trong $[0^\\circ; 90^\\circ]$ nên tử số luôn lấy trị tuyệt đối.',
    severity: 'critical'
  },
  {
    id: 'misc-math12-m5-04',
    outcomeId: 'out-math12-m5-04',
    statement: 'Đọc sai dấu tâm mặt cầu khi khai triển $x^2 + y^2 + z^2 - 2ax - 2by - 2cz + d = 0$ hoặc tính bán kính thành $\\sqrt{a^2 + b^2 + c^2 + d}$.',
    correction: 'Chia hệ số của $x, y, z$ cho $-2$ để lấy tọa độ tâm $I(a; b; c)$ và kiểm tra bán kính bằng $R = \\sqrt{a^2 + b^2 + c^2 - d}$ với $a^2 + b^2 + c^2 - d > 0$.',
    severity: 'critical'
  }
];
