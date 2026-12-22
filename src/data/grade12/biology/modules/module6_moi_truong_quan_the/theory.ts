import type { TheoryBlock } from '@/data/schema';

export const bio12Module6Theory: TheoryBlock[] = [
  {
    id: 'tb-bio12-m6-01',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m6',
    lessonIds: ['bio12-kntt-l18'],
    outcomeIds: ['out-bio12-m6-01'],
    questionTypeIds: ['bio12-qt18'],
    sourceIds: ['bio12-source-official-program', 'bio12-source-kntt-textbook'],
    title: 'Môi trường, nhân tố sinh thái & giới hạn sinh thái',
    objectives: ['Phân loại 4 môi trường sống và 2 nhóm nhân tố sinh thái (vô sinh, hữu sinh).', 'Giải thích được ý nghĩa của giới hạn sinh thái và ổ sinh thái đối với sự phân bố và cạnh tranh loài.'],
    content: [
      'Nhân tố sinh thái gồm nhân tố vô sinh (nhiệt độ, ánh sáng, nước, độ ẩm, pH, gió...) và nhân tố hữu sinh (mối quan hệ giữa các sinh vật cùng loài và khác loài, trong đó con người là nhân tố hữu sinh có tác động rất lớn).',
      'Giới hạn sinh thái là khoảng giá trị xác định của một nhân tố sinh thái mà trong đó sinh vật có thể tồn tại và phát triển ổn định (gồm khoảng thuận lợi ở giữa và hai khoảng chống chịu ở hai đầu). Ổ sinh thái (niche) là "không gian sinh thái" gồm tất cả các nhân tố sinh thái quy định sự tồn tại, sinh trưởng và vai trò của loài — khác với nơi ở (habitat) chỉ là địa điểm cư trú.'
    ].join('\n\n'),
    formulas: [

    ],
    keyPoints: [
      'Loài có giới hạn sinh thái càng rộng (đa yếu tố) thì vùng phân bố càng rộng.',
      'Phân hóa ổ sinh thái giúp các loài sống chung giảm cạnh tranh gay gắt.',
      'Cây ưa sáng: phiến lá nhỏ, dày, tầng cutin dày, mô giậu phát triển; cây ưa bóng: phiến lá rộng, mỏng, màu xanh đậm.'
    ],
    workedExamples: [
      {
        id: 'ex-bio12-m6-01-a',
        title: 'So sánh giới hạn nhiệt của hai loài cá',
        problem: 'Cá rô phi sống từ $5{,}6^\\circ\\text{C}$ đến $42^\\circ\\text{C}$; cá chép sống từ $2^\\circ\\text{C}$ đến $44^\\circ\\text{C}$. Loài nào có vùng phân bố rộng hơn (nếu chỉ xét nhiệt độ)?',
        steps: ['Biên độ cá rô phi: $42 - 5{,}6 = 36{,}4^\\circ\\text{C}$.', 'Biên độ cá chép: $44 - 2 = 42^\\circ\\text{C} > 36{,}4^\\circ\\text{C}$.'],
        answer: 'Cá chép'
      }
    ],
    checkpoints: [
      {
        id: 'cp-bio12-m6-01-a',
        question: 'Ví dụ nào mô tả chính xác "ổ sinh thái" khác với "nơi ở"?',
        options: ['Cùng sống trên 1 tán cây nhưng 1 loài ăn hạt và 1 loài bắt sâu', 'Hai loài cùng ở trong khu rừng ngập mặn', 'Tên quốc gia ghi trên bản đồ', 'Địa chỉ chuồng nuôi thú'],
        correctAnswer: 'A',
        explanation: 'Ổ sinh thái mô tả cách sinh vật khai thác tài nguyên và vai trò, không chỉ là vị trí vật lí.'
      },
      {
        id: 'cp-bio12-m6-01-b',
        question: 'Ngoài giới hạn chịu đựng (dưới điểm gây chết dưới hoặc trên điểm gây chết trên), sinh vật sẽ:',
        options: ['Chết hoặc không thể tồn tại', 'Sinh trưởng nhanh gấp đôi', 'Tự động thành loài mới', 'Giữ nguyên năng suất tối đa'],
        correctAnswer: 'A',
        explanation: 'Bên ngoài giới hạn sinh thái, sinh vật không thể tồn tại.'
      }
    ],
    orderIndex: 1,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-bio12-m6-02',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m6',
    lessonIds: ['bio12-kntt-l19'],
    outcomeIds: ['out-bio12-m6-02'],
    questionTypeIds: ['bio12-qt19'],
    sourceIds: ['bio12-source-official-program', 'bio12-source-kntt-textbook'],
    title: 'Sinh thái học quần thể',
    objectives: ['Trình bày các đặc trưng cơ bản của quần thể và ý nghĩa sinh thái của từng kiểu phân bố, tháp tuổi.', 'Phân biệt đường cong tăng trưởng chữ J và chữ S; tính kích thước quần thể theo Lincoln–Petersen.'],
    content: [
      'Quần thể có các đặc trưng cơ bản: tỉ lệ giới tính, nhóm tuổi (tháp phát triển, ổn định, suy thoái), mật độ cá thể (đặc trưng quan trọng nhất ảnh hưởng mức độ cạnh tranh và sử dụng tài nguyên), kích thước quần thể và 3 kiểu phân bố không gian (theo nhóm — phổ biến nhất; đồng đều — giảm cạnh tranh khi tài nguyên đồng nhất; ngẫu nhiên).',
      'Trong môi trường lí tưởng không bị giới hạn, quần thể tăng trưởng theo tiềm năng sinh học (đường cong chữ J). Trong môi trường thực tế có nguồn sống giới hạn, tăng trưởng diễn ra theo đường cong chữ S và ổn định quanh sức chứa tối đa $K$ của môi trường.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-bio12-m6-02-1',
        label: 'Ước tính kích thước quần thể (bắt – đánh dấu – thả lại)',
        expression: 'N = \\frac{M \\cdot C}{R}',
        variables: [{ symbol: 'M', meaning: 'số cá thể bắt và đánh dấu lần 1' }, { symbol: 'C', meaning: 'tổng số cá thể bắt ở lần 2' }, { symbol: 'R', meaning: 'số cá thể có đánh dấu trong lần 2' }],
        conditions: ['Quần thể khép kín, đánh dấu không ảnh hưởng sức sống, phân bố ngẫu nhiên lại']
      }
    ],
    keyPoints: [
      'Phân bố theo nhóm là kiểu PHỔ BIẾN NHẤT trong tự nhiên.',
      'Kích thước tối thiểu: dưới ngưỡng này quần thể dễ suy thoái/tuyệt chủng do giao phối gần và thiếu hỗ trợ.',
      'Mật độ tăng quá cao → cạnh tranh cùng loài tăng, mức sinh giảm, tử vong/di cư tăng.'
    ],
    workedExamples: [
      {
        id: 'ex-bio12-m6-02-a',
        title: 'Tính kích thước quần thể cá trong hồ',
        problem: 'Lần 1 bắt và gắn thẻ 60 con cá rồi thả lại hồ. Lần 2 bắt được 100 con, thấy 12 con có gắn thẻ. Ước tính tổng số cá trong hồ.',
        steps: ['Xác định $M = 60, C = 100, R = 12$.', 'Áp dụng $N = \\frac{60 \\times 100}{12} = 500$ con cá.'],
        answer: '500 con cá'
      }
    ],
    checkpoints: [
      {
        id: 'cp-bio12-m6-02-a',
        question: 'Kiểu phân bố cá thể PHỔ BIẾN NHẤT trong tự nhiên là:',
        options: ['Phân bố theo nhóm', 'Phân bố đồng đều', 'Phân bố ngẫu nhiên', 'Không có kiểu nào'],
        correctAnswer: 'A',
        explanation: 'Do điều kiện môi trường không đồng đều và nhiều loài có tập tính sống thành bầy đàn.'
      },
      {
        id: 'cp-bio12-m6-02-b',
        question: 'Trong môi trường thực tế có nguồn sống bị giới hạn, đường cong tăng trưởng của quần thể có dạng:',
        options: ['Hình chữ S (logistic)', 'Hình chữ J (hàm mũ)', 'Đường thẳng đứng', 'Luôn giảm về 0'],
        correctAnswer: 'A',
        explanation: 'Tăng trưởng thực tế bị kìm hãm bởi sức chứa $K$ của môi trường nên có dạng chữ S.'
      }
    ],
    orderIndex: 2,
    reviewStatus: 'source_checked'
  }
];
