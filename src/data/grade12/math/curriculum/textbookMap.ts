import type { CourseLesson } from '@/data/schema';

const lesson = (
  lessonNumber: number,
  moduleNumber: number,
  title: string,
  kind: CourseLesson['kind'] = 'content'
): CourseLesson => ({
  id: `math12-kntt-l${lessonNumber}`,
  courseId: 'grade12:math',
  moduleId: `math12-m${moduleNumber}`,
  chapterNumber: moduleNumber,
  lessonNumber,
  title,
  kind,
  orderIndex: lessonNumber,
  sourceIds: [
    lessonNumber <= 10
      ? 'math12-source-kntt-textbook-1'
      : 'math12-source-kntt-textbook-2'
  ],
  reviewStatus: 'source_checked'
});

export const g12MathTextbookLessons: CourseLesson[] = [
  // Tập 1 - Chương I: Ứng dụng đạo hàm để khảo sát và vẽ đồ thị hàm số (Module 1)
  lesson(1, 1, 'Tính đơn điệu và cực trị của hàm số'),
  lesson(2, 1, 'Giá trị lớn nhất và giá trị nhỏ nhất của hàm số'),
  lesson(3, 1, 'Đường tiệm cận của đồ thị hàm số'),
  lesson(4, 1, 'Khảo sát sự biến thiên và vẽ đồ thị của hàm số'),
  lesson(5, 1, 'Ứng dụng đạo hàm để giải quyết một số vấn đề liên quan đến thực tiễn'),

  // Tập 1 - Chương II: Vectơ và hệ trục tọa độ trong không gian (Module 2)
  lesson(6, 2, 'Vectơ trong không gian'),
  lesson(7, 2, 'Hệ trục tọa độ trong không gian'),
  lesson(8, 2, 'Biểu thức tọa độ của các phép toán vectơ'),

  // Tập 1 - Chương III: Các số đặc trưng đo mức độ phân tán của mẫu số liệu ghép nhóm (Module 3)
  lesson(9, 3, 'Khoảng biến thiên và khoảng tứ phân vị'),
  lesson(10, 3, 'Phương sai và độ lệch chuẩn'),

  // Tập 2 - Chương IV: Nguyên hàm và tích phân (Module 4)
  lesson(11, 4, 'Nguyên hàm'),
  lesson(12, 4, 'Tích phân'),
  lesson(13, 4, 'Ứng dụng hình học của tích phân'),

  // Tập 2 - Chương V: Phương pháp tọa độ trong không gian (Module 5)
  lesson(14, 5, 'Phương trình mặt phẳng'),
  lesson(15, 5, 'Phương trình đường thẳng trong không gian'),
  lesson(16, 5, 'Công thức tính góc trong không gian'),
  lesson(17, 5, 'Phương trình mặt cầu'),

  // Tập 2 - Chương VI: Xác suất có điều kiện (Module 6)
  lesson(18, 6, 'Xác suất có điều kiện'),
  lesson(19, 6, 'Công thức xác suất toàn phần và công thức Bayes')
];
