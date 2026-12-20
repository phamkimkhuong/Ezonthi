import type { TheoryBlock } from '@/data/schema';

export const eng12Module4Theory: TheoryBlock[] = [
  {
    id: 'tb-eng12-m4-01',
    courseId: 'grade12:english',
    moduleId: 'eng12-m4',
    lessonIds: ['eng12-gs-l10'],
    outcomeIds: ['out-eng12-m4-01'],
    questionTypeIds: ['eng12-qt10'],
    sourceIds: ['eng12-source-official-program', 'eng12-source-global-success'],
    title: 'Multi-syllable Stress & Urbanisation Vocabulary',
    objectives: ['Áp dụng chính xác quy tắc trọng âm cho từ 3+ âm tiết.', 'Dùng đúng từ vựng: urbanisation, infrastructure, affordable, congestion, resident, high-rise, migrate, slum.'],
    content: [
      'Với từ có từ 3 âm tiết trở lên, hậu tố là chìa khóa nhanh nhất: đuôi -tion/-sion/-ic/-ian kéo trọng âm về âm tiết NGAY TRƯỚC nó (conGEStion, eMISsion, popuLAtion); đuôi -ity/-ety/-cy/-ate kéo trọng âm về âm tiết thứ 3 tính từ cuối (faCIlity, comMUnity, QUAliTy).',
      'Đuôi -ee, -eer giữ trọng âm ngay trên chính nó (volunTEER, engiNEER). Ngoại lệ đáng nhớ trong Unit 4: INfrastructure (/ˈɪnfrəstrʌktʃə/) nhấn âm 1.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-eng12-m4-01-1',
        label: 'Quy tắc hậu tố trọng âm nhanh',
        expression: '-tion/-sion/-ic → ngay trước | -ity/-fy/-ate → thứ 3 từ cuối',
        variables: [{ symbol: 'con-GES-tion', meaning: 'nhấn âm 2 (trước -tion)' }, { symbol: 'fa-CI-li-ty', meaning: 'nhấn âm 2 (thứ 3 từ cuối)' }, { symbol: 'vol-un-TEER', meaning: 'nhấn trực tiếp đuôi -eer' }],
        conditions: ['Kiểm tra riêng các từ gốc đặc biệt như IN-fra-struc-ture']
      }
    ],
    keyPoints: [
      'Hậu tố -ment, -able, -er thường không làm đổi trọng âm của gốc từ (afford → afFORdable; invest → inVESTment).',
      'Cặp từ vựng: affordable housing (nhà ở giá phải chăng), traffic congestion (ùn tắc giao thông), urban sprawl (mở rộng đô thị tự phát).',
      'migrate (di cư nói chung), immigrate (nhập cư), emigrate (xuất cư).'
    ],
    workedExamples: [
      {
        id: 'ex-eng12-m4-01-a',
        title: 'Tìm từ khác trọng âm',
        problem: 'Chọn từ có trọng âm khác: resident, pollution, emission, apartment.',
        steps: ['pollution, emission, apartment đều nhấn âm 2.', 'resident /ˈrezɪdənt/ nhấn âm 1.'],
        answer: 'resident'
      }
    ],
    checkpoints: [
      {
        id: 'cp-eng12-m4-01-a',
        question: 'Từ nào sau đây nhấn trọng âm ở âm tiết thứ 1?',
        options: ['infrastructure', 'community', 'affordable', 'expansion'],
        correctAnswer: 'A',
        explanation: 'infrastructure /ˈɪnfrəstrʌktʃə/ nhấn âm 1; ba từ còn lại nhấn âm 2.'
      },
      {
        id: 'cp-eng12-m4-01-b',
        question: 'Cụm từ nào chỉ tình trạng tắc nghẽn giao thông ở thành phố lớn?',
        options: ['traffic congestion', 'green space', 'rural migration', 'clean energy'],
        correctAnswer: 'A',
        explanation: 'traffic congestion = ùn tắc giao thông.'
      }
    ],
    orderIndex: 1,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-eng12-m4-02',
    courseId: 'grade12:english',
    moduleId: 'eng12-m4',
    lessonIds: ['eng12-gs-l11'],
    outcomeIds: ['out-eng12-m4-02'],
    questionTypeIds: ['eng12-qt11'],
    sourceIds: ['eng12-source-official-program', 'eng12-source-global-success'],
    title: 'Present Perfect & Double Comparatives',
    objectives: ['Sử dụng chuẩn xác HTHT với các cụm thời gian mở rộng (in recent years, over the last decade, It is the first time...).', 'Áp dụng đúng mẫu so sánh kép với tính từ, trạng từ và danh từ (the more + N).'],
    content: [
      'Hiện tại hoàn thành (has/have + V3/ed) được dùng rất nhiều trong Unit 4 để mô tả sự thay đổi đô thị bắt đầu từ quá khứ và kéo dài đến hiện tại (has expanded, has doubled, has improved), đi kèm since + mốc thời gian, for + khoảng thời gian, over the past decade, hoặc "It is the first/second time + S + has/have + V3/ed".',
      'So sánh kép (The more..., the more...) diễn tả hai đại lượng cùng biến đổi theo một mối tương quan. Tính từ/trạng từ ngắn dùng -er (the faster, the higher); dài dùng more (the more crowded, the more expensive); danh từ dùng the more/less/fewer + N.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-eng12-m4-02-1',
        label: 'Cấu trúc So sánh kép',
        expression: 'The + comp + S1 + V1, the + comp + S2 + V2',
        variables: [{ symbol: 'comp (ngắn)', meaning: 'bigger, faster, higher, easier, worse' }, { symbol: 'comp (dài)', meaning: 'more crowded, more affordable, more convenient' }, { symbol: 'comp (danh từ)', meaning: 'more cars, fewer green spaces, less fresh air' }],
        conditions: ['KHÔNG viết double comparative kiểu "more bigger"']
      },
      {
        id: 'form-eng12-m4-02-2',
        label: 'Mẫu HTHT đặc biệt',
        expression: 'It/This is the first/second time + S + have/has + V3/ed',
        variables: [{ symbol: 'since', meaning: 'mốc thời gian hoặc mệnh đề QKĐ' }, { symbol: 'for', meaning: 'khoảng thời gian' }],
        conditions: ['Không dùng mốc quá khứ đã đóng kín (in 1995, yesterday)']
      }
    ],
    keyPoints: [
      'So sánh bất quy tắc: good/well → better, bad/badly → worse, far → farther/further.',
      'Cấu trúc nối nhanh ngắn gọn: The sooner, the better.',
      'S + has/have + V3/ed + since + S + V2/ed.'
    ],
    workedExamples: [
      {
        id: 'ex-eng12-m4-02-a',
        title: 'Hoàn thành câu so sánh kép',
        problem: '___ (many) people move into the city, ___ (heavy) traffic congestion gets.',
        steps: ['"people" là danh từ số nhiều → The more people.', '"heavy" là tính từ ngắn (đuôi y) → the heavier.'],
        answer: 'The more / the heavier'
      }
    ],
    checkpoints: [
      {
        id: 'cp-eng12-m4-02-a',
        question: 'This is the third time the city ___ its bus fares this year.',
        options: ['has raised', 'raised', 'raises', 'was raising'],
        correctAnswer: 'A',
        explanation: 'Cấu trúc "This is the third time + S + have/has + V3/ed".'
      },
      {
        id: 'cp-eng12-m4-02-b',
        question: 'The more reliable public transport is, ___ private cars people need.',
        options: ['the fewer', 'the less', 'fewer', 'the more few'],
        correctAnswer: 'A',
        explanation: '"cars" đếm được số nhiều → the fewer.'
      }
    ],
    orderIndex: 2,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-eng12-m4-03',
    courseId: 'grade12:english',
    moduleId: 'eng12-m4',
    lessonIds: ['eng12-gs-l12'],
    outcomeIds: ['out-eng12-m4-03'],
    questionTypeIds: ['eng12-qt12'],
    sourceIds: ['eng12-source-official-program', 'eng12-source-global-success'],
    title: 'Reading & Discourse: City Growth & Infrastructure',
    objectives: ['Đọc hiểu hiệu quả văn bản ngắn về quy hoạch và cơ sở hạ tầng đô thị.', 'Sắp xếp mạch lạc đoạn văn so sánh hai mặt của quá trình đô thị hóa.'],
    content: [
      'Chủ đề Urbanisation thường khai thác 2 góc nhìn song song: cơ hội (việc làm, y tế, giáo dục, giao thông hiện đại) và áp lực (quá tải nhà ở, ô nhiễm, tắc đường, mất không gian xanh).',
      'Các cặp liên kết đặc trưng khi viết và sắp xếp: On the one hand / On the other hand; Despite these benefits, ...; To address these challenges, ...; Overall, ...'
    ].join('\n\n'),
    formulas: [

    ],
    keyPoints: [
      '"On the other hand" phải đứng sau một ý đối lập đã nêu trước đó.',
      '"this strain / these challenges" nhắc lại các khó khăn vừa mô tả.',
      'Chọn đáp án đọc hiểu phản ánh đúng phạm vi (nhiều thành phố ≠ tất cả thành phố).'
    ],
    workedExamples: [
      {
        id: 'ex-eng12-m4-03-a',
        title: 'Sắp xếp đoạn 2 mặt đô thị hóa',
        problem: 'Sắp xếp: (a) On the other hand, housing prices rise quickly. (b) Rapid city growth brings both benefits and pressure. (c) On the one hand, residents enjoy better hospitals.',
        steps: ['Tìm câu mở đoạn nêu cả hai mặt: (b).', 'Nối đúng cặp tương phản: "On the one hand" (c) → "On the other hand" (a).'],
        answer: 'b – c – a'
      }
    ],
    checkpoints: [
      {
        id: 'cp-eng12-m4-03-a',
        question: 'Từ nối nào thích hợp nhất để chuyển từ lợi ích sang khó khăn của đô thị hóa?',
        options: ['However', 'Therefore', 'For example', 'Similarly'],
        correctAnswer: 'A',
        explanation: '"However" diễn tả quan hệ tương phản giữa lợi ích và khó khăn.'
      },
      {
        id: 'cp-eng12-m4-03-b',
        question: 'Cụm "15-minute city" hướng đến mục tiêu gì khi nói "daily needs sit within a short walk or bike ride"?',
        options: ['Mọi nhu cầu hằng ngày nằm gần nơi ở.', 'Mọi chuyến bay chỉ kéo dài 15 phút.', 'Cấm xe buýt suốt cả ngày.', 'Mở rộng đường cao tốc xuyên rừng.'],
        correctAnswer: 'A',
        explanation: 'Đoạn mô tả nhu cầu hằng ngày đều tiếp cận được bằng đi bộ hoặc đạp xe ngắn.'
      }
    ],
    orderIndex: 3,
    reviewStatus: 'source_checked'
  }
];
