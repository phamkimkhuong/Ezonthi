import path from 'node:path';
import { validateCourseDataV4 } from '../lib/courseDataV4Validator.mjs';

console.log('🔍 Kiểm tra Course Data Schema V4 cho Vật lí 12...');

const result = await validateCourseDataV4({
  courseDirectory: path.join(process.cwd(), 'src', 'data', 'grade12', 'physics'),
  courseId: 'grade12:physics',
  expectedLessonCount: 21,
  expectedCurriculumModuleCount: 4,
  expectedOfficialRequirementCount: 21,
  expectedOutcomeCount: 21,
  expectedQuestionTypeCount: 21,
  expectedPracticeTargetCount: 336,
  expectedTheoryLessonCount: 21,
  expectedTheoryQuestionTypeCount: 21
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

console.log(`✅ Trọn bộ 4 chương Vật lí 12 (Học kỳ I & II) hợp lệ; còn ${result.warnings.length} cảnh báo.`);
