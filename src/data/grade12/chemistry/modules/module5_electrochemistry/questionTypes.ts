import type { CourseQuestionType } from '@/data/schema';

export const g12ChemistryModule5QuestionTypes: CourseQuestionType[] = [
  {
    id: 'chem12-qt11',
    topicId: 'chem12-t05',
    courseId: 'grade12:chemistry',
    moduleId: 'chem12-m5',
    lessonIds: ['chem12-kntt-l11'],
    outcomeIds: ['out-chem12-m5-01'],
    name: 'Dạng 11: Thế điện cực và nguồn điện hoá học',
    slug: 'the-dien-cuc-va-nguon-dien-hoa-hoc',
    description: 'Hiểu cặp oxi hoá – khử, thế điện cực chuẩn $E^\\circ$, chiều phản ứng oxi hoá – khử và tính sức điện động chuẩn của pin Galvani.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề cho giá trị thế điện cực chuẩn $E^\\circ_{\\text{M}^{n+}/\\text{M}}$ (đơn vị V), kí hiệu pin Galvani, anode/cathode hoặc cầu muối.',
      'Đề hỏi sức điện động chuẩn $E^\\circ_{\\text{pin}}$, chiều dòng electron hoặc khả năng xảy ra phản ứng trong dung dịch.'
    ],
    solvingSteps: [
      'So sánh hai giá trị $E^\\circ$: cặp có $E^\\circ$ lớn hơn đóng vai trò cathode (+, xảy ra sự khử); cặp có $E^\\circ$ nhỏ hơn là anode (−, xảy ra sự oxi hoá).',
      'Tính sức điện động chuẩn bằng công thức $E^\\circ_{\\text{pin}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}$ (luôn dương).',
      'Xác định chiều dòng electron ở mạch ngoài đi từ anode (−) sang cathode (+), ion trong cầu muối giúp trung hoà điện tích.'
    ],
    commonMistakes: [
      'Đảo ngược dấu khi tính $E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}$, hoặc nhân đôi $E^\\circ$ theo hệ số phương trình.',
      'Nhầm lẫn quá trình ở anode (oxi hoá) và cathode (khử) của pin Galvani.'
    ],
    subTypes: [
      { id: 'chem12-qt11-st-standard-potential', name: 'Cặp oxi hoá – khử và quy tắc dự đoán chiều phản ứng', example: 'So sánh tính khử từ $E^\\circ$ và kiểm tra phản ứng $\\text{Cu} + \\text{Fe}^{3+}$.', targetQuestionCount: 8 },
      { id: 'chem12-qt11-st-galvani-emf', name: 'Cấu tạo pin Galvani, nguồn điện hoá học và tính $E^\\circ_{\\text{pin}}$', example: 'Xác định anode, cathode, chiều electron và tính $E^\\circ_{\\text{pin}}$ Zn–Cu, Zn–Ag.', targetQuestionCount: 8 }
    ],
    practiceCoverage: {
      targetQuestionCount: 16,
      minimumQuestionsPerSubType: 6,
      requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
      requiredRepresentations: ['equation', 'table'],
      masteryHoldoutCount: 2
    }
  },
  {
    id: 'chem12-qt12',
    topicId: 'chem12-t05',
    courseId: 'grade12:chemistry',
    moduleId: 'chem12-m5',
    lessonIds: ['chem12-kntt-l12'],
    outcomeIds: ['out-chem12-m5-02'],
    name: 'Dạng 12: Điện phân',
    slug: 'dien-phan',
    description: 'Nắm thứ tự điện phân ở anode/cathode khi điện phân nóng chảy và dung dịch, ứng dụng mạ/tinh luyện kim loại và định luật Faraday.',
    difficulty: 'hard',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề nêu dòng điện một chiều $I$ (A), thời gian $t$ (s), hằng số Faraday $F = 96500\\text{ C/mol}$, điện cực trơ hoặc anode tan.',
      'Đề yêu cầu xác định sản phẩm điện phân nóng chảy ($\\text{NaCl}$, $\\text{Al}_2\\text{O}_3$) hoặc dung dịch ($\\text{CuSO}_4$, $\\text{NaCl}$ có màng ngăn).'
    ],
    solvingSteps: [
      'Xác định loại điện cực: cathode (−) xảy ra sự khử (ion mạnh tính oxi hoá khử trước); anode (+) xảy ra sự oxi hoá (chú ý anode tan như Cu).',
      'Tính số mol electron trao đổi $n_e = \\frac{I\\cdot t}{F}$ (với $t$ đổi ra giây, $F = 96500\\text{ C/mol}$).',
      'Dùng bảo toàn electron để suy ra số mol, khối lượng kim loại hoặc thể tích khí ở đkc ($24{,}79\\text{ L/mol}$).'
    ],
    commonMistakes: [
      'Đổi ngược dấu cực cathode/anode giữa điện phân và pin Galvani.',
      'Quên đổi thời gian từ phút/giờ sang giây hoặc quên chia số electron trao đổi $n$ (ví dụ $\\text{Cu}^{2+}$ cần $n = 2$).'
    ],
    subTypes: [
      { id: 'chem12-qt12-st-electrolysis-order', name: 'Thứ tự điện phân nóng chảy, dung dịch và ứng dụng', example: 'Sản phẩm điện phân dung dịch $\\text{NaCl}$ có màng ngăn, $\\text{CuSO}_4$ điện cực trơ.', targetQuestionCount: 8 },
      { id: 'chem12-qt12-st-faraday-calc', name: 'Tính toán khối lượng và thể tích khí theo định luật Faraday', example: 'Dùng $m = \\frac{AIt}{nF}$ và $n_e = \\frac{It}{96500}$.', targetQuestionCount: 8 }
    ],
    practiceCoverage: {
      targetQuestionCount: 16,
      minimumQuestionsPerSubType: 6,
      requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
      requiredRepresentations: ['equation'],
      masteryHoldoutCount: 2
    }
  }
];
