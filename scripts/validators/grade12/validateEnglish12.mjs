import path from 'node:path';
import { validateCourseDataV4 } from '../lib/courseDataV4Validator.mjs';

console.log('🔍 Kiểm tra Course Data Schema V4 cho Tiếng Anh 12...');

const result = await validateCourseDataV4({
  courseDirectory: path.join(process.cwd(), 'src', 'data', 'grade12', 'english'),
  courseId: 'grade12:english',
  expectedLessonCount: 30,
  expectedCurriculumModuleCount: 10,
  expectedOfficialRequirementCount: 30,
  expectedOutcomeCount: 30,
  expectedQuestionTypeCount: 30,
  expectedPracticeTargetCount: 480,
  expectedTheoryLessonCount: 30,
  expectedTheoryQuestionTypeCount: 30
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

console.log(`✅ Trọn bộ 10 Unit Tiếng Anh 12 (Học kỳ I & II) hợp lệ; còn ${result.warnings.length} cảnh báo.`);
