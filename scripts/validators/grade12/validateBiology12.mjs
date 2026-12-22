import path from 'node:path';
import { validateCourseDataV4 } from '../lib/courseDataV4Validator.mjs';

console.log('🔍 Kiểm tra Course Data Schema V4 cho Sinh học 12...');

const result = await validateCourseDataV4({
  courseDirectory: path.join(process.cwd(), 'src', 'data', 'grade12', 'biology'),
  courseId: 'grade12:biology',
  expectedLessonCount: 24,
  expectedCurriculumModuleCount: 8,
  expectedOfficialRequirementCount: 24,
  expectedOutcomeCount: 24,
  expectedQuestionTypeCount: 24,
  expectedPracticeTargetCount: 384,
  expectedTheoryLessonCount: 24,
  expectedTheoryQuestionTypeCount: 24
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

console.log(`✅ Trọn bộ 8 Chương Sinh học 12 (Học kỳ I & II) hợp lệ; còn ${result.warnings.length} cảnh báo.`);
