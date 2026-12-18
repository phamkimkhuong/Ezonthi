import path from 'node:path';
import { validateCourseDataV4 } from '../lib/courseDataV4Validator.mjs';

console.log('🔍 Kiểm tra Course Data Schema V4 cho Toán học 12...');

const result = await validateCourseDataV4({
  courseDirectory: path.join(process.cwd(), 'src', 'data', 'grade12', 'math'),
  courseId: 'grade12:math',
  expectedLessonCount: 19,
  expectedCurriculumModuleCount: 6,
  expectedOfficialRequirementCount: 19,
  expectedOutcomeCount: 19,
  expectedQuestionTypeCount: 19,
  expectedPracticeTargetCount: 304,
  expectedTheoryLessonCount: 19,
  expectedTheoryQuestionTypeCount: 19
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

console.log(`✅ Trọn bộ 6 chương Toán 12 (Học kỳ I & II) hợp lệ; còn ${result.warnings.length} cảnh báo.`);
