import path from 'node:path';
import { validateCourseDataV4 } from '../lib/courseDataV4Validator.mjs';

console.log('🔍 Kiểm tra Course Data Schema V4 cho Hóa học 12...');

const result = await validateCourseDataV4({
  courseDirectory: path.join(process.cwd(), 'src', 'data', 'grade12', 'chemistry'),
  courseId: 'grade12:chemistry',
  expectedLessonCount: 22,
  expectedCurriculumModuleCount: 8,
  expectedOfficialRequirementCount: 22,
  expectedOutcomeCount: 22,
  expectedQuestionTypeCount: 22,
  expectedPracticeTargetCount: 352,
  expectedTheoryLessonCount: 22,
  expectedTheoryQuestionTypeCount: 22
});

console.log('📊 Thống kê:', result.stats);

for (const warning of result.warnings) {
  console.warn(`⚠️  ${warning}`);
}

if (result.errors.length > 0) {
  for (const error of result.errors) {
    console.error(`❌ ${error}`);
  }
  console.error(`Validation thất bại với ${result.errors.length} lỗi.`);
  process.exit(1);
}

console.log(`✅ Trọn bộ 8 chương Hóa học 12 (Học kỳ I & II) hợp lệ; còn ${result.warnings.length} cảnh báo.`);
