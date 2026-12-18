import type { LearningOutcome, LearningMisconception } from '@/types';

export const g12MathModule1Outcomes: LearningOutcome[] = [
  {
    id: 'out-math12-m1-01',
    topicId: 'math12-t01',
    title: 'Tính đơn điệu và cực trị của hàm số',
    description: 'Xác định khoảng đồng biến, nghịch biến, điểm cực trị và giá trị cực trị của hàm số qua đạo hàm, bảng biến thiên và đồ thị.',
    scope: 'core',
    orderIndex: 1,
    questionTypeIds: ['math12-qt01'],
    prerequisiteOutcomeIds: [],
    misconceptionIds: ['misc-math12-m1-01'],
    evidenceTypes: ['recognition', 'representation', 'calculation'],
    estimatedMinutes: 50,
    isCritical: true
  },
  {
    id: 'out-math12-m1-02',
    topicId: 'math12-t01',
    title: 'Giá trị lớn nhất và giá trị nhỏ nhất của hàm số',
    description: 'Tìm đúng giá trị lớn nhất và giá trị nhỏ nhất của hàm số trên đoạn đóng cũng như trên khoảng hoặc nửa khoảng bằng bảng biến thiên.',
    scope: 'core',
    orderIndex: 2,
    questionTypeIds: ['math12-qt02'],
    prerequisiteOutcomeIds: ['out-math12-m1-01'],
    misconceptionIds: ['misc-math12-m1-02'],
    evidenceTypes: ['recognition', 'calculation', 'explanation'],
    estimatedMinutes: 45,
    isCritical: true
  },
  {
    id: 'out-math12-m1-03',
    topicId: 'math12-t01',
    title: 'Đường tiệm cận của đồ thị hàm số',
    description: 'Xác định tiệm cận đứng, tiệm cận ngang và tiệm cận xiên của đồ thị hàm số thông qua giới hạn hoặc phép chia đa thức.',
    scope: 'core',
    orderIndex: 3,
    questionTypeIds: ['math12-qt03'],
    prerequisiteOutcomeIds: ['out-math12-m1-01'],
    misconceptionIds: ['misc-math12-m1-03'],
    evidenceTypes: ['recognition', 'representation', 'calculation'],
    estimatedMinutes: 50,
    isCritical: true
  },
  {
    id: 'out-math12-m1-04',
    topicId: 'math12-t01',
    title: 'Khảo sát sự biến thiên và vẽ đồ thị của hàm số',
    description: 'Khảo sát đầy đủ sự biến thiên, xác định tâm đối xứng, giao điểm trục tọa độ và nhận dạng đồ thị hàm bậc ba, phân thức bậc nhất trên bậc nhất, phân thức bậc hai trên bậc nhất.',
    scope: 'core',
    orderIndex: 4,
    questionTypeIds: ['math12-qt04'],
    prerequisiteOutcomeIds: ['out-math12-m1-01', 'out-math12-m1-03'],
    misconceptionIds: ['misc-math12-m1-04'],
    evidenceTypes: ['representation', 'calculation', 'explanation'],
    estimatedMinutes: 55,
    isCritical: true
  },
  {
    id: 'out-math12-m1-05',
    topicId: 'math12-t01',
    title: 'Ứng dụng đạo hàm vào bài toán thực tiễn',
    description: 'Thiết lập hàm mục tiêu kèm điều kiện thực tế và sử dụng đạo hàm để tối ưu hóa diện tích, thể tích, chi phí, lợi nhuận và chuyển động.',
    scope: 'core',
    orderIndex: 5,
    questionTypeIds: ['math12-qt05'],
    prerequisiteOutcomeIds: ['out-math12-m1-02', 'out-math12-m1-04'],
    misconceptionIds: ['misc-math12-m1-05'],
    evidenceTypes: ['calculation', 'application', 'explanation'],
    estimatedMinutes: 60,
    isCritical: true
  }
];

export const g12MathModule1Misconceptions: LearningMisconception[] = [
  {
    id: 'misc-math12-m1-01',
    outcomeId: 'out-math12-m1-01',
    statement: 'Có thể ghép các khoảng đồng biến rời nhau bằng ký hiệu hợp $\\cup$ hoặc lấy cả điểm không xác định nơi đạo hàm đổi dấu làm điểm cực trị.',
    correction: 'Phải kết luận từng khoảng đơn điệu rời nhau bằng từ "và" (hoặc dấu phẩy); điểm cực trị bắt buộc phải thuộc tập xác định và hàm số phải liên tục tại điểm đó.',
    severity: 'critical'
  },
  {
    id: 'misc-math12-m1-02',
    outcomeId: 'out-math12-m1-02',
    statement: 'Giới hạn của hàm số tại hai đầu mút khoảng mở $(a;b)$ chính là giá trị lớn nhất hoặc nhỏ nhất trên khoảng đó.',
    correction: 'Giá trị lớn nhất và nhỏ nhất chỉ tồn tại khi có điểm $x_0$ thuộc đúng miền đang xét đạt tới giá trị đó; nếu chỉ tiến gần ở đầu mút mở thì hàm không có GTLN/GTNN.',
    severity: 'critical'
  },
  {
    id: 'misc-math12-m1-03',
    outcomeId: 'out-math12-m1-03',
    statement: 'Mọi nghiệm của mẫu số đều cho một đường tiệm cận đứng và đồ thị hàm số luôn có tối đa một tiệm cận ngang.',
    correction: 'Cần kiểm tra giới hạn thực sau khi rút gọn nhân tử chung hoặc điều kiện xác định của căn thức; các hàm chứa $\\sqrt{x^2+a}$ có thể có tới hai tiệm cận ngang khi $x\\to+\\infty$ và $x\\to-\\infty$.',
    severity: 'normal'
  },
  {
    id: 'misc-math12-m1-04',
    outcomeId: 'out-math12-m1-04',
    statement: 'Đồ thị hàm phân thức bậc hai trên bậc nhất luôn có tiệm cận ngang giống hàm bậc nhất trên bậc nhất.',
    correction: 'Khi tử số có bậc lớn hơn mẫu số đúng 1 bậc, đồ thị không có tiệm cận ngang mà có đường tiệm cận xiên $y=ax+b$ tìm bằng phép chia đa thức.',
    severity: 'normal'
  },
  {
    id: 'misc-math12-m1-05',
    outcomeId: 'out-math12-m1-05',
    statement: 'Chỉ cần giải $f^{\\prime}(x)=0$ lấy nghiệm đẹp mà không cần kiểm tra điều kiện xác định thực tế hay phân biệt đại lượng đề bài hỏi.',
    correction: 'Luôn kiểm tra biến nằm đúng trong khoảng thực tế (ví dụ $0<x<\\frac{a}{2}$), lập bảng biến thiên kiểm tra đúng chiều cực trị và trả lời đúng đại lượng (giá bán hay số lần tăng giá).',
    severity: 'critical'
  }
];
