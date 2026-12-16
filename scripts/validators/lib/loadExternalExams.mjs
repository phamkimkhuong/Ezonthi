import fs from 'node:fs';
import path from 'node:path';

export const EXTERNAL_EXAMS_DIR_NAME = 'content-sources/exams';

/**
 * Suy ra `responseType` chuẩn nếu câu hỏi dữ liệu cũ chưa khai báo tường minh.
 */
export function deriveResponseType(question) {
  if (question?.responseType) return question.responseType;
  if (Array.isArray(question?.options) && question.options.length > 0) return 'single_choice';
  if (question?.answerSchema?.type === 'true-false-cluster') return 'true_false_cluster';
  return 'short_answer';
}

/**
 * Tạo danh sách metadata rút gọn của các câu hỏi để gắn vào `index.json` của môn học.
 * Tuyệt đối không đưa nội dung đề, phương án hay đáp án vào mục lục.
 */
export function buildPreviewQuestionSummaries(questions) {
  return (questions ?? []).map((q) => {
    const item = {
      id: q.id,
      topicId: q.topicId,
      questionTypeId: q.questionTypeId,
      responseType: deriveResponseType(q),
      difficulty: q.difficulty ?? 'medium',
    };
    if (q.cognitiveLevel !== undefined) item.cognitiveLevel = q.cognitiveLevel;
    if (typeof q.points === 'number') item.points = q.points;
    if (q.competency !== undefined) item.competency = q.competency;
    return item;
  });
}

/**
 * Đọc toàn bộ gói đề thi JSON trong `content-sources/exams/<grade>/<subject>/<examId>/exam.json`.
 */
export function loadAllExternalExamPackages(rootDir = process.cwd()) {
  const examsRoot = path.join(rootDir, EXTERNAL_EXAMS_DIR_NAME);
  if (!fs.existsSync(examsRoot)) return [];

  const records = [];
  const grades = fs.readdirSync(examsRoot, { withFileTypes: true })
    .filter((ent) => ent.isDirectory())
    .map((ent) => ent.name)
    .sort((a, b) => a.localeCompare(b, 'en'));

  for (const grade of grades) {
    const gradeDir = path.join(examsRoot, grade);
    const subjects = fs.readdirSync(gradeDir, { withFileTypes: true })
      .filter((ent) => ent.isDirectory())
      .map((ent) => ent.name)
      .sort((a, b) => a.localeCompare(b, 'en'));

    for (const subject of subjects) {
      const subjectDir = path.join(gradeDir, subject);
      const examDirs = fs.readdirSync(subjectDir, { withFileTypes: true })
        .filter((ent) => ent.isDirectory())
        .map((ent) => ent.name)
        .sort((a, b) => a.localeCompare(b, 'en'));

      for (const examDirName of examDirs) {
        const examDirAbs = path.join(subjectDir, examDirName);
        const jsonPath = path.join(examDirAbs, 'exam.json');
        if (!fs.existsSync(jsonPath)) continue;

        const raw = fs.readFileSync(jsonPath, 'utf8');
        const pkg = JSON.parse(raw);
        records.push({
          grade,
          subject,
          examDirName,
          examDirRel: `exams/${grade}/${subject}/${examDirName}`,
          examDirAbs,
          jsonPath,
          pkg,
        });
      }
    }
  }

  return records;
}
