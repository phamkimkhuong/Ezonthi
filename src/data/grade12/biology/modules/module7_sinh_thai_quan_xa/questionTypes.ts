import type { CourseQuestionType } from '@/data/schema';

export const g12BiologyModule7QuestionTypes: CourseQuestionType[] = [
  {
    id: 'bio12-qt20',
    topicId: 'bio12-t07',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m7',
    lessonIds: ['bio12-kntt-l20'],
    outcomeIds: ['out-bio12-m7-01'],
    name: 'Dạng 20: Quần xã sinh vật & mối quan hệ giữa các loài',
    slug: 'quan-xa-va-quan-he-khac-loai',
    description: 'Nhận biết độ đa dạng quần xã, phân biệt loài ưu thế – đặc trưng – chủ chốt, và phân loại chính xác 7 mối quan hệ sinh thái giữa các loài.',
    difficulty: 'easy',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề nêu cặp loài cụ thể như địa y (tảo–nấm), cá ép bám cá mập, cây tầm gửi trên cây gỗ, tảo giáp nở hoa gây chết cá.',
      'Bài hỏi khái niệm loài ưu thế, loài đặc trưng, loài chủ chốt (keystone species).'
    ],
    solvingSteps: [
      'Gán dấu tác động (+, -, 0) cho từng loài trong cặp tương tác.',
      'Phân biệt mức độ bắt buộc (cộng sinh vs hợp tác) và có vật chủ/tác động gián tiếp không (kí sinh vs ức chế–cảm nhiễm).',
      'Với đặc trưng quần xã, tách bạch loài số lượng nhiều (ưu thế), chỉ có ở quần xã đó (đặc trưng) và giữ cân bằng lưới thức ăn (chủ chốt).'
    ],
    commonMistakes: [
      'Nhầm tảo nở hoa tiết độc giết cá là cạnh tranh (đúng là ức chế–cảm nhiễm!).',
      'Nhầm cây phong lan bám thân cây gỗ là kí sinh (đúng là hội sinh!).'
    ],
    subTypes: [
      { id: 'bio12-qt20-st-dac-trung-qx', name: 'Thành phần loài & phân tầng quần xã', example: 'Loài có số lượng lớn, sinh khối cao chi phối mạnh môi trường gọi là gì?', targetQuestionCount: 8 },
      { id: 'bio12-qt20-st-quan-he-loai', name: 'Mối quan hệ hỗ trợ & đối kháng khác loài', example: 'Mối quan hệ giữa tảo giáp nở hoa tiết độc gây chết cá là gì?', targetQuestionCount: 8 }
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
    id: 'bio12-qt21',
    topicId: 'bio12-t07',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m7',
    lessonIds: ['bio12-kntt-l21'],
    outcomeIds: ['out-bio12-m7-02'],
    name: 'Dạng 21: Hệ sinh thái, chuỗi/lưới thức ăn & dòng năng lượng',
    slug: 'he-sinh-thai-va-dong-nang-luong',
    description: 'Nắm vững cấu trúc hệ sinh thái, sinh vật sản xuất/tiêu thụ/phân giải, bậc dinh dưỡng, tháp sinh thái và bài toán hiệu suất sinh thái (~10%).',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề cho chuỗi/lưới thức ăn yêu cầu đếm số chuỗi, bậc dinh dưỡng hoặc loài tiêu thụ bậc mấy.',
      'Đề cho mức năng lượng ở sinh vật sản xuất và yêu cầu tính năng lượng truyền lên bậc trên.'
    ],
    solvingSteps: [
      'Nhớ quy ước: SV sản xuất = bậc dinh dưỡng cấp 1; SV tiêu thụ bậc 1 = bậc dinh dưỡng cấp 2.',
      'Tính hiệu suất sinh thái $H = \\frac{E_{n}}{E_{n-1}} \\times 100\\%$.',
      'Với tháp sinh thái, nhớ tháp năng lượng LUÔN có đáy rộng đỉnh nhọn (không bao giờ đảo ngược!).'
    ],
    commonMistakes: [
      'Nhầm "sinh vật tiêu thụ bậc 2" là "bậc dinh dưỡng cấp 2" (đúng là bậc dinh dưỡng cấp 3!).',
      'Quên đổi đơn vị (J, kJ, kcal) khi tính hiệu suất sinh thái.'
    ],
    subTypes: [
      { id: 'bio12-qt21-st-chuoi-thap', name: 'Chuỗi/lưới thức ăn & 3 dạng tháp sinh thái', example: 'Trong chuỗi Cỏ → Sâu → Ếch → Rắn, ếch là bậc dinh dưỡng cấp mấy?', targetQuestionCount: 8 },
      { id: 'bio12-qt21-st-hieu-suat', name: 'Tính hiệu suất sinh thái & dòng năng lượng', example: 'Cỏ tích lũy $10^5$ kcal, hiệu suất mỗi bậc 10%. SV tiêu thụ bậc 2 nhận bao nhiêu kcal?', targetQuestionCount: 8 }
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
    id: 'bio12-qt22',
    topicId: 'bio12-t07',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m7',
    lessonIds: ['bio12-kntt-l22'],
    outcomeIds: ['out-bio12-m7-03'],
    name: 'Dạng 22: Diễn thế sinh thái, sinh quyển & chu trình sinh–địa–hóa',
    slug: 'dien-the-sinh-thai-chu-trinh',
    description: 'Nắm vững nguyên nhân, đặc điểm hai dạng diễn thế sinh thái, các khu sinh học lớn của sinh quyển và 3 chu trình sinh–địa–hóa (C, N, $\\text{H}_2\\text{O}$).',
    difficulty: 'easy',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề mô tả sự phục hồi rừng sau cháy/khai thác hoặc đảo núi lửa mới nguội.',
      'Bài hỏi vai trò vi khuẩn cố định đạm/phản nitrat hóa hoặc nguồn phát thải $\\text{CO}_2$ gây hiệu ứng nhà kính.'
    ],
    solvingSteps: [
      'Xác định điểm xuất phát của diễn thế: chưa có đất/sinh vật (nguyên sinh) hay đã từng có quần xã (thứ sinh).',
      'Với chu trình carbon, kiểm tra chiều quang hợp (hấp thụ $\\text{CO}_2$) ↔ hô hấp/đốt nhiên liệu hóa thạch (thải $\\text{CO}_2$).',
      'Với chu trình nitrogen, phân biệt cố định đạm, amon hóa, nitrat hóa và phản nitrat hóa.'
    ],
    commonMistakes: [
      'Nhầm vi khuẩn phản nitrat hóa là vi khuẩn bổ sung đạm cho đất (nó chuyển $\\text{NO}_3^-$ thành $\\text{N}_2$ bay mất!).',
      'Nhầm khu sinh học đài nguyên (tundra) có độ đa dạng cao hơn rừng mưa nhiệt đới.'
    ],
    subTypes: [
      { id: 'bio12-qt22-st-dien-the-biome', name: 'Diễn thế sinh thái & các khu sinh học', example: 'Quá trình phục hồi thảm thực vật sau cháy rừng thuộc dạng diễn thế nào?', targetQuestionCount: 8 },
      { id: 'bio12-qt22-st-chu-trinh', name: 'Chu trình carbon, nitrogen và nước', example: 'Nhóm vi sinh vật nào chuyển hóa $\\text{N}_2$ khí quyển thành $\\text{NH}_4^+$ cho cây?', targetQuestionCount: 8 }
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
