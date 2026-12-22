import type { LearningOutcome, LearningMisconception } from '@/types';

export const g12BiologyModule7Outcomes: LearningOutcome[] = [
  {
    id: 'out-bio12-m7-01',
    topicId: 'bio12-t07',
    title: 'Quần xã sinh vật & mối quan hệ giữa các loài',
    description: 'Phân tích đặc trưng thành phần loài, loài ưu thế/đặc trưng/chủ chốt và phân biệt các mối quan hệ hỗ trợ – đối kháng giữa các loài.',
    scope: 'core',
    orderIndex: 1,
    questionTypeIds: ['bio12-qt20'],
    prerequisiteOutcomeIds: [],
    misconceptionIds: ['misc-bio12-m7-01'],
    evidenceTypes: ['recognition', 'explanation'],
    estimatedMinutes: 40,
    isCritical: true
  },
  {
    id: 'out-bio12-m7-02',
    topicId: 'bio12-t07',
    title: 'Hệ sinh thái, chuỗi/lưới thức ăn & dòng năng lượng',
    description: 'Xây dựng chuỗi/lưới thức ăn, phân tích 3 dạng tháp sinh thái và tính hiệu suất sinh thái giữa các bậc dinh dưỡng.',
    scope: 'core',
    orderIndex: 2,
    questionTypeIds: ['bio12-qt21'],
    prerequisiteOutcomeIds: ['out-bio12-m7-01'],
    misconceptionIds: ['misc-bio12-m7-02'],
    evidenceTypes: ['calculation', 'representation'],
    estimatedMinutes: 40,
    isCritical: true
  },
  {
    id: 'out-bio12-m7-03',
    topicId: 'bio12-t07',
    title: 'Diễn thế sinh thái, sinh quyển & chu trình sinh–địa–hóa',
    description: 'Phân biệt diễn thế nguyên sinh và thứ sinh, nhận diện các khu sinh học (biome) và vai trò của chu trình carbon, nitrogen, nước.',
    scope: 'core',
    orderIndex: 3,
    questionTypeIds: ['bio12-qt22'],
    prerequisiteOutcomeIds: ['out-bio12-m7-02'],
    misconceptionIds: ['misc-bio12-m7-03'],
    evidenceTypes: ['recognition', 'explanation'],
    estimatedMinutes: 40,
    isCritical: true
  }
];

export const g12BiologyModule7Misconceptions: LearningMisconception[] = [
  {
    id: 'misc-bio12-m7-01',
    outcomeId: 'out-bio12-m7-01',
    statement: 'Nhầm lẫn quan hệ cộng sinh (cả hai cùng có lợi và gắn bó bắt buộc) với hợp tác (cùng có lợi nhưng không bắt buộc) hoặc hội sinh (1 lợi, 1 không lợi không hại).',
    correction: 'Dùng bảng dấu (+/- /0): Cộng sinh (+, + bắt buộc); Hợp tác (+, + không bắt buộc); Hội sinh (+, 0); Ức chế–cảm nhiễm (0, -); Cạnh tranh (-, -); Kí sinh/Ăn thịt (+, -).',
    severity: 'critical'
  },
  {
    id: 'misc-bio12-m7-02',
    outcomeId: 'out-bio12-m7-02',
    statement: 'Nhầm rằng năng lượng cũng tuần hoàn khép kín giống như vật chất trong hệ sinh thái.',
    correction: 'Vật chất tuần hoàn trong chu trình sinh–địa–hóa, còn NĂNG LƯỢNG truyền một chiều (từ Mặt Trời qua các bậc dinh dưỡng) và thất thoát ~90% dưới dạng nhiệt ở mỗi bậc!',
    severity: 'critical'
  },
  {
    id: 'misc-bio12-m7-03',
    outcomeId: 'out-bio12-m7-03',
    statement: 'Nhầm rằng diễn thế thứ sinh luôn bắt đầu từ vùng đất hoàn toàn trơ trọi chưa hề có sinh vật hay đất nền.',
    correction: 'Diễn thế NGUYÊN SINH khởi đầu từ môi trường trống trơn chưa có sinh vật (dung nham mới, bãi cát mới); diễn thế THỨ SINH xảy ra nơi ĐÃ từng có quần xã trước đó (sau cháy rừng, đất bỏ hoang).',
    severity: 'critical'
  }
];
