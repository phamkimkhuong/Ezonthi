import type { LearningOutcome, LearningMisconception } from '@/types';

export const g12BiologyModule8Outcomes: LearningOutcome[] = [
  {
    id: 'out-bio12-m8-01',
    topicId: 'bio12-t08',
    title: 'Sinh thái học phục hồi và bảo tồn đa dạng sinh vật',
    description: 'Trình bày 3 cấp độ đa dạng sinh học, nguyên nhân suy giảm, phân biệt bảo tồn tại chỗ/chuyển chỗ và giải pháp phục hồi sinh thái.',
    scope: 'core',
    orderIndex: 1,
    questionTypeIds: ['bio12-qt23'],
    prerequisiteOutcomeIds: [],
    misconceptionIds: ['misc-bio12-m8-01'],
    evidenceTypes: ['recognition', 'application'],
    estimatedMinutes: 40,
    isCritical: true
  },
  {
    id: 'out-bio12-m8-02',
    topicId: 'bio12-t08',
    title: 'Phát triển bền vững & ứng phó biến đổi khí hậu',
    description: 'Phân tích 3 trụ cột phát triển bền vững, dấu chân sinh thái và đề xuất giải pháp nông nghiệp bền vững, năng lượng sạch, kinh tế tuần hoàn.',
    scope: 'core',
    orderIndex: 2,
    questionTypeIds: ['bio12-qt24'],
    prerequisiteOutcomeIds: ['out-bio12-m8-01'],
    misconceptionIds: ['misc-bio12-m8-02'],
    evidenceTypes: ['explanation', 'application'],
    estimatedMinutes: 40,
    isCritical: true
  }
];

export const g12BiologyModule8Misconceptions: LearningMisconception[] = [
  {
    id: 'misc-bio12-m8-01',
    outcomeId: 'out-bio12-m8-01',
    statement: 'Nhầm rằng bảo tồn chuyển chỗ (ex-situ như vườn thú, ngân hàng hạt giống) có thể thay thế hoàn toàn bảo tồn tại chỗ (in-situ).',
    correction: 'Bảo tồn tại chỗ (vườn quốc gia, khu bảo tồn) luôn là phương pháp ưu tiên số 1 vì bảo vệ cả quần xã và tiến hóa tự nhiên; chuyển chỗ chỉ là giải pháp bổ trợ khẩn cấp.',
    severity: 'critical'
  },
  {
    id: 'misc-bio12-m8-02',
    outcomeId: 'out-bio12-m8-02',
    statement: 'Nhầm rằng phát triển bền vững đồng nghĩa với việc dừng hoàn toàn phát triển kinh tế.',
    correction: 'Phát triển bền vững là sự hài hòa đồng thời cả 3 trụ cột: Kinh tế – Xã hội – Môi trường nhằm đáp ứng nhu cầu hiện tại mà không làm tổn hại khả năng đáp ứng của thế hệ tương lai.',
    severity: 'critical'
  }
];
