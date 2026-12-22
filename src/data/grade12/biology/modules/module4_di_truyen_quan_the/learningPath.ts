import type { LearningOutcome, LearningMisconception } from '@/types';

export const g12BiologyModule4Outcomes: LearningOutcome[] = [
  {
    id: 'out-bio12-m4-01',
    topicId: 'bio12-t04',
    title: 'Di truyền quần thể & định luật Hardy–Weinberg',
    description: 'Tính chính xác tần số allele, tần số kiểu gene ở quần thể tự phối và quần thể ngẫu phối cân bằng Hardy–Weinberg.',
    scope: 'core',
    orderIndex: 1,
    questionTypeIds: ['bio12-qt14'],
    prerequisiteOutcomeIds: [],
    misconceptionIds: ['misc-bio12-m4-01'],
    evidenceTypes: ['calculation', 'data'],
    estimatedMinutes: 40,
    isCritical: true
  }
];

export const g12BiologyModule4Misconceptions: LearningMisconception[] = [
  {
    id: 'misc-bio12-m4-01',
    outcomeId: 'out-bio12-m4-01',
    statement: 'Nhầm rằng quần thể tự phối vẫn giữ nguyên tỉ lệ dị hợp hoặc nhầm tần số $p, q$ với tỉ lệ kiểu hình trội/lặn.',
    correction: 'Tự phối làm GIẢM dị hợp ($h_n = h/2^n$) và giữ nguyên $p, q$; trong quần thể cân bằng Hardy–Weinberg: $q = \\sqrt{aa}$, $p = 1 - q$, $Aa = 2pq$.',
    severity: 'critical'
  }
];
