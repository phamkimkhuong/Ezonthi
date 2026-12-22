import type { TheoryBlock } from '@/data/schema';

export const bio12Module8Theory: TheoryBlock[] = [
  {
    id: 'tb-bio12-m8-01',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m8',
    lessonIds: ['bio12-kntt-l23'],
    outcomeIds: ['out-bio12-m8-01'],
    questionTypeIds: ['bio12-qt23'],
    sourceIds: ['bio12-source-official-program', 'bio12-source-kntt-textbook'],
    title: 'Sinh thái học phục hồi và bảo tồn đa dạng sinh vật',
    objectives: ['Nêu rõ 3 cấp độ đa dạng sinh học và các nguyên nhân suy giảm do hoạt động của con người.', 'Phân biệt bảo tồn tại chỗ (in-situ) với bảo tồn chuyển chỗ (ex-situ) và các kĩ thuật sinh thái học phục hồi.'],
    content: [
      'Đa dạng sinh học gồm 3 cấp độ: đa dạng di truyền (trong cùng một loài), đa dạng loài (số lượng và độ đồng đều loài trong quần xã) và đa dạng hệ sinh thái. Nguyên nhân hàng đầu gây suy giảm hiện nay là mất và phân mảnh môi trường sống tự nhiên, sau đó là khai thác quá mức, ô nhiễm, loài ngoại lai xâm hại và biến đổi khí hậu.',
      'Bảo tồn tại chỗ (in-situ: vườn quốc gia, khu bảo tồn thiên nhiên, khu dự trữ sinh quyển) bảo vệ nguyên vẹn loài cùng hệ sinh thái tự nhiên. Bảo tồn chuyển chỗ (ex-situ: vườn thú, vườn thực vật, ngân hàng hạt giống/gene) giúp cứu giữ khẩn cấp các loài cực kì nguy cấp. Sinh thái học phục hồi dùng các biện pháp như xử lí sinh học (bioremediation — dùng vi sinh vật/thực vật làm sạch đất nước) và hành lang sinh thái.'
    ].join('\n\n'),
    formulas: [

    ],
    keyPoints: [
      '3 cấp độ đa dạng: Di truyền → Loài → Hệ sinh thái.',
      'In-situ = tại chỗ (Vườn quốc gia Cúc Phương, Cát Tiên); Ex-situ = chuyển chỗ (vườn thú, ngân hàng gene).',
      'Tạo hành lang sinh thái nối các mảnh rừng bị chia cắt giúp tăng dòng gene và giảm giao phối gần.'
    ],
    workedExamples: [
      {
        id: 'ex-bio12-m8-01-a',
        title: 'Phân biệt xử lí sinh học (bioremediation)',
        problem: 'Người ta trồng cỏ vetiver và thả vi sinh vật phân giải dầu tại khu đất nhiễm kim loại nặng và dầu tràn. Đây là biện pháp gì?',
        steps: ['Dùng sinh vật sống để loại bỏ/chuyển hóa chất ô nhiễm ra khỏi môi trường.', 'Kỹ thuật này là xử lí sinh học (bioremediation) trong sinh thái học phục hồi.'],
        answer: 'Xử lí sinh học (bioremediation)'
      }
    ],
    checkpoints: [
      {
        id: 'cp-bio12-m8-01-a',
        question: 'Hình thức nào sau đây là bảo tồn chuyển chỗ (ex-situ)?',
        options: ['Ngân hàng hạt giống và vườn thực vật', 'Vườn quốc gia Cúc Phương', 'Khu bảo tồn biển Cù Lao Chàm', 'Khu dự trữ sinh quyển Cần Giờ'],
        correctAnswer: 'A',
        explanation: 'Ngân hàng hạt giống/vườn thực vật lưu giữ nguồn gene bên ngoài môi trường sống tự nhiên ban đầu.'
      },
      {
        id: 'cp-bio12-m8-01-b',
        question: 'Nguyên nhân trực tiếp lớn nhất làm suy giảm đa dạng sinh học toàn cầu hiện nay là:',
        options: ['Mất và phân mảnh môi trường sống tự nhiên', 'Sự tăng cường bảo tồn vườn quốc gia', 'Hiện tượng mưa theo mùa', 'Quá trình quang hợp ở thực vật'],
        correctAnswer: 'A',
        explanation: 'Chặt phá rừng và chuyển đổi đất làm thu hẹp và chia cắt sinh cảnh của hàng loạt loài.'
      }
    ],
    orderIndex: 1,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-bio12-m8-02',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m8',
    lessonIds: ['bio12-kntt-l24'],
    outcomeIds: ['out-bio12-m8-02'],
    questionTypeIds: ['bio12-qt24'],
    sourceIds: ['bio12-source-official-program', 'bio12-source-kntt-textbook'],
    title: 'Phát triển bền vững & ứng phó biến đổi khí hậu',
    objectives: ['Trình bày khái niệm và 3 trụ cột của phát triển bền vững, phân biệt các loại tài nguyên thiên nhiên.', 'Đề xuất giải pháp thiết thực trong kinh tế tuần hoàn, nông nghiệp bền vững và ứng phó biến đổi khí hậu.'],
    content: [
      'Phát triển bền vững là sự phát triển đáp ứng nhu cầu của hiện tại mà không làm ảnh hưởng đến khả năng đáp ứng nhu cầu của thế hệ tương lai, dựa trên 3 trụ cột cân bằng: tăng trưởng kinh tế, công bằng xã hội và bảo vệ môi trường.',
      'Trong ứng phó biến đổi khí hậu, cần phối hợp hai hướng: giảm thiểu (mitigation — giảm phát thải $\\text{CO}_2, \\text{CH}_4$ bằng năng lượng tái tạo, tiết kiệm điện, trồng rừng) và thích ứng (adaptation — tăng sức chống chịu bằng giống cây chịu hạn/mặn, đê chắn sóng, quy hoạch đô thị thoát nước). Tài nguyên tái tạo (rừng, nước ngọt, hải sản) vẫn có thể suy kiệt nếu tốc độ khai thác vượt quá tốc độ phục hồi tự nhiên.'
    ].join('\n\n'),
    formulas: [

    ],
    keyPoints: [
      '3 loại tài nguyên: Vô hạn (gió, nắng, thủy triều), Tái tạo (rừng, đất màu, nước ngọt, sinh vật), Không tái tạo (than, dầu mỏ, khoáng sản).',
      'Kinh tế tuần hoàn: Giảm thiểu – Tái sử dụng – Tái chế (hạn chế rác thải ra bãi chôn lấp).',
      'Giảm thiểu BĐKH = cắt khí nhà kính; Thích ứng BĐKH = sống chung an toàn với tác động khí hậu.'
    ],
    workedExamples: [
      {
        id: 'ex-bio12-m8-02-a',
        title: 'Phân biệt Giảm thiểu và Thích ứng BĐKH',
        problem: 'Phân loại: (1) Lắp điện mặt trời thay nhà máy nhiệt điện than; (2) Lai tạo giống lúa chịu mặn ở Đồng bằng sông Cửu Long.',
        steps: ['(1) Giảm trực tiếp phát thải $\\text{CO}_2$ ⇒ Giảm thiểu (mitigation).', '(2) Giúp nông dân duy trì sản xuất khi nước biển dâng xâm nhập mặn ⇒ Thích ứng (adaptation).'],
        answer: '(1) Giảm thiểu; (2) Thích ứng'
      }
    ],
    checkpoints: [
      {
        id: 'cp-bio12-m8-02-a',
        question: 'Ba trụ cột cốt lõi của phát triển bền vững là:',
        options: ['Kinh tế, Xã hội và Môi trường', 'Công nghiệp, Khai khoáng và Nhiệt điện', 'Đô thị hóa, Phá rừng và Hóa chất', 'Tiêu dùng nhanh, Nhựa dùng 1 lần và Xuất khẩu'],
        correctAnswer: 'A',
        explanation: 'Phát triển bền vững đòi hỏi sự hài hòa giữa Kinh tế – Xã hội – Môi trường.'
      },
      {
        id: 'cp-bio12-m8-02-b',
        question: 'Tài nguyên nào sau đây thuộc nhóm tài nguyên KHÔNG tái tạo?',
        options: ['Than đá và dầu mỏ', 'Năng lượng gió', 'Ánh sáng Mặt Trời', 'Quần thể cá biển'],
        correctAnswer: 'A',
        explanation: 'Nhiên liệu hóa thạch cần hàng trăm triệu năm hình thành nên không thể tái tạo theo thang thời gian con người.'
      }
    ],
    orderIndex: 2,
    reviewStatus: 'source_checked'
  }
];
