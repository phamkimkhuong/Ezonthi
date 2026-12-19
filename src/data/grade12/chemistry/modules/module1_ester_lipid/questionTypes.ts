import type { CourseQuestionType } from '@/data/schema';

export const g12ChemistryModule1QuestionTypes: CourseQuestionType[] = [
  {
    id: 'chem12-qt01',
    topicId: 'chem12-t01',
    courseId: 'grade12:chemistry',
    moduleId: 'chem12-m1',
    lessonIds: ['chem12-kntt-l1'],
    outcomeIds: ['out-chem12-m1-01'],
    name: 'Dạng 1: Ester – Lipid',
    slug: 'ester-lipid',
    description: 'Gọi tên ester, nắm phản ứng thủy phân (acid/kiềm), điều chế ester và phân biệt chất béo, acid béo omega-3/omega-6.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề chứa nhóm chức $-\\text{COO}-$, công thức ester $\\text{RCOOR}\'$ hoặc triglyceride $(\\text{RCOO})_3\\text{C}_3\\text{H}_5$.',
      'Đề nhắc đến phản ứng ester hoá, xà phòng hoá, độ no của chất béo hoặc omega-3/omega-6.'
    ],
    solvingSteps: [
      'Xác định gốc hydrocarbon $\\text{R}\'$ (đọc trước) và gốc acid $\\text{RCOO}-$ (đọc sau với đuôi -ate) khi gọi tên ester.',
      'Phân biệt thủy phân thuận nghịch trong acid với phản ứng một chiều trong dung dịch kiềm.',
      'Áp dụng bảo toàn khối lượng ($m_{\\text{ester}} + m_{\\text{NaOH}} = m_{\\text{muối}} + m_{\\text{ancol}}$) khi tính toán.'
    ],
    commonMistakes: [
      'Đảo ngược thứ tự tên gốc $\\text{R}$ và $\\text{R}\'$.',
      'Nhầm phản ứng thủy phân chất béo trong $\\text{NaOH}$ thu được ethanol thay vì glycerol.'
    ],
    subTypes: [
      { id: 'chem12-qt01-st-ester-reactions', name: 'Danh pháp, tính chất vật lí và phản ứng của ester', example: 'Gọi tên methyl acetate, ethyl formate và tính khối lượng muối khi thủy phân trong NaOH.', targetQuestionCount: 8 },
      { id: 'chem12-qt01-st-lipid-fatty-acid', name: 'Chất béo, acid béo omega-3/6 và xà phòng hoá', example: 'Phân biệt chất béo rắn/lỏng, phản ứng cộng $\\text{H}_2$ và bảo toàn khối lượng chất béo.', targetQuestionCount: 8 }
    ],
    practiceCoverage: {
      targetQuestionCount: 16,
      minimumQuestionsPerSubType: 6,
      requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
      requiredRepresentations: ['equation', 'text'],
      masteryHoldoutCount: 2
    }
  },
  {
    id: 'chem12-qt02',
    topicId: 'chem12-t01',
    courseId: 'grade12:chemistry',
    moduleId: 'chem12-m1',
    lessonIds: ['chem12-kntt-l2'],
    outcomeIds: ['out-chem12-m1-02'],
    name: 'Dạng 2: Xà phòng và chất giặt rửa',
    slug: 'xa-phong-va-chat-giat-rua',
    description: 'Hiểu cấu tạo phân tử ưa nước – kị nước, cơ chế giặt rửa, sản xuất xà phòng và phân biệt với chất giặt rửa tổng hợp.',
    difficulty: 'easy',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề mô tả sodium stearate, sodium lauryl sulfate, đầu ưa nước, đuôi kị nước hoặc micelle.',
      'Đề so sánh khả năng giặt rửa trong nước cứng và tác động môi trường.'
    ],
    solvingSteps: [
      'Tách cấu tạo phân tử thành đầu phân cực (ưa nước) và đuôi hydrocarbon dài (kị nước, ưa dầu).',
      'Giải thích vết dầu bị bao bọc bởi đuôi kị nước, đầu ưa nước quay ra ngoài tạo hạt nhũ tương trôi theo nước.',
      'Phân biệt xà phòng (kết tủa với $\\text{Ca}^{2+}, \\text{Mg}^{2+}$) với chất giặt rửa tổng hợp (vẫn dùng được trong nước cứng).'
    ],
    commonMistakes: [
      'Cho rằng xà phòng là muối của mọi acid vô cơ.',
      'Nghĩ xà phòng giặt tốt hơn chất giặt rửa tổng hợp trong nước cứng.'
    ],
    subTypes: [
      { id: 'chem12-qt02-st-structure-mechanism', name: 'Cấu tạo và cơ chế giặt rửa', example: 'Nhận biết đầu ưa nước/đuôi kị nước và sự hình thành micelle.', targetQuestionCount: 8 },
      { id: 'chem12-qt02-st-soap-vs-synthetic', name: 'Phân biệt xà phòng, chất giặt rửa và ứng dụng', example: 'Ưu/nhược điểm trong nước cứng, bồ hòn/bồ kết và bảo vệ môi trường.', targetQuestionCount: 8 }
    ],
    practiceCoverage: {
      targetQuestionCount: 16,
      minimumQuestionsPerSubType: 6,
      requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
      requiredRepresentations: ['text', 'diagram'],
      masteryHoldoutCount: 2
    }
  }
];
