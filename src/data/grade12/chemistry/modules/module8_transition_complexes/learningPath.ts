import type { LearningOutcome, LearningMisconception } from '@/types';

export const g12ChemistryModule8Outcomes: LearningOutcome[] = [
  {
    id: 'out-chem12-m8-01',
    topicId: 'chem12-t08',
    title: 'Kim loại chuyển tiếp dãy thứ nhất',
    description: 'Viết đúng cấu hình electron Cr, Cu, $\\text{Fe}^{2+}, \\text{Fe}^{3+}$, nhận biết màu sắc ion chuyển tiếp và giải bài toán chuẩn độ $\\text{Fe}^{2+}/\\text{KMnO}_4$.',
    scope: 'core',
    orderIndex: 1,
    questionTypeIds: ['chem12-qt20'],
    prerequisiteOutcomeIds: [],
    misconceptionIds: ['misc-chem12-m8-01'],
    evidenceTypes: ['recognition', 'representation', 'calculation'],
    estimatedMinutes: 50,
    isCritical: true
  },
  {
    id: 'out-chem12-m8-02',
    topicId: 'chem12-t08',
    title: 'Sơ lược về phức chất',
    description: 'Gọi đúng thành phần phức chất, tính số phối trí, số oxi hoá nguyên tử trung tâm và dự đoán dạng hình học phức chất.',
    scope: 'core',
    orderIndex: 2,
    questionTypeIds: ['chem12-qt21'],
    prerequisiteOutcomeIds: ['out-chem12-m8-01'],
    misconceptionIds: ['misc-chem12-m8-02'],
    evidenceTypes: ['recognition', 'representation', 'calculation'],
    estimatedMinutes: 45,
    isCritical: true
  },
  {
    id: 'out-chem12-m8-03',
    topicId: 'chem12-t08',
    title: 'Tính chất và ứng dụng phức chất',
    description: 'Mô tả hiện tượng tạo phức giữa $\\text{Cu}^{2+}$/AgCl với $\\text{NH}_3$, $\\text{Fe}^{3+}$ với $\\text{SCN}^-$ và nêu đúng ion trung tâm trong hemoglobin, diệp lục, vitamin $\\text{B}_{12}$.',
    scope: 'core',
    orderIndex: 3,
    questionTypeIds: ['chem12-qt22'],
    prerequisiteOutcomeIds: ['out-chem12-m8-02'],
    misconceptionIds: ['misc-chem12-m8-03'],
    evidenceTypes: ['recognition', 'representation', 'application'],
    estimatedMinutes: 40,
    isCritical: true
  }
];

export const g12ChemistryModule8Misconceptions: LearningMisconception[] = [
  {
    id: 'misc-chem12-m8-01',
    outcomeId: 'out-chem12-m8-01',
    statement: 'Trong chuẩn độ dung dịch $\\text{FeSO}_4$ bằng $\\text{KMnO}_4$ môi trường acid, $1\\text{ mol KMnO}_4$ phản ứng vừa đủ với $1\\text{ mol Fe}^{2+}$.',
    correction: 'Mn giảm từ $+7$ xuống $+2$ (nhận **5e**), Fe tăng từ $+2$ lên $+3$ (nhường **1e**), nên $n_{\\text{Fe}^{2+}} = \\mathbf{5}\\,n_{\\text{KMnO}_4}$.',
    severity: 'critical'
  },
  {
    id: 'misc-chem12-m8-02',
    outcomeId: 'out-chem12-m8-02',
    statement: 'Trong hợp chất $\\text{K}_3[\\text{Fe(CN)}_6]$, phối tử là cả ion $\\text{K}^+$ và $\\text{CN}^-$ nên số phối trí là 9.',
    correction: 'Ion $\\text{K}^+$ nằm ở **cầu ngoại** (liên kết ion), KHÔNG phải phối tử. Chỉ có **6 phối tử $\\text{CN}^-$** trong cầu nội nên số phối trí là **6**.',
    severity: 'critical'
  },
  {
    id: 'misc-chem12-m8-03',
    outcomeId: 'out-chem12-m8-03',
    statement: 'Chất diệp lục (chlorophyll) có ion kim loại trung tâm là $\\text{Fe}^{2+}$ giống như hemoglobin trong máu.',
    correction: '**Hemoglobin** mới chứa $\\text{Fe}^{2+}$; còn **chất diệp lục (chlorophyll)** trong cây xanh chứa ion trung tâm là **$\\text{Mg}^{2+}$**.',
    severity: 'critical'
  }
];
