import type { CourseQuestionType } from '@/data/schema';

export const g12BiologyModule8QuestionTypes: CourseQuestionType[] = [
  {
    id: 'bio12-qt23',
    topicId: 'bio12-t08',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m8',
    lessonIds: ['bio12-kntt-l23'],
    outcomeIds: ['out-bio12-m8-01'],
    name: 'Dạng 23: Sinh thái học phục hồi và bảo tồn đa dạng sinh vật',
    slug: 'phuc-hoi-va-bao-ton-da-dang',
    description: 'Nắm vững 3 cấp độ đa dạng sinh học, các mối đe dọa chính (mất/phân mảnh sinh cảnh, loài ngoại lai, khai thác quá mức, biến đổi khí hậu) và giải pháp phục hồi sinh thái.',
    difficulty: 'easy',
    examFrequency: 'high',
    recognitionSigns: [
      'Bài phân loại ví dụ vườn quốc gia (in-situ) vs vườn thú/ngân hàng gene (ex-situ).',
      'Bài hỏi về hành lang sinh thái, phục hồi sinh học (bioremediation) và tăng cường sinh học.'
    ],
    solvingSteps: [
      'Xác định phương pháp bảo tồn giữ loài ngay trong sinh cảnh tự nhiên (in-situ) hay chuyển ra ngoài (ex-situ).',
      'Phân biệt phục hồi sinh học (dùng SV phân giải chất ô nhiễm) với làm giàu/tăng cường sinh học (bổ sung loài có ích thiếu hụt).',
      'Đối chiếu mục tiêu bảo tồn gắn với sinh kế bền vững cộng đồng.'
    ],
    commonMistakes: [
      'Nhầm lẫn 3 cấp độ đa dạng sinh học (di truyền – loài – hệ sinh thái).',
      'Đánh đồng phục hồi sinh học với trồng rừng bằng một loài cây ngoại lai duy nhất.'
    ],
    subTypes: [
      { id: 'bio12-qt23-st-da-dang-de-doa', name: 'Cấp độ đa dạng sinh học & nguyên nhân suy giảm', example: 'Nguyên nhân hàng đầu làm suy giảm đa dạng sinh học hiện nay là gì?', targetQuestionCount: 8 },
      { id: 'bio12-qt23-st-bao-ton-phuc-hoi', name: 'Bảo tồn nội vi/ngoại vi & phục hồi sinh thái', example: 'Ngân hàng hạt giống và vườn thú thuộc hình thức bảo tồn nào?', targetQuestionCount: 8 }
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
    id: 'bio12-qt24',
    topicId: 'bio12-t08',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m8',
    lessonIds: ['bio12-kntt-l24'],
    outcomeIds: ['out-bio12-m8-02'],
    name: 'Dạng 24: Phát triển bền vững & ứng phó biến đổi khí hậu',
    slug: 'phat-trien-ben-vung',
    description: 'Hiểu khái niệm phát triển bền vững, năng lượng tái tạo, nông nghiệp bền vững, tái chế rác thải và các biện pháp giảm thiểu/thích ứng biến đổi khí hậu.',
    difficulty: 'easy',
    examFrequency: 'high',
    recognitionSigns: [
      'Bài hỏi về 3 trụ cột phát triển bền vững, dấu chân sinh thái (ecological footprint) hay kinh tế tuần hoàn.',
      'Bài phân biệt giải pháp GIẢM THIỂU (mitigation) và THÍCH ỨNG (adaptation) biến đổi khí hậu.'
    ],
    solvingSteps: [
      'Đánh giá xem giải pháp có đảm bảo cân bằng cả Kinh tế, Xã hội và Môi trường không.',
      'Phân biệt giảm thiểu (cắt phát thải khí nhà kính) với thích ứng (chống chịu hậu quả như đê biển, giống chịu mặn).',
      'Loại bỏ các biện pháp cực đoan hoặc chỉ ưu tiên lợi nhuận ngắn hạn.'
    ],
    commonMistakes: [
      'Nhầm xây đê chống ngập là giảm thiểu phát thải (đúng là THÍCH ỨNG biến đổi khí hậu!).',
      'Cho rằng tài nguyên tái tạo không bao giờ cạn kiệt dù khai thác vô độ.'
    ],
    subTypes: [
      { id: 'bio12-qt24-st-ben-vung-nl', name: '3 trụ cột bền vững & sử dụng tài nguyên', example: 'Tài nguyên nào thuộc nhóm tài nguyên tái tạo nhưng vẫn có thể cạn nếu khai thác quá mức?', targetQuestionCount: 8 },
      { id: 'bio12-qt24-st-bdkh-ung-dung', name: 'Nông nghiệp bền vững & ứng phó BĐKH', example: 'Biện pháp nào thuộc nhóm GIẢM THIỂU biến đổi khí hậu?', targetQuestionCount: 8 }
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
