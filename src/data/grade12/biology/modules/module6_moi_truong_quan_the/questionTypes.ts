import type { CourseQuestionType } from '@/data/schema';

export const g12BiologyModule6QuestionTypes: CourseQuestionType[] = [
  {
    id: 'bio12-qt18',
    topicId: 'bio12-t06',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m6',
    lessonIds: ['bio12-kntt-l18'],
    outcomeIds: ['out-bio12-m6-01'],
    name: 'Dạng 18: Môi trường, nhân tố sinh thái & giới hạn sinh thái',
    slug: 'moi-truong-nhan-to-gioi-han-sinh-thai',
    description: 'Nắm vững 4 loại môi trường sống, phân biệt nhân tố vô sinh/hữu sinh, khoảng thuận lợi – chống chịu trong giới hạn sinh thái và khái niệm ổ sinh thái.',
    difficulty: 'easy',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề hỏi về điểm gây chết dưới/trên, khoảng thuận lợi, loài rộng nhiệt vs hẹp nhiệt.',
      'Bài phân biệt nơi ở và ổ sinh thái, loài ưa sáng vs ưa bóng.'
    ],
    solvingSteps: [
      'Kiểm tra xem yếu tố tác động là không sống (nhiệt, ánh sáng, độ ẩm, pH) hay sinh vật (đối thủ, kí sinh, con người).',
      'Với giới hạn sinh thái, xác định loài nào có biên độ rộng hơn (phân bố rộng hơn) hay hẹp hơn.',
      'Với ổ sinh thái, chú ý vai trò, nguồn thức ăn và điều kiện giới hạn.'
    ],
    commonMistakes: [
      'Xếp xác sinh vật đang phân hủy hoàn toàn thành mùn vô cơ hay con người vào sai nhóm (con người là nhân tố hữu sinh!).',
      'Cho rằng hai loài chung nơi ở luôn có ổ sinh thái trùng khít nhau.'
    ],
    subTypes: [
      { id: 'bio12-qt18-st-nhan-to-ghst', name: 'Nhân tố sinh thái & giới hạn sinh thái', example: 'Nhân tố nào thuộc nhóm nhân tố hữu sinh?', targetQuestionCount: 8 },
      { id: 'bio12-qt18-st-o-sinh-thai', name: 'Ổ sinh thái, nơi ở & nhịp sinh học', example: 'Vì sao hai loài chim ăn sâu cùng sống trên 1 tán cây vẫn cùng tồn tại ổn định?', targetQuestionCount: 8 }
    ],
    practiceCoverage: {
      targetQuestionCount: 16,
      minimumQuestionsPerSubType: 6,
      requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
      requiredRepresentations: ['text'],
      masteryHoldoutCount: 2
    }
  },
  {
    id: 'bio12-qt19',
    topicId: 'bio12-t06',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m6',
    lessonIds: ['bio12-kntt-l19'],
    outcomeIds: ['out-bio12-m6-02'],
    name: 'Dạng 19: Sinh thái học quần thể',
    slug: 'sinh-thai-hoc-quan-the',
    description: 'Hiểu 6 đặc trưng cơ bản quần thể, 3 kiểu phân bố (đồng đều, theo nhóm, ngẫu nhiên), tăng trưởng chữ J/S, biến động số lượng và phương pháp bắt–đánh dấu–thả lại.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Bài cho dữ liệu mật độ, tỉ lệ giới tính, tháp tuổi, đường cong chữ J/S.',
      'Bài toán ước tính kích thước quần thể bằng công thức bắt – đánh dấu – thả lại (Lincoln–Petersen).'
    ],
    solvingSteps: [
      'Phân biệt đúng kiểu phân bố (đều → cạnh tranh gay gắt; nhóm → môi trường không đều/tập tính đàn; ngẫu nhiên → môi trường đều, ít cạnh tranh).',
      'Nhận diện dạng tháp tuổi (đang phát triển, ổn định, suy thoái) dựa vào đáy tháp.',
      'Áp dụng công thức ước tính kích thước $N = \\frac{M \\cdot C}{R}$.'
    ],
    commonMistakes: [
      'Nhầm phân bố đồng đều là phổ biến nhất trong tự nhiên (phổ biến nhất là phân bố THEO NHÓM!).',
      'Tính sai tử/mẫu trong công thức bắt–đánh dấu–thả lại.'
    ],
    subTypes: [
      { id: 'bio12-qt19-st-dac-trung-qt', name: 'Đặc trưng quần thể & kiểu phân bố', example: 'Kiểu phân bố nào phổ biến nhất trong tự nhiên?', targetQuestionCount: 8 },
      { id: 'bio12-qt19-st-tang-truong-uoc-tinh', name: 'Tăng trưởng chữ J/S & ước tính kích thước', example: 'Đánh dấu 40 con cá, bắt lại 50 con có 10 con mang dấu. Kích thước ước tính là bao nhiêu?', targetQuestionCount: 8 }
    ],
    practiceCoverage: {
      targetQuestionCount: 16,
      minimumQuestionsPerSubType: 6,
      requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
      requiredRepresentations: ['text', 'equation'],
      masteryHoldoutCount: 2
    }
  }
];
