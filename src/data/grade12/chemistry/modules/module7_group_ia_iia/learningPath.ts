import type { LearningOutcome, LearningMisconception } from '@/types';

export const g12ChemistryModule7Outcomes: LearningOutcome[] = [
  {
    id: 'out-chem12-m7-01',
    topicId: 'chem12-t07',
    title: 'Nguyên tố nhóm IA',
    description: 'Giải thích xu hướng biến đổi tính khử nhóm IA, màu ngọn lửa, quy trình Solvay và tính toán phản ứng với nước, nhiệt phân muối carbonate.',
    scope: 'core',
    orderIndex: 1,
    questionTypeIds: ['chem12-qt18'],
    prerequisiteOutcomeIds: [],
    misconceptionIds: ['misc-chem12-m7-01'],
    evidenceTypes: ['recognition', 'representation', 'calculation'],
    estimatedMinutes: 45,
    isCritical: true
  },
  {
    id: 'out-chem12-m7-02',
    topicId: 'chem12-t07',
    title: 'Nguyên tố nhóm IIA',
    description: 'Phân biệt nước cứng tạm thời, vĩnh cửu, toàn phần; chọn đúng hoá chất làm mềm nước cứng và nhận diện ứng dụng thạch cao, vôi sống.',
    scope: 'core',
    orderIndex: 2,
    questionTypeIds: ['chem12-qt19'],
    prerequisiteOutcomeIds: ['out-chem12-m7-01'],
    misconceptionIds: ['misc-chem12-m7-02'],
    evidenceTypes: ['recognition', 'representation', 'calculation'],
    estimatedMinutes: 50,
    isCritical: true
  }
];

export const g12ChemistryModule7Misconceptions: LearningMisconception[] = [
  {
    id: 'misc-chem12-m7-01',
    outcomeId: 'out-chem12-m7-01',
    statement: 'Cả $\\text{Na}_2\\text{CO}_3$ và $\\text{NaHCO}_3$ đều dễ bị nhiệt phân tạo khí $\\text{CO}_2$ khi đun nóng trên bếp gas.',
    correction: 'Chỉ muối hydrogencarbonate ($\\text{NaHCO}_3$) mới bị nhiệt phân; muối carbonate kim loại kiềm ($\\text{Na}_2\\text{CO}_3, \\text{K}_2\\text{CO}_3$) bền với nhiệt.',
    severity: 'critical'
  },
  {
    id: 'misc-chem12-m7-02',
    outcomeId: 'out-chem12-m7-02',
    statement: 'Đun sôi nước có thể làm mềm hoàn toàn cả nước cứng tạm thời lẫn nước cứng vĩnh cửu.',
    correction: 'Đun sôi chỉ kết tủa muối hydrogencarbonate ($\\text{Ca(HCO}_3)_2, \\text{Mg(HCO}_3)_2$); muối $\\text{CaCl}_2, \\text{MgSO}_4$ trong nước cứng vĩnh cửu không kết tủa khi đun sôi.',
    severity: 'critical'
  }
];
