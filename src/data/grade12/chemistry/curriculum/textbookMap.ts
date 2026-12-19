import type { CourseLesson } from '@/data/schema';

const lesson = (
  lessonNumber: number,
  moduleNumber: number,
  title: string,
  kind: CourseLesson['kind'] = 'content'
): CourseLesson => ({
  id: `chem12-kntt-l${lessonNumber}`,
  courseId: 'grade12:chemistry',
  moduleId: `chem12-m${moduleNumber}`,
  chapterNumber: moduleNumber,
  lessonNumber,
  title,
  kind,
  orderIndex: lessonNumber,
  sourceIds: ['chem12-source-kntt-textbook'],
  reviewStatus: 'source_checked'
});

export const g12ChemistryTextbookLessons: CourseLesson[] = [
  // Chương 1: Ester – Lipid
  lesson(1, 1, 'Ester – Lipid'),
  lesson(2, 1, 'Xà phòng và chất giặt rửa'),

  // Chương 2: Carbohydrate
  lesson(3, 2, 'Giới thiệu về carbohydrate. Glucose và fructose'),
  lesson(4, 2, 'Saccharose và maltose'),
  lesson(5, 2, 'Tinh bột và cellulose'),

  // Chương 3: Hợp chất chứa nitrogen
  lesson(6, 3, 'Amine'),
  lesson(7, 3, 'Amino acid và peptide'),
  lesson(8, 3, 'Protein và enzyme'),

  // Chương 4: Polymer
  lesson(9, 4, 'Đại cương về polymer'),
  lesson(10, 4, 'Vật liệu polymer'),

  // Chương 5: Pin điện và điện phân
  lesson(11, 5, 'Thế điện cực và nguồn điện hoá học'),
  lesson(12, 5, 'Điện phân'),

  // Chương 6: Đại cương về kim loại
  lesson(13, 6, 'Cấu tạo và liên kết trong tinh thể kim loại'),
  lesson(14, 6, 'Tính chất vật lí và tính chất hoá học của kim loại'),
  lesson(15, 6, 'Kim loại trong tự nhiên và phương pháp tách kim loại'),
  lesson(16, 6, 'Hợp kim'),
  lesson(17, 6, 'Sự ăn mòn kim loại'),

  // Chương 7: Nguyên tố nhóm IA và nhóm IIA
  lesson(18, 7, 'Nguyên tố nhóm IA'),
  lesson(19, 7, 'Nguyên tố nhóm IIA'),

  // Chương 8: Sơ lược về dãy kim loại chuyển tiếp thứ nhất và phức chất
  lesson(20, 8, 'Đại cương về kim loại chuyển tiếp dãy thứ nhất'),
  lesson(21, 8, 'Sơ lược về phức chất'),
  lesson(22, 8, 'Một số tính chất và ứng dụng của phức chất')
];
