import type { CourseQuestionType } from '@/data/schema';

export const g12BiologyModule4QuestionTypes: CourseQuestionType[] = [
  {
    id: 'bio12-qt14',
    topicId: 'bio12-t04',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m4',
    lessonIds: ['bio12-kntt-l14'],
    outcomeIds: ['out-bio12-m4-01'],
    name: 'Dạng 14: Di truyền quần thể & định luật Hardy–Weinberg',
    slug: 'di-truyen-quan-the-hardy-weinberg',
    description: 'Giải bài toán vốn gene, tần số allele, cấu trúc tự thụ phấn qua $n$ thế hệ và kiểm tra/áp dụng cân bằng di truyền Hardy–Weinberg.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề cho cấu trúc kiểu gene dạng $d\\,AA + h\\,Aa + r\\,aa = 1$ hoặc tỉ lệ kiểu hình lặn $aa$.',
      'Yêu cầu tìm tần số allele, trạng thái sau $n$ thế hệ tự phối hay xác định quần thể có cân bằng không.'
    ],
    solvingSteps: [
      'Tính tần số allele: $p_A = d + h/2$, $q_a = r + h/2$ (kiểm tra $p + q = 1$).',
      'Nếu tự phối $n$ thế hệ: $h_n = h/2^n$, phần giảm chia đều cho $AA$ và $aa$.',
      'Nếu ngẫu phối cân bằng: $p^2 AA + 2pq Aa + q^2 aa = 1$; kiểm tra nhanh $h^2 = 4dr$.'
    ],
    commonMistakes: [
      'Lấy thẳng tỉ lệ kiểu hình lặn ($aa = 0{,}04$) làm $q$ thay vì lấy căn ($q = \\sqrt{0{,}04} = 0{,}2$).',
      'Tính $Aa = pq$ quên nhân 2 ($Aa = 2pq$).'
    ],
    subTypes: [
      { id: 'bio12-qt14-st-tan-so-tu-phoi', name: 'Tần số allele & quần thể tự phối', example: 'Từ 0,4 AA : 0,4 Aa : 0,2 aa sau 2 thế hệ tự phối có tỉ lệ Aa là bao nhiêu?', targetQuestionCount: 8 },
      { id: 'bio12-qt14-st-hardy-weinberg', name: 'Cân bằng Hardy–Weinberg & xác suất', example: 'Quần thể cân bằng có 4% cây hoa trắng ($aa$). Tần số $Aa$ là bao nhiêu?', targetQuestionCount: 8 }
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
