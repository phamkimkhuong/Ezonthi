import type { TheoryBlock } from '@/data/schema';

export const eng12Module5Theory: TheoryBlock[] = [
  {
    id: 'tb-eng12-m5-01',
    courseId: 'grade12:english',
    moduleId: 'eng12-m5',
    lessonIds: ['eng12-gs-l13'],
    outcomeIds: ['out-eng12-m5-01'],
    questionTypeIds: ['eng12-qt13'],
    sourceIds: ['eng12-source-official-program', 'eng12-source-global-success'],
    title: 'Word-family Stress & World of Work Vocabulary',
    objectives: ['Nhận diện đúng trọng âm khi thêm hậu tố tạo họ từ mới.', 'Phân biệt và sử dụng chính xác: salary, wage, bonus, vacancy, shift, overtime, flexible, rewarding, nine-to-five.'],
    content: [
      'Trong Unit 5, trọng âm thay đổi rõ rệt trong cùng họ từ khi gắn thêm hậu tố mạnh (-tion, -ity, -ee, -ial): apPLY → APplicant → appliCAtion; comPETE → COMpetent → compeTItion; INdustry → inDUStrial; FLExible → flexiBIlity.',
      'Ngược lại, các hậu tố trung tính (-er, -ment, -ing, -ful, -ly) thường giữ nguyên trọng âm từ gốc: emPLOY → emPLOYer / emPLOYment; reWARD → reWARding.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-eng12-m5-01-1',
        label: 'Cặp hậu tố vai trò đặc trưng Unit 5',
        expression: '-er (chủ thể hành động) ↔ -ee (người tiếp nhận, nhấn -EE)',
        variables: [{ symbol: 'emPLOYer / employEE', meaning: 'người tuyển dụng / nhân viên' }, { symbol: 'INterviewer / interviewEE', meaning: 'người phỏng vấn / ứng viên' }],
        conditions: ['Đuôi -ee hầu như luôn nhận trọng âm chính']
      }
    ],
    keyPoints: [
      'salary (lương tháng/năm) ≠ wage (tiền công theo giờ/tuần) ≠ bonus (thưởng thêm).',
      'vacancy (vị trí còn trống đang tuyển), shift work (làm việc theo ca), work overtime (làm thêm giờ).',
      'nine-to-five job (công việc giờ hành chính), rewarding (đáng giá, giàu ý nghĩa).'
    ],
    workedExamples: [
      {
        id: 'ex-eng12-m5-01-a',
        title: 'Dịch chuyển trọng âm trong họ từ',
        problem: 'Chọn từ có trọng âm khác: employ, employer, employment, employee.',
        steps: ['employ, employer, employment đều nhấn âm 2.', 'employee nhấn âm 3 (/ɪmˌplɔɪˈiː/).'],
        answer: 'employee'
      }
    ],
    checkpoints: [
      {
        id: 'cp-eng12-m5-01-a',
        question: 'Từ nào nhấn trọng âm ở âm tiết thứ 1?',
        options: ['applicant', 'apply', 'application', 'advertisement'],
        correctAnswer: 'A',
        explanation: 'applicant /ˈæplɪkənt/ nhấn âm 1; apply & advertisement (âm 2); application (âm 3).'
      },
      {
        id: 'cp-eng12-m5-01-b',
        question: 'Extra money paid on top of regular pay for excellent results is called a ___.',
        options: ['bonus', 'vacancy', 'shift', 'deadline'],
        correctAnswer: 'A',
        explanation: 'bonus = tiền thưởng.'
      }
    ],
    orderIndex: 1,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-eng12-m5-02',
    courseId: 'grade12:english',
    moduleId: 'eng12-m5',
    lessonIds: ['eng12-gs-l14'],
    outcomeIds: ['out-eng12-m5-02'],
    questionTypeIds: ['eng12-qt14'],
    sourceIds: ['eng12-source-official-program', 'eng12-source-global-success'],
    title: 'Simple, Compound & Complex Sentences',
    objectives: ['Phân biệt chính xác câu đơn (1 mệnh đề độc lập), câu ghép (2+ mệnh đề độc lập qua FANBOYS/dấu chấm phẩy) và câu phức (1 mệnh đề chính + ≥1 mệnh đề phụ thuộc).', 'Chọn đúng liên từ phù hợp với cấu trúc theo sau (S+V vs N/V-ing).'],
    content: [
      'Câu ghép (Compound) nối hai mệnh đề độc lập ngang hàng bằng dấu phẩy + FANBOYS (for, and, nor, but, or, yet, so) hoặc trạng từ liên kết kèm dấu chấm phẩy (; however, / ; therefore,).',
      'Câu phức (Complex) gồm 1 mệnh đề chính và ít nhất 1 mệnh đề phụ thuộc mở đầu bằng liên từ phụ thuộc (although, even though, because, since, whereas, while, unless, if, so that, when, before).'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-eng12-m5-02-1',
        label: 'Cặp tương đương Mệnh đề ↔ Cụm từ',
        expression: 'Although/Though + S + V ↔ Despite/In spite of + N/V-ing',
        variables: [{ symbol: 'Because + S + V', meaning: '↔ Because of / Due to + N/V-ing' }, { symbol: 'FANBOYS', meaning: 'for, and, nor, but, or, yet, so' }],
        conditions: ['KHÔNG ghép "Although ..., but ..." hay "Because ..., so ..."']
      }
    ],
    keyPoints: [
      'Cẩn thận: Câu có 1 chủ ngữ và 2 động từ ghép ("He wrote the CV and sent it") vẫn là CÂU ĐƠN (compound predicate), không phải câu ghép!',
      'Compound-complex sentence có ≥2 mệnh đề độc lập và ≥1 mệnh đề phụ thuộc.',
      'Liên từ mục đích: so that + S + modal + V (chứ không dùng so that + V nguyên mẫu).'
    ],
    workedExamples: [
      {
        id: 'ex-eng12-m5-02-a',
        title: 'Phân biệt câu đơn và câu ghép',
        problem: 'Phân loại: "Lan updated her resume and applied for two internships."',
        steps: ['Đếm mệnh đề độc lập: chỉ có 1 chủ ngữ "Lan" chia 2 động từ nối bằng "and".', 'Vì không có mệnh đề S–V thứ hai nên đây là câu đơn (simple sentence).'],
        answer: 'Simple sentence'
      }
    ],
    checkpoints: [
      {
        id: 'cp-eng12-m5-02-a',
        question: '___ his heavy workload, Mr. Son always mentors new interns patiently.',
        options: ['Despite', 'Although', 'Because', 'Whereas'],
        correctAnswer: 'A',
        explanation: 'Sau chỗ trống là cụm danh từ "his heavy workload" → dùng giới từ "Despite".'
      },
      {
        id: 'cp-eng12-m5-02-b',
        question: 'Câu nào sau đây là câu phức (complex sentence)?',
        options: ['She declined the offer because the commute was too long.', 'He arrived early and set up the projector.', 'The office was quiet, so we finished the report fast.', 'Both managers reviewed the budget.'],
        correctAnswer: 'A',
        explanation: 'Chứa mệnh đề phụ thuộc chỉ nguyên nhân bắt đầu bằng "because".'
      }
    ],
    orderIndex: 2,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-eng12-m5-03',
    courseId: 'grade12:english',
    moduleId: 'eng12-m5',
    lessonIds: ['eng12-gs-l15'],
    outcomeIds: ['out-eng12-m5-03'],
    questionTypeIds: ['eng12-qt15'],
    sourceIds: ['eng12-source-official-program', 'eng12-source-global-success'],
    title: 'Reading & Discourse: Job Applications',
    objectives: ['Lọc chính xác yêu cầu bắt buộc và quyền lợi từ tin tuyển dụng.', 'Sắp xếp thành thạo cover letter chuyên nghiệp và hội thoại phỏng vấn.'],
    content: [
      'Tin tuyển dụng (job advertisement) luôn tách rõ 3 phần: Responsibilities (mô tả công việc), Requirements (điều kiện ứng viên — phân biệt kỹ must-have và nice-to-have), và Benefits/How to apply (quyền lợi & cách nộp hồ sơ).',
      'Thư ứng tuyển (cover letter) chuyên nghiệp đi theo 4 nhịp: Lời chào trang trọng (Dear Ms. ...,) → Nêu rõ vị trí ứng tuyển và nơi đọc tin → Nêu ngắn gọn kỹ năng/kinh nghiệm phù hợp → Mong muốn phỏng vấn & câu kết lịch sự (I look forward to hearing from you / Yours sincerely).'
    ].join('\n\n'),
    formulas: [

    ],
    keyPoints: [
      'Biết tên người nhận → kết "Yours sincerely"; mở "Dear Sir/Madam" → kết "Yours faithfully".',
      'Chú ý cụm thời hạn: "before 5 p.m. on Friday" ≠ "until Sunday".',
      'Thái độ phỏng vấn lịch sự, cụ thể và trung thực.'
    ],
    workedExamples: [
      {
        id: 'ex-eng12-m5-03-a',
        title: 'Sắp xếp thư ứng tuyển ngắn',
        problem: 'Sắp xếp: (a) I am writing to apply for the tutor position advertised online. (b) Dear Mr. Khoa, (c) I taught English to ten-year-olds last summer.',
        steps: ['Đặt lời chào trang trọng (b) ở đầu thư, tiếp theo là câu nêu vị trí ứng tuyển (a).', 'Nối câu kinh nghiệm phù hợp (c) ngay sau mục đích ứng tuyển.'],
        answer: 'b – a – c'
      }
    ],
    checkpoints: [
      {
        id: 'cp-eng12-m5-03-a',
        question: 'Tin tuyển dụng ghi: "Fluency in English is required; Korean is an advantage." Điều nào đúng?',
        options: ['Ứng viên bắt buộc thành thạo tiếng Anh.', 'Không biết tiếng Hàn sẽ bị loại ngay.', 'Không cần biết tiếng Anh nếu biết tiếng Hàn.', 'Cả hai ngôn ngữ đều không cần thiết.'],
        correctAnswer: 'A',
        explanation: '"required" = bắt buộc; "an advantage" = điểm cộng thêm.'
      },
      {
        id: 'cp-eng12-m5-03-b',
        question: 'Nếu thư bắt đầu bằng "Dear Hiring Manager," (không biết tên), nên kết bằng cụm nào?',
        options: ['Yours faithfully,', 'See ya later,', 'Take care buddy,', 'Best jokes,'],
        correctAnswer: 'A',
        explanation: 'Không rõ tên người nhận dùng "Yours faithfully," trong thư trang trọng.'
      }
    ],
    orderIndex: 3,
    reviewStatus: 'source_checked'
  }
];
