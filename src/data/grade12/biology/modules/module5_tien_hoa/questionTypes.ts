import type { CourseQuestionType } from '@/data/schema';

export const g12BiologyModule5QuestionTypes: CourseQuestionType[] = [
  {
    id: 'bio12-qt15',
    topicId: 'bio12-t05',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m5',
    lessonIds: ['bio12-kntt-l15'],
    outcomeIds: ['out-bio12-m5-01'],
    name: 'Dạng 15: Các bằng chứng tiến hoá',
    slug: 'cac-bang-chung-tien-hoa',
    description: 'Nhận diện các loại bằng chứng tiến hóa trực tiếp (hóa thạch) và gián tiếp (giải phẫu so sánh, phôi sinh học, địa lí sinh vật học, tế bào – sinh học phân tử).',
    difficulty: 'easy',
    examFrequency: 'high',
    recognitionSigns: [
      'Bài nêu cặp cơ quan như tay người – vây cá voi, cánh chim – cánh bướm, ruột thừa ở người.',
      'Bài so sánh trình tự DNA/amino acid giữa các loài để suy luận quan hệ họ hàng.'
    ],
    solvingSteps: [
      'Xác định nhóm bằng chứng (hóa thạch, giải phẫu so sánh, phôi sinh học, địa lí hay sinh học phân tử).',
      'Với giải phẫu so sánh, kiểm tra "cùng nguồn gốc" (tương đồng) hay "chỉ giống chức năng" (tương tự).',
      'Mức độ tương đồng DNA/amino acid càng cao ⇒ quan hệ họ hàng càng gần.'
    ],
    commonMistakes: [
      'Tưởng bằng chứng giải phẫu so sánh là bằng chứng trực tiếp (bằng chứng TRỰC TIẾP duy nhất là hóa thạch!).',
      'Nhầm gai xương rồng (biến dạng lá) với gai hoa hồng (tế bào biểu bì) là cơ quan tương đồng.'
    ],
    subTypes: [
      { id: 'bio12-qt15-st-giai-phau-hoa-thach', name: 'Hóa thạch & giải phẫu so sánh', example: 'Cánh chim và cánh côn trùng là ví dụ của loại cơ quan nào?', targetQuestionCount: 8 },
      { id: 'bio12-qt15-st-phan-tu-phoi', name: 'Phôi sinh học, địa lí & sinh học phân tử', example: 'Bằng chứng nào chính xác nhất để xác định quan hệ họ hàng giữa các loài?', targetQuestionCount: 8 }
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
    id: 'bio12-qt16',
    topicId: 'bio12-t05',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m5',
    lessonIds: ['bio12-kntt-l16'],
    outcomeIds: ['out-bio12-m5-02'],
    name: 'Dạng 16: Quan niệm của Darwin về chọn lọc tự nhiên',
    slug: 'quan-niem-darwin-cltn',
    description: 'Hiểu đúng 3 trụ cột học thuyết Darwin: biến dị cá thể, đấu tranh sinh tồn – chọn lọc tự nhiên, và tích lũy biến dị có lợi hình thành loài mới.',
    difficulty: 'easy',
    examFrequency: 'high',
    recognitionSigns: [
      'Bài so sánh cơ chế cổ hươu cao cổ theo Lamarck và Darwin.',
      'Bài hỏi nguyên liệu tiến hóa, đối tượng tác động của CLTN theo Darwin và hạn chế của Darwin.'
    ],
    solvingSteps: [
      'Phân biệt biến dị phát sinh trước (ngẫu nhiên) với quá trình chọn lọc của môi trường diễn ra sau.',
      'Loại các câu diễn đạt "sinh vật cố gắng vươn / tự biến đổi để thích nghi".',
      'Nhớ rõ hạn chế lịch sử của Darwin: chưa biết nguyên nhân phát sinh biến dị và cơ chế di truyền (gene).'
    ],
    commonMistakes: [
      'Gán nhầm "tập luyện lâu dài làm biến đổi cơ quan rồi truyền cho con" vào thuyết Darwin.',
      'Cho rằng Darwin đã giải thích được bằng đột biến gene và NST.'
    ],
    subTypes: [
      { id: 'bio12-qt16-st-co-che-darwin', name: 'Biến dị cá thể & chọn lọc tự nhiên', example: 'Theo Darwin, nguyên liệu chủ yếu của chọn lọc tự nhiên là gì?', targetQuestionCount: 8 },
      { id: 'bio12-qt16-st-phan-biet-han-che', name: 'Phân biệt Darwin–Lamarck & hạn chế lịch sử', example: 'Hạn chế lớn nhất trong học thuyết tiến hóa của Darwin là gì?', targetQuestionCount: 8 }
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
    id: 'bio12-qt17',
    topicId: 'bio12-t05',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m5',
    lessonIds: ['bio12-kntt-l17'],
    outcomeIds: ['out-bio12-m5-03'],
    name: 'Dạng 17: Thuyết tiến hoá tổng hợp hiện đại & tiến hoá lớn',
    slug: 'thuyet-tien-hoa-tong-hop-hien-dai',
    description: 'Nắm vững đơn vị tiến hóa cơ sở (quần thể), tác động của 5 nhân tố tiến hóa, cơ chế cách li sinh sản và cách đọc sơ đồ phát sinh chủng loại.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Bảng so sánh 5 nhân tố: đột biến, dòng gene, chọn lọc tự nhiên, phiêu bạt di truyền, giao phối không ngẫu nhiên.',
      'Tình huống thiên tai làm sụt giảm quần thể (hiệu ứng cổ chai) hoặc vài cá thể lập quần thể mới (hiệu ứng sáng lập).'
    ],
    solvingSteps: [
      'Xác định nhân tố nào làm đổi tần số allele (4 nhân tố đầu) vs nhân tố KHÔNG làm đổi tần số allele (giao phối không ngẫu nhiên).',
      'Nhận diện tính có hướng (chỉ CLTN) vs vô hướng.',
      'Với hình thành loài, phân biệt khác khu (cách li địa lí) và cùng khu (tập tính, sinh thái, đa bội).'
    ],
    commonMistakes: [
      'Cho rằng giao phối không ngẫu nhiên làm thay đổi tần số allele.',
      'Nhầm cách li địa lí luôn dẫn tới hình thành loài mới ngay lập tức.'
    ],
    subTypes: [
      { id: 'bio12-qt17-st-nhan-to-th', name: '5 nhân tố tiến hóa & đơn vị tiến hóa', example: 'Nhân tố tiến hóa nào vừa làm thay đổi tần số allele vừa có hướng?', targetQuestionCount: 8 },
      { id: 'bio12-qt17-st-hinh-thanh-loai', name: 'Cách li sinh sản, hình thành loài & tiến hóa lớn', example: 'Hiệu ứng cổ chai thuộc nhân tố tiến hóa nào?', targetQuestionCount: 8 }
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
