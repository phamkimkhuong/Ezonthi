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

export const g12BiologyModule1PracticeBlueprints: QuestionTypePracticeBlueprint[] = [
  blueprint('bio12-qt01', ['text', 'equation'], [
    {
      id: 'bio12-qt01-st-co-che',
      name: 'Cấu trúc DNA & cơ chế tái bản',
      example: 'Enzyme nào nối các đoạn Okazaki trên mạch tổng hợp gián đoạn?',
      targetQuestionCount: 8
    },
    {
      id: 'bio12-qt01-st-tinh-toan',
      name: 'Tính toán nucleotide & nhân đôi DNA',
      example: 'Một DNA có N = 2400 tái bản 3 lần cần môi trường cung cấp bao nhiêu nucleotide?',
      targetQuestionCount: 8
    }
  ]),
  blueprint('bio12-qt02', ['text', 'equation'], [
    {
      id: 'bio12-qt02-st-co-che',
      name: 'Cấu trúc gene, mã di truyền & hệ gene',
      example: 'Đặc điểm nào cho thấy mã di truyền có tính thoái hóa?',
      targetQuestionCount: 8
    },
    {
      id: 'bio12-qt02-st-trinh-tu',
      name: 'Phiên mã, dịch mã & tính số amino acid',
      example: 'mRNA dài 1500 nucleotide tổng hợp được chuỗi polypeptide gồm bao nhiêu amino acid?',
      targetQuestionCount: 8
    }
  ]),
  blueprint('bio12-qt03', ['text'], [
    {
      id: 'bio12-qt03-st-co-che-lac',
      name: 'Cấu tạo & cơ chế đóng/mở operon lac',
      example: 'Khi môi trường có lactose, chất cảm ứng allolactose gắn vào thành phần nào?',
      targetQuestionCount: 8
    },
    {
      id: 'bio12-qt03-st-dot-bien-lac',
      name: 'Dự đoán hậu quả đột biến operon lac',
      example: 'Nếu vùng vận hành O bị đột biến không bám được protein ức chế thì điều gì xảy ra?',
      targetQuestionCount: 8
    }
  ]),
  blueprint('bio12-qt04', ['text', 'equation'], [
    {
      id: 'bio12-qt04-st-co-che-db',
      name: 'Phân loại, cơ chế phát sinh & hậu quả đột biến',
      example: 'Tác nhân 5-BU gây dạng đột biến thay thế nào?',
      targetQuestionCount: 8
    },
    {
      id: 'bio12-qt04-st-bien-doi-so-lieu',
      name: 'Tính biến đổi chiều dài & liên kết H',
      example: 'Đột biến làm gene không đổi chiều dài nhưng tăng 1 liên kết H là dạng gì?',
      targetQuestionCount: 8
    }
  ]),
  blueprint('bio12-qt05', ['text'], [
    {
      id: 'bio12-qt05-st-quy-trinh',
      name: 'Nguyên lí tạo DNA tái tổ hợp & PCR',
      example: 'Enzyme cắt giới hạn và DNA ligase thực hiện vai trò gì?',
      targetQuestionCount: 8
    },
    {
      id: 'bio12-qt05-st-ung-dung',
      name: 'Ứng dụng sinh vật biến đổi gene & đạo đức',
      example: 'Sản xuất insulin người nhờ vi khuẩn E. coli thuộc ứng dụng công nghệ nào?',
      targetQuestionCount: 8
    }
  ])
];
