import type { LearningOutcome, LearningMisconception } from '@/types';

export const g12PhysicsModule2Outcomes: LearningOutcome[] = [
  {
    id: 'out-phy12-m2-01',
    topicId: 'phy12-t02',
    title: 'Mô hình động học phân tử chất khí',
    description: 'Nêu đặc điểm khí lí tưởng, giải thích chuyển động Brown và nguồn gốc áp suất khí tác dụng lên thành bình.',
    scope: 'core',
    orderIndex: 1,
    questionTypeIds: ['phy12-qt07'],
    prerequisiteOutcomeIds: ['out-phy12-m1-01'],
    misconceptionIds: ['misc-phy12-m2-01'],
    evidenceTypes: ['recognition', 'explanation'],
    estimatedMinutes: 35,
    isCritical: true
  },
  {
    id: 'out-phy12-m2-02',
    topicId: 'phy12-t02',
    title: 'Định luật Boyle',
    description: 'Vận dụng hệ thức $p_1V_1 = p_2V_2$ và nhận dạng đường đẳng nhiệt trong các hệ tọa độ $(p, V)$, $(p, T)$, $(V, T)$.',
    scope: 'core',
    orderIndex: 2,
    questionTypeIds: ['phy12-qt08'],
    prerequisiteOutcomeIds: ['out-phy12-m2-01'],
    misconceptionIds: ['misc-phy12-m2-02'],
    evidenceTypes: ['calculation', 'representation', 'experiment'],
    estimatedMinutes: 45,
    isCritical: true
  },
  {
    id: 'out-phy12-m2-03',
    topicId: 'phy12-t02',
    title: 'Định luật Charles',
    description: 'Vận dụng $\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$ với nhiệt độ tuyệt đối $T$ (K) và đọc đồ thị đẳng áp.',
    scope: 'core',
    orderIndex: 3,
    questionTypeIds: ['phy12-qt09'],
    prerequisiteOutcomeIds: ['out-phy12-m1-03', 'out-phy12-m2-01'],
    misconceptionIds: ['misc-phy12-m2-03'],
    evidenceTypes: ['calculation', 'representation', 'experiment'],
    estimatedMinutes: 45,
    isCritical: true
  },
  {
    id: 'out-phy12-m2-04',
    topicId: 'phy12-t02',
    title: 'Phương trình trạng thái của khí lí tưởng',
    description: 'Vận dụng $\\frac{pV}{T} = \\text{const}$, quá trình đẳng tích và phương trình Clapeyron $pV = nRT$.',
    scope: 'core',
    orderIndex: 4,
    questionTypeIds: ['phy12-qt10'],
    prerequisiteOutcomeIds: ['out-phy12-m2-02', 'out-phy12-m2-03'],
    misconceptionIds: ['misc-phy12-m2-04'],
    evidenceTypes: ['calculation', 'application', 'representation'],
    estimatedMinutes: 55,
    isCritical: true
  },
  {
    id: 'out-phy12-m2-05',
    topicId: 'phy12-t02',
    title: 'Áp suất khí và động năng phân tử',
    description: 'Vận dụng $p = \\frac{1}{3}\\mu m\\overline{v^2}$, $\\overline{E_{\\text{đ}}} = \\frac{3}{2}kT$ và tốc độ căn quân phương $v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}$.',
    scope: 'core',
    orderIndex: 5,
    questionTypeIds: ['phy12-qt11'],
    prerequisiteOutcomeIds: ['out-phy12-m2-04'],
    misconceptionIds: ['misc-phy12-m2-05'],
    evidenceTypes: ['calculation', 'explanation', 'application'],
    estimatedMinutes: 50,
    isCritical: true
  }
];

export const g12PhysicsModule2Misconceptions: LearningMisconception[] = [
  {
    id: 'misc-phy12-m2-01',
    outcomeId: 'out-phy12-m2-01',
    statement: 'Trong mô hình khí lí tưởng, các phân tử khí luôn hút nhau mạnh kể cả khi ở xa nhau.',
    correction: 'Khí lí tưởng coi phân tử là chất điểm và chỉ tương tác với nhau hoặc với thành bình khi va chạm đàn hồi.',
    severity: 'normal'
  },
  {
    id: 'misc-phy12-m2-02',
    outcomeId: 'out-phy12-m2-02',
    statement: 'Trong hệ tọa độ $(p, V)$, đường đẳng nhiệt là đường thẳng đi qua gốc tọa độ.',
    correction: 'Vì $p$ tỉ lệ nghịch với $V$ nên trong hệ $(p, V)$, đường đẳng nhiệt là một nhánh hypebol; chỉ khi vẽ theo $(p, 1/V)$ mới là đường thẳng.',
    severity: 'critical'
  },
  {
    id: 'misc-phy12-m2-03',
    outcomeId: 'out-phy12-m2-03',
    statement: 'Có thể thay trực tiếp nhiệt độ $t\\,(^\\circ\\text{C})$ vào công thức định luật Charles $\\frac{V_1}{t_1} = \\frac{V_2}{t_2}$.',
    correction: 'Bắt buộc đổi sang nhiệt độ tuyệt đối $T\\,(\\text{K}) = t + 273$ trước khi áp dụng định luật Charles và phương trình trạng thái.',
    severity: 'critical'
  },
  {
    id: 'misc-phy12-m2-04',
    outcomeId: 'out-phy12-m2-04',
    statement: 'Khi dùng $pV = nRT$ với $R = 8{,}31\\text{ J/(mol}\\cdot\\text{K)}$ thì thể tích vẫn để đơn vị lít.',
    correction: 'Khi dùng $R = 8{,}31\\text{ J/(mol}\\cdot\\text{K)}$ phải đổi $p$ về $\\text{Pa}$ và $V$ về $\\text{m}^3$ ($1\\text{ L} = 10^{-3}\\text{ m}^3$).',
    severity: 'critical'
  },
  {
    id: 'misc-phy12-m2-05',
    outcomeId: 'out-phy12-m2-05',
    statement: 'Tăng nhiệt độ tuyệt đối của khí lên $2$ lần thì tốc độ căn quân phương $v_{\\text{rms}}$ cũng tăng $2$ lần.',
    correction: 'Động năng trung bình $\\overline{E_{\\text{đ}}} \\propto T$ tăng $2$ lần nên tốc độ căn quân phương $v_{\\text{rms}} \\propto \\sqrt{T}$ chỉ tăng $\\sqrt{2}$ lần.',
    severity: 'critical'
  }
];
