import type { CourseQuestionType } from '@/data/schema';

export const g12MathModule6QuestionTypes: CourseQuestionType[] = [
  {
    id: 'math12-qt18',
    topicId: 'math12-t06',
    courseId: 'grade12:math',
    moduleId: 'math12-m6',
    lessonIds: ['math12-kntt-l18'],
    outcomeIds: ['out-math12-m6-01'],
    name: 'Dạng 18: Xác suất có điều kiện và công thức nhân xác suất',
    slug: 'xac-suat-co-dieu-kien',
    description: 'Tính xác suất $P(A \\mid B)$ theo định nghĩa, công thức nhân biến cố giao và bảng thống kê hai chiều.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề có cụm từ "biết rằng...", "với điều kiện...", "giả sử đã..." rồi hỏi xác suất xảy ra biến cố khác.',
      'Đề cho bảng phân loại hai chiều theo hai tiêu chí hoặc yêu cầu tính $P(A \\cap B)$ khi hai lần rút không hoàn lại.'
    ],
    solvingSteps: [
      'Xác định rõ đâu là biến cố điều kiện đã biết ($B$ đứng sau dấu $|$) và đâu là biến cố cần tính xác suất ($A$).',
      'Thu hẹp không gian mẫu về đúng nhóm $B$ trên bảng số liệu, hoặc dùng $P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}$.',
      'Nếu đề hỏi biến cố đối trên cùng điều kiện, dùng ngay $P(\\overline{A} \\mid B) = 1 - P(A \\mid B)$.'
    ],
    commonMistakes: [
      'Lấy nhầm mẫu số là tổng cỡ mẫu ban đầu thay vì tổng số phần tử thỏa mãn điều kiện $B$.',
      'Đảo ngược $P(A \\mid B)$ thành $P(B \\mid A)$.'
    ],
    subTypes: [
      {
        id: 'math12-qt18-st-formula',
        name: 'Công thức xác suất có điều kiện và quy tắc nhân',
        example: 'Tính $P(A \\mid B)$, xác suất giao biến cố và kiểm tra biến cố độc lập.',
        targetQuestionCount: 8
      },
      {
        id: 'math12-qt18-st-tree-table',
        name: 'Tính xác suất có điều kiện qua bảng số liệu và không gian mẫu thu hẹp',
        example: 'Đọc bảng phân loại hai chiều hoặc đếm trực tiếp trên tập điều kiện đã biết.',
        targetQuestionCount: 8
      }
    ],
    practiceCoverage: {
      targetQuestionCount: 16,
      minimumQuestionsPerSubType: 6,
      requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
      requiredRepresentations: ['equation', 'table'],
      masteryHoldoutCount: 2
    }
  },
  {
    id: 'math12-qt19',
    topicId: 'math12-t06',
    courseId: 'grade12:math',
    moduleId: 'math12-m6',
    lessonIds: ['math12-kntt-l19'],
    outcomeIds: ['out-math12-m6-02'],
    name: 'Dạng 19: Công thức xác suất toàn phần và công thức Bayes',
    slug: 'xac-suat-toan-phan-va-bayes',
    description: 'Tính xác suất qua các trường hợp phân hoạch đầy đủ và suy ngược xác suất nguyên nhân theo công thức Bayes.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Bài toán có nhiều giai đoạn nối tiếp (chọn dây chuyền/lô hàng/trạng thái trước rồi mới xét kết quả kiểm tra sau).',
      'Đề đã cho biết kết quả ở bước sau xảy ra (sản phẩm hỏng, xét nghiệm dương tính) và hỏi ngược xác suất xuất phát từ một nguồn ở bước đầu.'
    ],
    solvingSteps: [
      'Phân hoạch không gian mẫu thành các biến cố xung khắc từng đôi $(A, \\overline{A})$ và ghi xác suất từng nhánh.',
      'Tính xác suất toàn phần: $P(B) = P(A)\\cdot P(B \\mid A) + P(\\overline{A})\\cdot P(B \\mid \\overline{A})$.',
      'Nếu đề hỏi ngược xác suất nguyên nhân $P(A \\mid B)$, lấy tích nhánh $P(A)\\cdot P(B \\mid A)$ chia cho $P(B)$.'
    ],
    commonMistakes: [
      'Quên nhân trọng số phân hoạch $P(A)$ và $P(\\overline{A})$ khi cộng hai xác suất có điều kiện.',
      'Lấy nguyên xác suất nhánh xuôi $P(B \\mid A)$ làm đáp số cho câu hỏi ngược $P(A \\mid B)$.'
    ],
    subTypes: [
      {
        id: 'math12-qt19-st-total',
        name: 'Công thức xác suất toàn phần',
        example: 'Tính xác suất tổng hợp $P(B)$ theo hai hoặc ba nhánh phân hoạch không gian mẫu.',
        targetQuestionCount: 8
      },
      {
        id: 'math12-qt19-st-bayes',
        name: 'Công thức Bayes và bài toán xác suất hậu nghiệm',
        example: 'Suy ngược xác suất nguyên nhân sau khi đã biết kết quả quan sát $B$ xảy ra.',
        targetQuestionCount: 8
      }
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
