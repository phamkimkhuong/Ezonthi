import type { CourseQuestionType } from '@/data/schema';

export const g12ChemistryModule2QuestionTypes: CourseQuestionType[] = [
  {
    id: 'chem12-qt03',
    topicId: 'chem12-t02',
    courseId: 'grade12:chemistry',
    moduleId: 'chem12-m2',
    lessonIds: ['chem12-kntt-l3'],
    outcomeIds: ['out-chem12-m2-01'],
    name: 'Dạng 3: Glucose và fructose',
    slug: 'glucose-va-fructose',
    description: 'Phân loại carbohydrate, cấu tạo dạng mạch hở/vòng và phản ứng tráng bạc, $\\text{Cu(OH)}_2$, nước $\\text{Br}_2$, lên men của glucose – fructose.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề nêu $\\text{C}_6\\text{H}_{12}\\text{O}_6$, phản ứng Tollens ($\\text{AgNO}_3/\\text{NH}_3$), $\\text{Cu(OH)}_2$, nước $\\text{Br}_2$ hoặc lên men rượu.'
    ],
    solvingSteps: [
      'Xác định nhóm chức: glucose có 5 nhóm $-\\text{OH}$ kề và 1 $-\\text{CHO}$; fructose có 5 $-\\text{OH}$ và 1 $-\\text{CO}-$ (chuyển thành glucose trong môi trường kiềm).',
      'Dùng nước $\\text{Br}_2$ để phân biệt glucose (mất màu) với fructose (không mất màu).',
      'Áp dụng tỉ lệ mol: 1 glucose/fructose $\\to 2\\text{ Ag}$; 1 glucose $\\to 2\\text{ C}_2\\text{H}_5\\text{OH} + 2\\text{ CO}_2$.'
    ],
    commonMistakes: [
      'Cho rằng fructose không có phản ứng tráng bạc.',
      'Quên nhân hiệu suất theo đúng chiều thuận (tìm sản phẩm: nhân $H$; tìm nguyên liệu: chia $H$).'
    ],
    subTypes: [
      { id: 'chem12-qt03-st-structure-id', name: 'Phân loại carbohydrate và nhận biết glucose – fructose', example: 'Phân biệt glucose và fructose bằng nước bromine.', targetQuestionCount: 8 },
      { id: 'chem12-qt03-st-calc-ferment', name: 'Phản ứng tráng bạc và lên men rượu', example: 'Tính khối lượng Ag hoặc ethanol kèm hiệu suất.', targetQuestionCount: 8 }
    ],
    practiceCoverage: {
      targetQuestionCount: 16,
      minimumQuestionsPerSubType: 6,
      requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
      requiredRepresentations: ['equation', 'text'],
      masteryHoldoutCount: 2
    }
  },
  {
    id: 'chem12-qt04',
    topicId: 'chem12-t02',
    courseId: 'grade12:chemistry',
    moduleId: 'chem12-m2',
    lessonIds: ['chem12-kntt-l4'],
    outcomeIds: ['out-chem12-m2-02'],
    name: 'Dạng 4: Saccharose và maltose',
    slug: 'saccharose-va-maltose',
    description: 'So sánh cấu tạo, liên kết glycoside, phản ứng thủy phân và tính khử của saccharose với maltose.',
    difficulty: 'easy',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề đề cập $\\text{C}_{12}\\text{H}_{22}\\text{O}_{11}$, đường mía, đường mạch nha, liên kết $\\alpha$-1,2 hoặc $\\alpha$-1,4 glycoside.'
    ],
    solvingSteps: [
      'Xác định hai đơn vị monosaccharide tạo nên disaccharide.',
      'Kiểm tra còn nhóm $-\\text{OH}$ hemiacetal tự do không (maltose còn → có tráng bạc; saccharose không còn → không tráng bạc).',
      'Lưu ý sản phẩm sau khi thủy phân saccharose (glucose + fructose) vẫn tráng bạc tạo $4\\text{ Ag}$.'
    ],
    commonMistakes: [
      'Cho rằng saccharose tham gia phản ứng tráng bạc trực tiếp.',
      'Nghĩ thủy phân maltose cho cả glucose và fructose.'
    ],
    subTypes: [
      { id: 'chem12-qt04-st-structure-compare', name: 'Cấu tạo phân tử và so sánh saccharose – maltose', example: 'So sánh liên kết glycoside và đơn vị cấu thành.', targetQuestionCount: 8 },
      { id: 'chem12-qt04-st-reactions-apps', name: 'Phản ứng hóa học và nhận biết disaccharide', example: 'Thủy phân saccharose, tính khử maltose và tráng bạc sau thủy phân.', targetQuestionCount: 8 }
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
    id: 'chem12-qt05',
    topicId: 'chem12-t02',
    courseId: 'grade12:chemistry',
    moduleId: 'chem12-m2',
    lessonIds: ['chem12-kntt-l5'],
    outcomeIds: ['out-chem12-m2-03'],
    name: 'Dạng 5: Tinh bột và cellulose',
    slug: 'tinh-bot-va-cellulose',
    description: 'So sánh amylose, amylopectin và cellulose; phản ứng màu iodine, thủy phân, điều chế cellulose trinitrate và tính toán hiệu suất.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề nêu $(\\text{C}_6\\text{H}_{10}\\text{O}_5)_n$, amylose, amylopectin, thuốc thử iodine, hoặc cellulose trinitrate $[\\text{C}_6\\text{H}_7\\text{O}_2(\\text{ONO}_2)_3]_n$.'
    ],
    solvingSteps: [
      'Xác định mắt xích: tinh bột từ $\\alpha$-glucose; cellulose từ $\\beta$-glucose ($M_{\\text{mắt xích}} = 162$).',
      'Dùng công thức $[\\text{C}_6\\text{H}_7\\text{O}_2(\\text{OH})_3]_n$ khi viết phản ứng với $\\text{HNO}_3$ đặc / $\\text{H}_2\\text{SO}_4$ đặc.',
      'Khi tính hiệu suất nối tiếp: nhân tất cả hiệu suất của từng giai đoạn (đi xuôi) hoặc chia (đi ngược).'
    ],
    commonMistakes: [
      'Nhầm $M$ mắt xích tinh bột/cellulose là $180$ thay vì $162$.',
      'Cho rằng cellulose tạo màu xanh tím với iodine.'
    ],
    subTypes: [
      { id: 'chem12-qt05-st-structure-iodine', name: 'Cấu trúc tinh bột, cellulose và phản ứng iodine', example: 'So sánh amylose, amylopectin, cellulose và hiện tượng xanh tím.', targetQuestionCount: 8 },
      { id: 'chem12-qt05-st-hydrolysis-nitrate', name: 'Thủy phân và sản xuất cellulose trinitrate', example: 'Tính khối lượng ethanol hoặc thuốc súng không khói.', targetQuestionCount: 8 }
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
