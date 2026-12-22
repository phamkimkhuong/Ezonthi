import type { LearningOutcome, LearningMisconception } from '@/types';

export const g12BiologyModule2Outcomes: LearningOutcome[] = [
  {
    id: 'out-bio12-m2-01',
    topicId: 'bio12-t02',
    title: 'Cấu trúc và chức năng của nhiễm sắc thể',
    description: 'Mô tả cấu trúc siêu hiển vi NST nhân thực (nucleosome, mức xoắn) và vai trò sinh học của NST.',
    scope: 'core',
    orderIndex: 1,
    questionTypeIds: ['bio12-qt06'],
    prerequisiteOutcomeIds: [],
    misconceptionIds: ['misc-bio12-m2-01'],
    evidenceTypes: ['recognition', 'explanation'],
    estimatedMinutes: 40,
    isCritical: true
  },
  {
    id: 'out-bio12-m2-02',
    topicId: 'bio12-t02',
    title: 'Học thuyết di truyền của Mendel',
    description: 'Vận dụng quy luật phân li và phân li độc lập của Mendel để xác định tỉ lệ giao tử, kiểu gene, kiểu hình và xác suất.',
    scope: 'core',
    orderIndex: 2,
    questionTypeIds: ['bio12-qt07'],
    prerequisiteOutcomeIds: ['out-bio12-m2-01'],
    misconceptionIds: ['misc-bio12-m2-02'],
    evidenceTypes: ['calculation', 'application'],
    estimatedMinutes: 40,
    isCritical: true
  },
  {
    id: 'out-bio12-m2-03',
    topicId: 'bio12-t02',
    title: 'Mở rộng học thuyết Mendel',
    description: 'Phân biệt trội không hoàn toàn, đồng trội, tính đa hiệu và tương tác giữa sản phẩm các gene không allele.',
    scope: 'core',
    orderIndex: 3,
    questionTypeIds: ['bio12-qt08'],
    prerequisiteOutcomeIds: ['out-bio12-m2-02'],
    misconceptionIds: ['misc-bio12-m2-03'],
    evidenceTypes: ['recognition', 'calculation'],
    estimatedMinutes: 40,
    isCritical: true
  },
  {
    id: 'out-bio12-m2-04',
    topicId: 'bio12-t02',
    title: 'Di truyền giới tính và liên kết với giới tính',
    description: 'Phân biệt cơ chế xác định giới tính XX/XY, ZZ/ZW và giải bài toán gene trên NST X, Y.',
    scope: 'core',
    orderIndex: 4,
    questionTypeIds: ['bio12-qt09'],
    prerequisiteOutcomeIds: ['out-bio12-m2-03'],
    misconceptionIds: ['misc-bio12-m2-04'],
    evidenceTypes: ['explanation', 'calculation'],
    estimatedMinutes: 40,
    isCritical: true
  },
  {
    id: 'out-bio12-m2-05',
    topicId: 'bio12-t02',
    title: 'Liên kết gene và hoán vị gene',
    description: 'Tính tần số hoán vị gene, tỉ lệ giao tử và kết quả phép lai có liên kết hoặc hoán vị gene.',
    scope: 'core',
    orderIndex: 5,
    questionTypeIds: ['bio12-qt10'],
    prerequisiteOutcomeIds: ['out-bio12-m2-04'],
    misconceptionIds: ['misc-bio12-m2-05'],
    evidenceTypes: ['calculation', 'representation'],
    estimatedMinutes: 40,
    isCritical: true
  },
  {
    id: 'out-bio12-m2-06',
    topicId: 'bio12-t02',
    title: 'Đột biến NST & di truyền y học người',
    description: 'Phân loại đột biến cấu trúc/số lượng NST (lệch bội, đa bội) và phân tích sơ đồ phả hệ bệnh di truyền người.',
    scope: 'core',
    orderIndex: 6,
    questionTypeIds: ['bio12-qt11'],
    prerequisiteOutcomeIds: ['out-bio12-m2-05'],
    misconceptionIds: ['misc-bio12-m2-06'],
    evidenceTypes: ['recognition', 'data'],
    estimatedMinutes: 40,
    isCritical: true
  }
];

export const g12BiologyModule2Misconceptions: LearningMisconception[] = [
  {
    id: 'misc-bio12-m2-01',
    outcomeId: 'out-bio12-m2-01',
    statement: 'Nhầm rằng NST nhân thực có cấu trúc DNA trần vòng giống vi khuẩn hoặc mỗi nucleosome chỉ chứa 1 phân tử histone.',
    correction: 'Mỗi nucleosome gồm 1 đoạn DNA (~146 cặp nu) quấn 1¾ vòng quanh khối cầu lõi gồm 8 phân tử protein histone.',
    severity: 'critical'
  },
  {
    id: 'misc-bio12-m2-02',
    outcomeId: 'out-bio12-m2-02',
    statement: 'Nhầm rằng trội hoàn toàn trong lai hai cặp tính trạng luôn cho tỉ lệ 9:3:3:1 bất kể kiểu gene bố mẹ.',
    correction: 'Tỉ lệ 9:3:3:1 chỉ xuất hiện khi bố mẹ đều dị hợp cả hai cặp (AaBb × AaBb); với phép lai bất kì, nhân riêng xác suất từng cặp gene phân li độc lập.',
    severity: 'critical'
  },
  {
    id: 'misc-bio12-m2-03',
    outcomeId: 'out-bio12-m2-03',
    statement: 'Nhầm rằng hai gene tương tác (ví dụ 9:7 hoặc 9:6:1) là chúng trực tiếp trộn lẫn DNA với nhau.',
    correction: 'Các gene không allele phân li độc lập bình thường, nhưng SẢN PHẨM (enzyme/protein) của chúng cùng tham gia tạo ra một tính trạng.',
    severity: 'critical'
  },
  {
    id: 'misc-bio12-m2-04',
    outcomeId: 'out-bio12-m2-04',
    statement: 'Áp dụng cơ chế XY (người, ruồi giấm) cho mọi loài sinh vật kể cả chim, bướm.',
    correction: 'Ở người và động vật có vú, ruồi giấm: XX là cái, XY là đực; nhưng ở chim, bướm, một số loài cá: ZZ là đực (trống), ZW là cái (mái).',
    severity: 'critical'
  },
  {
    id: 'misc-bio12-m2-05',
    outcomeId: 'out-bio12-m2-05',
    statement: 'Lấy tần số hoán vị $f$ làm tỉ lệ của MỖI loại giao tử hoán vị (thực tế mỗi giao tử hoán vị chỉ bằng $f/2$).',
    correction: 'Tổng 2 giao tử hoán vị mới bằng $f$: mỗi giao tử hoán vị $= f/2$, mỗi giao tử liên kết $= (1 - f)/2$; $f$ luôn $\\le 50\\%$.',
    severity: 'critical'
  },
  {
    id: 'misc-bio12-m2-06',
    outcomeId: 'out-bio12-m2-06',
    statement: 'Nhầm rằng bố mẹ bình thường sinh con trai bị bệnh chắc chắn là bệnh do gene lặn trên NST thường.',
    correction: 'Chỉ khi bố mẹ bình thường sinh CON GÁI bị bệnh mới kết luận chắc chắn là lặn trên NST thường; nếu chỉ sinh con trai bệnh thì vẫn có thể là lặn trên X!',
    severity: 'critical'
  }
];
