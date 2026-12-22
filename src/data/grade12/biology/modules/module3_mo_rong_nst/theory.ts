import type { TheoryBlock } from '@/data/schema';

export const bio12Module3Theory: TheoryBlock[] = [
  {
    id: 'tb-bio12-m3-01',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m3',
    lessonIds: ['bio12-kntt-l12'],
    outcomeIds: ['out-bio12-m3-01'],
    questionTypeIds: ['bio12-qt12'],
    sourceIds: ['bio12-source-official-program', 'bio12-source-kntt-textbook'],
    title: 'Di truyền gene ngoài nhân',
    objectives: ['Giải thích được nguyên nhân tính trạng do gene ngoài nhân luôn di truyền theo dòng mẹ.', 'Phân biệt rõ di truyền ngoài nhân với di truyền gene trong nhân (thường và X/Y).'],
    content: [
      'Ngoài nhân tế bào, DNA còn tồn tại dạng vòng nhỏ trong ti thể (ở cả động vật, thực vật, nấm) và lục lạp (ở thực vật, tảo). Năm 1909, K. Correns thực hiện lai thuận nghịch màu lá trên cây hoa phấn (Mirabilis jalapa) và phát hiện đời con luôn có kiểu hình giống cây mẹ.',
      'Nguyên nhân: khi thụ tinh, giao tử đực (hạt phấn/tinh trùng) gần như chỉ đóng góp nhân, còn tế bào chất (chứa ti thể, lục lạp) của hợp tử hầu hết bắt nguồn từ giao tử cái (trứng/noãn). Tuy nhiên, do bào quan phân chia ngẫu nhiên trong nguyên phân nên trên cùng một cơ thể vẫn có thể xuất hiện khảm (lá đốm xanh–trắng).'
    ].join('\n\n'),
    formulas: [

    ],
    keyPoints: [
      'Lai thuận ≠ Lai nghịch; cả hai phép lai đều cho đời con giống hệt MẸ.',
      'Mẹ mang đột biến ti thể truyền cho 100% con (cả trai lẫn gái) — khác với bệnh trên X.',
      'DNA ti thể được dùng rộng rãi trong pháp y và nghiên cứu tiến hóa theo dòng mẹ.'
    ],
    workedExamples: [
      {
        id: 'ex-bio12-m3-01-a',
        title: 'Dự đoán đời con khi lai cây hoa phấn',
        problem: 'Lấy hạt phấn từ cây lá xanh thụ phấn cho noãn của cây lá trắng. Đời con có kiểu hình lá gì?',
        steps: ['Màu lá hoa phấn do gene trong lục lạp (ngoài nhân) quy định.', 'Cây mẹ (nhận phấn) lá trắng nên truyền lục lạp lá trắng cho đời con.'],
        answer: '100% cây lá trắng'
      }
    ],
    checkpoints: [
      {
        id: 'cp-bio12-m3-01-a',
        question: 'Trong tế bào thực vật, gene ngoài nhân nằm ở hai bào quan nào?',
        options: ['Ti thể và lục lạp', 'Ribosome và bộ máy Golgi', 'Không bào và nhân con', 'Màng sinh chất và thành tế bào'],
        correctAnswer: 'A',
        explanation: 'Chỉ ti thể và lục lạp chứa hệ DNA vòng nhỏ riêng.'
      },
      {
        id: 'cp-bio12-m3-01-b',
        question: 'Một người bố mắc bệnh do đột biến gene ti thể, người mẹ hoàn toàn bình thường. Xác suất các con mắc bệnh là:',
        options: ['0%', '50%', '100%', '25%'],
        correctAnswer: 'A',
        explanation: 'Bố không truyền ti thể cho con qua tinh trùng.'
      }
    ],
    orderIndex: 1,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-bio12-m3-02',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m3',
    lessonIds: ['bio12-kntt-l13'],
    outcomeIds: ['out-bio12-m3-02'],
    questionTypeIds: ['bio12-qt13'],
    sourceIds: ['bio12-source-official-program', 'bio12-source-kntt-textbook'],
    title: 'Tương tác kiểu gene – môi trường & chọn giống',
    objectives: ['Giải thích được mối quan hệ giữa kiểu gene, môi trường và kiểu hình; định nghĩa mức phản ứng.', 'Phân biệt mức phản ứng rộng (tính trạng số lượng) và hẹp (tính trạng chất lượng); hiểu các phương pháp tạo giống.'],
    content: [
      'Thường biến là những biến đổi về kiểu hình của cùng một kiểu gene phát sinh trong đời cá thể dưới ảnh hưởng trực tiếp của môi trường. Thường biến giúp sinh vật thích nghi linh hoạt nhưng KHÔNG làm thay đổi kiểu gene và KHÔNG di truyền.',
      'Tập hợp các kiểu hình của cùng một kiểu gene tương ứng với các môi trường khác nhau gọi là mức phản ứng (do kiểu gene quy định và di truyền được). Thường tính trạng chất lượng (tỉ lệ bơ sữa, màu lông) có mức phản ứng hẹp; tính trạng số lượng (sản lượng sữa, năng suất lúa) có mức phản ứng rộng.'
    ].join('\n\n'),
    formulas: [

    ],
    keyPoints: [
      'Muốn xác định mức phản ứng ở thực vật: nhân giống vô tính (cùng 1 kiểu gene) rồi trồng ở nhiều môi trường khác nhau.',
      'Ưu thế lai cao nhất ở thế hệ $F_1$, nhưng giảm dần qua các thế hệ tiếp theo do tăng tỉ lệ đồng hợp tử.',
      'Trong nông nghiệp: giống tốt (kiểu gene) quyết định năng suất tối đa, kỹ thuật chăm sóc (môi trường) giúp đạt mức tối đa đó.'
    ],
    workedExamples: [
      {
        id: 'ex-bio12-m3-02-a',
        title: 'Xác định mức phản ứng ở cây mía',
        problem: 'Để xác định mức phản ứng của một giống mía về hàm lượng đường, cách làm nào đúng nhất?',
        steps: ['Cần đảm bảo các cây thí nghiệm có CÙNG kiểu gene.', 'Tạo nhiều cây từ giâm cành (vô tính) của 1 cây mía mẹ, sau đó trồng ở các điều kiện đất và phân bón khác nhau.'],
        answer: 'Nhân giống vô tính rồi trồng ở nhiều điều kiện môi trường khác nhau'
      }
    ],
    checkpoints: [
      {
        id: 'cp-bio12-m3-02-a',
        question: 'Đặc điểm nào thuộc về THƯỜNG BIẾN?',
        options: ['Biến đổi kiểu hình đồng loạt, định hướng và không di truyền', 'Biến đổi đột ngột DNA và di truyền qua sinh sản hữu tính', 'Luôn gây chết cho cá thể', 'Phát sinh ngẫu nhiên vô hướng'],
        correctAnswer: 'A',
        explanation: 'Thường biến chỉ thay đổi kiểu hình theo môi trường, không thay đổi kiểu gene.'
      },
      {
        id: 'cp-bio12-m3-02-b',
        question: 'Vì sao không dùng hạt thu hoạch từ giống ngô lai $F_1$ năng suất cao để gieo trồng tiếp ở vụ sau?',
        options: ['Vì đời $F_2$ bị phân li kiểu gene làm giảm tỉ lệ dị hợp và suy giảm ưu thế lai', 'Vì hạt $F_1$ không bao giờ nảy mầm được', 'Vì môi trường đất biến đổi hoàn toàn', 'Vì cây $F_1$ biến thành cây tam bội'],
        correctAnswer: 'A',
        explanation: 'Ưu thế lai cao nhất ở $F_1$ và giảm dần qua các thế hệ sau do tỉ lệ dị hợp giảm.'
      }
    ],
    orderIndex: 2,
    reviewStatus: 'source_checked'
  }
];
