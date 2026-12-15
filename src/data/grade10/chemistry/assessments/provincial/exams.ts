import type { MockExam } from '@/types';

export const provincialExams: MockExam[] = [
  {
    id: 'chem10-bac-ninh-2025-ck1',
    subjectId: 'chemistry',
    title: 'Đề kiểm tra Cuối học kỳ I – Hóa học 10',
    duration: 45,
    kind: 'final',
    focus: 'mixed',
    semester: 1,
    province: 'Bắc Ninh',
    sourceOrganization: 'Sở GD&ĐT Bắc Ninh',
    academicYear: '2025–2026',
    examOrigin: 'official_reference',
    scopeTopicIds: ['chem10-t0', 'chem10-t1', 'chem10-t2', 'chem10-t3'],
    totalPoints: 10,
    blueprintId: 'chem10-blueprint-bac-ninh-2025-ck1',
    assessmentVersion: '1.0.0',
    resultReleasePolicy: 'after_submit',
    sourceDocuments: [
      {
        id: 'page-1',
        label: 'Trang 1',
        path: 'exams/grade10/chemistry/chem10-bac-ninh-2025-ck1/page-1.webp',
        kind: 'exam_page',
        pageNumber: 1,
      },
      {
        id: 'page-2',
        label: 'Trang 2',
        path: 'exams/grade10/chemistry/chem10-bac-ninh-2025-ck1/page-2.webp',
        kind: 'exam_page',
        pageNumber: 2,
      },
    ],
    instructions: [
      'Cho số hiệu nguyên tử của: H = 1, N = 7, O = 8, Na = 11, Mg = 12, Cl = 17.',
      'Thí sinh KHÔNG được sử dụng bảng tuần hoàn các nguyên tố hóa học.',
      'Phần I (7,0 điểm) gồm 18 câu trắc nghiệm, 2 câu Đúng/Sai và 2 câu trả lời ngắn.',
      'Phần II Tự luận (3,0 điểm): Câu 23 (1,5đ) và Câu 24a (1,0đ) chấm tự động theo từng ý Barem; Câu 24b (0,5đ) tự đối chiếu Barem hoặc nhờ AI chấm sau khi nộp.'
    ],
    questionIds: [
      'chem10-bn-2025-q01',
      'chem10-bn-2025-q02',
      'chem10-bn-2025-q03',
      'chem10-bn-2025-q04',
      'chem10-bn-2025-q05',
      'chem10-bn-2025-q06',
      'chem10-bn-2025-q07',
      'chem10-bn-2025-q08',
      'chem10-bn-2025-q09',
      'chem10-bn-2025-q10',
      'chem10-bn-2025-q11',
      'chem10-bn-2025-q12',
      'chem10-bn-2025-q13',
      'chem10-bn-2025-q14',
      'chem10-bn-2025-q15',
      'chem10-bn-2025-q16',
      'chem10-bn-2025-q17',
      'chem10-bn-2025-q18',
      'chem10-bn-2025-q19',
      'chem10-bn-2025-q20',
      'chem10-bn-2025-q21',
      'chem10-bn-2025-q22',
      'chem10-bn-2025-q23',
      'chem10-bn-2025-q24a',
      'chem10-bn-2025-q24b'
    ],
    createdAt: '2026-12-15T00:00:00.000Z'
  }
];
