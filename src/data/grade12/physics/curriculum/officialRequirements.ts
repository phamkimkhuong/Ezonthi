import type { OfficialRequirement } from '@/data/schema';

const requirement = (
  id: string,
  moduleId: string,
  lessonIds: string[],
  title: string,
  normalizedRequirement: string,
  actionVerbs: string[],
  evidenceTypes: OfficialRequirement['evidenceTypes'],
  implementedOutcomeIds: string[]
): OfficialRequirement => ({
  id,
  courseId: 'grade12:physics',
  moduleId,
  lessonIds,
  title,
  normalizedRequirement,
  actionVerbs,
  evidenceTypes,
  sourceLocators: [`Chương trình GDPT 2018 Vật lí 12 (Bộ GDĐT) → ${title}`],
  implementedOutcomeIds,
  coverageStatus: 'covered',
  reviewStatus: 'source_checked'
});

export const g12PhysicsOfficialRequirements: OfficialRequirement[] = [
  // Chương I: Vật lí nhiệt
  requirement(
    'phy12-official-ch1-matter-phase',
    'phy12-m1',
    ['phy12-kntt-l1'],
    'Cấu trúc của chất và sự chuyển thể',
    'Sử dụng mô hình động học phân tử giải thích được cấu trúc của chất rắn, lỏng, khí và các quá trình chuyển thể (nóng chảy, đông đặc, hóa hơi, ngưng tụ, thăng hoa).',
    ['mô tả', 'giải thích', 'phân biệt'],
    ['recognition', 'explanation', 'representation'],
    ['out-phy12-m1-01']
  ),
  requirement(
    'phy12-official-ch1-internal-energy',
    'phy12-m1',
    ['phy12-kntt-l2'],
    'Nội năng và định luật I của nhiệt động lực học',
    'Phân biệt hai cách làm biến đổi nội năng (thực hiện công, truyền nhiệt) và vận dụng định luật I nhiệt động lực học $\\Delta U = A + Q$ kèm quy ước dấu.',
    ['phân biệt', 'vận dụng', 'tính'],
    ['recognition', 'calculation', 'explanation'],
    ['out-phy12-m1-02']
  ),
  requirement(
    'phy12-official-ch1-temperature-scales',
    'phy12-m1',
    ['phy12-kntt-l3'],
    'Nhiệt độ, thang nhiệt độ và nhiệt kế',
    'Giải thích khái niệm cân bằng nhiệt, độ không tuyệt đối; chuyển đổi chính xác giữa thang Celsius, Kelvin và Fahrenheit.',
    ['giải thích', 'chuyển đổi', 'tính'],
    ['recognition', 'calculation', 'explanation'],
    ['out-phy12-m1-03']
  ),
  requirement(
    'phy12-official-ch1-specific-heat',
    'phy12-m1',
    ['phy12-kntt-l4'],
    'Nhiệt dung riêng',
    'Nêu định nghĩa, đơn vị nhiệt dung riêng; vận dụng công thức $Q = mc\\Delta T$ và phương trình cân bằng nhiệt để giải bài toán thực tiễn và xử lí số liệu thí nghiệm.',
    ['nêu', 'vận dụng', 'phân tích'],
    ['calculation', 'experiment', 'data'],
    ['out-phy12-m1-04']
  ),
  requirement(
    'phy12-official-ch1-latent-fusion',
    'phy12-m1',
    ['phy12-kntt-l5'],
    'Nhiệt nóng chảy riêng',
    'Nêu định nghĩa nhiệt nóng chảy riêng; vận dụng $Q = \\lambda m$ và đọc đồ thị nhiệt độ – thời gian trong quá trình nóng chảy, đông đặc.',
    ['nêu', 'vận dụng', 'đọc'],
    ['calculation', 'representation', 'experiment'],
    ['out-phy12-m1-05']
  ),
  requirement(
    'phy12-official-ch1-latent-vapor',
    'phy12-m1',
    ['phy12-kntt-l6'],
    'Nhiệt hóa hơi riêng',
    'Nêu định nghĩa nhiệt hóa hơi riêng; vận dụng $Q = Lm$ cho bài toán đun sôi, hóa hơi, ngưng tụ và đo nhiệt hóa hơi riêng bằng thí nghiệm.',
    ['nêu', 'vận dụng', 'tính'],
    ['calculation', 'experiment', 'application'],
    ['out-phy12-m1-06']
  ),

  // Chương II: Khí lí tưởng
  requirement(
    'phy12-official-ch2-kinetic-model',
    'phy12-m2',
    ['phy12-kntt-l7'],
    'Mô hình động học phân tử chất khí',
    'Nêu các giả thuyết cơ bản của mô hình động học phân tử chất khí, đặc điểm khí lí tưởng và giải thích nguồn gốc áp suất khí, chuyển động Brown.',
    ['nêu', 'giải thích'],
    ['recognition', 'explanation'],
    ['out-phy12-m2-01']
  ),
  requirement(
    'phy12-official-ch2-boyle',
    'phy12-m2',
    ['phy12-kntt-l8'],
    'Định luật Boyle (Quá trình đẳng nhiệt)',
    'Phát biểu và vận dụng $p_1V_1 = p_2V_2$ cho quá trình đẳng nhiệt, nhận dạng đường đẳng nhiệt trong các hệ tọa độ $(p, V)$, $(p, T)$, $(V, T)$.',
    ['phát biểu', 'vận dụng', 'nhận dạng'],
    ['calculation', 'representation', 'experiment'],
    ['out-phy12-m2-02']
  ),
  requirement(
    'phy12-official-ch2-charles',
    'phy12-m2',
    ['phy12-kntt-l9'],
    'Định luật Charles (Quá trình đẳng áp)',
    'Phát biểu và vận dụng $\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$ với nhiệt độ tuyệt đối $T$ (K), đọc đồ thị đẳng áp trong các hệ tọa độ khác nhau.',
    ['phát biểu', 'vận dụng', 'đọc'],
    ['calculation', 'representation', 'experiment'],
    ['out-phy12-m2-03']
  ),
  requirement(
    'phy12-official-ch2-ideal-gas-eq',
    'phy12-m2',
    ['phy12-kntt-l10'],
    'Phương trình trạng thái của khí lí tưởng',
    'Vận dụng phương trình trạng thái $\\frac{pV}{T} = \\text{const}$ và phương trình Clapeyron $pV = nRT$ kèm quá trình đẳng tích.',
    ['vận dụng', 'tính', 'giải quyết'],
    ['calculation', 'application', 'representation'],
    ['out-phy12-m2-04']
  ),
  requirement(
    'phy12-official-ch2-pressure-ke',
    'phy12-m2',
    ['phy12-kntt-l11'],
    'Áp suất khí theo mô hình động học phân tử và động năng phân tử',
    'Vận dụng $p = \\frac{1}{3}\\mu m\\overline{v^2}$, $\\overline{E_{\\text{đ}}} = \\frac{3}{2}kT$ và tốc độ căn quân phương $v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}$.',
    ['vận dụng', 'tính', 'giải thích'],
    ['calculation', 'explanation', 'application'],
    ['out-phy12-m2-05']
  ),

  // Chương III: Từ trường
  requirement(
    'phy12-official-ch3-magnetic-field',
    'phy12-m3',
    ['phy12-kntt-l12'],
    'Từ trường và đường sức từ',
    'Mô tả tương tác từ, tính chất đường sức từ và xác định chiều đường sức từ của dòng điện thẳng, tròn, ống dây bằng quy tắc nắm tay phải.',
    ['mô tả', 'xác định'],
    ['recognition', 'representation', 'explanation'],
    ['out-phy12-m3-01']
  ),
  requirement(
    'phy12-official-ch3-magnetic-force',
    'phy12-m3',
    ['phy12-kntt-l13'],
    'Lực từ và cảm ứng từ',
    'Vận dụng công thức $F = BIL\\sin\\alpha$, quy tắc bàn tay trái và định nghĩa cảm ứng từ $B$ (tesla).',
    ['vận dụng', 'xác định', 'tính'],
    ['calculation', 'representation', 'experiment'],
    ['out-phy12-m3-02']
  ),
  requirement(
    'phy12-official-ch3-flux-induction',
    'phy12-m3',
    ['phy12-kntt-l14'],
    'Từ thông và hiện tượng cảm ứng điện từ',
    'Tính từ thông $\\Phi = NBS\\cos\\alpha$, vận dụng định luật Lenz xác định chiều dòng cảm ứng và định luật Faraday $e_{\\text{c}} = -N\\frac{\\Delta\\Phi}{\\Delta t}$.',
    ['tính', 'xác định', 'vận dụng'],
    ['calculation', 'explanation', 'representation'],
    ['out-phy12-m3-03']
  ),
  requirement(
    'phy12-official-ch3-ac-generator',
    'phy12-m3',
    ['phy12-kntt-l15'],
    'Máy phát điện xoay chiều',
    'Trình bày cấu tạo, nguyên tắc hoạt động và vận dụng các đại lượng đặc trưng của dòng điện xoay chiều (giá trị cực đại, hiệu dụng, tần số, công suất).',
    ['mô tả', 'tính', 'vận dụng'],
    ['recognition', 'calculation', 'application'],
    ['out-phy12-m3-04']
  ),
  requirement(
    'phy12-official-ch3-induction-apps',
    'phy12-m3',
    ['phy12-kntt-l16'],
    'Ứng dụng hiện tượng cảm ứng điện từ',
    'Giải thích nguyên lí hoạt động của máy biến áp, sạc không dây, bếp từ, đàn ghi ta điện, phanh dòng Foucault và tính tỉ số máy biến áp.',
    ['giải thích', 'vận dụng', 'tính'],
    ['application', 'calculation', 'explanation'],
    ['out-phy12-m3-05']
  ),
  requirement(
    'phy12-official-ch3-em-wave',
    'phy12-m3',
    ['phy12-kntt-l17'],
    'Điện từ trường và mô hình sóng điện từ',
    'Mô tả mối liên hệ giữa điện trường biến thiên và từ trường biến thiên, đặc điểm sóng ngang truyền năng lượng với tốc độ $c$ và công thức $\\lambda = c/f$.',
    ['mô tả', 'giải thích', 'tính'],
    ['recognition', 'explanation', 'calculation'],
    ['out-phy12-m3-06']
  ),

  // Chương IV: Vật lí hạt nhân
  requirement(
    'phy12-official-ch4-nucleus-structure',
    'phy12-m4',
    ['phy12-kntt-l18'],
    'Cấu trúc hạt nhân',
    'Biểu diễn kí hiệu hạt nhân ${}_Z^A X$, phân biệt nucleon, proton, neutron, đồng vị, đơn vị khối lượng nguyên tử amu và bán kính hạt nhân $R \\approx 1{,}2\\cdot 10^{-15}A^{1/3}$.',
    ['xác định', 'phân biệt', 'tính'],
    ['recognition', 'calculation', 'representation'],
    ['out-phy12-m4-01']
  ),
  requirement(
    'phy12-official-ch4-binding-reaction',
    'phy12-m4',
    ['phy12-kntt-l19'],
    'Phản ứng hạt nhân và năng lượng liên kết',
    'Tính độ hụt khối, năng lượng liên kết, năng lượng liên kết riêng, cân bằng điện tích/số khối và tính năng lượng tỏa/thu của phản ứng hạt nhân.',
    ['tính', 'cân bằng', 'so sánh'],
    ['calculation', 'explanation', 'application'],
    ['out-phy12-m4-02']
  ),
  requirement(
    'phy12-official-ch4-radioactivity',
    'phy12-m4',
    ['phy12-kntt-l20'],
    'Hiện tượng phóng xạ',
    'Phân biệt tia $\\alpha, \\beta^-, \\beta^+, \\gamma$, vận dụng định luật phóng xạ $N(t) = N_0 2^{-t/T}$, độ phóng xạ $H = \\lambda N$ và ứng dụng xác định tuổi cổ vật.',
    ['phân biệt', 'vận dụng', 'tính'],
    ['recognition', 'calculation', 'application'],
    ['out-phy12-m4-03']
  ),
  requirement(
    'phy12-official-ch4-nuclear-industry',
    'phy12-m4',
    ['phy12-kntt-l21'],
    'Công nghiệp hạt nhân',
    'Phân biệt phản ứng phân hạch, nhiệt hạch; nêu nguyên lí nhà máy điện hạt nhân, ứng dụng y học – công nghiệp và nguyên tắc an toàn bức xạ.',
    ['phân biệt', 'giải thích', 'vận dụng'],
    ['recognition', 'application', 'explanation'],
    ['out-phy12-m4-04']
  )
];
