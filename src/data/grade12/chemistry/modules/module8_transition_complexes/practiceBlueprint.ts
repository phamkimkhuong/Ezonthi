import type { QuestionTypePracticeBlueprint } from '@/types';

const blueprint = (
  questionTypeId: string,
  requiredRepresentations: readonly ('text' | 'equation' | 'graph' | 'table' | 'diagram')[],
  subTypes: QuestionTypePracticeBlueprint['subTypes']
): QuestionTypePracticeBlueprint => ({
  questionTypeId,
  subTypes,
  coverage: {
    targetQuestionCount: 16,
    minimumQuestionsPerSubType: 6,
    requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
    requiredRepresentations: [...requiredRepresentations],
    masteryHoldoutCount: 2
  }
});

export const g12ChemistryModule8PracticeBlueprints: QuestionTypePracticeBlueprint[] = [
  blueprint('chem12-qt20', ['table', 'equation'], [
    {
      id: 'chem12-qt20-st-config-color',
      name: 'Cấu hình electron, đặc điểm và màu sắc ion chuyển tiếp',
      example: 'Ngoại lệ Cr, Cu và nhận biết màu $\\text{Cu}^{2+}, \\text{Fe}^{2+}, \\text{Fe}^{3+}, \\text{Cr}_2\\text{O}_7^{2-}$.',
      targetQuestionCount: 8
    },
    {
      id: 'chem12-qt20-st-titration',
      name: 'Chuẩn độ dung dịch $\\text{Fe}^{2+}$ bằng $\\text{KMnO}_4$',
      example: 'Dấu hiệu kết thúc màu hồng nhạt và tính $C_M$ từ $n_{\\text{Fe}^{2+}} = 5n_{\\text{KMnO}_4}$.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('chem12-qt21', ['text', 'diagram'], [
    {
      id: 'chem12-qt21-st-components-coord',
      name: 'Nguyên tử trung tâm, phối tử và số phối trí',
      example: 'Phân tích cầu nội/ngoại và số oxi hoá trong $\\text{K}_3[\\text{Fe(CN)}_6]$, $[\\text{Co(NH}_3)_5\\text{Cl}]\\text{Cl}_2$.',
      targetQuestionCount: 8
    },
    {
      id: 'chem12-qt21-st-geometry-bonding',
      name: 'Liên kết cho – nhận và dạng hình học phức chất',
      example: 'Tuyến tính (2), tứ diện/vuông phẳng (4), bát diện (6).',
      targetQuestionCount: 8
    }
  ]),
  blueprint('chem12-qt22', ['text', 'equation'], [
    {
      id: 'chem12-qt22-st-ligand-sub',
      name: 'Phản ứng thế phối tử và dấu hiệu tạo phức chất',
      example: 'Đổi màu khi cho $\\text{NH}_3$ hoặc HCl đặc vào $\\text{CuSO}_4$; hoà tan AgCl; $\\text{Fe}^{3+}/\\text{SCN}^-$.',
      targetQuestionCount: 8
    },
    {
      id: 'chem12-qt22-st-bio-med-apps',
      name: 'Ứng dụng phức chất trong sinh học, y học và đời sống',
      example: 'Hemoglobin, chlorophyll, vitamin $\\text{B}_{12}$, cisplatin, thuốc thử Tollens/Schweizer.',
      targetQuestionCount: 8
    }
  ])
];
