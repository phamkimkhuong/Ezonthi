import type { TheoryBlock } from '@/data/schema';

export const eng12Module1Theory: TheoryBlock[] = [
  {
    id: 'tb-eng12-m1-01',
    courseId: 'grade12:english',
    moduleId: 'eng12-m1',
    lessonIds: ['eng12-gs-l1'],
    outcomeIds: ['out-eng12-m1-01'],
    questionTypeIds: ['eng12-qt01'],
    sourceIds: ['eng12-source-official-program', 'eng12-source-global-success'],
    title: 'Diphthongs /eɪ/, /əʊ/ & Life Stories Vocabulary',
    objectives: ['Nhận diện và phát âm chính xác nguyên âm đôi /eɪ/ và /əʊ/.', 'Sử dụng đúng các từ vựng và cụm từ trọng tâm về tiểu sử (devote, admire, biography, adopt, biological, drop out, pass away...).'],
    content: [
      'Trong Unit 1 (Global Success 12), hai nguyên âm đôi trọng tâm là /eɪ/ (lướt từ /e/ sang /ɪ/, ví dụ: brave, fame, delay, campaign) và /əʊ/ (lướt từ /ə/ sang /ʊ/, ví dụ: hero, devote, noble, focus).',
      'Khi học từ vựng chủ đề tiểu sử, hãy gắn từ với cụm động từ/giới từ đi kèm (collocation): devote sth to + V-ing/N, admire sb for sth, drop out of school, pass away, adopt a child (khác với adapt to = thích nghi).'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-eng12-m1-01-1',
        label: 'Cấu trúc collocation cốt lõi Unit 1',
        expression: 'devote/dedicate + O + to + N/V-ing',
        variables: [{ symbol: 'O', meaning: 'thời gian, công sức, cuộc đời' }, { symbol: 'N/V-ing', meaning: 'mục tiêu hoặc lĩnh vực cống hiến' }],
        conditions: ['"to" ở đây là giới từ, không phải to-infinitive']
      }
    ],
    keyPoints: [
      '/eɪ/ thường xuất hiện ở: a_e (brave, fame), ai (campaign, praise), ay (delay, essay), ea ngoại lệ (great, break).',
      '/əʊ/ thường xuất hiện ở: o_e (devote, compose), oa (coast, approach), ow (grow, narrow), o mở (hero, focus).',
      'Cẩn thận cặp dễ nhầm: adopt (nhận nuôi / áp dụng) ≠ adapt (thích nghi); biography (tiểu sử do người khác viết) ≠ autobiography (tự truyện).'
    ],
    workedExamples: [
      {
        id: 'ex-eng12-m1-01-a',
        title: 'Phân biệt âm /eɪ/ qua từ vựng',
        problem: 'Chọn từ chứa nguyên âm đôi /eɪ/: (A) orphan, (B) campaign, (C) honour, (D) surgeon.',
        steps: ['Phiên âm: orphan /ˈɔːfn/, campaign /kæmˈpeɪn/, honour /ˈɒnə/, surgeon /ˈsɜːdʒən/.', 'Chỉ campaign có âm /eɪ/ ở âm tiết thứ hai.'],
        answer: 'B. campaign'
      }
    ],
    checkpoints: [
      {
        id: 'cp-eng12-m1-01-a',
        question: 'Từ nào sau đây có chứa âm /əʊ/?',
        options: ['brave', 'noble', 'praise', 'genius'],
        correctAnswer: 'B',
        explanation: 'noble /ˈnəʊbl/ có âm /əʊ/; brave, praise có /eɪ/; genius có /iː/.'
      },
      {
        id: 'cp-eng12-m1-01-b',
        question: 'Điền từ đúng: She spent ten years ___ her knowledge to rural schools.',
        options: ['devoting', 'adopting', 'admiring', 'resigning'],
        correctAnswer: 'A',
        explanation: 'devote sth to sth = cống hiến cái gì cho.'
      }
    ],
    orderIndex: 1,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-eng12-m1-02',
    courseId: 'grade12:english',
    moduleId: 'eng12-m1',
    lessonIds: ['eng12-gs-l2'],
    outcomeIds: ['out-eng12-m1-02'],
    questionTypeIds: ['eng12-qt02'],
    sourceIds: ['eng12-source-official-program', 'eng12-source-global-success'],
    title: 'Past Simple & Past Continuous',
    objectives: ['Nắm vững cấu trúc và cách dùng thì quá khứ đơn và quá khứ tiếp diễn.', 'Phân biệt 3 tình huống: hành động chen ngang, hai hành động song song và chuỗi hành động liên tiếp.'],
    content: [
      'Quá khứ đơn (Past Simple) diễn tả hành động đã xảy ra và kết thúc hoàn toàn trong quá khứ, hoặc chuỗi hành động xảy ra lần lượt khi kể tiểu sử.',
      'Quá khứ tiếp diễn (Past Continuous) nhấn mạnh quá trình diễn ra tại một thời điểm cụ thể trong quá khứ hoặc làm bối cảnh nền cho một hành động khác xen vào.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-eng12-m1-02-1',
        label: 'Hành động chen ngang (while / when)',
        expression: 'While + S1 + was/were + V-ing, S2 + V2/ed',
        variables: [{ symbol: 'was/were + V-ing', meaning: 'hành động nền đang diễn ra' }, { symbol: 'V2/ed', meaning: 'hành động ngắn bất ngờ xen vào' }],
        conditions: ['Không dùng tiếp diễn cho stative verbs (know, want, understand, believe, seem)']
      },
      {
        id: 'form-eng12-m1-02-2',
        label: 'Hai hành động song song',
        expression: 'While + S1 + was/were + V-ing, S2 + was/were + V-ing',
        variables: [{ symbol: 'S1, S2', meaning: 'hai chủ thể hành động đồng thời' }],
        conditions: ['Cả hai đều đang kéo dài cùng thời điểm']
      }
    ],
    keyPoints: [
      'Dấu hiệu QKĐ: yesterday, ago, in + năm cũ, last week, then.',
      'Dấu hiệu QKTD: at + giờ + mốc quá khứ (at 7 a.m. yesterday), all morning yesterday, at that moment.',
      'Chuỗi hành động kế tiếp nhau dùng toàn bộ QKĐ: He entered, greeted the crowd, and started speaking.'
    ],
    workedExamples: [
      {
        id: 'ex-eng12-m1-02-a',
        title: 'Hành động đang diễn ra thì bị xen vào',
        problem: 'While Thomas Edison ___ (work) in his lab, he suddenly thought of a new filament.',
        steps: ['"While" mở đầu hành động nền đang diễn ra → was working.', 'Hành động "thought" là khoảnh khắc ngắn xen vào → QKĐ.'],
        answer: 'was working'
      }
    ],
    checkpoints: [
      {
        id: 'cp-eng12-m1-02-a',
        question: 'At 10 p.m. last night, Maya ___ notes for her history presentation.',
        options: ['wrote', 'was writing', 'writes', 'has written'],
        correctAnswer: 'B',
        explanation: 'Mốc giờ chính xác trong quá khứ (at 10 p.m. last night) → Past Continuous.'
      },
      {
        id: 'cp-eng12-m1-02-b',
        question: 'When the fire alarm rang, everyone quickly ___ the building.',
        options: ['left', 'was leaving', 'leaves', 'had left'],
        correctAnswer: 'A',
        explanation: 'Hai hành động xảy ra nối tiếp nhau (chuông reo → mọi người rời đi) → cả hai chia QKĐ.'
      }
    ],
    orderIndex: 2,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-eng12-m1-03',
    courseId: 'grade12:english',
    moduleId: 'eng12-m1',
    lessonIds: ['eng12-gs-l3'],
    outcomeIds: ['out-eng12-m1-03'],
    questionTypeIds: ['eng12-qt03'],
    sourceIds: ['eng12-source-official-program', 'eng12-source-global-success'],
    title: 'Reading & Discourse: Biographies',
    objectives: ['Tìm thông tin chi tiết, từ đồng nghĩa/tham chiếu và ý chính trong đoạn tiểu sử.', 'Sắp xếp hội thoại và đoạn văn theo trình tự thời gian và liên kết ngữ nghĩa.'],
    content: [
      'Văn bản tiểu sử thường tổ chức theo trục thời gian: xuất thân → bước ngoặt học tập/sự nghiệp → đóng góp nổi bật → di sản hoặc ảnh hưởng đến ngày nay.',
      'Trong dạng sắp xếp câu (đề TN THPT mới), chú ý liên kết câu: câu chào/hỏi mở đầu hội thoại, đại từ chỉ người/sự việc (he, they, this achievement), và liên từ chuyển ý (however, as a result, finally).'
    ].join('\n\n'),
    formulas: [

    ],
    keyPoints: [
      'Câu mở đầu đoạn tiểu sử thường nêu tên đầy đủ và vai trò nhân vật.',
      'Đại từ "this/these + N" luôn đứng sau câu giới thiệu khái niệm tương ứng.',
      'Đáp án đọc hiểu đúng phải có bằng chứng trực tiếp hoặc diễn giải tương đương (paraphrase) từ bài.'
    ],
    workedExamples: [
      {
        id: 'ex-eng12-m1-03-a',
        title: 'Sắp xếp đoạn tiểu sử ngắn',
        problem: 'Sắp xếp: (a) Later, she founded a village library. (b) Mai grew up without access to books. (c) Today, thousands of children borrow books there.',
        steps: ['Câu (b) giới thiệu nhân vật và bối cảnh ban đầu.', 'Câu (a) nói hành động tiếp theo ("Later"), (c) nói kết quả hiện tại ("Today").'],
        answer: 'b – a – c'
      }
    ],
    checkpoints: [
      {
        id: 'cp-eng12-m1-03-a',
        question: 'Từ khóa nào báo hiệu câu nằm cuối cùng trong đoạn văn tiểu sử?',
        options: ['Born in 1920,...', 'Today, his legacy continues to inspire...', 'At the age of ten,...', 'After graduating from school,...'],
        correctAnswer: 'B',
        explanation: '"Today, his legacy..." tổng kết di sản hiện tại, thường ở cuối đoạn.'
      },
      {
        id: 'cp-eng12-m1-03-b',
        question: 'Trong câu "This invention reduced hospital costs", từ "This invention" yêu cầu câu đứng ngay trước phải có gì?',
        options: ['Một lời chào', 'Tên hoặc mô tả một phát minh', 'Ngày sinh tác giả', 'Câu hỏi nghi vấn'],
        correctAnswer: 'B',
        explanation: 'Cụm chỉ định "This + N" luôn nhắc lại danh từ đã xuất hiện ở câu liền trước.'
      }
    ],
    orderIndex: 3,
    reviewStatus: 'source_checked'
  }
];
