import type { CourseQuestionType } from '@/data/schema';

export const g12ChemistryModule3QuestionTypes: CourseQuestionType[] = [
  {
    id: 'chem12-qt06',
    topicId: 'chem12-t03',
    courseId: 'grade12:chemistry',
    moduleId: 'chem12-m3',
    lessonIds: ['chem12-kntt-l6'],
    outcomeIds: ['out-chem12-m3-01'],
    name: 'Dạng 6: Amine',
    slug: 'amine',
    description: 'Phân loại bậc amine, gọi tên thay thế/gốc–chức, so sánh lực base và nhận biết phản ứng với acid, $\\text{HNO}_2$, nước $\\text{Br}_2$.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề chứa nhóm $-\\text{NH}_2, -\\text{NH}-, -\\text{N}<$, methylamine, aniline hoặc phản ứng tạo kết tủa trắng với $\\text{Br}_2$.'
    ],
    solvingSteps: [
      'Xác định bậc amine bằng số nguyên tử H của $\\text{NH}_3$ đã bị thay thế bởi gốc hydrocarbon (khác bậc alcohol!).',
      'So sánh lực base: alkylamine > $\\text{NH}_3$ > arylamine (aniline).',
      'Dùng bảo toàn khối lượng $m_{\\text{amine}} + m_{\\text{HCl}} = m_{\\text{muối}}$ cho bài toán đơn chức.'
    ],
    commonMistakes: [
      'Xác định bậc amine theo bậc của nguyên tử C gắn với N.',
      'Nghĩ aniline làm quỳ tím chuyển xanh.'
    ],
    subTypes: [
      { id: 'chem12-qt06-st-classification-base', name: 'Bậc amine, danh pháp và so sánh tính base', example: 'Phân biệt bậc một/hai/ba và xếp thứ tự lực base.', targetQuestionCount: 8 },
      { id: 'chem12-qt06-st-reactions-calc', name: 'Phản ứng đặc trưng của aniline và trung hòa amine', example: 'Aniline + nước $\\text{Br}_2$, amine + $\\text{HCl}$ tính muối.', targetQuestionCount: 8 }
    ],
    practiceCoverage: {
      targetQuestionCount: 16,
      minimumQuestionsPerSubType: 6,
      requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
      requiredRepresentations: ['text', 'equation'],
      masteryHoldoutCount: 2
    }
  },
  {
    id: 'chem12-qt07',
    topicId: 'chem12-t03',
    courseId: 'grade12:chemistry',
    moduleId: 'chem12-m3',
    lessonIds: ['chem12-kntt-l7'],
    outcomeIds: ['out-chem12-m3-02'],
    name: 'Dạng 7: Amino acid và peptide',
    slug: 'amino-acid-va-peptide',
    description: 'Hiểu tính lưỡng tính, điện di của amino acid, liên kết peptide, phản ứng màu biuret và thủy phân peptide.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề nêu glycine, alanine, glutamic acid, lysine, pH đẳng điện, liên kết $-\\text{CO}-\\text{NH}-$ hoặc phản ứng màu biuret.'
    ],
    solvingSteps: [
      'Đếm số nhóm $-\\text{NH}_2$ và $-\\text{COOH}$ để xác định môi trường dung dịch và hướng điện di.',
      'Đếm số liên kết peptide = số mắt xích amino acid trừ 1 (chỉ từ tripeptide trở lên mới có phản ứng biuret).',
      'Với bài toán thủy phân: bảo toàn số mol amino acid hoặc bảo toàn khối lượng.'
    ],
    commonMistakes: [
      'Nghĩ dipeptide cũng có phản ứng màu biuret.',
      'Quên tính số liên kết peptide là $k - 1$ thay vì $k$.'
    ],
    subTypes: [
      { id: 'chem12-qt07-st-amino-acid', name: 'Cấu tạo, tính lưỡng tính và điện di của amino acid', example: 'Đổi màu quỳ tím và hướng điện di của Gly, Glu, Lys theo pH.', targetQuestionCount: 8 },
      { id: 'chem12-qt07-st-peptide-biuret', name: 'Peptide, liên kết peptide và phản ứng màu biuret', example: 'Đếm liên kết peptide và thủy phân trong NaOH.', targetQuestionCount: 8 }
    ],
    practiceCoverage: {
      targetQuestionCount: 16,
      minimumQuestionsPerSubType: 6,
      requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
      requiredRepresentations: ['text', 'equation'],
      masteryHoldoutCount: 2
    }
  },
  {
    id: 'chem12-qt08',
    topicId: 'chem12-t03',
    courseId: 'grade12:chemistry',
    moduleId: 'chem12-m3',
    lessonIds: ['chem12-kntt-l8'],
    outcomeIds: ['out-chem12-m3-03'],
    name: 'Dạng 8: Protein và enzyme',
    slug: 'protein-va-enzyme',
    description: 'Nắm khái niệm protein, hiện tượng đông tụ, phản ứng màu biuret / $\\text{HNO}_3$ và vai trò xúc tác đặc hiệu của enzyme.',
    difficulty: 'easy',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề nêu albumin, lòng trắng trứng, đông tụ nhiệt/acid, phản ứng với $\\text{HNO}_3$ đặc hoặc xúc tác enzyme.'
    ],
    solvingSteps: [
      'Phân biệt hiện tượng đông tụ vật lí (nhiệt, acid, muối kim loại nặng) với thủy phân cắt mạch.',
      'Ghi nhớ hai phản ứng màu của protein: biuret ($\\text{Cu(OH)}_2/\\text{OH}^-$ → tím) và $\\text{HNO}_3$ đặc (→ vàng).',
      'Nêu đặc điểm nổi bật của enzyme: xúc tác sinh học có tính chọn lọc (đặc hiệu) cao, hoạt động tốt ở điều kiện êm dịu.'
    ],
    commonMistakes: [
      'Nhầm đông tụ protein là phản ứng thủy phân.',
      'Cho rằng đun sôi $100^\\circ\\text{C}$ làm tăng hoạt tính của mọi enzyme.'
    ],
    subTypes: [
      { id: 'chem12-qt08-st-protein-props', name: 'Tính chất hóa học và sự đông tụ của protein', example: 'Luộc trứng, nấu riêu cua, phản ứng màu với $\\text{HNO}_3$ và biuret.', targetQuestionCount: 8 },
      { id: 'chem12-qt08-st-enzyme-role', name: 'Cấu tạo và vai trò xúc tác của enzyme', example: 'Tính đặc hiệu, điều kiện nhiệt độ/pH tối ưu và ứng dụng.', targetQuestionCount: 8 }
    ],
    practiceCoverage: {
      targetQuestionCount: 16,
      minimumQuestionsPerSubType: 6,
      requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
      requiredRepresentations: ['text'],
      masteryHoldoutCount: 2
    }
  }
];
