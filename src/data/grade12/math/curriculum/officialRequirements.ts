import type { OfficialRequirement } from '@/data/schema';

const requirement = (
  id: string,
  moduleId: string,
  lessonIds: string[],
  title: string,
  normalizedRequirement: string,
  actionVerbs: string[],
  evidenceTypes: OfficialRequirement['evidenceTypes'],
  implementedOutcomeIds: string[] = [],
  coverageStatus: OfficialRequirement['coverageStatus'] = 'not_started'
): OfficialRequirement => ({
  id,
  courseId: 'grade12:math',
  moduleId,
  lessonIds,
  title,
  normalizedRequirement,
  actionVerbs,
  evidenceTypes,
  sourceLocators: [
    `Chương trình GDPT 2018 Toán 12 (Bộ GDĐT) → ${title}`
  ],
  implementedOutcomeIds,
  coverageStatus,
  coverageNotes:
    coverageStatus === 'not_started'
      ? 'Đã khóa phạm vi chương trình; module nội dung sẽ được triển khai ở đợt sau.'
      : undefined,
  reviewStatus: 'source_checked'
});

export const g12MathOfficialRequirements: OfficialRequirement[] = [
  requirement(
    'math12-official-ch1-monotonic-extrema',
    'math12-m1',
    ['math12-kntt-l1'],
    'Tính đơn điệu và cực trị của hàm số',
    'Nhận biết tính đồng biến, nghịch biến của hàm số; tìm điểm cực trị, giá trị cực trị dựa vào đạo hàm, bảng biến thiên và đồ thị.',
    ['nhận biết', 'xác định', 'tìm'],
    ['recognition', 'representation', 'calculation'],
    ['out-math12-m1-01'],
    'covered'
  ),
  requirement(
    'math12-official-ch1-min-max',
    'math12-m1',
    ['math12-kntt-l2'],
    'Giá trị lớn nhất và giá trị nhỏ nhất của hàm số',
    'Nhận biết khái niệm giá trị lớn nhất, giá trị nhỏ nhất; tính đúng giá trị lớn nhất và nhỏ nhất của hàm số trên đoạn, khoảng bằng đạo hàm và bảng biến thiên.',
    ['nhận biết', 'tính', 'giải thích'],
    ['recognition', 'calculation', 'explanation'],
    ['out-math12-m1-02'],
    'covered'
  ),
  requirement(
    'math12-official-ch1-asymptotes',
    'math12-m1',
    ['math12-kntt-l3'],
    'Đường tiệm cận của đồ thị hàm số',
    'Nhận biết hình ảnh hình học của tiệm cận đứng, tiệm cận ngang, tiệm cận xiên và xác định phương trình các đường tiệm cận dựa vào giới hạn.',
    ['nhận biết', 'xác định', 'tính'],
    ['recognition', 'representation', 'calculation'],
    ['out-math12-m1-03'],
    'covered'
  ),
  requirement(
    'math12-official-ch1-graph-survey',
    'math12-m1',
    ['math12-kntt-l4'],
    'Khảo sát sự biến thiên và vẽ đồ thị của hàm số',
    'Mô tả tính đối xứng, trục đối xứng, tâm đối xứng; khảo sát và nhận dạng đồ thị hàm bậc ba và các hàm phân thức hữu tỉ.',
    ['mô tả', 'khảo sát', 'nhận dạng'],
    ['representation', 'calculation', 'explanation'],
    ['out-math12-m1-04'],
    'covered'
  ),
  requirement(
    'math12-official-ch1-applications',
    'math12-m1',
    ['math12-kntt-l5'],
    'Ứng dụng đạo hàm vào bài toán thực tiễn',
    'Vận dụng đạo hàm và giá trị lớn nhất, nhỏ nhất để giải quyết các bài toán tối ưu hóa trong hình học, chuyển động và kinh tế.',
    ['mô hình hóa', 'vận dụng', 'giải quyết'],
    ['calculation', 'application', 'explanation'],
    ['out-math12-m1-05'],
    'covered'
  ),
  requirement(
    'math12-official-ch2-vectors',
    'math12-m2',
    ['math12-kntt-l6'],
    'Vectơ và các phép toán trong không gian',
    'Nhận biết vectơ, các phép toán tổng, hiệu, tích với một số và tích vô hướng của hai vectơ trong không gian.',
    ['nhận biết', 'tính'],
    ['recognition', 'calculation'],
    ['out-math12-m2-01'],
    'covered'
  ),
  requirement(
    'math12-official-ch2-coordinates',
    'math12-m2',
    ['math12-kntt-l7'],
    'Hệ trục tọa độ trong không gian Oxyz',
    'Nhận biết hệ tọa độ Oxyz và xác định tọa độ của điểm, vectơ trong không gian.',
    ['nhận biết', 'xác định'],
    ['representation', 'calculation'],
    ['out-math12-m2-02'],
    'covered'
  ),
  requirement(
    'math12-official-ch2-coord-ops',
    'math12-m2',
    ['math12-kntt-l8'],
    'Biểu thức tọa độ của các phép toán vectơ',
    'Vận dụng biểu thức tọa độ để tính tích vô hướng, độ dài đoạn thẳng, góc và giải quyết bài toán thực tiễn.',
    ['tính', 'vận dụng'],
    ['calculation', 'application'],
    ['out-math12-m2-03'],
    'covered'
  ),
  requirement(
    'math12-official-ch3-range-iqr',
    'math12-m3',
    ['math12-kntt-l9'],
    'Khoảng biến thiên và khoảng tứ phân vị của mẫu số liệu ghép nhóm',
    'Tính và giải thích ý nghĩa khoảng biến thiên, khoảng tứ phân vị của mẫu số liệu ghép nhóm.',
    ['tính', 'giải thích'],
    ['calculation', 'explanation'],
    ['out-math12-m3-01'],
    'covered'
  ),
  requirement(
    'math12-official-ch3-variance',
    'math12-m3',
    ['math12-kntt-l10'],
    'Phương sai và độ lệch chuẩn của mẫu số liệu ghép nhóm',
    'Tính và giải thích phương sai, độ lệch chuẩn để đo mức độ phân tán của mẫu số liệu ghép nhóm.',
    ['tính', 'so sánh'],
    ['calculation', 'explanation'],
    ['out-math12-m3-02'],
    'covered'
  ),
  requirement(
    'math12-official-ch4-antiderivative',
    'math12-m4',
    ['math12-kntt-l11'],
    'Nguyên hàm',
    'Nhận biết khái niệm nguyên hàm, tính chất và tìm nguyên hàm của một số hàm số sơ cấp.',
    ['nhận biết', 'tính'],
    ['recognition', 'calculation'],
    ['out-math12-m4-01'],
    'covered'
  ),
  requirement(
    'math12-official-ch4-integral',
    'math12-m4',
    ['math12-kntt-l12'],
    'Tích phân',
    'Tính tích phân của một số hàm số sơ cấp bằng định nghĩa, tính chất và công thức Newton–Leibniz.',
    ['tính', 'vận dụng'],
    ['calculation', 'application'],
    ['out-math12-m4-02'],
    'covered'
  ),
  requirement(
    'math12-official-ch4-integral-apps',
    'math12-m4',
    ['math12-kntt-l13'],
    'Ứng dụng hình học của tích phân',
    'Sử dụng tích phân để tính diện tích hình phẳng và thể tích vật thể tròn xoay.',
    ['tính', 'giải quyết'],
    ['calculation', 'application'],
    ['out-math12-m4-03'],
    'covered'
  ),
  requirement(
    'math12-official-ch5-plane',
    'math12-m5',
    ['math12-kntt-l14'],
    'Phương trình mặt phẳng trong không gian Oxyz',
    'Lập phương trình tổng quát của mặt phẳng, xét vị trí tương đối và tính khoảng cách từ điểm đến mặt phẳng.',
    ['lập', 'tính'],
    ['representation', 'calculation'],
    ['out-math12-m5-01'],
    'covered'
  ),
  requirement(
    'math12-official-ch5-line',
    'math12-m5',
    ['math12-kntt-l15'],
    'Phương trình đường thẳng trong không gian Oxyz',
    'Lập phương trình tham số, chính tắc của đường thẳng và xét vị trí tương đối trong không gian.',
    ['lập', 'xét'],
    ['representation', 'calculation'],
    ['out-math12-m5-02'],
    'covered'
  ),
  requirement(
    'math12-official-ch5-angles',
    'math12-m5',
    ['math12-kntt-l16'],
    'Công thức tính góc trong không gian',
    'Tính góc giữa hai đường thẳng, giữa đường thẳng và mặt phẳng, giữa hai mặt phẳng qua tọa độ.',
    ['tính', 'vận dụng'],
    ['calculation', 'application'],
    ['out-math12-m5-03'],
    'covered'
  ),
  requirement(
    'math12-official-ch5-sphere',
    'math12-m5',
    ['math12-kntt-l17'],
    'Phương trình mặt cầu',
    'Nhận biết phương trình mặt cầu, xác định tâm, bán kính và lập phương trình mặt cầu.',
    ['xác định', 'lập'],
    ['representation', 'calculation'],
    ['out-math12-m5-04'],
    'covered'
  ),
  requirement(
    'math12-official-ch6-conditional-prob',
    'math12-m6',
    ['math12-kntt-l18'],
    'Xác suất có điều kiện',
    'Nhận biết khái niệm xác suất có điều kiện và tính bằng công thức hoặc sơ đồ hình cây.',
    ['nhận biết', 'tính'],
    ['recognition', 'calculation'],
    ['out-math12-m6-01'],
    'covered'
  ),
  requirement(
    'math12-official-ch6-bayes',
    'math12-m6',
    ['math12-kntt-l19'],
    'Công thức xác suất toàn phần và công thức Bayes',
    'Vận dụng công thức xác suất toàn phần và công thức Bayes giải quyết các bài toán xác suất thực tiễn.',
    ['vận dụng', 'giải quyết'],
    ['calculation', 'application'],
    ['out-math12-m6-02'],
    'covered'
  )
];
