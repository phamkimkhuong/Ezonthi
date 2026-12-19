import type { CourseLesson } from '@/data/schema';

const lesson = (
  lessonNumber: number,
  moduleNumber: number,
  title: string,
  kind: CourseLesson['kind'] = 'content'
): CourseLesson => ({
  id: `phy12-kntt-l${lessonNumber}`,
  courseId: 'grade12:physics',
  moduleId: `phy12-m${moduleNumber}`,
  chapterNumber: moduleNumber,
  lessonNumber,
  title,
  kind,
  orderIndex: lessonNumber,
  sourceIds: ['phy12-source-kntt-textbook'],
  reviewStatus: 'source_checked'
});

export const g12PhysicsTextbookLessons: CourseLesson[] = [
  // Chương I: Vật lí nhiệt (Module 1)
  lesson(1, 1, 'Cấu trúc của chất. Sự chuyển thể'),
  lesson(2, 1, 'Nội năng. Định luật I của nhiệt động lực học'),
  lesson(3, 1, 'Nhiệt độ. Thang nhiệt độ – nhiệt kế'),
  lesson(4, 1, 'Nhiệt dung riêng'),
  lesson(5, 1, 'Nhiệt nóng chảy riêng'),
  lesson(6, 1, 'Nhiệt hóa hơi riêng'),

  // Chương II: Khí lí tưởng (Module 2)
  lesson(7, 2, 'Mô hình động học phân tử chất khí'),
  lesson(8, 2, 'Định luật Boyle'),
  lesson(9, 2, 'Định luật Charles'),
  lesson(10, 2, 'Phương trình trạng thái của khí lí tưởng'),
  lesson(11, 2, 'Áp suất khí theo mô hình động học phân tử. Động năng phân tử và nhiệt độ'),

  // Chương III: Từ trường (Module 3)
  lesson(12, 3, 'Từ trường'),
  lesson(13, 3, 'Lực từ tác dụng lên dây dẫn mang dòng điện. Cảm ứng từ'),
  lesson(14, 3, 'Từ thông. Hiện tượng cảm ứng điện từ'),
  lesson(15, 3, 'Máy phát điện xoay chiều'),
  lesson(16, 3, 'Ứng dụng hiện tượng cảm ứng điện từ'),
  lesson(17, 3, 'Điện từ trường. Mô hình sóng điện từ'),

  // Chương IV: Vật lí hạt nhân (Module 4)
  lesson(18, 4, 'Cấu trúc hạt nhân'),
  lesson(19, 4, 'Phản ứng hạt nhân và năng lượng liên kết'),
  lesson(20, 4, 'Hiện tượng phóng xạ'),
  lesson(21, 4, 'Công nghiệp hạt nhân')
];
