import type { CourseLesson } from '@/data/schema';

const lesson = (
  lessonNumber: number,
  moduleNumber: number,
  title: string,
  kind: CourseLesson['kind'] = 'content'
): CourseLesson => ({
  id: `bio12-kntt-l${lessonNumber}`,
  courseId: 'grade12:biology',
  moduleId: `bio12-m${moduleNumber}`,
  chapterNumber: moduleNumber,
  lessonNumber,
  title,
  kind,
  orderIndex: lessonNumber,
  sourceIds: ['bio12-source-kntt-textbook'],
  reviewStatus: 'source_checked'
});

export const g12BiologyTextbookLessons: CourseLesson[] = [
  // Chương I: Di truyền phân tử
  lesson(1, 1, 'Bài 1 – DNA và cơ chế tái bản DNA'),
  lesson(2, 1, 'Bài 2 – Gene, quá trình truyền đạt thông tin di truyền và hệ gene'),
  lesson(3, 1, 'Bài 3 – Điều hoà biểu hiện gene'),
  lesson(4, 1, 'Bài 4 – Đột biến gene'),
  lesson(5, 1, 'Bài 5 – Công nghệ di truyền'),

  // Chương II: Di truyền nhiễm sắc thể
  lesson(6, 2, 'Bài 7 – Cấu trúc và chức năng của nhiễm sắc thể'),
  lesson(7, 2, 'Bài 8 – Học thuyết di truyền của Mendel'),
  lesson(8, 2, 'Bài 9 – Mở rộng học thuyết Mendel'),
  lesson(9, 2, 'Bài 10 – Di truyền giới tính và di truyền liên kết với giới tính'),
  lesson(10, 2, 'Bài 11 – Liên kết gene và hoán vị gene'),
  lesson(11, 2, 'Bài 12 & 13 – Đột biến nhiễm sắc thể và di truyền y học người'),

  // Chương III: Mở rộng học thuyết di truyền NST
  lesson(12, 3, 'Bài 15 – Di truyền gene ngoài nhân'),
  lesson(13, 3, 'Bài 16 – Tương tác giữa kiểu gene với môi trường và thành tựu chọn giống'),

  // Chương IV: Di truyền quần thể
  lesson(14, 4, 'Bài 18 – Di truyền quần thể'),

  // Chương V: Bằng chứng và các học thuyết tiến hóa
  lesson(15, 5, 'Bài 19 – Các bằng chứng tiến hoá'),
  lesson(16, 5, 'Bài 20 – Quan niệm của Darwin về chọn lọc tự nhiên và hình thành loài'),
  lesson(17, 5, 'Bài 21 & 22 – Học thuyết tiến hoá tổng hợp hiện đại và tiến hoá lớn'),

  // Chương VI: Môi trường và sinh thái học quần thể
  lesson(18, 6, 'Bài 23 – Môi trường và các nhân tố sinh thái'),
  lesson(19, 6, 'Bài 24 – Sinh thái học quần thể'),

  // Chương VII: Sinh thái học quần xã
  lesson(20, 7, 'Bài 26 – Quần xã sinh vật'),
  lesson(21, 7, 'Bài 28 & 29 – Hệ sinh thái, trao đổi vật chất và chuyển hoá năng lượng'),
  lesson(22, 7, 'Bài 30 & 31 – Diễn thế sinh thái, sinh quyển và chu trình sinh – địa – hoá'),

  // Chương VIII: Sinh thái học phục hồi, bảo tồn và phát triển bền vững
  lesson(23, 8, 'Bài 33 – Sinh thái học phục hồi và bảo tồn đa dạng sinh vật'),
  lesson(24, 8, 'Bài 34 – Phát triển bền vững')
];
