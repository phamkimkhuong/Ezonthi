import type { CourseQuestionType } from '@/data/schema';

export const g12BiologyModule3QuestionTypes: CourseQuestionType[] = [
  {
    id: 'bio12-qt12',
    topicId: 'bio12-t03',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m3',
    lessonIds: ['bio12-kntt-l12'],
    outcomeIds: ['out-bio12-m3-01'],
    name: 'Dạng 12: Di truyền gene ngoài nhân',
    slug: 'di-truyen-gene-ngoai-nhan',
    description: 'Nắm vững thí nghiệm Correns trên cây hoa phấn, bản chất DNA ti thể/lục lạp và dấu hiệu phân biệt di truyền ngoài nhân.',
    difficulty: 'easy',
    examFrequency: 'high',
    recognitionSigns: [
      'Phép lai thuận và lai nghịch cho đời con 100% giống mẹ.',
      'Bệnh ở người có mẹ mắc bệnh thì toàn bộ con trai lẫn con gái đều mắc bệnh, bố bệnh con bình thường.'
    ],
    solvingSteps: [
      'Kiểm tra xem đời con có đồng nhất giống mẹ ở cả lai thuận lẫn lai nghịch không.',
      'Nhớ rằng hợp tử nhận gần như toàn bộ tế bào chất từ giao tử cái (trứng).',
      'Phân biệt rõ với di truyền liên kết giới tính trên X.'
    ],
    commonMistakes: [
      'Nhầm bệnh ti thể chỉ truyền cho con gái.',
      'Nhầm tỉ lệ phân li 3:1 Mendel xuất hiện ở gene ngoài nhân.'
    ],
    subTypes: [
      { id: 'bio12-qt12-st-co-che-tn', name: 'Đặc điểm & cơ chế di truyền dòng mẹ', example: 'Vì sao đời con của phép lai thuận và nghịch đều giống mẹ?', targetQuestionCount: 8 },
      { id: 'bio12-qt12-st-so-sanh-ud', name: 'Phân biệt ngoài nhân & ứng dụng thực tiễn', example: 'Ứng dụng của DNA ti thể trong truy tìm nguồn gốc theo dòng mẹ.', targetQuestionCount: 8 }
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
    id: 'bio12-qt13',
    topicId: 'bio12-t03',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m3',
    lessonIds: ['bio12-kntt-l13'],
    outcomeIds: ['out-bio12-m3-02'],
    name: 'Dạng 13: Tương tác kiểu gene – môi trường & chọn giống',
    slug: 'tuong-tac-kieu-gene-moi-truong',
    description: 'Hiểu mối quan hệ Kiểu gene + Môi trường → Kiểu hình, tính trạng có mức phản ứng rộng/hẹp và các thành tựu chọn giống tiêu biểu.',
    difficulty: 'easy',
    examFrequency: 'high',
    recognitionSigns: [
      'Ví dụ hoa cẩm tú cầu đổi màu theo pH đất, cáo tuyết đổi màu lông theo mùa, năng suất lúa đổi theo phân bón.',
      'Bài hỏi cách xác định mức phản ứng và phân biệt chọn giống bằng lai hữu tính / đa bội / đột biến.'
    ],
    solvingSteps: [
      'Kiểm tra xem kiểu gene có thay đổi không (cùng 1 giống/clone nhưng đổi môi trường → thường biến).',
      'Nhớ: kiểu gene quy định MỨC PHẢN ỨNG, môi trường quy định kiểu hình cụ thể trong giới hạn đó.',
      'Với câu chọn giống, gắn đúng phương pháp với thành tựu (ưu thế lai F1, đột biến, công nghệ tế bào).'
    ],
    commonMistakes: [
      'Cho rằng "bố mẹ tập thể hình thì con sinh ra cơ bắp to hơn" (thường biến không di truyền).',
      'Nhầm tính trạng số lượng (năng suất) có mức phản ứng hẹp.'
    ],
    subTypes: [
      { id: 'bio12-qt13-st-thuong-bien', name: 'Thường biến & mức phản ứng', example: 'Hoa cẩm tú cầu cùng kiểu gene cho màu xanh/hồng theo pH đất thể hiện điều gì?', targetQuestionCount: 8 },
      { id: 'bio12-qt13-st-chon-giong', name: 'Ứng dụng & thành tựu chọn giống', example: 'Vì sao không dùng cơ thể lai $F_1$ có ưu thế lai cao để làm giống cho đời sau?', targetQuestionCount: 8 }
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
