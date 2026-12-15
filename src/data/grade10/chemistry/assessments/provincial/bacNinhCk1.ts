import type { Question, Solution } from '@/types';

export const bacNinhCk1Questions: Question[] = [
  {
    id: 'chem10-bn-2025-q01',
    subjectId: 'chemistry',
    topicId: 'chem10-t0',
    questionTypeId: 'chem10-qt-intro-object',
    content: 'Nội dung nào dưới đây **không** phải là đối tượng nghiên cứu của hóa học?',
    difficulty: 'easy',
    sourceType: 'official_exam',
    province: 'Bắc Ninh',
    year: 2025,
    responseType: 'single_choice',
    points: 0.25,
    competency: 'chemical_cognition',
    cognitiveLevel: 'recognition',
    options: [
      'A. Ứng dụng của chất.',
      'B. Sự lớn lên và sinh sản của tế bào.',
      'C. Thành phần, cấu trúc của chất.',
      'D. Tính chất và sự biến đổi của chất.'
    ],
    correctAnswer: 'B',
    acceptedAnswers: ['B', 'b']
  },
  {
    id: 'chem10-bn-2025-q02',
    subjectId: 'chemistry',
    topicId: 'chem10-t1',
    questionTypeId: 'chem10-qt1',
    content: 'Trong nguyên tử, hạt không mang điện là',
    difficulty: 'easy',
    sourceType: 'official_exam',
    province: 'Bắc Ninh',
    year: 2025,
    responseType: 'single_choice',
    points: 0.25,
    outcomeIds: ['chem10-atom-particles'],
    competency: 'chemical_cognition',
    cognitiveLevel: 'recognition',
    options: [
      'A. electron.',
      'B. proton và electron.',
      'C. neutron.',
      'D. proton.'
    ],
    correctAnswer: 'C',
    acceptedAnswers: ['C', 'c']
  },
  {
    id: 'chem10-bn-2025-q03',
    subjectId: 'chemistry',
    topicId: 'chem10-t1',
    questionTypeId: 'chem10-qt5',
    content: 'Orbital có dạng hình cầu là',
    difficulty: 'easy',
    sourceType: 'official_exam',
    province: 'Bắc Ninh',
    year: 2025,
    responseType: 'single_choice',
    points: 0.25,
    outcomeIds: ['chem10-atom-orbital'],
    competency: 'chemical_cognition',
    cognitiveLevel: 'recognition',
    options: [
      'A. orbital s.',
      'B. orbital p.',
      'C. orbital d.',
      'D. orbital f.'
    ],
    correctAnswer: 'A',
    acceptedAnswers: ['A', 'a']
  },
  {
    id: 'chem10-bn-2025-q04',
    subjectId: 'chemistry',
    topicId: 'chem10-t1',
    questionTypeId: 'chem10-qt5',
    content: 'Số electron tối đa trong phân lớp p là',
    difficulty: 'easy',
    sourceType: 'official_exam',
    province: 'Bắc Ninh',
    year: 2025,
    responseType: 'single_choice',
    points: 0.25,
    outcomeIds: ['chem10-atom-orbital'],
    competency: 'chemical_cognition',
    cognitiveLevel: 'recognition',
    options: [
      'A. 2.',
      'B. 6.',
      'C. 10.',
      'D. 14.'
    ],
    correctAnswer: 'B',
    acceptedAnswers: ['B', 'b']
  },
  {
    id: 'chem10-bn-2025-q05',
    subjectId: 'chemistry',
    topicId: 'chem10-t1',
    questionTypeId: 'chem10-qt2',
    content: 'Trong nguyên tử, số khối ($A$) bằng',
    difficulty: 'easy',
    sourceType: 'official_exam',
    province: 'Bắc Ninh',
    year: 2025,
    responseType: 'single_choice',
    points: 0.25,
    outcomeIds: ['chem10-atom-symbol'],
    competency: 'chemical_cognition',
    cognitiveLevel: 'recognition',
    options: [
      'A. số neutron.',
      'B. tổng số proton và neutron.',
      'C. số proton.',
      'D. tổng proton, neutron và electron.'
    ],
    correctAnswer: 'B',
    acceptedAnswers: ['B', 'b']
  },
  {
    id: 'chem10-bn-2025-q06',
    subjectId: 'chemistry',
    topicId: 'chem10-t1',
    questionTypeId: 'chem10-qt6',
    content: 'Cấu hình electron của một nguyên tử được biểu diễn dưới dạng các ô orbital như hình dưới đây. Số electron độc thân trong nguyên tử của nguyên tố hóa học này là',
    difficulty: 'medium',
    sourceType: 'official_exam',
    province: 'Bắc Ninh',
    year: 2025,
    responseType: 'single_choice',
    points: 0.25,
    outcomeIds: ['chem10-atom-configuration'],
    competency: 'chemical_cognition',
    cognitiveLevel: 'understanding',
    media: [
      {
        id: 'chem10-bn-2025-q6-img',
        type: 'diagram',
        src: '/assets/chemistry/bac-ninh-2025-q6-orbital.svg',
        alt: 'Sơ đồ 5 ô orbital gồm 2 ô đầu chứa cặp mũi tên ngược chiều và 3 ô sau mỗi ô chứa 1 mũi tên hướng lên',
        caption: 'Sơ đồ phân bố electron vào các ô orbital (1s, 2s và 2p).',
        width: 380,
        height: 86
      }
    ],
    options: [
      'A. 9.',
      'B. 5.',
      'C. 4.',
      'D. 3.'
    ],
    correctAnswer: 'D',
    acceptedAnswers: ['D', 'd']
  },
  {
    id: 'chem10-bn-2025-q07',
    subjectId: 'chemistry',
    topicId: 'chem10-t2',
    questionTypeId: 'chem10-qt8',
    content: 'Nguyên tử của các nguyên tố trong cùng một nhóm A (trừ He) có cùng',
    difficulty: 'easy',
    sourceType: 'official_exam',
    province: 'Bắc Ninh',
    year: 2025,
    responseType: 'single_choice',
    points: 0.25,
    outcomeIds: ['chem10-periodic-structure'],
    competency: 'chemical_cognition',
    cognitiveLevel: 'recognition',
    options: [
      'A. số electron.',
      'B. số proton.',
      'C. số lớp electron.',
      'D. số electron ở lớp ngoài cùng.'
    ],
    correctAnswer: 'D',
    acceptedAnswers: ['D', 'd']
  },
  {
    id: 'chem10-bn-2025-q08',
    subjectId: 'chemistry',
    topicId: 'chem10-t2',
    questionTypeId: 'chem10-qt9',
    content: 'Cấu hình electron nào sau đây là của nguyên tử nguyên tố thuộc nhóm A trong bảng tuần hoàn các nguyên tố hóa học?',
    difficulty: 'medium',
    sourceType: 'official_exam',
    province: 'Bắc Ninh',
    year: 2025,
    responseType: 'single_choice',
    points: 0.25,
    outcomeIds: ['chem10-periodic-position'],
    competency: 'chemical_cognition',
    cognitiveLevel: 'understanding',
    options: [
      'A. $[\\text{Ne}]3s^2 3p^3$.',
      'B. $[\\text{Ar}]3d^1 4s^2$.',
      'C. $[\\text{Ar}]3d^7 4s^2$.',
      'D. $[\\text{Ar}]3d^5 4s^2$.'
    ],
    correctAnswer: 'A',
    acceptedAnswers: ['A', 'a']
  },
  {
    id: 'chem10-bn-2025-q09',
    subjectId: 'chemistry',
    topicId: 'chem10-t2',
    questionTypeId: 'chem10-qt9',
    content: 'Nguyên tố $X$ ở chu kì $3$, nhóm IIIA, cấu hình electron nguyên tử của nguyên tố $X$ là',
    difficulty: 'medium',
    sourceType: 'official_exam',
    province: 'Bắc Ninh',
    year: 2025,
    responseType: 'single_choice',
    points: 0.25,
    outcomeIds: ['chem10-periodic-position'],
    competency: 'chemical_cognition',
    cognitiveLevel: 'understanding',
    options: [
      'A. $1s^2 2s^2 2p^3$.',
      'B. $1s^2 2s^2 2p^6 3s^2 3p^1$.',
      'C. $1s^2 2s^2 2p^1$.',
      'D. $1s^2 2s^2 2p^6 3s^2 3p^3$.'
    ],
    correctAnswer: 'B',
    acceptedAnswers: ['B', 'b']
  },
  {
    id: 'chem10-bn-2025-q10',
    subjectId: 'chemistry',
    topicId: 'chem10-t2',
    questionTypeId: 'chem10-qt9',
    content: 'Nguyên tử của nguyên tố $X$ có cấu hình electron là $1s^2 2s^2 2p^6 3s^2 3p^6 4s^2$. Trong bảng tuần hoàn, nguyên tố $X$ thuộc chu kì',
    difficulty: 'easy',
    sourceType: 'official_exam',
    province: 'Bắc Ninh',
    year: 2025,
    responseType: 'single_choice',
    points: 0.25,
    outcomeIds: ['chem10-periodic-position'],
    competency: 'chemical_cognition',
    cognitiveLevel: 'understanding',
    options: [
      'A. 3.',
      'B. 1.',
      'C. 19.',
      'D. 4.'
    ],
    correctAnswer: 'D',
    acceptedAnswers: ['D', 'd']
  },
  {
    id: 'chem10-bn-2025-q11',
    subjectId: 'chemistry',
    topicId: 'chem10-t2',
    questionTypeId: 'chem10-qt9',
    content: 'Nguyên tử của nguyên tố $X$ có cấu hình electron là $1s^2 2s^2 2p^6 3s^2 3p^3$. Hãy cho biết $X$ thuộc khối nguyên tố nào sau đây?',
    difficulty: 'easy',
    sourceType: 'official_exam',
    province: 'Bắc Ninh',
    year: 2025,
    responseType: 'single_choice',
    points: 0.25,
    outcomeIds: ['chem10-periodic-structure'],
    competency: 'chemical_cognition',
    cognitiveLevel: 'recognition',
    options: [
      'A. Nguyên tố s.',
      'B. Nguyên tố p.',
      'C. Nguyên tố d.',
      'D. Nguyên tố f.'
    ],
    correctAnswer: 'B',
    acceptedAnswers: ['B', 'b']
  },
  {
    id: 'chem10-bn-2025-q12',
    subjectId: 'chemistry',
    topicId: 'chem10-t2',
    questionTypeId: 'chem10-qt11',
    content: 'Độ âm điện là đại lượng đặc trưng cho khả năng hút electron liên kết của một nguyên tử trong phân tử. Nguyên tố có độ âm điện lớn nhất là',
    difficulty: 'easy',
    sourceType: 'official_exam',
    province: 'Bắc Ninh',
    year: 2025,
    responseType: 'single_choice',
    points: 0.25,
    outcomeIds: ['chem10-periodic-character'],
    competency: 'chemical_cognition',
    cognitiveLevel: 'recognition',
    options: [
      'A. oxygen (O).',
      'B. fluorine (F).',
      'C. chlorine (Cl).',
      'D. sodium (Na).'
    ],
    correctAnswer: 'B',
    acceptedAnswers: ['B', 'b']
  },
  {
    id: 'chem10-bn-2025-q13',
    subjectId: 'chemistry',
    topicId: 'chem10-t3',
    questionTypeId: 'chem10-qt14',
    content: '"Liên kết ion được hình thành bởi .....(1)... giữa các ...(2).... mang điện tích trái dấu". Nội dung phù hợp trong ô trống (1), (2) lần lượt là',
    difficulty: 'easy',
    sourceType: 'official_exam',
    province: 'Bắc Ninh',
    year: 2025,
    responseType: 'single_choice',
    points: 0.25,
    outcomeIds: ['chem10-bond-ionic'],
    competency: 'chemical_cognition',
    cognitiveLevel: 'recognition',
    options: [
      'A. lực hút tĩnh điện, ion.',
      'B. lực hút tĩnh điện, nguyên tử.',
      'C. góp chung electron, ion.',
      'D. góp chung electron, nguyên tử.'
    ],
    correctAnswer: 'A',
    acceptedAnswers: ['A', 'a']
  },
  {
    id: 'chem10-bn-2025-q14',
    subjectId: 'chemistry',
    topicId: 'chem10-t3',
    questionTypeId: 'chem10-qt13',
    content: 'Theo quy tắc octet, khi hình thành liên kết hóa học các nguyên tử có xu hướng nhường, nhận hoặc góp chung electron để đạt tới cấu hình electron bền vững giống như',
    difficulty: 'easy',
    sourceType: 'official_exam',
    province: 'Bắc Ninh',
    year: 2025,
    responseType: 'single_choice',
    points: 0.25,
    outcomeIds: ['chem10-bond-octet-ion'],
    competency: 'chemical_cognition',
    cognitiveLevel: 'recognition',
    options: [
      'A. kim loại kiềm gần nhất.',
      'B. kim loại kiềm thổ gần nhất.',
      'C. nguyên tử halogen gần nhất.',
      'D. nguyên tử khí hiếm gần nhất.'
    ],
    correctAnswer: 'D',
    acceptedAnswers: ['D', 'd']
  },
  {
    id: 'chem10-bn-2025-q15',
    subjectId: 'chemistry',
    topicId: 'chem10-t3',
    questionTypeId: 'chem10-qt13',
    content: 'Để đạt quy tắc octet khi tham gia liên kết, nguyên tử của nguyên tố potassium (cấu hình electron nguyên tử là $1s^2 2s^2 2p^6 3s^2 3p^6 4s^1$) phải nhường đi',
    difficulty: 'medium',
    sourceType: 'official_exam',
    province: 'Bắc Ninh',
    year: 2025,
    responseType: 'single_choice',
    points: 0.25,
    outcomeIds: ['chem10-bond-octet-ion'],
    competency: 'chemical_cognition',
    cognitiveLevel: 'understanding',
    options: [
      'A. 2 electron.',
      'B. 3 electron.',
      'C. 1 electron.',
      'D. 4 electron.'
    ],
    correctAnswer: 'C',
    acceptedAnswers: ['C', 'c']
  },
  {
    id: 'chem10-bn-2025-q16',
    subjectId: 'chemistry',
    topicId: 'chem10-t3',
    questionTypeId: 'chem10-qt14',
    content: 'Liên kết hóa học trong chất nào sau đây là liên kết ion?',
    difficulty: 'easy',
    sourceType: 'official_exam',
    province: 'Bắc Ninh',
    year: 2025,
    responseType: 'single_choice',
    points: 0.25,
    outcomeIds: ['chem10-bond-ionic'],
    competency: 'chemical_cognition',
    cognitiveLevel: 'recognition',
    options: [
      'A. $\\text{H}_2$.',
      'B. $\\text{Cl}_2$.',
      'C. $\\text{KCl}$.',
      'D. $\\text{NH}_3$.'
    ],
    correctAnswer: 'C',
    acceptedAnswers: ['C', 'c']
  },
  {
    id: 'chem10-bn-2025-q17',
    subjectId: 'chemistry',
    topicId: 'chem10-t3',
    questionTypeId: 'chem10-qt15',
    content: 'Liên kết hóa học giữa các nguyên tử trong phân tử $\\text{N}_2$ thuộc loại liên kết',
    difficulty: 'medium',
    sourceType: 'official_exam',
    province: 'Bắc Ninh',
    year: 2025,
    responseType: 'single_choice',
    points: 0.25,
    outcomeIds: ['chem10-bond-covalent'],
    competency: 'chemical_cognition',
    cognitiveLevel: 'understanding',
    options: [
      'A. cộng hóa trị có cực.',
      'B. hydrogen.',
      'C. cộng hóa trị không cực.',
      'D. ion.'
    ],
    correctAnswer: 'C',
    acceptedAnswers: ['C', 'c']
  },
  {
    id: 'chem10-bn-2025-q18',
    subjectId: 'chemistry',
    topicId: 'chem10-t3',
    questionTypeId: 'chem10-qt14',
    content: 'Nguyên tử của nguyên tố $X$ có cấu hình electron $1s^2 2s^2 2p^6 3s^2$, nguyên tử của nguyên tố $Y$ có cấu hình electron $1s^2 2s^2 2p^5$. Liên kết hóa học giữa $X$ và $Y$ thuộc loại liên kết',
    difficulty: 'medium',
    sourceType: 'official_exam',
    province: 'Bắc Ninh',
    year: 2025,
    responseType: 'single_choice',
    points: 0.25,
    outcomeIds: ['chem10-bond-ionic'],
    competency: 'chemical_cognition',
    cognitiveLevel: 'understanding',
    options: [
      'A. kim loại.',
      'B. cộng hóa trị.',
      'C. ion.',
      'D. cho nhận.'
    ],
    correctAnswer: 'C',
    acceptedAnswers: ['C', 'c']
  },
  {
    id: 'chem10-bn-2025-q19',
    subjectId: 'chemistry',
    topicId: 'chem10-t2',
    questionTypeId: 'chem10-qt9',
    content: 'Chlorine ($\\text{Cl}$) là nguyên tố hóa học có trong thành phần của nhiều chất sát khuẩn. Đơn chất chlorine và một số hợp chất của nguyên tố này ở liều lượng phù hợp thường được sử dụng với mục đích khử trùng và tẩy trắng trong nhiều lĩnh vực như: thủy sản, dệt nhuộm, xử lí nước cấp, nước thải, nước bể bơi,... Ở trạng thái cơ bản, cấu hình electron của nguyên tử $\\text{Cl}$ là $1s^2 2s^2 2p^6 3s^2 3p^5$. Hãy xác định tính Đúng/Sai của các phát biểu sau:',
    difficulty: 'medium',
    sourceType: 'official_exam',
    province: 'Bắc Ninh',
    year: 2025,
    responseType: 'true_false_cluster',
    points: 1,
    outcomeIds: ['chem10-periodic-position', 'chem10-atom-configuration'],
    competency: 'chemical_application',
    cognitiveLevel: 'understanding',
    correctAnswer: 'ĐĐSS',
    acceptedAnswers: ['ĐĐSS', 'DDSS'],
    validatorType: 'exact',
    answerSchema: {
      type: 'true-false-cluster',
      proofImageRequired: false,
      autoCheckMode: 'exact',
      fields: [
        { key: 'a', label: 'a) Lớp vỏ nguyên tử của $\\text{Cl}$ có $17$ electron.', valueType: 'choice', placeholder: 'Đ hoặc S', hint: 'Chọn Đúng hoặc Sai' },
        { key: 'b', label: 'b) Chlorine thuộc chu kì $3$ trong bảng tuần hoàn.', valueType: 'choice', placeholder: 'Đ hoặc S', hint: 'Chọn Đúng hoặc Sai' },
        { key: 'c', label: 'c) Chlorine thuộc nhóm VA trong bảng tuần hoàn.', valueType: 'choice', placeholder: 'Đ hoặc S', hint: 'Chọn Đúng hoặc Sai' },
        { key: 'd', label: 'd) Ở trạng thái cơ bản, nguyên tử chlorine có $2$ electron độc thân.', valueType: 'choice', placeholder: 'Đ hoặc S', hint: 'Chọn Đúng hoặc Sai' }
      ]
    },
    correctFinalAnswer: { a: 'Đ', b: 'Đ', c: 'S', d: 'S' },
    acceptedFinalAnswers: [
      { a: 'Đ', b: 'Đ', c: 'S', d: 'S' },
      { a: 'D', b: 'D', c: 'S', d: 'S' }
    ]
  },
  {
    id: 'chem10-bn-2025-q20',
    subjectId: 'chemistry',
    topicId: 'chem10-t3',
    questionTypeId: 'chem10-qt14',
    content: 'Sodium chloride có rất nhiều ứng dụng trong đời sống như: làm gia vị, bảo quản thực phẩm,... và trong y tế như: pha chế dung dịch truyền tĩnh mạch, sát trùng, rửa vết thương,... Sodium chloride có công thức là $\\text{NaCl}$. Hãy xác định tính Đúng/Sai của các phát biểu sau:',
    difficulty: 'medium',
    sourceType: 'official_exam',
    province: 'Bắc Ninh',
    year: 2025,
    responseType: 'true_false_cluster',
    points: 1,
    outcomeIds: ['chem10-bond-ionic'],
    competency: 'chemical_application',
    cognitiveLevel: 'understanding',
    correctAnswer: 'ĐSĐS',
    acceptedAnswers: ['ĐSĐS', 'DSDS'],
    validatorType: 'exact',
    answerSchema: {
      type: 'true-false-cluster',
      proofImageRequired: false,
      autoCheckMode: 'exact',
      fields: [
        { key: 'a', label: 'a) Liên kết hóa học trong $\\text{NaCl}$ là liên kết ion.', valueType: 'choice', placeholder: 'Đ hoặc S', hint: 'Chọn Đúng hoặc Sai' },
        { key: 'b', label: 'b) Ở điều kiện thường, $\\text{NaCl}$ là chất lỏng.', valueType: 'choice', placeholder: 'Đ hoặc S', hint: 'Chọn Đúng hoặc Sai' },
        { key: 'c', label: 'c) Hợp chất $\\text{NaCl}$ tan tốt trong nước.', valueType: 'choice', placeholder: 'Đ hoặc S', hint: 'Chọn Đúng hoặc Sai' },
        { key: 'd', label: 'd) Trong tinh thể $\\text{NaCl}$, xung quanh mỗi ion có tối đa $3$ ion ngược dấu gần nhất.', valueType: 'choice', placeholder: 'Đ hoặc S', hint: 'Chọn Đúng hoặc Sai' }
      ]
    },
    correctFinalAnswer: { a: 'Đ', b: 'S', c: 'Đ', d: 'S' },
    acceptedFinalAnswers: [
      { a: 'Đ', b: 'S', c: 'Đ', d: 'S' },
      { a: 'D', b: 'S', c: 'D', d: 'S' }
    ]
  },
  {
    id: 'chem10-bn-2025-q21',
    subjectId: 'chemistry',
    topicId: 'chem10-t2',
    questionTypeId: 'chem10-qt9',
    content: 'Cho 4 nguyên tố $X, Y, Z, T$ có cấu hình electron nguyên tử tương ứng là $X$ ($1s^2 2s^2 2p^1$), $Y$ ($1s^2 2s^2 2p^3$), $Z$ ($1s^2 2s^2 2p^6$), $T$ ($1s^2 2s^2 2p^6 3s^2 3p^1$). Có bao nhiêu nguyên tố thuộc chu kì 2 trong bảng tuần hoàn các nguyên tố hóa học?',
    difficulty: 'medium',
    sourceType: 'official_exam',
    province: 'Bắc Ninh',
    year: 2025,
    responseType: 'short_answer',
    points: 0.25,
    outcomeIds: ['chem10-periodic-position'],
    competency: 'chemical_application',
    cognitiveLevel: 'understanding',
    correctAnswer: '3',
    acceptedAnswers: ['3'],
    validatorType: 'number'
  },
  {
    id: 'chem10-bn-2025-q22',
    subjectId: 'chemistry',
    topicId: 'chem10-t3',
    questionTypeId: 'chem10-qt15',
    content: 'Cho các chất sau: $\\text{Cl}_2, \\text{CO}_2, \\text{MgO}, \\text{HCl}, \\text{CH}_4, \\text{NaNO}_3, \\text{H}_2\\text{O}$. Có bao nhiêu chất chứa liên kết cộng hóa trị?',
    difficulty: 'hard',
    sourceType: 'official_exam',
    province: 'Bắc Ninh',
    year: 2025,
    responseType: 'short_answer',
    points: 0.25,
    outcomeIds: ['chem10-bond-covalent', 'chem10-bond-ionic'],
    competency: 'chemical_application',
    cognitiveLevel: 'application',
    correctAnswer: '6',
    acceptedAnswers: ['6'],
    validatorType: 'number'
  },
  {
    id: 'chem10-bn-2025-q23',
    subjectId: 'chemistry',
    topicId: 'chem10-t2',
    questionTypeId: 'chem10-qt12',
    content: '**Câu 23 (1,5 điểm):** Trong tự nhiên, nguyên tố nitrogen ($\\text{N}$) có đồng vị bền ${}_{7}^{15}\\text{N}$.\na) Xác định số hạt proton, neutron và electron của đồng vị trên?\nb) Viết cấu hình electron nguyên tử của nguyên tố nitrogen ($\\text{N}$). Cho biết vị trí của nguyên tố $\\text{N}$ trong bảng tuần hoàn (ô nguyên tố, chu kì, nhóm).\nc) Viết công thức phân tử hợp chất oxide cao nhất của nguyên tố $\\text{N}$.',
    difficulty: 'medium',
    sourceType: 'official_exam',
    province: 'Bắc Ninh',
    year: 2025,
    responseType: 'constructed_response',
    points: 1.5,
    outcomeIds: ['chem10-atom-isotope', 'chem10-periodic-position', 'chem10-periodic-compounds'],
    competency: 'chemical_application',
    cognitiveLevel: 'understanding',
    correctAnswer: 'P=E=7, N=8; 1s22s22p3; Ô 7, chu kì 2, nhóm VA; N2O5',
    acceptedAnswers: ['P=E=7, N=8; 1s22s22p3; Ô 7, chu kì 2, nhóm VA; N2O5'],
    validatorType: 'exact',
    answerSchema: {
      type: 'self-check',
      proofImageRequired: false,
      autoCheckMode: 'exact',
      scoringMode: 'per_field',
      fieldWeights: {
        proton: 0.15,
        electron: 0.15,
        neutron: 0.2,
        config: 0.25,
        atomicOrder: 0.1,
        period: 0.075,
        group: 0.075,
        oxide: 0.5
      },
      fields: [
        { key: 'proton', label: 'a) Số hạt proton ($P$)', valueType: 'number', inlineBefore: 'a) Số hạt $P =$', inputWidth: 'xs', placeholder: '...' },
        { key: 'electron', label: 'a) Số hạt electron ($E$)', valueType: 'number', inlineBefore: 'a) Số hạt $E =$', inputWidth: 'xs', placeholder: '...' },
        { key: 'neutron', label: 'a) Số hạt neutron ($N$)', valueType: 'number', inlineBefore: 'a) Số hạt $N =$', inputWidth: 'xs', placeholder: '...' },
        {
          key: 'config',
          label: 'b) Cấu hình electron của nguyên tử $\\text{N}$',
          valueType: 'text',
          inputWidth: 'lg',
          placeholder: 'VD cách viết: 1s2 2s1',
          hint: 'Gõ chữ thường, không cần định dạng số mũ.',
          acceptedValues: ['1s2 2s2 2p3', '1s²2s²2p³', '[He]2s22p3']
        },
        { key: 'atomicOrder', label: 'b) Ô nguyên tố thứ', valueType: 'number', inlineBefore: 'b) Ô thứ', inputWidth: 'xs', placeholder: '...' },
        { key: 'period', label: 'b) Chu kì', valueType: 'number', inlineBefore: 'b) Chu kì', inputWidth: 'xs', placeholder: '...' },
        { key: 'group', label: 'b) Nhóm', valueType: 'text', inlineBefore: 'b) Nhóm', inputWidth: 'sm', placeholder: 'VD: IA', acceptedValues: ['VA', 'nhóm VA'] },
        { key: 'oxide', label: 'c) Công thức oxide cao nhất', valueType: 'text', inlineBefore: 'c) Công thức oxide cao nhất:', inputWidth: 'md', fullWidth: true, placeholder: 'VD: CO2', acceptedValues: ['N2O5', 'N₂O₅'] }
      ]
    },
    correctFinalAnswer: {
      proton: '7',
      electron: '7',
      neutron: '8',
      config: '1s2 2s2 2p3',
      atomicOrder: '7',
      period: '2',
      group: 'VA',
      oxide: 'N2O5'
    }
  },
  {
    id: 'chem10-bn-2025-q24a',
    subjectId: 'chemistry',
    topicId: 'chem10-t3',
    questionTypeId: 'chem10-qt13',
    content: '**Câu 24a (1,0 điểm):** Cho các hợp chất ion: $\\text{Na}_2\\text{O}, \\text{MgO}, \\text{MgCl}_2$. Điền trực tiếp vào chỗ trống để hoàn thành các phương trình biểu diễn sự hình thành các ion sau:',
    difficulty: 'medium',
    sourceType: 'official_exam',
    province: 'Bắc Ninh',
    year: 2025,
    responseType: 'constructed_response',
    points: 1.0,
    outcomeIds: ['chem10-bond-octet-ion'],
    competency: 'chemical_application',
    cognitiveLevel: 'understanding',
    correctAnswer: '(1) 1e; (2) Mg2+; (3) Cl-; (4) 2e',
    acceptedAnswers: ['(1) 1e; (2) Mg2+; (3) Cl-; (4) 2e'],
    validatorType: 'exact',
    answerSchema: {
      type: 'self-check',
      proofImageRequired: false,
      autoCheckMode: 'exact',
      scoringMode: 'per_field',
      fieldWeights: {
        eq1: 0.25,
        eq2: 0.25,
        eq3: 0.25,
        eq4: 0.25
      },
      fields: [
        { key: 'eq1', label: '(1) $\\text{Na} \\rightarrow \\text{Na}^+ + [\\dots]\\text{e}$', valueType: 'text', inlineBefore: '(1) $\\text{Na} \\rightarrow \\text{Na}^+ +$', inlineAfter: '$\\text{e}$', inputWidth: 'xs', fullWidth: true, placeholder: 'hệ số', acceptedValues: ['1', '1e'] },
        { key: 'eq2', label: '(2) $\\text{Mg} \\rightarrow [\\dots] + 2\\text{e}$', valueType: 'text', inlineBefore: '(2) $\\text{Mg} \\rightarrow$', inlineAfter: '$+ 2\\text{e}$', inputWidth: 'sm', fullWidth: true, placeholder: 'kí hiệu ion', hint: 'Gõ kí hiệu ion đơn giản không cần số mũ (cách viết mẫu: Al3+, S2-)', acceptedValues: ['Mg2+', 'Mg²⁺'] },
        { key: 'eq3', label: '(3) $\\text{Cl} + 1\\text{e} \\rightarrow [\\dots]$', valueType: 'text', inlineBefore: '(3) $\\text{Cl} + 1\\text{e} \\rightarrow$', inputWidth: 'sm', fullWidth: true, placeholder: 'kí hiệu ion', acceptedValues: ['Cl-', 'Cl⁻'] },
        { key: 'eq4', label: '(4) $\\text{O} + [\\dots]\\text{e} \\rightarrow \\text{O}^{2-}$', valueType: 'text', inlineBefore: '(4) $\\text{O} +$', inlineAfter: '$\\text{e} \\rightarrow \\text{O}^{2-}$', inputWidth: 'xs', fullWidth: true, placeholder: 'hệ số', acceptedValues: ['2', '2e'] }
      ]
    },
    correctFinalAnswer: {
      eq1: '1',
      eq2: 'Mg2+',
      eq3: 'Cl-',
      eq4: '2'
    }
  },
  {
    id: 'chem10-bn-2025-q24b',
    subjectId: 'chemistry',
    topicId: 'chem10-t3',
    questionTypeId: 'chem10-qt14',
    content: '**Câu 24b (0,5 điểm):** Cho các hợp chất ion: $\\text{Na}_2\\text{O}, \\text{MgO}, \\text{MgCl}_2$. Giải thích vì sao nhiệt độ nóng chảy của $\\text{MgO}$ ($2852^\\circ\\text{C}$) cao hơn rất nhiều so với $\\text{Na}_2\\text{O}$ ($1132^\\circ\\text{C}$)?',
    difficulty: 'hard',
    sourceType: 'official_exam',
    province: 'Bắc Ninh',
    year: 2025,
    responseType: 'constructed_response',
    points: 0.5,
    outcomeIds: ['chem10-bond-ionic'],
    competency: 'chemical_application',
    cognitiveLevel: 'application',
    correctAnswer: 'Do ion Mg2+ có bán kính nhỏ hơn và điện tích lớn hơn ion Na+ nên lực hút tĩnh điện giữa Mg2+ và O2- mạnh hơn, năng lượng tinh thể MgO lớn hơn Na2O.',
    acceptedAnswers: ['Do ion Mg2+ có bán kính nhỏ hơn và điện tích lớn hơn ion Na+ nên lực hút tĩnh điện giữa Mg2+ và O2- mạnh hơn, năng lượng tinh thể MgO lớn hơn Na2O.'],
    validatorType: 'manual'
  }
];

export const bacNinhCk1Solutions: Solution[] = [
  {
    id: 'sol-chem10-bn-2025-q01',
    questionId: 'chem10-bn-2025-q01',
    recognition: 'Nhận diện đối tượng nghiên cứu của Hóa học.',
    detailedSteps: [
      { order: 1, title: 'Nhắc lại định nghĩa', explanation: 'Hóa học nghiên cứu thành phần, cấu trúc, tính chất, sự biến đổi của chất và ứng dụng của chúng.' },
      { order: 2, title: 'Loại trừ', explanation: 'Sự lớn lên và sinh sản của tế bào thuộc đối tượng nghiên cứu của Sinh học. Đáp án đúng: B.' }
    ],
    finalAnswer: 'B',
    commonMistakes: ['Đọc lướt chữ "không phải" dẫn đến chọn nhầm nội dung thuộc về hóa học.'],
    reviewSuggestions: ['Ôn lại bài Hóa học nghiên cứu điều gì.']
  },
  {
    id: 'sol-chem10-bn-2025-q02',
    questionId: 'chem10-bn-2025-q02',
    recognition: 'Nhận biết điện tích các hạt cơ bản cấu tạo nên nguyên tử.',
    detailedSteps: [
      { order: 1, title: 'Phân loại hạt cơ bản', explanation: 'Proton mang điện dương ($+1$), electron mang điện âm ($-1$), còn neutron không mang điện.' }
    ],
    finalAnswer: 'C',
    commonMistakes: ['Nhầm neutron với proton đều mang điện trong hạt nhân.'],
    reviewSuggestions: ['Ôn lại bảng so sánh khối lượng và điện tích p, n, e.']
  },
  {
    id: 'sol-chem10-bn-2025-q03',
    questionId: 'chem10-bn-2025-q03',
    recognition: 'Hình dạng các orbital nguyên tử s, p, d, f.',
    detailedSteps: [
      { order: 1, title: 'Nhận dạng hình học', explanation: 'Orbital s có dạng hình cầu đối xứng quanh hạt nhân; orbital p có dạng hình số 8 nổi.' }
    ],
    finalAnswer: 'A',
    commonMistakes: ['Nhầm dạng hình cầu của orbital s với hình số 8 nổi của orbital p.'],
    reviewSuggestions: ['Ôn lại hình dạng orbital s và p.']
  },
  {
    id: 'sol-chem10-bn-2025-q04',
    questionId: 'chem10-bn-2025-q04',
    recognition: 'Số orbital và sức chứa electron tối đa của phân lớp p.',
    detailedSteps: [
      { order: 1, title: 'Tính số electron tối đa', explanation: 'Phân lớp p có 3 orbital ($p_x, p_y, p_z$). Mỗi orbital chứa tối đa 2 electron nên phân lớp p chứa tối đa $3 \\times 2 = 6$ electron.' }
    ],
    finalAnswer: 'B',
    commonMistakes: ['Nhầm với số electron tối đa ở lớp $n=2$ (là 8) hoặc phân lớp d (là 10).'],
    reviewSuggestions: ['Ghi nhớ dãy số electron tối đa của các phân lớp s, p, d, f là 2, 6, 10, 14.']
  },
  {
    id: 'sol-chem10-bn-2025-q05',
    questionId: 'chem10-bn-2025-q05',
    recognition: 'Định nghĩa số khối $A$ của hạt nhân nguyên tử.',
    detailedSteps: [
      { order: 1, title: 'Áp dụng công thức số khối', explanation: 'Số khối $A = Z + N$, bằng tổng số hạt proton ($Z$) và số hạt neutron ($N$) trong hạt nhân.' }
    ],
    finalAnswer: 'B',
    commonMistakes: ['Cộng thêm cả số electron ở lớp vỏ vào số khối.'],
    reviewSuggestions: ['Phân biệt rõ số khối $A = P + N$ với tổng số hạt cơ bản trong nguyên tử $S = 2P + N$.']
  },
  {
    id: 'sol-chem10-bn-2025-q06',
    questionId: 'chem10-bn-2025-q06',
    recognition: 'Đọc số electron độc thân từ sơ đồ ô orbital.',
    detailedSteps: [
      { order: 1, title: 'Đếm ô có 1 mũi tên', explanation: 'Hai ô đầu có đủ 2 mũi tên ngược chiều là electron đã ghép đôi. Ba ô cuối mỗi ô chỉ có đúng 1 mũi tên hướng lên → có 3 electron độc thân.' }
    ],
    finalAnswer: 'D',
    commonMistakes: ['Đếm nhầm tổng số ô orbital (5 ô) hoặc tổng số electron (7 electron) thay vì chỉ đếm electron độc thân.'],
    reviewSuggestions: ['Ôn lại quy tắc Hund và cách xác định electron độc thân từ ô orbital.']
  },
  {
    id: 'sol-chem10-bn-2025-q07',
    questionId: 'chem10-bn-2025-q07',
    recognition: 'Đặc điểm cấu tạo lớp vỏ của các nguyên tố cùng một nhóm A.',
    detailedSteps: [
      { order: 1, title: 'Nguyên tắc xếp nhóm A', explanation: 'Các nguyên tố cùng một nhóm A (trừ He) có cùng số electron hóa trị bằng số electron lớp ngoài cùng.' }
    ],
    finalAnswer: 'D',
    commonMistakes: ['Nhầm "cùng chu kì có cùng số lớp electron" sang "cùng nhóm A".'],
    reviewSuggestions: ['Nhớ cặp quy tắc: Chu kì = số lớp e; Nhóm A = số e lớp ngoài cùng.']
  },
  {
    id: 'sol-chem10-bn-2025-q08',
    questionId: 'chem10-bn-2025-q08',
    recognition: 'Phân biệt nguyên tố nhóm A và nhóm B qua phân lớp cuối cùng được điền electron.',
    detailedSteps: [
      { order: 1, title: 'Xác định khối nguyên tố', explanation: 'Nguyên tố thuộc nhóm A phải là nguyên tố s hoặc p (electron cuối cùng điền vào phân lớp s hoặc p). Cấu hình $[\\text{Ne}]3s^2 3p^3$ có phân lớp cuối là $p$ nên thuộc nhóm VA.' },
      { order: 2, title: 'Loại phương án sai', explanation: 'Các phương án B, C, D đều có phân lớp $3d$ chưa bão hòa (electron cuối điền vào phân lớp d) nên là nguyên tố d, thuộc nhóm B.' }
    ],
    finalAnswer: 'A',
    commonMistakes: ['Nhìn thấy lớp ngoài cùng $4s^2$ ở B, C, D rồi vội kết luận là nhóm IIA.'],
    reviewSuggestions: ['Ôn lại cách nhận diện khối s, p (nhóm A) và khối d, f (nhóm B).']
  },
  {
    id: 'sol-chem10-bn-2025-q09',
    questionId: 'chem10-bn-2025-q09',
    recognition: 'Suy ngược cấu hình electron từ số thứ tự chu kì và nhóm A.',
    detailedSteps: [
      { order: 1, title: 'Xác định số lớp và số electron ngoài cùng', explanation: 'Chu kì 3 → có 3 lớp electron. Nhóm IIIA → nguyên tố s hoặc p có 3 electron ở lớp ngoài cùng.' },
      { order: 2, title: 'Viết cấu hình', explanation: 'Lớp thứ 3 có dạng $3s^2 3p^1$. Cấu hình đầy đủ là $1s^2 2s^2 2p^6 3s^2 3p^1$ (Al, $Z = 13$).' }
    ],
    finalAnswer: 'B',
    commonMistakes: ['Chọn $1s^2 2s^2 2p^1$ (mới 2 lớp, thuộc chu kì 2) hoặc đếm nhầm $3p^3$ (thuộc nhóm VA).'],
    reviewSuggestions: ['Kiểm tra lại cả số lớp (chu kì) và tổng số e lớp ngoài cùng (số thứ tự nhóm A).']
  },
  {
    id: 'sol-chem10-bn-2025-q10',
    questionId: 'chem10-bn-2025-q10',
    recognition: 'Xác định số thứ tự chu kì từ cấu hình electron.',
    detailedSteps: [
      { order: 1, title: 'Đếm số lớp electron', explanation: 'Lớp electron ngoài cùng có $n = 4$ ($4s^2$), tức nguyên tử có 4 lớp electron → thuộc chu kì 4.' }
    ],
    finalAnswer: 'D',
    commonMistakes: ['Lấy số thứ tự lớp $3$ hoặc cộng tổng electron ($20$) làm số chu kì.'],
    reviewSuggestions: ['Số thứ tự chu kì luôn bằng số lớp electron ($n_{\\max}$).']
  },
  {
    id: 'sol-chem10-bn-2025-q11',
    questionId: 'chem10-bn-2025-q11',
    recognition: 'Xác định khối nguyên tố s, p, d, f từ cấu hình electron.',
    detailedSteps: [
      { order: 1, title: 'Xét phân lớp có năng lượng cao nhất', explanation: 'Electron cuối cùng điền vào phân lớp $3p$ nên nguyên tố $X$ thuộc khối nguyên tố p.' }
    ],
    finalAnswer: 'B',
    commonMistakes: ['Nhầm sang nguyên tố s hoặc f.'],
    reviewSuggestions: ['Khối nguyên tố được gọi theo phân lớp cuối cùng nhận electron theo thứ tự mức năng lượng.']
  },
  {
    id: 'sol-chem10-bn-2025-q12',
    questionId: 'chem10-bn-2025-q12',
    recognition: 'Nhớ nhanh giá trị độ âm điện cực đại trong bảng tuần hoàn.',
    detailedSteps: [
      { order: 1, title: 'Áp dụng quy luật tuần hoàn', explanation: 'Trong cùng chu kì độ âm điện tăng dần sang phải, trong nhóm A giảm dần xuống dưới. Fluorine ($\\text{F}$) ở góc trên bên phải (không tính khí hiếm) là nguyên tố có độ âm điện lớn nhất ($\\chi = 3{,}98$).' }
    ],
    finalAnswer: 'B',
    commonMistakes: ['Nhầm chlorine (Cl) hoặc oxygen (O) có độ âm điện lớn hơn fluorine.'],
    reviewSuggestions: ['Ghi nhớ bộ ba phi kim có độ âm điện lớn nhất: F > O > Cl ≈ N.']
  },
  {
    id: 'sol-chem10-bn-2025-q13',
    questionId: 'chem10-bn-2025-q13',
    recognition: 'Khái niệm cơ bản về bản chất liên kết ion.',
    detailedSteps: [
      { order: 1, title: 'Điền khuyết định nghĩa SGK', explanation: 'Liên kết ion là liên kết được hình thành bởi lực hút tĩnh điện giữa các ion mang điện tích trái dấu.' }
    ],
    finalAnswer: 'A',
    commonMistakes: ['Nhầm "lực hút tĩnh điện giữa các ion" với "góp chung electron" (thuộc liên kết cộng hóa trị).'],
    reviewSuggestions: ['Ôn lại khái niệm liên kết ion và phân biệt với liên kết cộng hóa trị.']
  },
  {
    id: 'sol-chem10-bn-2025-q14',
    questionId: 'chem10-bn-2025-q14',
    recognition: 'Phát biểu quy tắc octet (bát tử).',
    detailedSteps: [
      { order: 1, title: 'Áp dụng quy tắc octet', explanation: 'Khi tạo liên kết hóa học, các nguyên tử hướng tới lớp vỏ 8 electron (hoặc 2e với He) giống cấu hình bền vững của nguyên tử khí hiếm gần nhất.' }
    ],
    finalAnswer: 'D',
    commonMistakes: ['Nhầm sang cấu hình của kim loại kiềm hoặc halogen.'],
    reviewSuggestions: ['Ôn lại quy tắc octet.']
  },
  {
    id: 'sol-chem10-bn-2025-q15',
    questionId: 'chem10-bn-2025-q15',
    recognition: 'Xác định số electron nhường của nguyên tử kim loại theo quy tắc octet.',
    detailedSteps: [
      { order: 1, title: 'Xét lớp ngoài cùng', explanation: 'Nguyên tử potassium ($\\text{K}$, $Z=19$) có cấu hình $[\\text{Ar}]4s^1$, có 1 electron ở lớp ngoài cùng. Nó dễ nhường 1 electron để đạt cấu hình bền $[\\text{Ar}]$ ($3s^2 3p^6$, 8 electron ngoài cùng).' }
    ],
    finalAnswer: 'C',
    commonMistakes: ['Đếm nhầm số e ở lớp sát ngoài cùng.'],
    reviewSuggestions: ['Nguyên tử kim loại nhóm IA có 1e lớp ngoài cùng luôn nhường 1e tạo ion $M^+$.']
  },
  {
    id: 'sol-chem10-bn-2025-q16',
    questionId: 'chem10-bn-2025-q16',
    recognition: 'Nhận diện hợp chất ion điển hình (kim loại kiềm/kiềm thổ + phi kim điển hình).',
    detailedSteps: [
      { order: 1, title: 'Xét từng phân tử', explanation: '$\\text{KCl}$ tạo thành từ kim loại kiềm K và phi kim điển hình Cl (gồm $\\text{K}^+$ và $\\text{Cl}^-$) → liên kết ion. Các chất $\\text{H}_2, \\text{Cl}_2, \\text{NH}_3$ đều chỉ gồm phi kim → liên kết cộng hóa trị.' }
    ],
    finalAnswer: 'C',
    commonMistakes: ['Nhầm $\\text{NH}_3$ là hợp chất ion.'],
    reviewSuggestions: ['Ôn lại dấu hiệu nhận biết hợp chất ion và hợp chất cộng hóa trị.']
  },
  {
    id: 'sol-chem10-bn-2025-q17',
    questionId: 'chem10-bn-2025-q17',
    recognition: 'Phân loại liên kết cộng hóa trị trong đơn chất hai nguyên tử giống nhau.',
    detailedSteps: [
      { order: 1, title: 'Tính hiệu độ âm điện', explanation: 'Phân tử $\\text{N}_2$ tạo bởi hai nguyên tử $\\text{N}$ giống hệt nhau nên $\\Delta \\chi = 0$, cặp electron dùng chung không bị lệch về phía nguyên tử nào → liên kết cộng hóa trị không cực.' }
    ],
    finalAnswer: 'C',
    commonMistakes: ['Nhầm lẫn với cộng hóa trị có cực hoặc liên kết cho nhận.'],
    reviewSuggestions: ['Mọi đơn chất phi kim ($\\text{H}_2, \\text{N}_2, \\text{O}_2, \\text{Cl}_2$) đều có liên kết cộng hóa trị không cực.']
  },
  {
    id: 'sol-chem10-bn-2025-q18',
    questionId: 'chem10-bn-2025-q18',
    recognition: 'Xác định loại liên kết từ cấu hình electron hai nguyên tố.',
    detailedSteps: [
      { order: 1, title: 'Nhận diện bản chất X và Y', explanation: '$X$ có $1s^2 2s^2 2p^6 3s^2$ ($Z=12$, kim loại mạnh Mg); $Y$ có $1s^2 2s^2 2p^5$ ($Z=9$, phi kim rất mạnh F).' },
      { order: 2, title: 'Kết luận liên kết', explanation: 'Kim loại điển hình kết hợp với phi kim điển hình nhường – nhận electron tạo ion $\\text{Mg}^{2+}$ và $\\text{F}^-$ → liên kết giữa $X$ và $Y$ là liên kết ion.' }
    ],
    finalAnswer: 'C',
    commonMistakes: ['Nhầm hai nguyên tử dùng chung electron thành liên kết cộng hóa trị.'],
    reviewSuggestions: ['Ôn lại cách suy đoán kim loại/phi kim từ số e lớp ngoài cùng rồi xác định loại liên kết.']
  },
  {
    id: 'sol-chem10-bn-2025-q19',
    questionId: 'chem10-bn-2025-q19',
    recognition: 'Xác định tổng electron, vị trí tuần hoàn và số electron độc thân từ cấu hình của Cl.',
    detailedSteps: [
      { order: 1, title: 'Xét ý a) và b)', explanation: 'Tổng số electron là $2 + 2 + 6 + 2 + 5 = 17$ → a) Đúng. Lớp ngoài cùng là lớp thứ 3 ($3s^2 3p^5$) → chu kì 3 → b) Đúng.' },
      { order: 2, title: 'Xét ý c) và d)', explanation: 'Lớp ngoài cùng có $2 + 5 = 7$ electron (phân lớp cuối là p) nên Cl thuộc nhóm VIIA (không phải VA) → c) Sai. Phân lớp $3p^5$ có 3 ô orbital: 2 ô ghép đôi và 1 ô có 1 electron độc thân (không phải 2) → d) Sai.' }
    ],
    finalAnswer: 'a) Đúng, b) Đúng, c) Sai, d) Sai',
    commonMistakes: ['Lấy chỉ số $5$ ở $3p^5$ làm số nhóm VA thay vì tổng e lớp ngoài cùng $2+5=7$ (VIIA).', 'Quên quy tắc Hund khi phân bố $3p^5$ nên đếm sai số electron độc thân.'],
    reviewSuggestions: ['Ôn lại cách xác định nhóm A và vẽ nhanh ô orbital phân lớp $p^5$.']
  },
  {
    id: 'sol-chem10-bn-2025-q20',
    questionId: 'chem10-bn-2025-q20',
    recognition: 'Cấu tạo tinh thể và tính chất vật lí đặc trưng của hợp chất ion NaCl.',
    detailedSteps: [
      { order: 1, title: 'Xét ý a) và b)', explanation: '$\\text{NaCl}$ tạo từ $\\text{Na}^+$ và $\\text{Cl}^-$ nên có liên kết ion → a) Đúng. Hợp chất ion có lực hút tĩnh điện bền vững nên ở điều kiện thường tồn tại ở thể rắn kết tinh (nhiệt độ nóng chảy cao), không phải chất lỏng → b) Sai.' },
      { order: 2, title: 'Xét ý c) và d)', explanation: 'Các hợp chất ion thường dễ tan trong nước (dung môi phân cực) → c) Đúng. Trong mạng tinh thể lập phương tâm mặt của $\\text{NaCl}$, xung quanh mỗi ion có tối đa 6 ion ngược dấu gần nhất (tạo bát diện đều), không phải 3 → d) Sai.' }
    ],
    finalAnswer: 'a) Đúng, b) Sai, c) Đúng, d) Sai',
    commonMistakes: ['Quên số phối trí 6 trong cấu trúc tinh thể NaCl.'],
    reviewSuggestions: ['Ôn lại mô hình tinh thể ion NaCl và tính chất chung của hợp chất ion.']
  },
  {
    id: 'sol-chem10-bn-2025-q21',
    questionId: 'chem10-bn-2025-q21',
    recognition: 'Đếm số nguyên tố có đúng 2 lớp electron (thuộc chu kì 2).',
    detailedSteps: [
      { order: 1, title: 'Kiểm tra số lớp electron của từng nguyên tố', explanation: '$X$ ($1s^2 2s^2 2p^1$), $Y$ ($1s^2 2s^2 2p^3$), $Z$ ($1s^2 2s^2 2p^6$) đều có lớp ngoài cùng là lớp thứ 2 → thuộc chu kì 2. Còn $T$ ($1s^2 2s^2 2p^6 3s^2 3p^1$) có 3 lớp electron → thuộc chu kì 3.' },
      { order: 2, title: 'Kết luận', explanation: 'Có $3$ nguyên tố thuộc chu kì 2 là $X, Y, Z$.' }
    ],
    finalAnswer: '3',
    commonMistakes: ['Nhầm $T$ cũng thuộc chu kì 2 do đếm nhầm số phân lớp thay vì số lớp lớn nhất.'],
    reviewSuggestions: ['Số thứ tự chu kì luôn bằng số lớp electron lớn nhất.']
  },
  {
    id: 'sol-chem10-bn-2025-q22',
    questionId: 'chem10-bn-2025-q22',
    recognition: 'Phân biệt chất có chứa liên kết cộng hóa trị (kể cả muối chứa ion đa nguyên tử).',
    detailedSteps: [
      { order: 1, title: 'Phân tích từng chất trong danh sách', explanation: '- $\\text{Cl}_2, \\text{CO}_2, \\text{HCl}, \\text{CH}_4, \\text{H}_2\\text{O}$: 5 chất thuần liên kết cộng hóa trị giữa các nguyên tử phi kim.\n- $\\text{MgO}$: hợp chất ion thuần túy giữa $\\text{Mg}^{2+}$ và $\\text{O}^{2-}$ (không có liên kết cộng hóa trị).\n- $\\text{NaNO}_3$: gồm liên kết ion giữa $\\text{Na}^+$ và $\\text{NO}_3^-$, đồng thời BÊN TRONG gốc $\\text{NO}_3^-$ có liên kết cộng hóa trị giữa N và O!' },
      { order: 2, title: 'Đếm tổng số chất', explanation: 'Tổng cộng có $5 + 1 = 6$ chất chứa liên kết cộng hóa trị.' }
    ],
    finalAnswer: '6',
    commonMistakes: ['Bỏ sót $\\text{NaNO}_3$ vì thấy đây là hợp chất ion mà quên mất ion đa nguyên tử $\\text{NO}_3^-$ được nối với nhau bằng liên kết cộng hóa trị!'],
    reviewSuggestions: ['Lưu ý bẫy kinh điển: muối có gốc acid/ammonium như $\\text{NaNO}_3, \\text{NH}_4\\text{Cl}, \\text{K}_2\\text{SO}_4$ chứa CẢ liên kết ion lẫn liên kết cộng hóa trị.']
  },
  {
    id: 'sol-chem10-bn-2025-q23',
    questionId: 'chem10-bn-2025-q23',
    recognition: 'Xác định số hạt cơ bản từ kí hiệu đồng vị, viết cấu hình electron, xác định vị trí và công thức oxide cao nhất.',
    detailedSteps: [
      { order: 1, title: 'Ý a) Tính số hạt p, e, n (0,5 điểm)', explanation: 'Từ kí hiệu ${}_{7}^{15}\\text{N}$ có số hiệu nguyên tử $Z = 7$ và số khối $A = 15$. Do nguyên tử trung hòa nên $P = E = Z = 7$, và $N = A - Z = 15 - 7 = 8$.' },
      { order: 2, title: 'Ý b) Cấu hình electron & vị trí trong bảng tuần hoàn (0,5 điểm)', explanation: 'Với $Z = 7$: cấu hình electron là $1s^2 2s^2 2p^3$ (0,25đ).\nVì có $Z=7$, $2$ lớp electron và $5$ electron lớp ngoài cùng (nguyên tố p) → $\\text{N}$ nằm ở ô thứ $7$, chu kì $2$, nhóm $\\text{VA}$ (0,25đ).' },
      { order: 3, title: 'Ý c) Oxide cao nhất (0,5 điểm)', explanation: 'Vì $\\text{N}$ thuộc nhóm $\\text{VA}$ nên hóa trị cao nhất với oxygen là $\\text{V}$ → công thức phân tử oxide cao nhất là $\\text{N}_2\\text{O}_5$.' }
    ],
    finalAnswer: 'a) P = E = 7, N = 8; b) 1s22s22p3 (Ô 7, chu kì 2, nhóm VA); c) N2O5',
    commonMistakes: ['Lấy nhầm $A=15$ làm số hạt neutron.', 'Viết nhóm $\\text{IIIA}$ vì chỉ nhìn $2p^3$ mà quên cộng $2s^2$.', 'Viết sai công thức oxide cao nhất thành $\\text{NO}_2$ hoặc $\\text{N}_2\\text{O}_3$.'],
    reviewSuggestions: ['Ôn lại mối liên hệ giữa số hiệu nhóm A ($n$) và công thức oxide cao nhất $R_2O_n$ (với $n$ lẻ).']
  },
  {
    id: 'sol-chem10-bn-2025-q24a',
    questionId: 'chem10-bn-2025-q24a',
    recognition: 'Hoàn thành bán phương trình nhường/nhận electron để tạo ion dương và ion âm.',
    detailedSteps: [
      { order: 1, title: 'Quá trình nhường e tạo cation (kim loại)', explanation: '(1) $\\text{Na}$ ($Z=11$, 1e ngoài cùng) nhường 1 electron: $\\text{Na} \\rightarrow \\text{Na}^+ + 1\\text{e}$ (0,25đ).\n(2) $\\text{Mg}$ ($Z=12$, 2e ngoài cùng) nhường 2 electron: $\\text{Mg} \\rightarrow \\text{Mg}^{2+} + 2\\text{e}$ (0,25đ).' },
      { order: 2, title: 'Quá trình nhận e tạo anion (phi kim)', explanation: '(3) $\\text{Cl}$ ($Z=17$, 7e ngoài cùng) nhận 1 electron: $\\text{Cl} + 1\\text{e} \\rightarrow \\text{Cl}^-$ (0,25đ).\n(4) $\\text{O}$ ($Z=8$, 6e ngoài cùng) nhận 2 electron: $\\text{O} + 2\\text{e} \\rightarrow \\text{O}^{2-}$ (0,25đ).' }
    ],
    finalAnswer: '(1) 1e | (2) Mg2+ | (3) Cl- | (4) 2e',
    commonMistakes: ['Nhầm vị trí cộng electron ở vế trái hay vế phải phương trình (kim loại nhường e ghi `+ ne` ở vế phải; phi kim nhận e ghi `+ ne` ở vế trái).', 'Ghi sai điện tích ion `Mg+` hoặc `Cl2-`.'],
    reviewSuggestions: ['Luôn kiểm tra định luật bảo toàn điện tích giữa hai vế của mỗi bán phương trình.']
  },
  {
    id: 'sol-chem10-bn-2025-q24b',
    questionId: 'chem10-bn-2025-q24b',
    recognition: 'So sánh nhiệt độ nóng chảy của các tinh thể ion dựa vào điện tích ion và bán kính ion.',
    detailedSteps: [
      { order: 1, title: 'So sánh bán kính và điện tích của cation ($\\text{Mg}^{2+}$ và $\\text{Na}^+$)', explanation: 'Hai ion $\\text{Mg}^{2+}$ và $\\text{Na}^+$ đều có cấu hình $1s^2 2s^2 2p^6$ nhưng hạt nhân $\\text{Mg}$ ($Z=12$) hút lớp vỏ mạnh hơn $\\text{Na}$ ($Z=11$) nên bán kính ion $\\text{Mg}^{2+} < \\text{Na}^+$. Đồng thời điện tích ion $\\text{Mg}^{2+} > \\text{Na}^+$ ($2+ > 1+$).' },
      { order: 2, title: 'Liên hệ lực hút tĩnh điện và năng lượng mạng tinh thể', explanation: 'Theo định luật Coulomb ($F = k\\frac{|q_1 q_2|}{r^2}$), lực hút tĩnh điện tỉ lệ thuận với điện tích ion và tỉ lệ nghịch với bình phương khoảng cách giữa các ion. Vì vậy lực hút tĩnh điện giữa $\\text{Mg}^{2+}$ với $\\text{O}^{2-}$ mạnh hơn nhiều so với $\\text{Na}^+$ với $\\text{O}^{2-}$, tạo liên kết ion bền vững hơn, năng lượng mạng tinh thể $\\text{MgO}$ lớn hơn $\\text{Na}_2\\text{O}$ nên nhiệt độ nóng chảy của $\\text{MgO}$ cao hơn rất nhiều.' }
    ],
    finalAnswer: 'Ta có: (1) Bán kính ion Mg²⁺ < bán kính ion Na⁺; (2) Điện tích ion Mg²⁺ > điện tích ion Na⁺. Lực hút tĩnh điện giữa các ion (F = k·|q₁q₂|/r²) tỉ lệ thuận với điện tích và tỉ lệ nghịch với khoảng cách giữa các ion, nên lực hút giữa Mg²⁺ với O²⁻ mạnh hơn Na⁺ với O²⁻, năng lượng tinh thể MgO lớn hơn tinh thể Na₂O → nhiệt độ nóng chảy của MgO cao hơn.',
    commonMistakes: ['Chỉ nêu điện tích ion $\\text{Mg}^{2+} > \\text{Na}^+$ mà quên so sánh bán kính ion.', 'Không nêu cầu nối giữa lực hút tĩnh điện / năng lượng tinh thể với nhiệt độ nóng chảy.'],
    reviewSuggestions: ['Ôn lại mối quan hệ giữa bán kính ion, điện tích ion và độ bền mạng tinh thể ion.'],
    rubric: [
      {
        id: 'bn-24b-r1',
        description: 'So sánh bán kính ion: $r(\\text{Mg}^{2+}) < r(\\text{Na}^+)$',
        points: 0.15,
        evidence: ['Chỉ ra được bán kính ion $\\text{Mg}^{2+}$ nhỏ hơn bán kính ion $\\text{Na}^+$']
      },
      {
        id: 'bn-24b-r2',
        description: 'So sánh điện tích ion: $|q_{\\text{Mg}^{2+}}| > |q_{\\text{Na}^+}|$',
        points: 0.15,
        evidence: ['Chỉ ra được điện tích ion $\\text{Mg}^{2+}$ lớn hơn điện tích ion $\\text{Na}^+$']
      },
      {
        id: 'bn-24b-r3',
        description: 'Kết luận lực hút tĩnh điện và năng lượng mạng tinh thể $\\text{MgO} > \\text{Na}_2\\text{O}$',
        points: 0.2,
        evidence: ['Giải thích lực hút tĩnh điện giữa $\\text{Mg}^{2+}$ với $\\text{O}^{2-}$ mạnh hơn $\\text{Na}^+$, liên kết ion/năng lượng mạng tinh thể $\\text{MgO}$ lớn hơn nên nhiệt độ nóng chảy cao hơn']
      }
    ]
  }
];
