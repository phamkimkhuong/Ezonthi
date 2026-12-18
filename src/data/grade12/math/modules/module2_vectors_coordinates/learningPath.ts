import type { LearningOutcome, LearningMisconception } from '@/types';

export const g12MathModule2Outcomes: LearningOutcome[] = [
  {
    id: 'out-math12-m2-01',
    topicId: 'math12-t02',
    title: 'Vectơ và các phép toán trong không gian',
    description: 'Thực hiện phép cộng, trừ, nhân vectơ với số thực, quy tắc hình hộp, tính góc và tích vô hướng của hai vectơ trong không gian.',
    scope: 'core',
    orderIndex: 1,
    questionTypeIds: ['math12-qt06'],
    prerequisiteOutcomeIds: [],
    misconceptionIds: ['misc-math12-m2-01'],
    evidenceTypes: ['recognition', 'calculation'],
    estimatedMinutes: 50,
    isCritical: true
  },
  {
    id: 'out-math12-m2-02',
    topicId: 'math12-t02',
    title: 'Hệ trục tọa độ trong không gian Oxyz',
    description: 'Xác định tọa độ của điểm, vectơ theo hệ đơn vị $(\\vec{i},\\vec{j},\\vec{k})$, tìm hình chiếu, điểm đối xứng và đỉnh hình hộp trong $Oxyz$.',
    scope: 'core',
    orderIndex: 2,
    questionTypeIds: ['math12-qt07'],
    prerequisiteOutcomeIds: ['out-math12-m2-01'],
    misconceptionIds: ['misc-math12-m2-02'],
    evidenceTypes: ['representation', 'calculation'],
    estimatedMinutes: 45,
    isCritical: true
  },
  {
    id: 'out-math12-m2-03',
    topicId: 'math12-t02',
    title: 'Biểu thức tọa độ của các phép toán vectơ',
    description: 'Vận dụng biểu thức tọa độ để xét tính cùng phương, trung điểm, trọng tâm, tích vô hướng, góc, độ dài và bài toán tối ưu khoảng cách.',
    scope: 'core',
    orderIndex: 3,
    questionTypeIds: ['math12-qt08'],
    prerequisiteOutcomeIds: ['out-math12-m2-02'],
    misconceptionIds: ['misc-math12-m2-03'],
    evidenceTypes: ['calculation', 'application'],
    estimatedMinutes: 55,
    isCritical: true
  }
];

export const g12MathModule2Misconceptions: LearningMisconception[] = [
  {
    id: 'misc-math12-m2-01',
    outcomeId: 'out-math12-m2-01',
    statement: 'Hai vectơ có cùng độ dài trong không gian thì bằng nhau, hoặc góc $(\\overrightarrow{AB}, \\overrightarrow{BC})$ chính là góc trong $\\widehat{ABC}$.',
    correction: 'Hai vectơ bằng nhau phải vừa cùng độ dài vừa cùng hướng; để xác định góc $(\\vec{u}, \\vec{v})$ phải đưa hai vectơ về cùng điểm gốc (chẳng hạn $(\\overrightarrow{AB}, \\overrightarrow{BC}) = 180^\\circ - \\widehat{ABC}$).',
    severity: 'critical'
  },
  {
    id: 'misc-math12-m2-02',
    outcomeId: 'out-math12-m2-02',
    statement: 'Khi viết tọa độ từ biểu diễn tổ hợp $\\vec{a} = x\\vec{i} + z\\vec{k} + y\\vec{j}$, có thể lấy nguyên thứ tự hệ số $(x; z; y)$.',
    correction: 'Luôn sắp xếp đúng thứ tự theo ba trục $(\\vec{i}; \\vec{j}; \\vec{k})$ tức $(x; y; z)$; và với hình chiếu/đối xứng, trục hoặc mặt nào xuất hiện thì tọa độ tương ứng giữ nguyên, phần còn lại bằng $0$ hoặc đổi dấu.',
    severity: 'normal'
  },
  {
    id: 'misc-math12-m2-03',
    outcomeId: 'out-math12-m2-03',
    statement: 'Nhầm lẫn công thức tích vô hướng $\\vec{a}\\cdot\\vec{b}$ với tích có hướng hoặc tìm điều kiện vuông góc bằng tỷ lệ các tọa độ.',
    correction: 'Hai vectơ vuông góc khi $\\vec{a}\\cdot\\vec{b} = x_1x_2 + y_1y_2 + z_1z_2 = 0$; còn hai vectơ cùng phương mới xét tỷ lệ $\\vec{a} = k\\vec{b}$.',
    severity: 'critical'
  }
];
