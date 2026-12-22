import type { LearningOutcome, LearningMisconception } from '@/types';

export const g12BiologyModule5Outcomes: LearningOutcome[] = [
  {
    id: 'out-bio12-m5-01',
    topicId: 'bio12-t05',
    title: 'Các bằng chứng tiến hoá',
    description: 'Phân biệt bằng chứng giải phẫu so sánh (tương đồng, tương tự, thoái hóa), phôi sinh học, địa lí sinh vật học và sinh học phân tử.',
    scope: 'core',
    orderIndex: 1,
    questionTypeIds: ['bio12-qt15'],
    prerequisiteOutcomeIds: [],
    misconceptionIds: ['misc-bio12-m5-01'],
    evidenceTypes: ['recognition', 'explanation'],
    estimatedMinutes: 40,
    isCritical: true
  },
  {
    id: 'out-bio12-m5-02',
    topicId: 'bio12-t05',
    title: 'Quan niệm của Darwin về chọn lọc tự nhiên',
    description: 'Trình bày cơ chế chọn lọc tự nhiên theo Darwin, nguồn biến dị cá thể và hình thành đặc điểm thích nghi.',
    scope: 'core',
    orderIndex: 2,
    questionTypeIds: ['bio12-qt16'],
    prerequisiteOutcomeIds: ['out-bio12-m5-01'],
    misconceptionIds: ['misc-bio12-m5-02'],
    evidenceTypes: ['recognition', 'explanation'],
    estimatedMinutes: 40,
    isCritical: true
  },
  {
    id: 'out-bio12-m5-03',
    topicId: 'bio12-t05',
    title: 'Thuyết tiến hoá tổng hợp hiện đại & tiến hoá lớn',
    description: 'Phân tích 5 nhân tố tiến hóa, cơ chế cách li hình thành loài mới và cây phát sinh chủng loại trong tiến hóa lớn.',
    scope: 'core',
    orderIndex: 3,
    questionTypeIds: ['bio12-qt17'],
    prerequisiteOutcomeIds: ['out-bio12-m5-02'],
    misconceptionIds: ['misc-bio12-m5-03'],
    evidenceTypes: ['explanation', 'application'],
    estimatedMinutes: 40,
    isCritical: true
  }
];

export const g12BiologyModule5Misconceptions: LearningMisconception[] = [
  {
    id: 'misc-bio12-m5-01',
    outcomeId: 'out-bio12-m5-01',
    statement: 'Nhầm lẫn cơ quan tương đồng (cùng nguồn gốc, khác/giống chức năng) với cơ quan tương tự (khác nguồn gốc, cùng chức năng).',
    correction: 'Kiểm tra nguồn gốc phôi sinh: tay người và cánh dơi cùng từ chi trước động vật có xương sống → TƯƠNG ĐỒNG (tiến hóa phân li); cánh dơi và cánh côn trùng khác nguồn → TƯƠNG TỰ (tiến hóa đồng quy).',
    severity: 'critical'
  },
  {
    id: 'misc-bio12-m5-02',
    outcomeId: 'out-bio12-m5-02',
    statement: 'Nhầm rằng theo Darwin, sinh vật chủ động thay đổi cơ thể để thích nghi theo môi trường (đây là quan niệm sai kiểu Lamarck).',
    correction: 'Darwin cho rằng biến dị cá thể xuất hiện ngẫu nhiên vô hướng; môi trường CHỌN LỌC giữ lại những biến dị thích nghi hơn (sống sót và sinh sản nhiều hơn).',
    severity: 'critical'
  },
  {
    id: 'misc-bio12-m5-03',
    outcomeId: 'out-bio12-m5-03',
    statement: 'Nhầm rằng phiêu bạt di truyền (yếu tố ngẫu nhiên) hay đột biến là nhân tố tiến hóa CÓ HƯỚNG.',
    correction: 'Chỉ có CHỌN LỌC TỰ NHIÊN là nhân tố tiến hóa định hướng; đột biến, phiêu bạt di truyền và dòng gene đều làm thay đổi tần số allele một cách vô hướng.',
    severity: 'critical'
  }
];
