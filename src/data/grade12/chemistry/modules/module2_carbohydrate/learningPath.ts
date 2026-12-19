import type { LearningOutcome, LearningMisconception } from '@/types';

export const g12ChemistryModule2Outcomes: LearningOutcome[] = [
  {
    id: 'out-chem12-m2-01',
    topicId: 'chem12-t02',
    title: 'Glucose và fructose',
    description: 'Nhận biết glucose và fructose bằng thuốc thử phù hợp, giải thích chuyển hoá trong kiềm và tính hiệu suất phản ứng.',
    scope: 'core',
    orderIndex: 1,
    questionTypeIds: ['chem12-qt03'],
    prerequisiteOutcomeIds: [],
    misconceptionIds: ['misc-chem12-m2-01'],
    evidenceTypes: ['recognition', 'representation', 'calculation'],
    estimatedMinutes: 50,
    isCritical: true
  },
  {
    id: 'out-chem12-m2-02',
    topicId: 'chem12-t02',
    title: 'Saccharose và maltose',
    description: 'Phân biệt saccharose và maltose về cấu tạo, khả năng tráng bạc, phản ứng với $\\text{Cu(OH)}_2$ và sản phẩm thủy phân.',
    scope: 'core',
    orderIndex: 2,
    questionTypeIds: ['chem12-qt04'],
    prerequisiteOutcomeIds: ['out-chem12-m2-01'],
    misconceptionIds: ['misc-chem12-m2-02'],
    evidenceTypes: ['recognition', 'explanation', 'representation'],
    estimatedMinutes: 40,
    isCritical: true
  },
  {
    id: 'out-chem12-m2-03',
    topicId: 'chem12-t02',
    title: 'Tinh bột và cellulose',
    description: 'Phân biệt cấu trúc mạch của tinh bột và cellulose, viết phản ứng thủy phân/nitrate hoá và giải bài toán thực tế.',
    scope: 'core',
    orderIndex: 3,
    questionTypeIds: ['chem12-qt05'],
    prerequisiteOutcomeIds: ['out-chem12-m2-02'],
    misconceptionIds: ['misc-chem12-m2-03'],
    evidenceTypes: ['recognition', 'representation', 'calculation'],
    estimatedMinutes: 50,
    isCritical: true
  }
];

export const g12ChemistryModule2Misconceptions: LearningMisconception[] = [
  {
    id: 'misc-chem12-m2-01',
    outcomeId: 'out-chem12-m2-01',
    statement: 'Fructose không phản ứng với thuốc thử Tollens vì không có nhóm $-\\text{CHO}$.',
    correction: 'Trong môi trường kiềm ($\\text{NH}_3$), fructose chuyển hóa thuận nghịch thành glucose nên vẫn tráng bạc tạo $2\\text{ Ag}$ giống glucose; chỉ dùng nước bromine (môi trường trung tính/acid nhẹ) mới phân biệt được hai chất.',
    severity: 'critical'
  },
  {
    id: 'misc-chem12-m2-02',
    outcomeId: 'out-chem12-m2-02',
    statement: 'Saccharose cho phản ứng tráng bạc vì khi thủy phân tạo thành glucose.',
    correction: 'Bản thân saccharose nguyên chất KHÔNG mở vòng nên KHÔNG tráng bạc; chỉ sau khi thủy phân trong acid mới thu được glucose và fructose có tính khử.',
    severity: 'critical'
  },
  {
    id: 'misc-chem12-m2-03',
    outcomeId: 'out-chem12-m2-03',
    statement: 'Cellulose và tinh bột có cùng công thức đơn giản nên đều phản ứng màu xanh tím với iodine.',
    correction: 'Chỉ tinh bột (nhờ cấu trúc xoắn của amylose) mới hấp phụ phân tử iodine tạo màu xanh tím; cellulose mạch thẳng không xoắn nên không tạo màu với iodine.',
    severity: 'critical'
  }
];
