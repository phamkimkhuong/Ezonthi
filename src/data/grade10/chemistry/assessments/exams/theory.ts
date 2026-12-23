import type { MockExam } from '@/types';

const createdAt = '2026-07-15T00:00:00.000Z';
const moduleNames = [
  'Cấu tạo nguyên tử',
  'Bảng tuần hoàn',
  'Liên kết hóa học',
  'Phản ứng oxi hóa–khử',
  'Năng lượng hóa học',
  'Tốc độ phản ứng',
  'Halogen'
] as const;

export const chemistryTheoryModuleExams: MockExam[] = moduleNames.flatMap((moduleName, index) => {
  const moduleNumber = index + 1;
  return (['A', 'B'] as const).map(formCode => {
    const firstQuestion = formCode === 'A' ? 1 : 5;
    return {
      id: `chem10-theory-module${moduleNumber}-${formCode.toLowerCase()}`,
      subjectId: 'chemistry',
      title: `Lý thuyết Chuyên đề ${moduleNumber} – ${moduleName} (Mã ${formCode})`,
      duration: 12,
      kind: 'module_checkpoint',
      focus: 'theory',
      theoryScope: 'module',
      scopeTopicIds: [`chem10-t${moduleNumber}`],
      totalPoints: 8,
      formCode,
      resultReleasePolicy: 'after_submit',
      instructions: [
        'Bài gồm 8 câu được chọn từ ngân hàng 12 câu lý thuyết của chuyên đề.',
        'Hãy chọn phương án giải thích chính xác nhất, không chỉ dựa vào từ khóa quen thuộc.',
        'Sau khi nộp bài, mở lời giải để xem dấu hiệu nhận dạng và nguyên tắc cần nhớ.'
      ],
      questionIds: Array.from(
        { length: 8 },
        (_, questionIndex) => `chem10-theory-m${moduleNumber}-q${String(firstQuestion + questionIndex).padStart(2, '0')}`
      ),
      createdAt
    } satisfies MockExam;
  });
});

// Đề lý thuyết tổng hợp toàn khóa đã được dọn; giữ 14 đề lý thuyết theo từng chuyên đề.
export const chemistryTheoryExams: MockExam[] = [
  ...chemistryTheoryModuleExams
];
