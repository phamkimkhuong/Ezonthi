import type { MockExam } from '@/types';

export const physicsProvincialExams: MockExam[] = [
  {
    id: 'phy10-hau-loc-1-2025-ck1',
    subjectId: 'physics',
    title: 'Đề kiểm tra Cuối học kỳ I – Vật lí 10',
    duration: 45,
    kind: 'final',
    focus: 'mixed',
    semester: 1,
    province: 'Thanh Hóa',
    sourceOrganization: 'Trường THPT Hậu Lộc I',
    academicYear: '2025–2026',
    examOrigin: 'official_reference',
    scopeTopicIds: ['phy10-t1', 'phy10-t2'],
    totalPoints: 10,
    formCode: '107',
    blueprintId: 'phy10-blueprint-hau-loc-1-2025-ck1',
    assessmentVersion: '1.0.0',
    resultReleasePolicy: 'after_submit',
    sourceDocuments: [
      {
        id: 'page-1',
        label: 'Trang 1',
        path: 'exams/grade10/physics/phy10-hau-loc-1-2025-ck1/page-1.webp',
        kind: 'exam_page',
        pageNumber: 1
      },
      {
        id: 'page-2',
        label: 'Trang 2',
        path: 'exams/grade10/physics/phy10-hau-loc-1-2025-ck1/page-2.webp',
        kind: 'exam_page',
        pageNumber: 2
      }
    ],
    instructions: [
      'Thời gian làm bài: 45 phút (không kể thời gian phát đề) — Mã đề gốc 107.',
      'Phần I (4,5 điểm): 18 câu trắc nghiệm nhiều lựa chọn (0,25 điểm/câu).',
      'Phần II (4,0 điểm): 4 câu Đúng/Sai (mỗi câu 4 ý a, b, c, d; chọn Đúng/Sai độc lập từng ý).',
      'Phần III (1,5 điểm): 6 câu trả lời ngắn (0,25 điểm/câu; nhập kết quả số theo đúng yêu cầu làm tròn và đơn vị của đề).'
    ],
    questionIds: [
      'phy10-hl1-2025-q01',
      'phy10-hl1-2025-q02',
      'phy10-hl1-2025-q03',
      'phy10-hl1-2025-q04',
      'phy10-hl1-2025-q05',
      'phy10-hl1-2025-q06',
      'phy10-hl1-2025-q07',
      'phy10-hl1-2025-q08',
      'phy10-hl1-2025-q09',
      'phy10-hl1-2025-q10',
      'phy10-hl1-2025-q11',
      'phy10-hl1-2025-q12',
      'phy10-hl1-2025-q13',
      'phy10-hl1-2025-q14',
      'phy10-hl1-2025-q15',
      'phy10-hl1-2025-q16',
      'phy10-hl1-2025-q17',
      'phy10-hl1-2025-q18',
      'phy10-hl1-2025-q19',
      'phy10-hl1-2025-q20',
      'phy10-hl1-2025-q21',
      'phy10-hl1-2025-q22',
      'phy10-hl1-2025-q23',
      'phy10-hl1-2025-q24',
      'phy10-hl1-2025-q25',
      'phy10-hl1-2025-q26',
      'phy10-hl1-2025-q27',
      'phy10-hl1-2025-q28'
    ],
    createdAt: '2026-12-16T00:00:00.000Z'
  }
];
