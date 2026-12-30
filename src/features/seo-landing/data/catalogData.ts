import type { GradeCode, SubjectCode } from '@/types';

export interface GradeSubjectMeta {
  id: string;
  code: SubjectCode;
  name: string;
  slug: string;
  href: string;
  examHref?: string;
  roadmapHref: string;
  sgkBadge: string;
  curriculumDepth: string;
  realExamCount: number;
  realQuestionCount: number;
  badge: string;
  description: string;
  colorClass: string;
}

export interface GradeCatalogEntry {
  id: string;
  grade: GradeCode;
  shortLabel: string;
  label: string;
  badge: string;
  hubHref: string;
  examCatalogHref?: string;
  defaultSubject: SubjectCode;
  totalRealExams: number;
  totalRealQuestions: number;
  summary: string;
  subjects: GradeSubjectMeta[];
}

/** Số liệu thật kiểm chứng trực tiếp từ registry & validate:exams (12/2026). */
export const REAL_PLATFORM_STATS = {
  totalOfficialExams: 233,
  totalOfficialQuestions: 6198,
  totalDiagrams: 718,
  totalQuestionTypes: 658,
  grade10Exams: 90,
  grade10Questions: 2219,
  grade11Exams: 77,
  grade11Questions: 1980,
  grade12Exams: 66,
  grade12Questions: 1999,
} as const;

export const GRADE_CATALOG: GradeCatalogEntry[] = [
  {
    id: 'grade-12',
    grade: 'grade12',
    shortLabel: 'Lớp 12',
    label: 'Lớp 12 – TN THPT',
    badge: '66 đề thật',
    hubHref: '/lop-12/',
    examCatalogHref: '/de-thi-that-lop-12/',
    defaultSubject: 'math',
    totalRealExams: 66,
    totalRealQuestions: 1999,
    summary: '5 môn chuẩn GDPT 2018 (36 chương/Units, 116 dạng bài, 1.856 câu luyện tập) và 66 đề thi thật TN THPT.',
    subjects: [
      {
        id: 'math-12',
        code: 'math',
        name: 'Toán học 12',
        slug: 'toan',
        href: '/lop-12/toan/',
        roadmapHref: '/app/grade12/math/roadmap/',
        examHref: '/app/grade12/math/exam/',
        badge: '7 đề thi thật',
        sgkBadge: 'Kết Nối Tri Thức GDPT 2018',
        curriculumDepth: '6 Chương · 19 Dạng bài · 304 câu luyện',
        realExamCount: 7,
        realQuestionCount: 154,
        description: 'Ứng dụng đạo hàm, vectơ & Oxyz, nguyên hàm – tích phân và xác suất có điều kiện.',
        colorClass: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20',
      },
      {
        id: 'physics-12',
        code: 'physics',
        name: 'Vật lí 12',
        slug: 'vat-ly',
        href: '/lop-12/vat-ly/',
        roadmapHref: '/app/grade12/physics/roadmap/',
        examHref: '/app/grade12/physics/exam/',
        badge: '17 đề thi thật',
        sgkBadge: 'Kết Nối Tri Thức GDPT 2018',
        curriculumDepth: '4 Chương · 21 Dạng bài · 336 câu luyện',
        realExamCount: 17,
        realQuestionCount: 454,
        description: 'Vật lí nhiệt, khí lí tưởng, từ trường, cảm ứng điện từ và vật lí hạt nhân.',
        colorClass: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20',
      },
      {
        id: 'chemistry-12',
        code: 'chemistry',
        name: 'Hóa học 12',
        slug: 'hoa-hoc',
        href: '/lop-12/hoa-hoc/',
        roadmapHref: '/app/grade12/chemistry/roadmap/',
        examHref: '/app/grade12/chemistry/exam/',
        badge: '19 đề thi thật',
        sgkBadge: 'Kết Nối Tri Thức GDPT 2018',
        curriculumDepth: '8 Chương · 22 Dạng bài · 352 câu luyện',
        realExamCount: 19,
        realQuestionCount: 517,
        description: 'Ester – lipid, carbohydrate, amine, polymer, điện hóa và kim loại chuyển tiếp.',
        colorClass: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
      },
      {
        id: 'english-12',
        code: 'english',
        name: 'Tiếng Anh 12',
        slug: 'tieng-anh',
        href: '/lop-12/tieng-anh/',
        roadmapHref: '/app/grade12/english/roadmap/',
        examHref: '/app/grade12/english/exam/',
        badge: '19 đề thi thật',
        sgkBadge: 'Global Success GDPT 2018',
        curriculumDepth: '10 Units · 30 Dạng bài · 480 câu luyện',
        realExamCount: 19,
        realQuestionCount: 762,
        description: 'Từ vựng, ngữ pháp Units 1–10, đọc điền và đọc hiểu chuẩn cấu trúc TN THPT 2026.',
        colorClass: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
      },
      {
        id: 'biology-12',
        code: 'biology',
        name: 'Sinh học 12',
        slug: 'sinh-hoc',
        href: '/lop-12/sinh-hoc/',
        roadmapHref: '/app/grade12/biology/roadmap/',
        examHref: '/app/grade12/biology/exam/',
        badge: '4 đề thi thật',
        sgkBadge: 'Kết Nối Tri Thức GDPT 2018',
        curriculumDepth: '8 Chương · 24 Dạng bài · 384 câu luyện',
        realExamCount: 4,
        realQuestionCount: 112,
        description: 'Di truyền học phân tử, NST, tiến hóa, sinh thái học và phát triển bền vững.',
        colorClass: 'bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/20',
      },
    ],
  },
  {
    id: 'grade-11',
    grade: 'grade11',
    shortLabel: 'Lớp 11',
    label: 'Lớp 11 – GDPT 2018',
    badge: '77 đề thật',
    hubHref: '/lop-11/',
    examCatalogHref: '/de-thi-that-lop-11/',
    defaultSubject: 'math',
    totalRealExams: 77,
    totalRealQuestions: 1980,
    summary: '5 môn chuẩn GDPT 2018 (35 chương/Units, 265 dạng bài, 5.287 câu luyện tập) và 77 đề thi thật đủ 4 kỳ.',
    subjects: [
      {
        id: 'math-11',
        code: 'math',
        name: 'Toán học 11',
        slug: 'toan',
        href: '/lop-11/toan/',
        roadmapHref: '/app/grade11/math/roadmap/',
        examHref: '/app/grade11/math/exam/',
        badge: '14 đề thi thật',
        sgkBadge: 'Kết Nối Tri Thức GDPT 2018',
        curriculumDepth: '9 Chương · 33 Dạng bài · 2 GK1 + 5 CK1 + 2 GK2 + 5 CK2',
        realExamCount: 14,
        realQuestionCount: 299,
        description: 'Hàm số lượng giác, dãy số, giới hạn, mũ – logarit, đạo hàm và hình học không gian.',
        colorClass: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20',
      },
      {
        id: 'physics-11',
        code: 'physics',
        name: 'Vật lí 11',
        slug: 'vat-ly',
        href: '/lop-11/vat-ly/',
        roadmapHref: '/app/grade11/physics/roadmap/',
        examHref: '/app/grade11/physics/exam/',
        badge: '16 đề thi thật',
        sgkBadge: 'Kết Nối Tri Thức GDPT 2018',
        curriculumDepth: '4 Chương · 31 Dạng bài · 3 GK1 + 5 CK1 + 3 GK2 + 5 CK2',
        realExamCount: 16,
        realQuestionCount: 366,
        description: 'Dao động điều hòa, sóng cơ, sóng điện từ, điện trường và dòng điện không đổi.',
        colorClass: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20',
      },
      {
        id: 'chemistry-11',
        code: 'chemistry',
        name: 'Hóa học 11',
        slug: 'hoa-hoc',
        href: '/lop-11/hoa-hoc/',
        roadmapHref: '/app/grade11/chemistry/roadmap/',
        examHref: '/app/grade11/chemistry/exam/',
        badge: '16 đề thi thật',
        sgkBadge: 'Kết Nối Tri Thức GDPT 2018',
        curriculumDepth: '7 Chương · 89 Dạng bài · 3 GK1 + 5 CK1 + 3 GK2 + 5 CK2',
        realExamCount: 16,
        realQuestionCount: 375,
        description: 'Cân bằng hóa học, nitrogen – sulfur, đại cương hữu cơ, hydrocarbon và carbonyl.',
        colorClass: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
      },
      {
        id: 'english-11',
        code: 'english',
        name: 'Tiếng Anh 11',
        slug: 'tieng-anh',
        href: '/lop-11/tieng-anh/',
        roadmapHref: '/app/grade11/english/roadmap/',
        examHref: '/app/grade11/english/exam/',
        badge: '15 đề thi thật',
        sgkBadge: 'Global Success GDPT 2018',
        curriculumDepth: '10 Units · 60 Dạng bài · 3 GK1 + 7 CK1 + 2 GK2 + 3 CK2',
        realExamCount: 15,
        realQuestionCount: 572,
        description: 'Ngữ pháp, từ vựng Units 1–10, đọc hiểu, viết lại câu và bài nghe có Audio Script.',
        colorClass: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
      },
      {
        id: 'biology-11',
        code: 'biology',
        name: 'Sinh học 11',
        slug: 'sinh-hoc',
        href: '/lop-11/sinh-hoc/',
        roadmapHref: '/app/grade11/biology/roadmap/',
        examHref: '/app/grade11/biology/exam/',
        badge: '16 đề thi thật',
        sgkBadge: 'Kết Nối Tri Thức GDPT 2018',
        curriculumDepth: '5 Chương · 52 Dạng bài · 3 GK1 + 5 CK1 + 3 GK2 + 5 CK2',
        realExamCount: 16,
        realQuestionCount: 368,
        description: 'Trao đổi chất và năng lượng, cảm ứng, sinh trưởng, phát triển và sinh sản ở sinh vật.',
        colorClass: 'bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/20',
      },
    ],
  },
  {
    id: 'grade-10',
    grade: 'grade10',
    shortLabel: 'Lớp 10',
    label: 'Lớp 10 – GDPT 2018',
    badge: '90 đề thật',
    hubHref: '/lop-10/',
    examCatalogHref: '/de-thi-that-lop-12/?grade=grade10',
    defaultSubject: 'math',
    totalRealExams: 90,
    totalRealQuestions: 2219,
    summary: '6 môn học chuẩn GDPT 2018 kèm 90 đề thi thật (GK1, CK1, CK2) từ các Sở GD&ĐT và trường THPT toàn quốc.',
    subjects: [
      {
        id: 'math-10',
        code: 'math',
        name: 'Toán học 10',
        slug: 'toan',
        href: '/lop-10/toan/',
        roadmapHref: '/app/grade10/math/roadmap/',
        examHref: '/app/grade10/math/exam/',
        badge: '16 đề thi thật',
        sgkBadge: 'Kết Nối Tri Thức & Cánh Diều',
        curriculumDepth: '9 Chương · 10 CK1 + 6 CK2',
        realExamCount: 16,
        realQuestionCount: 344,
        description: 'Mệnh đề – tập hợp, bất phương trình bậc hai, hàm số, vectơ và thống kê xác suất.',
        colorClass: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20',
      },
      {
        id: 'physics-10',
        code: 'physics',
        name: 'Vật lí 10',
        slug: 'vat-ly',
        href: '/lop-10/vat-ly/',
        roadmapHref: '/app/grade10/physics/roadmap/',
        examHref: '/app/grade10/physics/exam/',
        badge: '21 đề thi thật',
        sgkBadge: 'Bám sát SGK mới 2018',
        curriculumDepth: '7 Module · 7 GK1 + 8 CK1 + 6 CK2',
        realExamCount: 21,
        realQuestionCount: 512,
        description: 'Động học, định luật Newton, công – công suất, động lượng, chuyển động tròn và biến dạng rắn.',
        colorClass: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20',
      },
      {
        id: 'chemistry-10',
        code: 'chemistry',
        name: 'Hóa học 10',
        slug: 'hoa-hoc',
        href: '/lop-10/hoa-hoc/',
        roadmapHref: '/app/grade10/chemistry/roadmap/',
        examHref: '/app/grade10/chemistry/exam/',
        badge: '17 đề thi thật',
        sgkBadge: 'Bám sát SGK mới 2018',
        curriculumDepth: '7 Chương · 2 GK1 + 9 CK1 + 6 CK2',
        realExamCount: 17,
        realQuestionCount: 408,
        description: 'Nguyên tử, bảng tuần hoàn, liên kết hóa học, oxi hóa – khử và năng lượng hóa học.',
        colorClass: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
      },
      {
        id: 'english-10',
        code: 'english',
        name: 'Tiếng Anh 10',
        slug: 'tieng-anh',
        href: '/lop-10/tieng-anh/',
        roadmapHref: '/app/grade10/english/roadmap/',
        examHref: '/app/grade10/english/exam/',
        badge: '15 đề thi thật',
        sgkBadge: 'Global Success & Friends',
        curriculumDepth: '10 Units · 6 CK1 + 9 CK2',
        realExamCount: 15,
        realQuestionCount: 463,
        description: 'Hệ thống ngữ pháp, từ vựng Units 1–10, đọc điền, đọc hiểu và viết lại câu.',
        colorClass: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
      },
      {
        id: 'biology-10',
        code: 'biology',
        name: 'Sinh học 10',
        slug: 'sinh-hoc',
        href: '/lop-10/sinh-hoc/',
        roadmapHref: '/app/grade10/biology/roadmap/',
        examHref: '/app/grade10/biology/exam/',
        badge: '15 đề thi thật',
        sgkBadge: 'Bám sát SGK mới 2018',
        curriculumDepth: '7 Phần · 9 CK1 + 6 CK2',
        realExamCount: 15,
        realQuestionCount: 358,
        description: 'Thành phần hóa học tế bào, cấu trúc tế bào, trao đổi chất, chu kỳ tế bào và vi sinh.',
        colorClass: 'bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/20',
      },
      {
        id: 'history-10',
        code: 'history',
        name: 'Lịch sử 10',
        slug: 'lich-su',
        href: '/lop-10/lich-su/',
        roadmapHref: '/app/grade10/history/roadmap/',
        examHref: '/app/grade10/history/exam/',
        badge: '6 đề thi thật',
        sgkBadge: 'Bám sát SGK mới 2018',
        curriculumDepth: '7 Chủ đề · 2 GK1 + 2 CK1 + 2 CK2',
        realExamCount: 6,
        realQuestionCount: 134,
        description: 'Lịch sử và sử học, các nền văn minh phương Đông, phương Tây và văn minh Đại Việt.',
        colorClass: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20',
      },
    ],
  },
  {
    id: 'grade-9',
    grade: 'grade9',
    shortLabel: 'Lớp 9',
    label: 'Ôn thi vào 10',
    badge: 'Toán & Anh',
    hubHref: '/on-thi-vao-10/',
    defaultSubject: 'math',
    totalRealExams: 0,
    totalRealQuestions: 0,
    summary: 'Lộ trình tuyển sinh lớp 10 bám sát dạng bài thường gặp môn Toán và Tiếng Anh.',
    subjects: [
      {
        id: 'math-9',
        code: 'math',
        name: 'Toán thi vào 10',
        slug: 'toan',
        href: '/on-thi-vao-10/toan/',
        roadmapHref: '/app/grade9/math/roadmap/',
        examHref: '/app/grade9/math/exam/',
        badge: 'Trọng tâm tuyển sinh',
        sgkBadge: 'Chuẩn ma trận đề Sở GD&ĐT',
        curriculumDepth: 'Đại số · Hàm số · Hình học · Thực tế',
        realExamCount: 0,
        realQuestionCount: 0,
        description: 'Đại số, phương trình, hàm số bậc nhất – bậc hai, bài toán thực tế và hình học phẳng.',
        colorClass: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20',
      },
      {
        id: 'english-9',
        code: 'english',
        name: 'Tiếng Anh thi vào 10',
        slug: 'tieng-anh',
        href: '/on-thi-vao-10/tieng-anh/',
        roadmapHref: '/app/grade9/english/roadmap/',
        examHref: '/app/grade9/english/exam/',
        badge: 'Ngữ pháp & Đọc hiểu',
        sgkBadge: 'Global Success & Friends Plus',
        curriculumDepth: 'Ngữ pháp · Từ vựng · Đọc · Viết gián tiếp',
        realExamCount: 0,
        realQuestionCount: 0,
        description: 'Ngữ pháp, từ vựng theo chủ đề, phát âm – trọng âm, đọc hiểu và biến đổi câu.',
        colorClass: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
      },
    ],
  },
];

export type LandingTemplateKind = 'home' | 'grade_hub' | 'exam_catalog' | 'subject_detail';

export interface ParsedLandingRoute {
  kind: LandingTemplateKind;
  grade?: GradeCode;
  subjectSlug?: string;
  gradeEntry?: GradeCatalogEntry;
  subjectMeta?: GradeSubjectMeta;
}

export function getGradeCatalogByCode(grade: GradeCode): GradeCatalogEntry | undefined {
  return GRADE_CATALOG.find(item => item.grade === grade);
}

export function parseLandingRoute(route: string): ParsedLandingRoute {
  if (route === '/') return { kind: 'home' };

  if (route === '/de-thi-that-lop-12/') {
    return { kind: 'exam_catalog', grade: 'grade12', gradeEntry: getGradeCatalogByCode('grade12') };
  }
  if (route === '/de-thi-that-lop-11/') {
    return { kind: 'exam_catalog', grade: 'grade11', gradeEntry: getGradeCatalogByCode('grade11') };
  }

  if (route === '/lop-12/' || route === '/luyen-thi-thpt-2026-2027/') {
    return { kind: 'grade_hub', grade: 'grade12', gradeEntry: getGradeCatalogByCode('grade12') };
  }
  if (route === '/lop-11/') {
    return { kind: 'grade_hub', grade: 'grade11', gradeEntry: getGradeCatalogByCode('grade11') };
  }
  if (route === '/lop-10/') {
    return { kind: 'grade_hub', grade: 'grade10', gradeEntry: getGradeCatalogByCode('grade10') };
  }
  if (route === '/on-thi-vao-10/') {
    return { kind: 'grade_hub', grade: 'grade9', gradeEntry: getGradeCatalogByCode('grade9') };
  }

  const subjectMatch = route.match(/^\/(lop-12|lop-11|lop-10|on-thi-vao-10)\/([^/]+)\/$/);
  if (subjectMatch) {
    const gradeMap: Record<string, GradeCode> = {
      'lop-12': 'grade12',
      'lop-11': 'grade11',
      'lop-10': 'grade10',
      'on-thi-vao-10': 'grade9',
    };
    const grade = gradeMap[subjectMatch[1]];
    const slug = subjectMatch[2];
    const gradeEntry = getGradeCatalogByCode(grade);
    const subjectMeta = gradeEntry?.subjects.find(s => s.slug === slug);
    if (gradeEntry && subjectMeta) {
      return { kind: 'subject_detail', grade, subjectSlug: slug, gradeEntry, subjectMeta };
    }
  }

  return { kind: 'home' };
}
