import type { CourseQuestionType } from '@/data/schema';

export const g12ChemistryModule4QuestionTypes: CourseQuestionType[] = [
  {
    id: 'chem12-qt09',
    topicId: 'chem12-t04',
    courseId: 'grade12:chemistry',
    moduleId: 'chem12-m4',
    lessonIds: ['chem12-kntt-l9'],
    outcomeIds: ['out-chem12-m4-01'],
    name: 'Dạng 9: Đại cương về polymer',
    slug: 'dai-cuong-ve-polymer',
    description: 'Nắm khái niệm monomer, mắt xích, phân loại phản ứng trùng hợp/trùng ngưng, cấu trúc mạch và tính chất vật lí chung của polymer.',
    difficulty: 'easy',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề nêu polyethylene, PVC, nylon-6,6, mạch không nhánh/phân nhánh/mạng không gian, trùng hợp hay trùng ngưng.'
    ],
    solvingSteps: [
      'Kiểm tra điều kiện monomer: trùng hợp cần nối đôi/vòng kém bền; trùng ngưng cần ít nhất 2 nhóm chức phản ứng được.',
      'Phân loại cấu trúc mạch: không nhánh (PE, PVC), phân nhánh (amylopectin, glycogen), mạng không gian (cao su lưu hóa, nhựa bakelite).',
      'Tính hệ số polymer hoá trung bình: $n = M_{\\text{polymer}} / M_{\\text{mắt xích}}$.'
    ],
    commonMistakes: [
      'Nhầm nylon-6,6 là sản phẩm trùng hợp.',
      'Quên tính đúng $M$ mắt xích PVC là $62{,}5$.'
    ],
    subTypes: [
      { id: 'chem12-qt09-st-polymer-concept', name: 'Cấu trúc mạch và phản ứng trùng hợp – trùng ngưng', example: 'Phân biệt điều kiện monomer và mạng không gian.', targetQuestionCount: 8 },
      { id: 'chem12-qt09-st-polymer-calc', name: 'Mắt xích, hệ số trùng hợp và tính chất vật lí', example: 'Tính số mắt xích trung bình của PE, PVC, PS.', targetQuestionCount: 8 }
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
    id: 'chem12-qt10',
    topicId: 'chem12-t04',
    courseId: 'grade12:chemistry',
    moduleId: 'chem12-m4',
    lessonIds: ['chem12-kntt-l10'],
    outcomeIds: ['out-chem12-m4-02'],
    name: 'Dạng 10: Vật liệu polymer',
    slug: 'vat-lieu-polymer',
    description: 'Phân biệt chất dẻo, tơ, cao su, keo dán và vật liệu composite; ứng dụng và giảm thiểu ô nhiễm rác thải nhựa.',
    difficulty: 'easy',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề nhắc chất dẻo, tơ bán tổng hợp/tổng hợp, cao su thiên nhiên, composite, teflon hoặc tái chế nhựa.'
    ],
    solvingSteps: [
      'Phân nhóm theo tính chất cơ học: dẻo (PE, PP, PVC, PS, PMMA, PET), sợi dai bền (tơ), đàn hồi (cao su).',
      'Phân loại tơ theo nguồn gốc: thiên nhiên (tằm, len, bông), bán tổng hợp (visco, cellulose acetate), tổng hợp (nylon, capron, olon/nitron).',
      'Giải bài toán hiệu suất sản xuất nhựa/tơ theo bảo toàn khối lượng monomer.'
    ],
    commonMistakes: [
      'Xếp tơ visco vào nhóm tơ tổng hợp.',
      'Nhầm nhựa PE là cao su hoặc tơ.'
    ],
    subTypes: [
      { id: 'chem12-qt10-st-material-groups', name: 'Chất dẻo, tơ, cao su và vật liệu composite', example: 'Phân loại tơ visco, nylon-6,6, cao su isoprene và teflon.', targetQuestionCount: 8 },
      { id: 'chem12-qt10-st-apps-env', name: 'Ứng dụng, tính toán sản xuất và rác thải nhựa', example: 'Tính khối lượng PVC/PE sản xuất và giải pháp giảm rác nhựa.', targetQuestionCount: 8 }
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
