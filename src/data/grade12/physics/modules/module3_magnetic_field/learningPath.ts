import type { LearningOutcome, LearningMisconception } from '@/types';

export const g12PhysicsModule3Outcomes: LearningOutcome[] = [
  {
    id: 'out-phy12-m3-01',
    topicId: 'phy12-t03',
    title: 'Từ trường và đường sức từ',
    description: 'Nêu tính chất đường sức từ, xác định chiều đường sức từ của nam châm và các dạng dòng điện bằng quy tắc nắm tay phải.',
    scope: 'core',
    orderIndex: 1,
    questionTypeIds: ['phy12-qt12'],
    prerequisiteOutcomeIds: [],
    misconceptionIds: ['misc-phy12-m3-01'],
    evidenceTypes: ['recognition', 'representation', 'explanation'],
    estimatedMinutes: 35,
    isCritical: true
  },
  {
    id: 'out-phy12-m3-02',
    topicId: 'phy12-t03',
    title: 'Lực từ và cảm ứng từ',
    description: 'Vận dụng quy tắc bàn tay trái và công thức $F = BIL\\sin\\alpha$ xác định phương, chiều, độ lớn lực từ và cảm ứng từ $B$.',
    scope: 'core',
    orderIndex: 2,
    questionTypeIds: ['phy12-qt13'],
    prerequisiteOutcomeIds: ['out-phy12-m3-01'],
    misconceptionIds: ['misc-phy12-m3-02'],
    evidenceTypes: ['calculation', 'representation', 'experiment'],
    estimatedMinutes: 50,
    isCritical: true
  },
  {
    id: 'out-phy12-m3-03',
    topicId: 'phy12-t03',
    title: 'Từ thông và hiện tượng cảm ứng điện từ',
    description: 'Tính từ thông $\\Phi = NBS\\cos\\alpha$, vận dụng định luật Lenz và Faraday $e_{\\text{c}} = -N\\frac{\\Delta\\Phi}{\\Delta t}$.',
    scope: 'core',
    orderIndex: 3,
    questionTypeIds: ['phy12-qt14'],
    prerequisiteOutcomeIds: ['out-phy12-m3-02'],
    misconceptionIds: ['misc-phy12-m3-03'],
    evidenceTypes: ['calculation', 'explanation', 'representation'],
    estimatedMinutes: 55,
    isCritical: true
  },
  {
    id: 'out-phy12-m3-04',
    topicId: 'phy12-t03',
    title: 'Máy phát điện xoay chiều',
    description: 'Mô tả cấu tạo, nguyên lí hoạt động và tính các giá trị cực đại, hiệu dụng, tần số, công suất của dòng điện xoay chiều.',
    scope: 'core',
    orderIndex: 4,
    questionTypeIds: ['phy12-qt15'],
    prerequisiteOutcomeIds: ['out-phy12-m3-03'],
    misconceptionIds: ['misc-phy12-m3-04'],
    evidenceTypes: ['recognition', 'calculation', 'application'],
    estimatedMinutes: 50,
    isCritical: true
  },
  {
    id: 'out-phy12-m3-05',
    topicId: 'phy12-t03',
    title: 'Ứng dụng hiện tượng cảm ứng điện từ',
    description: 'Giải thích nguyên lí máy biến áp, bếp từ, sạc không dây, đàn ghi ta điện, phanh dòng Foucault và tính tỉ số máy biến áp.',
    scope: 'core',
    orderIndex: 5,
    questionTypeIds: ['phy12-qt16'],
    prerequisiteOutcomeIds: ['out-phy12-m3-03', 'out-phy12-m3-04'],
    misconceptionIds: ['misc-phy12-m3-05'],
    evidenceTypes: ['application', 'calculation', 'explanation'],
    estimatedMinutes: 45,
    isCritical: true
  },
  {
    id: 'out-phy12-m3-06',
    topicId: 'phy12-t03',
    title: 'Điện từ trường và mô hình sóng điện từ',
    description: 'Mô tả điện từ trường, đặc điểm sóng ngang truyền tốc độ $c$ và vận dụng $\\lambda = c/f = cT$.',
    scope: 'core',
    orderIndex: 6,
    questionTypeIds: ['phy12-qt17'],
    prerequisiteOutcomeIds: ['out-phy12-m3-03'],
    misconceptionIds: ['misc-phy12-m3-06'],
    evidenceTypes: ['recognition', 'explanation', 'calculation'],
    estimatedMinutes: 40,
    isCritical: true
  }
];

export const g12PhysicsModule3Misconceptions: LearningMisconception[] = [
  {
    id: 'misc-phy12-m3-01',
    outcomeId: 'out-phy12-m3-01',
    statement: 'Hai đường sức từ của cùng một từ trường có thể cắt nhau tại một điểm mạnh.',
    correction: 'Tại mỗi điểm trong từ trường chỉ có duy nhất một hướng xác định nên các đường sức từ không bao giờ cắt nhau.',
    severity: 'normal'
  },
  {
    id: 'misc-phy12-m3-02',
    outcomeId: 'out-phy12-m3-02',
    statement: 'Trong công thức $F = BIL\\sin\\alpha$, khi dây đặt song song đường sức từ thì lực từ đạt cực đại.',
    correction: 'Khi dây song song $\\vec{B}$ thì $\\alpha = 0^\\circ$ hoặc $180^\\circ \\Rightarrow \\sin\\alpha = 0 \\Rightarrow F = 0$; lực từ cực đại khi dây vuông góc $\\vec{B}$.',
    severity: 'critical'
  },
  {
    id: 'misc-phy12-m3-03',
    outcomeId: 'out-phy12-m3-03',
    statement: 'Trong công thức từ thông $\\Phi = NBS\\cos\\alpha$, $\\alpha$ là góc hợp bởi mặt phẳng khung dây với $\\vec{B}$.',
    correction: '$\\alpha$ là góc hợp bởi VECTƠ PHÁP TUYẾN $\\vec{n}$ của mặt phẳng khung dây với $\\vec{B}$. Nếu đề cho góc $\\beta$ giữa mặt phẳng khung và $\\vec{B}$ thì $\\alpha = 90^\\circ - \\beta$.',
    severity: 'critical'
  },
  {
    id: 'misc-phy12-m3-04',
    outcomeId: 'out-phy12-m3-04',
    statement: 'Số chỉ của vôn kế và ampe kế xoay chiều là giá trị cực đại $U_0, I_0$.',
    correction: 'Các dụng cụ đo thông thường đo giá trị hiệu dụng: $U = U_0/\\sqrt{2}$ và $I = I_0/\\sqrt{2}$.',
    severity: 'critical'
  },
  {
    id: 'misc-phy12-m3-05',
    outcomeId: 'out-phy12-m3-05',
    statement: 'Máy biến áp lí tưởng tăng điện áp lên $n$ lần thì làm tần số và công suất tăng lên $n$ lần.',
    correction: 'Máy biến áp không làm thay đổi tần số và với máy lí tưởng thì công suất bảo toàn ($P_1 = P_2$), nên tăng áp $n$ lần sẽ làm giảm cường độ dòng điện $n$ lần.',
    severity: 'critical'
  },
  {
    id: 'misc-phy12-m3-06',
    outcomeId: 'out-phy12-m3-06',
    statement: 'Sóng điện từ là sóng dọc vì vectơ $\\vec{E}$ và $\\vec{B}$ cùng phương với chiều truyền sóng.',
    correction: 'Sóng điện từ là sóng ngang: ba vectơ $\\vec{E}$, $\\vec{B}$ và $\\vec{v}$ luôn đôi một vuông góc với nhau và $\\vec{E}, \\vec{B}$ luôn dao động cùng pha.',
    severity: 'normal'
  }
];
