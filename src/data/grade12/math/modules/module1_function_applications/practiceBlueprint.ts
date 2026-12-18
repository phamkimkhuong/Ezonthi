import type { QuestionTypePracticeBlueprint } from '@/types';

const coverageByQuestionType = {
  'math12-qt01': {
    requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'] as const,
    requiredRepresentations: ['equation', 'graph'] as const
  },
  'math12-qt02': {
    requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'] as const,
    requiredRepresentations: ['equation', 'graph'] as const
  },
  'math12-qt03': {
    requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'] as const,
    requiredRepresentations: ['equation', 'graph'] as const
  },
  'math12-qt04': {
    requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'] as const,
    requiredRepresentations: ['graph', 'equation'] as const
  },
  'math12-qt05': {
    requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'] as const,
    requiredRepresentations: ['text', 'diagram'] as const
  }
};

const blueprint = (
  questionTypeId: keyof typeof coverageByQuestionType,
  subTypes: QuestionTypePracticeBlueprint['subTypes']
): QuestionTypePracticeBlueprint => ({
  questionTypeId,
  subTypes,
  coverage: {
    targetQuestionCount: 16,
    minimumQuestionsPerSubType: 6,
    requiredPracticeRoles: [...coverageByQuestionType[questionTypeId].requiredPracticeRoles],
    requiredRepresentations: [...coverageByQuestionType[questionTypeId].requiredRepresentations],
    masteryHoldoutCount: 2
  }
});

export const g12MathModule1PracticeBlueprints: QuestionTypePracticeBlueprint[] = [
  blueprint('math12-qt01', [
    {
      id: 'math12-qt01-st-monotonicity',
      name: 'Tính đơn điệu của hàm số',
      example: 'Xác định các khoảng đồng biến, nghịch biến của hàm bậc ba hoặc hàm phân thức dựa vào đạo hàm.',
      targetQuestionCount: 8
    },
    {
      id: 'math12-qt01-st-extrema',
      name: 'Cực trị và điều kiện tham số',
      example: 'Tìm điểm cực trị, giá trị cực trị của hàm số hoặc tìm tham số $m$ thỏa điều kiện cực trị.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('math12-qt02', [
    {
      id: 'math12-qt02-st-interval',
      name: 'GTLN, GTNN trên đoạn đóng',
      example: 'Tính giá trị lớn nhất và nhỏ nhất của hàm số liên tục trên đoạn $[a;b]$.',
      targetQuestionCount: 8
    },
    {
      id: 'math12-qt02-st-open-domain',
      name: 'GTLN, GTNN trên khoảng bằng bảng biến thiên',
      example: 'Dùng bảng biến thiên xét cực trị và giới hạn để kết luận GTLN, GTNN trên $(a;b)$ hoặc $[a;+\\infty)$.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('math12-qt03', [
    {
      id: 'math12-qt03-st-hv-asymptotes',
      name: 'Tiệm cận đứng và tiệm cận ngang',
      example: 'Tìm phương trình hoặc số lượng đường tiệm cận đứng, tiệm cận ngang qua công thức và giới hạn.',
      targetQuestionCount: 8
    },
    {
      id: 'math12-qt03-st-oblique',
      name: 'Tiệm cận xiên của đồ thị hàm số',
      example: 'Xác định phương trình đường tiệm cận xiên $y=ax+b$ và khai thác tính chất hình học của nó.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('math12-qt04', [
    {
      id: 'math12-qt04-st-cubic',
      name: 'Khảo sát và nhận dạng hàm bậc ba',
      example: 'Xác định dấu hệ số $a,b,c,d$, tâm đối xứng và số giao điểm của đồ thị hàm bậc ba.',
      targetQuestionCount: 8
    },
    {
      id: 'math12-qt04-st-rational',
      name: 'Khảo sát và nhận dạng hàm phân thức hữu tỉ',
      example: 'Xác định hàm $\\frac{ax+b}{cx+d}$ hoặc $\\frac{ax^2+bx+c}{px+q}$ từ tiệm cận, chiều biến thiên và tâm đối xứng.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('math12-qt05', [
    {
      id: 'math12-qt05-st-geometry',
      name: 'Bài toán tối ưu hình học thực tế',
      example: 'Tìm kích thước rào vườn, gấp hộp hoặc hình trụ tối ưu diện tích, thể tích.',
      targetQuestionCount: 8
    },
    {
      id: 'math12-qt05-st-applied',
      name: 'Bài toán tối ưu kinh tế và chuyển động',
      example: 'Tìm lợi nhuận, doanh thu cực đại hoặc vận tốc lớn nhất bằng đạo hàm.',
      targetQuestionCount: 8
    }
  ])
];
