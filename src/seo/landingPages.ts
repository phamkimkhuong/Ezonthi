export interface SeoLandingLink {
  label: string;
  href: string;
  description: string;
}

export interface SeoLandingSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface SeoLandingPageConfig {
  route: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string;
  sections: SeoLandingSection[];
  links: SeoLandingLink[];
}

export const seoLandingPages: SeoLandingPageConfig[] = [
  {
    route: '/',
    title: 'ezonthi | Luyện thi tốt nghiệp THPT 2026/2027, lớp 10–12 & vào 10',
    description: 'Nền tảng luyện thi tốt nghiệp THPT 2026/2027 đủ 5 môn kèm 66 đề thi thật Lớp 12, lộ trình học tốt lớp 10, 11 và ôn thi vào 10 theo từng dạng bài có lời giải chi tiết.',
    eyebrow: 'Học đúng trọng tâm, luyện đúng dạng',
    h1: 'Luyện thi tốt nghiệp THPT 2026/2027, đề thi thật Lớp 12 và ôn thi vào 10 cùng ezonthi',
    intro: 'Chọn đúng khối lớp và môn học để học lý thuyết, luyện dạng bài chuẩn GDPT 2018 và làm đề thi thật từ Bộ GD&ĐT, các Sở GD&ĐT ngay trên một nền tảng.',
    sections: [
      {
        heading: 'Luyện thi tốt nghiệp THPT 2026/2027 & đề thi thật Lớp 12',
        paragraphs: [
          'Phủ đủ 5 môn Toán, Vật lí, Hóa học, Tiếng Anh và Sinh học theo SGK Kết nối tri thức (36 chương/Units, 116 dạng bài, 1.856 câu luyện tập).',
          'Kho 66 đề thi thật Lớp 12 (1.999 câu hỏi có ảnh đề gốc và hình vẽ sắc nét) tuyển chọn từ Bộ GD&ĐT và các Sở GD&ĐT, trường THPT trên toàn quốc.'
        ]
      },
      {
        heading: 'Đầy đủ lộ trình Lớp 9, 10, 11 và 12',
        paragraphs: [
          'Lộ trình lớp 11 đủ 5 môn Toán, Vật lí, Hóa học, Tiếng Anh và Sinh học (35 chương/Units, 265 dạng bài, 5.287 câu luyện tập) kèm 77 đề thi thật (1.980 câu) từ các Sở GD&ĐT và trường THPT.',
          'Lộ trình lớp 10 đủ 6 môn kèm 90 đề thi thật (2.219 câu hỏi: 21 Vật lí, 17 Hóa học, 16 Toán, 15 Sinh học, 15 Tiếng Anh, 6 Lịch sử) và lộ trình ôn thi vào 10 dành cho học sinh lớp 9 môn Toán và Tiếng Anh.'
        ]
      },
      {
        heading: 'Không cần rời trang để tìm lại lý thuyết',
        paragraphs: ['Mỗi dạng bài được nối từ phần kiến thức cần nhớ đến dấu hiệu nhận biết, lỗi thường gặp và bộ câu hỏi luyện tập có lời giải.']
      }
    ],
    links: [
      { label: 'Luyện thi TN THPT 2026/2027', href: '/luyen-thi-thpt-2026-2027/', description: 'Lộ trình 5 môn Lớp 12 chuẩn GDPT 2018 và đề thi thật.' },
      { label: 'Kho 66 đề thi thật Lớp 12', href: '/de-thi-that-lop-12/', description: 'Đề chính thức Bộ GD&ĐT, đề khảo sát Sở và trường THPT.' },
      { label: 'Học tốt lớp 11', href: '/lop-11/', description: 'Đủ 5 môn GDPT 2018 với 265 dạng bài và 5.287 câu luyện.' },
      { label: 'Kho 77 đề thi thật Lớp 11', href: '/de-thi-that-lop-11/', description: '16 Vật lí, 16 Hóa, 16 Sinh, 15 Anh, 14 Toán từ các Sở & trường THPT.' },
      { label: 'Học tốt lớp 10', href: '/lop-10/', description: 'Đủ 6 môn kèm 90 đề thi thật GK1, CK1 và CK2.' },
      { label: 'Ôn thi vào 10', href: '/on-thi-vao-10/', description: 'Lộ trình tuyển sinh lớp 10 môn Toán và Tiếng Anh.' }
    ]
  },
  {
    route: '/on-thi-vao-10/',
    title: 'Ôn thi vào 10: lộ trình Toán và Tiếng Anh | ezonthi',
    description: 'Ôn thi vào 10 môn Toán và Tiếng Anh theo dạng bài: học kiến thức trọng tâm, luyện câu hỏi từ cơ bản đến nâng cao và xem lời giải.',
    eyebrow: 'Dành cho học sinh lớp 9',
    h1: 'Ôn thi vào 10 theo lộ trình và dạng bài',
    intro: 'Bắt đầu từ phần còn yếu, ôn lại kiến thức cốt lõi rồi luyện câu hỏi theo mức độ. Nội dung hiện có cho hai môn Toán và Tiếng Anh.',
    sections: [
      {
        heading: 'Cách ôn thi vào 10 hiệu quả trên ezonthi',
        paragraphs: ['Mỗi buổi học nên đi theo ba bước: đọc phần cần nhớ, làm nhóm câu cơ bản để kiểm tra nền tảng, sau đó mới chuyển sang câu vận dụng.'],
        bullets: ['Ôn theo từng dạng thay vì làm đề ngẫu nhiên ngay từ đầu.', 'Ghi lại lỗi sai và quay lại đúng dạng còn yếu.', 'Làm đề có giới hạn thời gian khi đã nắm phần lớn kiến thức.']
      },
      {
        heading: 'Nội dung được cập nhật theo dữ liệu thật',
        paragraphs: ['Trang chỉ giới thiệu những môn đã có học liệu trong hệ thống. ezonthi không tuyên bố có đủ môn Ngữ văn khi dữ liệu môn này chưa được xây dựng.']
      }
    ],
    links: [
      { label: 'Ôn thi vào 10 môn Toán', href: '/on-thi-vao-10/toan/', description: 'Các nhóm kiến thức và dạng bài Toán tuyển sinh lớp 10.' },
      { label: 'Ôn thi vào 10 môn Tiếng Anh', href: '/on-thi-vao-10/tieng-anh/', description: 'Ngữ pháp, từ vựng, đọc hiểu và dạng bài thi vào 10.' },
      { label: 'Vào lộ trình học', href: '/app/grade9/math/roadmap/', description: 'Bắt đầu học theo tiến độ cá nhân.' }
    ]
  },
  {
    route: '/on-thi-vao-10/toan/',
    title: 'Ôn thi vào 10 môn Toán theo dạng bài | ezonthi',
    description: 'Ôn thi vào 10 môn Toán với lý thuyết trọng tâm, dạng bài đại số và hình học, câu hỏi tăng dần độ khó cùng lời giải chi tiết.',
    eyebrow: 'Toán tuyển sinh lớp 10',
    h1: 'Ôn thi vào 10 môn Toán theo từng dạng bài',
    intro: 'Hệ thống giúp em ôn lại công thức, nhận biết phương pháp và luyện từng nhóm câu trước khi chuyển sang đề tổng hợp.',
    sections: [
      {
        heading: 'Nội dung ôn tập chính',
        paragraphs: ['Dữ liệu được chia theo các mạch đại số, hàm số, phương trình, bài toán thực tế và hình học để học sinh dễ tìm đúng phần còn yếu.'],
        bullets: ['Kiến thức và công thức cần nhớ.', 'Dấu hiệu nhận biết từng dạng toán.', 'Bài tập cơ bản, vận dụng và câu phân hóa.', 'Lời giải trình bày các bước, không chỉ đưa đáp án.']
      },
      {
        heading: 'Khi nào nên bắt đầu làm đề?',
        paragraphs: ['Em nên làm đề tổng hợp sau khi đã hoàn thành các dạng nền tảng và xử lý được phần lớn câu cơ bản. Kết quả đề thi thử lúc đó mới phản ánh đúng phần cần bù.']
      }
    ],
    links: [
      { label: 'Mở lộ trình Toán', href: '/app/grade9/math/roadmap/', description: 'Xem toàn bộ chương và dạng bài Toán thi vào 10.' },
      { label: 'Luyện tập Toán', href: '/app/grade9/math/practice/', description: 'Luyện các dạng đã mở khóa trong lộ trình.' },
      { label: 'Thi thử và kiểm tra', href: '/app/grade9/math/exam/', description: 'Làm bài có giới hạn thời gian khi đã sẵn sàng.' }
    ]
  },
  {
    route: '/on-thi-vao-10/tieng-anh/',
    title: 'Ôn thi vào 10 môn Tiếng Anh theo dạng bài | ezonthi',
    description: 'Ôn thi vào 10 môn Tiếng Anh theo ngữ pháp, từ vựng, đọc hiểu và viết gián tiếp, có câu hỏi đa dạng cùng lời giải dễ hiểu.',
    eyebrow: 'Tiếng Anh tuyển sinh lớp 10',
    h1: 'Ôn thi vào 10 môn Tiếng Anh có giải thích dễ hiểu',
    intro: 'Ôn từng điểm ngữ pháp và dạng câu hỏi, hiểu vì sao đáp án đúng và vì sao các lựa chọn còn lại chưa phù hợp.',
    sections: [
      {
        heading: 'Các mảng cần luyện',
        paragraphs: ['Lộ trình kết hợp kiến thức ngôn ngữ với kỹ năng làm bài để học sinh không phải học thuộc đáp án.'],
        bullets: ['Phát âm, trọng âm, từ vựng và ngữ pháp.', 'Giao tiếp, tìm lỗi sai và biến đổi câu.', 'Điền từ và đọc hiểu theo ngữ cảnh.', 'Sắp xếp câu và các dạng viết gián tiếp phù hợp hình thức chấm trên web.']
      },
      {
        heading: 'Lời giải dành riêng cho môn Tiếng Anh',
        paragraphs: ['Phần giải thích ưu tiên tiếng Việt tự nhiên, chỉ ra từ khóa hoặc quy tắc ngay trong câu và dịch phần cần thiết, tránh những nhận xét chung chung.']
      }
    ],
    links: [
      { label: 'Mở lộ trình Tiếng Anh', href: '/app/grade9/english/roadmap/', description: 'Xem toàn bộ dạng bài Tiếng Anh thi vào 10.' },
      { label: 'Cẩm nang ngữ pháp', href: '/app/grade9/english/grammar/', description: 'Ôn nhanh những chủ điểm ngữ pháp quan trọng.' },
      { label: 'Thi thử Tiếng Anh', href: '/app/grade9/english/exam/', description: 'Làm đề tổng hợp có giới hạn thời gian.' }
    ]
  },
  {
    route: '/lop-10/',
    title: 'Ôn thi lớp 10 và học tốt các môn lớp 10 | ezonthi',
    description: 'Ôn tập lớp 10 theo chương và dạng bài các môn Toán, Tiếng Anh, Vật lý, Hóa học, Sinh học, Lịch sử kèm 90 đề thi thật (2.219 câu hỏi) từ các Sở GD&ĐT và trường THPT.',
    eyebrow: 'Dành cho học sinh đang học lớp 10',
    h1: 'Ôn thi lớp 10 và học tốt từng môn',
    intro: 'Trọn bộ 6 môn học chuẩn GDPT 2018 kèm 90 đề thi thật (2.219 câu hỏi: 21 Vật lí, 17 Hóa học, 16 Toán, 15 Sinh học, 15 Tiếng Anh, 6 Lịch sử), khác với lộ trình tuyển sinh vào lớp 10 của lớp 9.',
    sections: [
      {
        heading: 'Ôn theo chương, không học dàn trải',
        paragraphs: ['Chọn môn, mở đúng chương đang học rồi hoàn thành lần lượt phần lý thuyết, kiểm tra làm chủ và luyện tập.']
      },
      {
        heading: 'Các môn hiện có',
        paragraphs: ['Hệ thống hiện có dữ liệu lớp 10 cho Toán, Tiếng Anh, Vật lý, Hóa học, Sinh học và Lịch sử. Mỗi môn được tổ chức theo đặc thù kiến thức và cách giải thích riêng.']
      }
    ],
    links: [
      { label: 'Toán lớp 10', href: '/lop-10/toan/', description: 'Đại số, hình học và xác suất theo từng dạng.' },
      { label: 'Tiếng Anh lớp 10', href: '/lop-10/tieng-anh/', description: 'Ngôn ngữ và kỹ năng đọc, viết gián tiếp.' },
      { label: 'Vật lý lớp 10', href: '/lop-10/vat-ly/', description: 'Khái niệm, công thức và bài tập vật lý.' },
      { label: 'Hóa học lớp 10', href: '/lop-10/hoa-hoc/', description: 'Cấu tạo chất, bảng tuần hoàn và phản ứng.' },
      { label: 'Sinh học lớp 10', href: '/lop-10/sinh-hoc/', description: 'Kiến thức tế bào và sinh học cơ bản.' },
      { label: 'Lịch sử lớp 10', href: '/lop-10/lich-su/', description: 'Hệ thống sự kiện, khái niệm và câu hỏi ghi nhớ.' }
    ]
  },
  ...[
    ['toan', 'math', 'Toán', 'công thức, định nghĩa, dạng toán và bài tập từ cơ bản đến nâng cao'],
    ['tieng-anh', 'english', 'Tiếng Anh', 'từ vựng, ngữ pháp, đọc hiểu và các dạng viết gián tiếp'],
    ['vat-ly', 'physics', 'Vật lý', 'khái niệm, công thức, đơn vị và bài tập vận dụng'],
    ['hoa-hoc', 'chemistry', 'Hóa học', 'lý thuyết trọng tâm, nhận biết dạng và bài tập tính toán'],
    ['sinh-hoc', 'biology', 'Sinh học', 'khái niệm, quá trình sinh học và câu hỏi theo ngữ liệu'],
    ['lich-su', 'history', 'Lịch sử', 'mốc sự kiện, khái niệm, ý nghĩa và câu hỏi đa dạng theo sách giáo khoa']
  ].map(([slug, code, subject, focus]) => ({
    route: `/lop-10/${slug}/`,
    title: `Ôn tập ${subject} lớp 10 theo chương và dạng bài | ezonthi`,
    description: `Học và ôn tập ${subject} lớp 10 với ${focus}; có lộ trình, luyện tập và lời giải ngay trên ezonthi.`,
    eyebrow: `${subject} lớp 10`,
    h1: `Học tốt và ôn tập ${subject} lớp 10`,
    intro: `Nội dung ${subject} lớp 10 được chia theo chương và dạng bài để em đọc phần cần nhớ trước khi luyện câu hỏi.`,
    sections: [
      {
        heading: `Cách học ${subject} lớp 10 trên ezonthi`,
        paragraphs: [`Mỗi dạng bài kết nối phần ${focus} với câu hỏi luyện tập. Học sinh có thể quay lại đúng phần còn yếu thay vì làm lại toàn bộ chương.`],
        bullets: ['Đọc phần kiến thức nền tảng.', 'Hoàn thành câu kiểm tra làm chủ.', 'Luyện câu hỏi theo mức độ tăng dần.', 'Xem lời giải và lưu lỗi cần ôn lại.']
      },
      {
        heading: 'Dùng lộ trình để theo dõi tiến độ',
        paragraphs: ['Trang môn học giúp Google và học sinh hiểu phạm vi nội dung; phần học tương tác và tiến độ cá nhân được thực hiện trong lộ trình.']
      }
    ],
    links: [
      { label: `Mở lộ trình ${subject}`, href: `/app/grade10/${code}/roadmap/`, description: `Xem toàn bộ chương và dạng bài ${subject} 10.` },
      { label: `Luyện tập ${subject}`, href: `/app/grade10/${code}/practice/`, description: 'Luyện những dạng bài đã học và kiểm tra mức độ làm chủ.' },
      { label: 'Thi thử và kiểm tra', href: `/app/grade10/${code}/exam/`, description: 'Làm bài kiểm tra theo thời gian khi đã ôn đủ kiến thức.' }
    ]
  } satisfies SeoLandingPageConfig)),
  {
    route: '/lop-11/',
    title: 'Học tốt Lớp 11 & Kho 77 đề thi thật GK/CK | ezonthi',
    description: 'Ôn tập lớp 11 chuẩn GDPT 2018 đủ 5 môn Toán, Vật lí, Hóa học, Tiếng Anh, Sinh học với 35 chương/Units, 265 dạng bài, 5.287 câu luyện tập và 77 đề thi thật (1.980 câu) từ các Sở GD&ĐT và trường THPT.',
    eyebrow: 'Dành cho học sinh lớp 11',
    h1: 'Ôn thi lớp 11 và học tốt từng môn',
    intro: 'Trọn bộ 5 môn THPT Lớp 11 theo chương trình GDPT 2018 (35 chương/Units, 265 dạng bài, 5.287 câu luyện tập và 77 đề thi thật từ các Sở GD&ĐT, trường THPT).',
    sections: [
      {
        heading: 'Học đúng trọng tâm chương trình lớp 11',
        paragraphs: ['Mỗi môn học gồm lộ trình Học kỳ I & II, lý thuyết cốt lõi, ví dụ mẫu, bài tập chấm tự động và phòng thi thử đề thật có ảnh trang gốc để đối chiếu.']
      },
      {
        heading: 'Các môn và đề thi thật hiện có',
        paragraphs: ['Hệ thống phủ đủ 5 môn Lớp 11 kèm 77 đề thi thật (1.980 câu hỏi).'],
        bullets: [
          'Toán 11: 9 chương, 33 dạng bài, 921 câu luyện tập + 14 đề thi thật (299 câu, đủ GK1/CK1/GK2/CK2).',
          'Vật lí 11: 4 chương, 31 dạng bài, 704 câu luyện tập + 16 đề thi thật (366 câu, đủ GK1/CK1/GK2/CK2).',
          'Hóa học 11: 7 chương, 89 dạng bài, 1.814 câu luyện tập + 16 đề thi thật (375 câu, đủ GK1/CK1/GK2/CK2).',
          'Tiếng Anh 11: 10 Units, 60 dạng bài, 720 câu luyện tập + 15 đề thi thật (572 câu, đủ GK1/CK1/GK2/CK2).',
          'Sinh học 11: 5 chương, 52 dạng bài, 1.128 câu luyện tập + 16 đề thi thật (368 câu, đủ GK1/CK1/GK2/CK2).'
        ]
      }
    ],
    links: [
      { label: 'Toán lớp 11', href: '/lop-11/toan/', description: '9 chương, 33 dạng bài & 14 đề thi thật.' },
      { label: 'Vật lí lớp 11', href: '/lop-11/vat-ly/', description: '4 chương, 31 dạng bài & 16 đề thi thật.' },
      { label: 'Hóa học lớp 11', href: '/lop-11/hoa-hoc/', description: '7 chương, 89 dạng bài & 16 đề thi thật.' },
      { label: 'Tiếng Anh lớp 11', href: '/lop-11/tieng-anh/', description: '10 Units, 60 dạng bài & 15 đề thi thật.' },
      { label: 'Sinh học lớp 11', href: '/lop-11/sinh-hoc/', description: '5 chương, 52 dạng bài & 16 đề thi thật.' },
      { label: 'Kho 77 đề thi thật Lớp 11', href: '/de-thi-that-lop-11/', description: 'Đề chính thức GK1/CK1/GK2/CK2 từ Sở GD&ĐT và trường THPT.' }
    ]
  },
  {
    route: '/de-thi-that-lop-11/',
    title: 'Kho 77 đề thi thật Lớp 11 có đáp án & ảnh đề gốc | ezonthi',
    description: 'Tổng hợp 77 đề thi thật Lớp 11 (1.980 câu hỏi) đủ 5 môn Toán, Vật lí, Hóa học, Tiếng Anh, Sinh học từ các Sở GD&ĐT và trường THPT năm 2024–2027, kèm ảnh đề gốc và lời giải chi tiết.',
    eyebrow: 'Ngân hàng đề kiểm chứng từ nguồn thật',
    h1: 'Kho 77 đề thi thật Lớp 11 – Đầy đủ 5 môn GDPT 2018',
    intro: 'Toàn bộ đề được số hóa từ bản gốc của các Sở GD&ĐT và trường THPT trên cả nước, đính kèm ảnh từng trang đề gốc trắng sạch và hình vẽ/đồ thị tách nét để đối chiếu minh bạch.',
    sections: [
      {
        heading: 'Nguồn đề thật theo từng môn học (1.980 câu hỏi)',
        paragraphs: [
          'Dữ liệu chỉ thống kê đúng số đề đã xuất bản trong hệ thống thi thử trực tuyến của ezonthi.'
        ],
        bullets: [
          'Toán 11 (14 đề, 299 câu, đủ GK1/CK1/GK2/CK2): Sở Bắc Ninh, Hưng Yên, Ninh Bình; Hà Nội (Chuyên Chu Văn An, Khương Đình); TP.HCM (Marie Curie, Lê Trọng Tấn); Hải Phòng (Thanh Miện); Thanh Hóa (Tĩnh Gia 2); Đà Nẵng (Hòa Vang); Quảng Ngãi (Chuyên Nguyễn Tất Thành); Đắk Lắk (Số 1 Ngô Gia Tự); Đồng Nai (Hoàng Diệu); An Giang (Chu Văn An).',
          'Vật lí 11 (16 đề, 366 câu, đủ GK1/CK1/GK2/CK2): Sở Bắc Ninh (CK1 & CK2), Ninh Bình, Nam Định; THPT Thuận Thành số 2 (Bắc Ninh); Chuyên Lê Khiết (Quảng Ngãi); Số 1 Lê Hồng Phong & Số 1 Ngô Gia Tự (Đắk Lắk); Nguyễn Trãi, Hùng Vương & Đỗ Đăng Tuyển (Đà Nẵng); Nguyễn Khuyến, Xuyên Mộc & Bình Chiểu (TP.HCM); Lê Quý Đôn (Quảng Trị); Kẻ Sặt (Hải Dương).',
          'Hóa học 11 (16 đề, 375 câu, đủ GK1/CK1/GK2/CK2): Sở Bắc Ninh (CK1 & CK2), Ninh Bình, Nam Định; THPT Thuận Thành số 2 (Bắc Ninh); Bố Hạ (Bắc Giang); Quảng Trị & Lê Quý Đôn (Quảng Trị); Nguyễn Trãi – Hội An & Hùng Vương (Đà Nẵng); Hồ Nghinh (Quảng Nam); Duy Tân (Quảng Ngãi); Số 1 Lê Hồng Phong (Đắk Lắk); Chuyên Lê Hồng Phong, Xuyên Mộc & Bình Chiểu (TP.HCM).',
          'Tiếng Anh 11 (15 đề, 572 câu, đủ GK1/CK1/GK2/CK2): Sở GD&ĐT Bắc Ninh, Nam Định; THPT Thuận Thành số 2 (Bắc Ninh); Nguyễn Trãi – Hội An, Đỗ Đăng Tuyển & Hùng Vương (Đà Nẵng); Nguyễn Huệ & Hồ Nghinh (Quảng Nam); Lê Hồng Phong & Số 1 Lê Hồng Phong (Đắk Lắk); Lê Trọng Tấn & Xuyên Mộc (TP.HCM) — 13/15 đề kèm bài nghe Audio Script gốc.',
          'Sinh học 11 (16 đề, 368 câu, đủ GK1/CK1/GK2/CK2): Sở Bắc Ninh (CK1 & CK2), Nam Định; THPT Thuận Thành số 2 (Bắc Ninh); Bố Hạ (Bắc Giang); Kẻ Sặt (Hải Dương); Lê Quý Đôn (Quảng Trị); Đỗ Đăng Tuyển & Hùng Vương (Đà Nẵng); Nguyễn Huệ (Quảng Nam); Duy Tân (Quảng Ngãi); Số 1 Lê Hồng Phong & Số 1 Ngô Gia Tự (Đắk Lắk); Lương Thế Vinh, Xuyên Mộc & Bình Chiểu (TP.HCM).'
        ]
      },
      {
        heading: 'Cơ chế chấm chuẩn đề thi mới GDPT 2018',
        paragraphs: [
          'Mỗi đề đều có đồng hồ đếm ngược, xem trước ma trận chương/dạng bài trước khi làm và lời giải chi tiết từng bước sau khi nộp.'
        ],
        bullets: [
          'Phần trắc nghiệm nhiều lựa chọn A/B/C/D và Đúng/Sai theo từng ý a), b), c), d).',
          'Phần trả lời ngắn chấm linh hoạt cả dấu phẩy và dấu chấm thập phân.',
          'Các câu tự luận kèm thang điểm chi tiết (HDC chính thức) để học sinh tự đối chiếu.'
        ]
      }
    ],
    links: [
      { label: 'Luyện đề thật Toán 11 (14 đề)', href: '/app/grade11/math/exam/', description: 'Vào phòng thi trực tuyến môn Toán 11.' },
      { label: 'Luyện đề thật Vật lí 11 (16 đề)', href: '/app/grade11/physics/exam/', description: 'Vào phòng thi trực tuyến môn Vật lí 11.' },
      { label: 'Luyện đề thật Hóa học 11 (16 đề)', href: '/app/grade11/chemistry/exam/', description: 'Vào phòng thi trực tuyến môn Hóa học 11.' },
      { label: 'Luyện đề thật Tiếng Anh 11 (15 đề)', href: '/app/grade11/english/exam/', description: 'Vào phòng thi trực tuyến môn Tiếng Anh 11.' },
      { label: 'Luyện đề thật Sinh học 11 (16 đề)', href: '/app/grade11/biology/exam/', description: 'Vào phòng thi trực tuyến môn Sinh học 11.' },
      { label: 'Tổng quan chương trình Lớp 11', href: '/lop-11/', description: 'Ôn theo từng dạng bài trước khi vào làm đề tổng hợp.' }
    ]
  },
  ...(
    [
      {
        slug: 'toan',
        subject: 'Toán',
        code: 'math',
        stats: '9 chương, 33 dạng bài, 921 câu luyện tập và 14 đề thi thật (299 câu)',
        examSummary: '14 đề chính thức (2 GK1 + 5 CK1 + 2 GK2 + 5 CK2)',
        focus: 'hàm số lượng giác, dãy số – cấp số cộng/nhân, giới hạn – hàm số liên tục, quan hệ song song/vuông góc trong không gian, hàm số mũ – logarit, đạo hàm và xác suất',
        exams: '12 tỉnh/thành phố (Sở Bắc Ninh, Hưng Yên, Ninh Bình và các trường tại Hà Nội, TP.HCM, Hải Phòng, Thanh Hóa, Đà Nẵng, Quảng Ngãi, Đắk Lắk, Đồng Nai, An Giang)',
      },
      {
        slug: 'vat-ly',
        subject: 'Vật lí',
        code: 'physics',
        stats: '4 chương, 31 dạng bài, 704 câu luyện tập và 16 đề thi thật (366 câu)',
        examSummary: '16 đề chính thức (3 GK1 + 5 CK1 + 3 GK2 + 5 CK2)',
        focus: 'dao động điều hòa, sóng cơ – sóng điện từ, điện trường và dòng điện không đổi kèm đồ thị thí nghiệm',
        exams: '9 tỉnh/thành phố (Sở Bắc Ninh, Ninh Bình, Nam Định và các trường THPT tại Bắc Ninh, Quảng Ngãi, Đắk Lắk, Đà Nẵng, TP.HCM, Quảng Trị, Hải Dương)',
      },
      {
        slug: 'hoa-hoc',
        subject: 'Hóa học',
        code: 'chemistry',
        stats: '7 chương, 89 dạng bài, 1.814 câu luyện tập và 16 đề thi thật (375 câu)',
        examSummary: '16 đề chính thức (3 GK1 + 5 CK1 + 3 GK2 + 5 CK2)',
        focus: 'cân bằng hóa học, nitrogen – sulfur, đại cương hóa hữu cơ, hydrocarbon, dẫn xuất halogen – alcohol – phenol và hợp chất carbonyl – carboxylic acid',
        exams: '10 tỉnh/thành phố (Sở Bắc Ninh, Ninh Bình, Nam Định và các trường THPT tại Bắc Ninh, Bắc Giang, Quảng Trị, Đà Nẵng, Quảng Nam, Quảng Ngãi, Đắk Lắk, TP.HCM)',
      },
      {
        slug: 'tieng-anh',
        subject: 'Tiếng Anh',
        code: 'english',
        stats: '10 Units, 60 dạng bài, 720 câu luyện tập và 15 đề thi thật (572 câu)',
        examSummary: '15 đề chính thức (3 GK1 + 7 CK1 + 2 GK2 + 3 CK2)',
        focus: 'từ vựng và ngữ pháp trọng tâm Global Success 11 Units 1–10, đọc hiểu theo chủ đề, sắp xếp câu/đoạn, viết lại câu và bài nghe kèm Audio Script gốc',
        exams: '6 tỉnh/thành phố (Sở GD&ĐT Bắc Ninh, Nam Định và các trường THPT tại Bắc Ninh, Đà Nẵng, Quảng Nam, Đắk Lắk, TP.HCM)',
      },
      {
        slug: 'sinh-hoc',
        subject: 'Sinh học',
        code: 'biology',
        stats: '5 chương, 52 dạng bài, 1.128 câu luyện tập và 16 đề thi thật (368 câu)',
        examSummary: '16 đề chính thức (3 GK1 + 5 CK1 + 3 GK2 + 5 CK2)',
        focus: 'trao đổi chất và chuyển hóa năng lượng, cảm ứng, sinh trưởng và phát triển, sinh sản ở sinh vật và sinh học cơ thể',
        exams: '10 tỉnh/thành phố (Sở Bắc Ninh, Nam Định và các trường THPT tại Bắc Ninh, Bắc Giang, Hải Dương, Quảng Trị, Đà Nẵng, Quảng Nam, Quảng Ngãi, Đắk Lắk, TP.HCM)',
      },
    ] as const
  ).map(item => ({
    route: `/lop-11/${item.slug}/`,
    title: `Ôn tập ${item.subject} 11 & đề thi thật HK1–HK2 | ezonthi`,
    description: `Ôn tập ${item.subject} 11 chuẩn GDPT 2018 gồm ${item.stats}. Học lý thuyết, luyện dạng bài và làm đề thi thật từ ${item.exams}.`,
    eyebrow: `${item.subject} lớp 11 · GDPT 2018`,
    h1: `Học tốt ${item.subject} 11 và luyện đề thi thật`,
    intro: `Trọn bộ ${item.stats} bám sát chương trình GDPT 2018, giúp học sinh nắm chắc kiến thức từng học kỳ và tự tin đạt điểm cao.`,
    sections: [
      {
        heading: `Trọng tâm kiến thức ${item.subject} 11`,
        paragraphs: [`Nội dung bao quát ${item.focus}.`],
        bullets: [
          'Lý thuyết ngắn gọn, ví dụ mẫu và câu hỏi kiểm tra nhanh từng dạng.',
          'Câu hỏi luyện tập phân tầng độ khó, có giải thích chi tiết từng bước.',
          'Tự động lưu câu làm sai vào Sổ lỗi sai để ôn lặp lại trước kỳ kiểm tra.'
        ]
      },
      {
        heading: `Đề thi thật ${item.subject} 11 đã có trên hệ thống`,
        paragraphs: [`Ngân hàng đề thi thật trực tuyến đã tích hợp ${item.examSummary} từ ${item.exams}, kèm ảnh trang gốc và hình vẽ tách nét để đối chiếu minh bạch.`],
        bullets: [
          'Làm bài có đồng hồ bấm giờ và chấm điểm tự động ngay sau khi nộp.',
          'Xem trước ma trận chương/dạng bài trước khi bắt đầu làm đề.'
        ]
      }
    ],
    links: [
      { label: `Lộ trình ${item.subject} 11`, href: `/app/grade11/${item.code}/roadmap/`, description: 'Vào học ngay theo từng chương Học kỳ I & II.' },
      { label: `Đề thi thật ${item.subject} 11`, href: `/app/grade11/${item.code}/exam/`, description: 'Làm đề chính thức Sở/trường có bấm giờ.' },
      { label: 'Kho 77 đề thi thật Lớp 11', href: '/de-thi-that-lop-11/', description: 'Xem toàn bộ đề thi thật của cả 5 môn Lớp 11.' },
      { label: 'Tổng quan Lớp 11', href: '/lop-11/', description: 'Quay lại trang tổng hợp 5 môn học Lớp 11.' }
    ]
  } satisfies SeoLandingPageConfig)),
  {
    route: '/luyen-thi-thpt-2026-2027/',
    title: 'Luyện thi tốt nghiệp THPT 2026/2027 – 5 môn & 66 đề thật | ezonthi',
    description: 'Lộ trình luyện thi tốt nghiệp THPT 2026/2027 chuẩn GDPT 2018 đủ 5 môn (Toán, Vật lí, Hóa học, Tiếng Anh, Sinh học) với 116 dạng bài, 1.856 câu luyện tập và 66 đề thi thật Lớp 12.',
    eyebrow: 'Ôn thi TN THPT 2026/2027',
    h1: 'Luyện thi tốt nghiệp THPT 2026/2027 theo dạng bài và đề thi thật',
    intro: 'Chinh phục cấu trúc đề mới GDPT 2018 (Trắc nghiệm nhiều lựa chọn, Đúng/Sai theo ý và Trả lời ngắn) qua 5 môn trọng tâm kèm 66 đề thi thật từ Bộ GD&ĐT và các Sở/trường.',
    sections: [
      {
        heading: 'Cấu trúc học liệu luyện thi TN THPT 2026/2027',
        paragraphs: [
          'Toàn bộ dữ liệu Lớp 12 được chia theo chương và dạng bài chuẩn SGK Kết nối tri thức, có lý thuyết trọng tâm, ví dụ mẫu và câu hỏi kiểm tra làm chủ trước khi vào luyện đề.'
        ],
        bullets: [
          'Toán 12: 6 chương, 19 dạng bài, 304 câu luyện tập + 7 đề thi thật (154 câu).',
          'Vật lí 12: 4 chương, 21 dạng bài, 336 câu luyện tập + 17 đề thi thật (454 câu).',
          'Hóa học 12: 8 chương, 22 dạng bài, 352 câu luyện tập + 19 đề thi thật (517 câu).',
          'Tiếng Anh 12: 10 Units, 30 dạng bài, 480 câu luyện tập + 19 đề thi thật (762 câu).',
          'Sinh học 12: 8 chương, 24 dạng bài, 384 câu luyện tập + 4 đề thi thật (112 câu).'
        ]
      },
      {
        heading: 'Lộ trình ôn tập 3 bước chống học tủ',
        paragraphs: [
          'Học sinh nắm vững từng dạng bài nền tảng trước, sau đó mới chuyển sang làm đề thi thật có bấm giờ và chấm điểm tự động từng ý Đúng/Sai.'
        ],
        bullets: [
          'Bước 1: Đọc lý thuyết ngắn gọn & hoàn thành câu kiểm tra nhanh theo từng dạng.',
          'Bước 2: Luyện bộ câu hỏi phân tầng độ khó, ghi lại các bẫy hay mất điểm vào Sổ lỗi sai.',
          'Bước 3: Làm đề thi thật Lớp 12 theo thời lượng chuẩn (50–90 phút) và xem lời giải chi tiết từng bước.'
        ]
      }
    ],
    links: [
      { label: 'Kho 66 đề thi thật Lớp 12', href: '/de-thi-that-lop-12/', description: 'Xem danh sách đầy đủ đề Bộ GD&ĐT, Sở GD&ĐT và trường THPT.' },
      { label: 'Tổng quan chương trình Lớp 12', href: '/lop-12/', description: 'Chọn môn học và đi thẳng vào lộ trình từng chương.' },
      { label: 'Toán 12', href: '/lop-12/toan/', description: 'Hàm số, Oxyz, Tích phân, Xác suất có điều kiện & 7 đề thật.' },
      { label: 'Vật lí 12', href: '/lop-12/vat-ly/', description: 'Vật lí nhiệt, Khí lí tưởng, Từ trường, Hạt nhân & 17 đề thật.' },
      { label: 'Hóa học 12', href: '/lop-12/hoa-hoc/', description: 'Ester, Carbohydrate, Amine, Polymer, Kim loại & 19 đề thật.' },
      { label: 'Tiếng Anh 12', href: '/lop-12/tieng-anh/', description: '10 Units Global Success, đọc hiểu chuyên sâu & 19 đề thật.' },
      { label: 'Sinh học 12', href: '/lop-12/sinh-hoc/', description: 'Di truyền, Tiến hóa, Sinh thái học, Bảo tồn & 4 đề thật.' }
    ]
  },
  {
    route: '/de-thi-that-lop-12/',
    title: 'Kho 66 đề thi thật Lớp 12 có đáp án & ảnh đề gốc | ezonthi',
    description: 'Tổng hợp 66 đề thi thật Lớp 12 (1.999 câu hỏi) môn Toán, Vật lí, Hóa học, Tiếng Anh, Sinh học từ Bộ GD&ĐT và các Sở GD&ĐT, trường THPT năm 2024–2027, có ảnh đề gốc và lời giải chi tiết.',
    eyebrow: 'Ngân hàng đề kiểm chứng từ nguồn thật',
    h1: 'Kho 66 đề thi thật Lớp 12 – Đầy đủ 5 môn TN THPT',
    intro: 'Toàn bộ đề được số hóa từ bản gốc của Bộ GD&ĐT, các Sở GD&ĐT và trường THPT, đính kèm ảnh từng trang đề gốc cùng hình vẽ/đồ thị tách nét để đối chiếu minh bạch.',
    sections: [
      {
        heading: 'Nguồn đề thật theo từng môn học (1.999 câu hỏi)',
        paragraphs: [
          'Dữ liệu chỉ thống kê đúng số đề đã xuất bản trong hệ thống thi thử trực tuyến của ezonthi.'
        ],
        bullets: [
          'Toán 12 (7 đề, 154 câu): Sở Bắc Ninh, Quảng Ninh, Hưng Yên, Hà Tĩnh, Sơn La, Bình Dương.',
          'Vật lí 12 (17 đề, 454 câu, đủ GK1/CK1/GK2/CK2 & Thi thử TN THPT): Sở Bắc Ninh, Hưng Yên, Ninh Bình, Thanh Hóa, Gia Lai, Hải Phòng, Lâm Đồng, Thái Nguyên; THPT Thuận Thành số 2 (Bắc Ninh), Kẻ Sặt (Hải Dương), Lê Quý Đôn (Quảng Trị), Hùng Vương & Đỗ Đăng Tuyển (Đà Nẵng), số 1 Lê Hồng Phong (Đắk Lắk), Lê Trọng Tấn & Xuyên Mộc (TP.HCM), Phan Ngọc Hiển (Cà Mau).',
          'Hóa học 12 (19 đề, 517 câu, đủ GK1/CK1/GK2/CK2 & Thi thử TN THPT): Sở Bắc Ninh (CK2 & TT2), Hải Phòng (TT1 & TT2), Ninh Bình, Nam Định, Lâm Đồng, Thái Nguyên; Cụm CM số 10 (Đắk Lắk); THPT Thuận Thành số 2 (Bắc Ninh), Bố Hạ (Bắc Giang), Kẻ Sặt (Hải Dương), Lê Quý Đôn (Quảng Trị), Nguyễn Trãi – Hội An (Đà Nẵng), Duy Tân (Quảng Ngãi), số 1 Lê Hồng Phong & số 1 Ngô Gia Tự (Đắk Lắk), Lê Trọng Tấn (TP.HCM), Phan Ngọc Hiển (Cà Mau).',
          'Tiếng Anh 12 (19 đề, 762 câu, đủ GK1/CK1/GK2/CK2 & Thi thử TN THPT): Bộ GD&ĐT (TN THPT 2026), Sở Bắc Ninh, Cà Mau, Đồng Nai, Gia Lai, Hà Tĩnh, Hải Phòng, Lâm Đồng, Ninh Bình, Thái Nguyên; Cụm Chuyên Phú Thọ; THPT Thuận Thành số 2 (Bắc Ninh), Bố Hạ (Bắc Giang), Lê Quý Đôn & Gio Linh (Quảng Trị), số 1 Ngô Gia Tự (Đắk Lắk), Marie Curie (TP.HCM).',
          'Sinh học 12 (4 đề, 112 câu): Bộ GD&ĐT (TN THPT 2026), Sở Ninh Bình, Phú Thọ, THPT Lê Trọng Tấn (TP.HCM).'
        ]
      },
      {
        heading: 'Cơ chế chấm chuẩn đề thi mới GDPT 2018',
        paragraphs: [
          'Mỗi đề đều có đồng hồ đếm ngược, xem trước ma trận chương/dạng bài trước khi làm và chấm điểm sát quy chế.'
        ],
        bullets: [
          'Phần I: Trắc nghiệm nhiều lựa chọn A/B/C/D.',
          'Phần II: Đúng/Sai theo từng ý a), b), c), d) chấm độc lập từng ý.',
          'Phần III: Trả lời ngắn chấp nhận cả dấu phẩy và dấu chấm thập phân.',
          'Sau khi nộp bài: xem lời giải chi tiết từng bước và mở ảnh đề gốc để đối chiếu.'
        ]
      }
    ],
    links: [
      { label: 'Luyện đề thật Toán 12 (7 đề)', href: '/app/grade12/math/exam/', description: 'Vào phòng thi trực tuyến môn Toán 12.' },
      { label: 'Luyện đề thật Vật lí 12 (17 đề)', href: '/app/grade12/physics/exam/', description: 'Vào phòng thi trực tuyến môn Vật lí 12.' },
      { label: 'Luyện đề thật Hóa học 12 (19 đề)', href: '/app/grade12/chemistry/exam/', description: 'Vào phòng thi trực tuyến môn Hóa học 12.' },
      { label: 'Luyện đề thật Tiếng Anh 12 (19 đề)', href: '/app/grade12/english/exam/', description: 'Vào phòng thi trực tuyến môn Tiếng Anh 12.' },
      { label: 'Luyện đề thật Sinh học 12 (4 đề)', href: '/app/grade12/biology/exam/', description: 'Vào phòng thi trực tuyến môn Sinh học 12.' },
      { label: 'Lộ trình luyện thi THPT 2026/2027', href: '/luyen-thi-thpt-2026-2027/', description: 'Ôn theo dạng bài trước khi vào làm đề tổng hợp.' }
    ]
  },
  {
    route: '/lop-12/',
    title: 'Học tốt Lớp 12 & Luyện thi TN THPT 2026/2027 | ezonthi',
    description: 'Ôn tập Lớp 12 theo chương và dạng bài đủ 5 môn Toán, Vật lí, Hóa học, Tiếng Anh, Sinh học kèm 66 đề thi thật Lớp 12 và lời giải chi tiết.',
    eyebrow: 'Dành cho học sinh lớp 12',
    h1: 'Học tốt Lớp 12 và luyện thi tốt nghiệp THPT',
    intro: 'Trọn bộ 5 môn THPT Lớp 12 theo chương trình GDPT 2018 (36 chương/Units, 116 dạng bài, 1.856 câu luyện tập và 66 đề thi thật từ Bộ & Sở GD&ĐT).',
    sections: [
      {
        heading: 'Đủ 5 môn xét tốt nghiệp & tổ hợp đại học',
        paragraphs: [
          'Mỗi môn học gồm lộ trình Học kỳ I, Học kỳ II, hệ thống lý thuyết kèm ví dụ mẫu, bài tập chấm tự động và phòng thi thử đề thật.'
        ]
      },
      {
        heading: 'Học chắc từng dạng rồi mới làm đề thật',
        paragraphs: [
          'Hệ thống tách bạch rõ câu hỏi luyện tập theo dạng bài và ngân hàng đề thi thật Lớp 12, tránh lộ đề và giúp phản ánh chính xác năng lực trước kỳ thi.'
        ]
      }
    ],
    links: [
      { label: 'Toán học 12', href: '/lop-12/toan/', description: '6 chương, 19 dạng bài & 7 đề thi thật.' },
      { label: 'Vật lí 12', href: '/lop-12/vat-ly/', description: '4 chương, 21 dạng bài & 17 đề thi thật.' },
      { label: 'Hóa học 12', href: '/lop-12/hoa-hoc/', description: '8 chương, 22 dạng bài & 19 đề thi thật.' },
      { label: 'Tiếng Anh 12', href: '/lop-12/tieng-anh/', description: '10 Units, 30 dạng bài & 19 đề thi thật.' },
      { label: 'Sinh học 12', href: '/lop-12/sinh-hoc/', description: '8 chương, 24 dạng bài & 4 đề thi thật.' },
      { label: 'Kho 66 đề thi thật Lớp 12', href: '/de-thi-that-lop-12/', description: 'Tổng hợp đề chính thức Bộ GD&ĐT và các Sở/trường.' }
    ]
  },
  ...(
    [
      {
        slug: 'toan',
        subject: 'Toán',
        code: 'math',
        stats: '6 chương, 19 dạng bài, 304 câu luyện tập và 7 đề thi thật (154 câu)',
        focus: 'ứng dụng đạo hàm khảo sát hàm số, vectơ và hệ tọa độ Oxyz, mẫu số liệu ghép nhóm, nguyên hàm – tích phân, phương trình mặt phẳng/đường thẳng/mặt cầu và xác suất có điều kiện',
        exams: 'Sở GD&ĐT Bắc Ninh, Quảng Ninh, Hưng Yên, Hà Tĩnh, Sơn La và Bình Dương',
      },
      {
        slug: 'vat-ly',
        subject: 'Vật lí',
        code: 'physics',
        stats: '4 chương, 21 dạng bài, 336 câu luyện tập và 17 đề thi thật (454 câu)',
        focus: 'vật lí nhiệt, khí lí tưởng, từ trường, cảm ứng điện từ và vật lí hạt nhân',
        exams: 'Sở GD&ĐT Bắc Ninh, Hưng Yên, Ninh Bình, Thanh Hóa, Gia Lai, Hải Phòng, Lâm Đồng, Thái Nguyên và các trường THPT trên cả 3 miền',
      },
      {
        slug: 'hoa-hoc',
        subject: 'Hóa học',
        code: 'chemistry',
        stats: '8 chương, 22 dạng bài, 352 câu luyện tập và 19 đề thi thật (517 câu)',
        focus: 'ester – lipid, carbohydrate, amine – amino acid – protein, polymer, pin điện – điện phân, đại cương kim loại, nhóm IA – IIA và kim loại chuyển tiếp – phức chất',
        exams: 'Sở GD&ĐT Bắc Ninh, Hải Phòng, Ninh Bình, Nam Định, Lâm Đồng, Thái Nguyên, Cụm CM số 10 (Đắk Lắk) và các trường THPT trên 14 tỉnh/thành',
      },
      {
        slug: 'tieng-anh',
        subject: 'Tiếng Anh',
        code: 'english',
        stats: '10 Units, 30 dạng bài, 480 câu luyện tập và 19 đề thi thật (762 câu)',
        focus: 'từ vựng và ngữ pháp trọng tâm Global Success Units 1–10, đọc điền quảng cáo/tờ rơi, sắp xếp đoạn văn và đọc hiểu học thuật',
        exams: 'Bộ GD&ĐT (TN THPT 2026), Sở Bắc Ninh, Cà Mau, Đồng Nai, Gia Lai, Hà Tĩnh, Hải Phòng, Lâm Đồng, Ninh Bình, Thái Nguyên, Cụm Chuyên Phú Thọ và các trường THPT trên 14 tỉnh/thành',
      },
      {
        slug: 'sinh-hoc',
        subject: 'Sinh học',
        code: 'biology',
        stats: '8 chương, 24 dạng bài, 384 câu luyện tập và 4 đề thi thật (112 câu)',
        focus: 'di truyền phân tử, di truyền NST, di truyền quần thể, tiến hóa, sinh thái học quần thể/quần xã/hệ sinh thái, bảo tồn đa dạng sinh học và phát triển bền vững',
        exams: 'Bộ GD&ĐT (TN THPT 2026), Sở Ninh Bình, Phú Thọ và THPT Lê Trọng Tấn (TP.HCM)',
      },
    ] as const
  ).map(item => ({
    route: `/lop-12/${item.slug}/`,
    title: `Luyện thi ${item.subject} 12 & đề thi thật TN THPT 2026/2027 | ezonthi`,
    description: `Ôn tập ${item.subject} 12 chuẩn GDPT 2018 gồm ${item.stats}. Học lý thuyết, luyện dạng bài và làm đề thi thật từ ${item.exams}.`,
    eyebrow: `${item.subject} lớp 12 · TN THPT 2026/2027`,
    h1: `Học tốt ${item.subject} 12 và luyện đề thi thật`,
    intro: `Trọn bộ ${item.stats} bám sát chương trình GDPT 2018, giúp học sinh nắm chắc kiến thức cốt lõi và tự tin bước vào kỳ thi tốt nghiệp THPT.`,
    sections: [
      {
        heading: `Trọng tâm kiến thức ${item.subject} 12`,
        paragraphs: [`Nội dung bao quát ${item.focus}.`],
        bullets: [
          'Lý thuyết ngắn gọn, ví dụ mẫu và câu hỏi kiểm tra nhanh từng dạng.',
          'Câu hỏi luyện tập phân tầng độ khó, có giải thích chi tiết từng bước.',
          'Tự động lưu câu làm sai vào Sổ lỗi sai để ôn lặp lại trước ngày thi.'
        ]
      },
      {
        heading: `Đề thi thật ${item.subject} 12 đã có trên hệ thống`,
        paragraphs: [`Ngân hàng đề thi thật trực tuyến đã tích hợp đề chính thức từ ${item.exams}, kèm ảnh trang gốc và hình vẽ tách nét để đối chiếu minh bạch.`],
        bullets: [
          'Làm bài có đồng hồ bấm giờ và chấm điểm tự động ngay sau khi nộp.',
          'Xem trước ma trận chương/dạng bài trước khi bắt đầu làm đề.'
        ]
      }
    ],
    links: [
      { label: `Lộ trình ${item.subject} 12`, href: `/app/grade12/${item.code}/roadmap/`, description: 'Vào học ngay theo từng chương Học kỳ I & II.' },
      { label: `Đề thi thật ${item.subject} 12`, href: `/app/grade12/${item.code}/exam/`, description: 'Làm đề chính thức Bộ/Sở/trường có bấm giờ.' },
      { label: 'Kho 66 đề thi thật Lớp 12', href: '/de-thi-that-lop-12/', description: 'Xem toàn bộ đề thi thật của cả 5 môn Lớp 12.' },
      { label: 'Luyện thi TN THPT 2026/2027', href: '/luyen-thi-thpt-2026-2027/', description: 'Quay lại trang tổng hợp 5 môn ôn thi tốt nghiệp.' }
    ]
  } satisfies SeoLandingPageConfig))
];

export function normalizeSeoPath(pathname: string): string {
  if (pathname === '/') return '/';
  return `${pathname.replace(/\/+$/, '')}/`;
}

export function getSeoLandingPage(pathname: string): SeoLandingPageConfig | undefined {
  const normalized = normalizeSeoPath(pathname);
  return seoLandingPages.find(page => page.route === normalized);
}
