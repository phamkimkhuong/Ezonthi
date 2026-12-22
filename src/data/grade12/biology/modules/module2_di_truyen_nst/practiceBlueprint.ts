import type { QuestionRepresentationType, QuestionTypePracticeBlueprint } from '@/types';

const blueprint = (
  questionTypeId: string,
  requiredRepresentations: readonly QuestionRepresentationType[],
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

export const g12BiologyModule2PracticeBlueprints: QuestionTypePracticeBlueprint[] = [
  blueprint('bio12-qt06', ['text'], [
    {
      id: 'bio12-qt06-st-cau-truc-nst',
      name: 'Cấu trúc siêu hiển vi & nucleosome',
      example: 'Mỗi nucleosome gồm lõi có bao nhiêu phân tử histone?',
      targetQuestionCount: 8
    },
    {
      id: 'bio12-qt06-st-chuc-nang-nst',
      name: 'Vùng chức năng & ý nghĩa cuộn xoắn',
      example: 'Vùng nào trên NST gắn với thoi phân bào để kéo chromatid về hai cực?',
      targetQuestionCount: 8
    }
  ]),
  blueprint('bio12-qt07', ['text', 'equation'], [
    {
      id: 'bio12-qt07-st-phan-li',
      name: 'Quy luật phân li & cơ sở tế bào học',
      example: 'Lai Aa × Aa thu được tỉ lệ kiểu hình và kiểu gene thế nào?',
      targetQuestionCount: 8
    },
    {
      id: 'bio12-qt07-st-phan-li-doc-lap',
      name: 'Lai nhiều cặp gene phân li độc lập',
      example: 'Phép lai AaBb × aaBb cho tỉ lệ kiểu hình A-B- là bao nhiêu?',
      targetQuestionCount: 8
    }
  ]),
  blueprint('bio12-qt08', ['text', 'equation'], [
    {
      id: 'bio12-qt08-st-khong-ht-dong-troi',
      name: 'Trội không hoàn toàn, đồng trội & gene đa hiệu',
      example: 'Nhóm máu AB ở người là ví dụ điển hình của hiện tượng nào?',
      targetQuestionCount: 8
    },
    {
      id: 'bio12-qt08-st-tuong-tac-gene',
      name: 'Tương tác bổ sung & tương tác cộng gộp',
      example: 'Phép lai AaBb × AaBb cho 9 đỏ : 7 trắng phản ánh quy luật nào?',
      targetQuestionCount: 8
    }
  ]),
  blueprint('bio12-qt09', ['text', 'equation'], [
    {
      id: 'bio12-qt09-st-co-che-gt',
      name: 'Cơ chế xác định giới tính & di truyền chéo/thẳng',
      example: 'Ở chim và bướm, giới dị giao tử là giới nào?',
      targetQuestionCount: 8
    },
    {
      id: 'bio12-qt09-st-xac-suat-x',
      name: 'Tính xác suất gene trên NST X',
      example: 'Mẹ $X^A X^a \\times$ bố $X^A Y$: xác suất sinh con trai mắc bệnh $X^a Y$ là bao nhiêu?',
      targetQuestionCount: 8
    }
  ]),
  blueprint('bio12-qt10', ['text', 'equation'], [
    {
      id: 'bio12-qt10-st-lien-ket',
      name: 'Liên kết gene hoàn toàn & cơ sở tế bào học',
      example: 'Phép lai $\\frac{AB}{ab} \\times \\frac{ab}{ab}$ liên kết hoàn toàn cho tỉ lệ nào?',
      targetQuestionCount: 8
    },
    {
      id: 'bio12-qt10-st-hoan-vi',
      name: 'Tính tần số & tỉ lệ kiểu hình hoán vị gene',
      example: 'Cá thể $\\frac{AB}{ab}$ có $f = 20\\%$ tạo ra giao tử $Ab$ tỉ lệ bao nhiêu?',
      targetQuestionCount: 8
    }
  ]),
  blueprint('bio12-qt11', ['text', 'table'], [
    {
      id: 'bio12-qt11-st-dot-bien-nst',
      name: 'Đột biến cấu trúc & số lượng NST',
      example: 'Hội chứng Down ở người thuộc dạng đột biến nào?',
      targetQuestionCount: 8
    },
    {
      id: 'bio12-qt11-st-pha-he',
      name: 'Phân tích phả hệ di truyền y học người',
      example: 'Bố mẹ bình thường sinh con gái mắc bệnh ⇒ quy luật di truyền nào?',
      targetQuestionCount: 8
    }
  ])
];
