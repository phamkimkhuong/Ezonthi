import type { LearningOutcome, LearningMisconception } from '@/types';

export const g12MathModule4Outcomes: LearningOutcome[] = [
  {
    id: 'out-math12-m4-01',
    topicId: 'math12-t04',
    title: 'Nguyên hàm của hàm số sơ cấp',
    description: 'Nhận biết khái niệm, tính chất tuyến tính, bảng nguyên hàm các hàm sơ cấp và xác định nguyên hàm thỏa mãn điều kiện ban đầu.',
    scope: 'core',
    orderIndex: 1,
    questionTypeIds: ['math12-qt11'],
    prerequisiteOutcomeIds: [],
    misconceptionIds: ['misc-math12-m4-01'],
    evidenceTypes: ['recognition', 'calculation'],
    estimatedMinutes: 50,
    isCritical: true
  },
  {
    id: 'out-math12-m4-02',
    topicId: 'math12-t04',
    title: 'Tích phân và công thức Newton–Leibniz',
    description: 'Vận dụng tính chất tích phân, tách cận hàm chứa giá trị tuyệt đối, định lí Newton–Leibniz và ý nghĩa vật lí tính quãng đường, lưu lượng.',
    scope: 'core',
    orderIndex: 2,
    questionTypeIds: ['math12-qt12'],
    prerequisiteOutcomeIds: ['out-math12-m4-01'],
    misconceptionIds: ['misc-math12-m4-02'],
    evidenceTypes: ['calculation', 'application'],
    estimatedMinutes: 55,
    isCritical: true
  },
  {
    id: 'out-math12-m4-03',
    topicId: 'math12-t04',
    title: 'Ứng dụng hình học của tích phân',
    description: 'Thiết lập và tính diện tích hình phẳng giới hạn bởi các đường cong cùng thể tích vật thể theo thiết diện hoặc khối tròn xoay quay quanh trục hoành.',
    scope: 'core',
    orderIndex: 3,
    questionTypeIds: ['math12-qt13'],
    prerequisiteOutcomeIds: ['out-math12-m4-02'],
    misconceptionIds: ['misc-math12-m4-03'],
    evidenceTypes: ['calculation', 'application'],
    estimatedMinutes: 55,
    isCritical: true
  }
];

export const g12MathModule4Misconceptions: LearningMisconception[] = [
  {
    id: 'misc-math12-m4-01',
    outcomeId: 'out-math12-m4-01',
    statement: 'Nhầm lẫn dấu nguyên hàm của $\\sin x$ và $\\cos x$, hoặc quên chia cho hệ số $a$ khi tìm nguyên hàm $f(ax + b)$.',
    correction: 'Ghi nhớ $\\int \\sin x\\,dx = -\\cos x + C$, $\\int \\cos x\\,dx = \\sin x + C$ và luôn chia cho hệ số $a$ trong công thức $\\int f(ax+b)\\,dx = \\frac{1}{a}F(ax+b) + C$.',
    severity: 'critical'
  },
  {
    id: 'misc-math12-m4-02',
    outcomeId: 'out-math12-m4-02',
    statement: 'Tích phân của hàm $\\int_a^b |f(x)|\\,dx$ có thể đưa thẳng dấu giá trị tuyệt đối ra ngoài thành $\\left|\\int_a^b f(x)\\,dx\\right|$.',
    correction: 'Phải giải $f(x) = 0$ để tách đoạn $[a; b]$ tại các nghiệm đổi dấu trước khi bỏ trị tuyệt đối trên từng khoảng con.',
    severity: 'critical'
  },
  {
    id: 'misc-math12-m4-03',
    outcomeId: 'out-math12-m4-03',
    statement: 'Nhầm thể tích khối tròn xoay quay quanh $Ox$ thành $\\pi \\int_a^b [f(x) - g(x)]^2\\,dx$ hoặc quên nhân $\\pi$ và bình phương $f^2(x)$.',
    correction: 'Diện tích là $\\int_a^b |f(x) - g(x)|\\,dx$; còn thể tích khối tròn xoay quanh $Ox$ của hai đường nằm cùng phía trục hoành là $\\pi \\int_a^b |f^2(x) - g^2(x)|\\,dx$.',
    severity: 'critical'
  }
];
