import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { pathToFileURL } from 'node:url';
import { createServer } from 'vite';
import { loadAllExternalExamPackages } from './lib/loadExternalExams.mjs';

const COMPETENCY_BY_SECTION_ID = {
  language: ['english_language_knowledge'],
  reading: ['english_reading'],
  listening: ['english_listening'],
  writing: ['english_writing'],
  speaking: ['english_speaking', 'english_interaction'],
};

function matchesBlueprintSection(question, section) {
  const expectedCompetencies = COMPETENCY_BY_SECTION_ID[section.id];
  if (expectedCompetencies && question.competency) {
    return expectedCompetencies.includes(question.competency);
  }
  return section.responseType === 'multiple_choice'
    ? question.responseType === 'single_choice'
    : question.responseType === section.responseType;
}

const LATEX_CONTROL_REGEX = /[\x00\x08\x09\x0A\x0C\x0D]/g;
const LATEX_MATH_REGEX = /\$\$(.*?)\$\$|\$([^$]+)\$/g;
const LATEX_OUTSIDE_MATH_REGEX = /(?:^|[^\\])\\(?:quad|qquad|text|frac|dfrac|vec|overrightarrow|sqrt|pm|Delta|times|cdot|approx|Rightarrow|Leftrightarrow)\b/;

function findBrokenLatexControlChars(value, contextPath, errors) {
  if (typeof value === 'string') {
    let match;
    LATEX_MATH_REGEX.lastIndex = 0;
    while ((match = LATEX_MATH_REGEX.exec(value)) !== null) {
      const expr = match[1] !== undefined ? match[1] : match[2];
      LATEX_CONTROL_REGEX.lastIndex = 0;
      if (LATEX_CONTROL_REGEX.test(expr)) {
        errors.push(`${contextPath}: phát hiện ký tự điều khiển lỗi escape trong công thức LaTeX ($...$).`);
        break;
      }
    }

    const withoutEscapedDollar = value.replace(/\\\$/g, '').replace(/\$\$[\s\S]*?\$\$/g, ' ');
    const singleDollars = withoutEscapedDollar.match(/\$/g);
    if (singleDollars && singleDollars.length % 2 !== 0) {
      errors.push(`${contextPath}: phát hiện dấu $ mở/đóng công thức LaTeX không khớp cặp.`);
    }

    const withoutMath = value.replace(/\$\$[\s\S]*?\$\$|\$[^$]*?\$|\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]/g, ' ');
    const leakedCmd = withoutMath.match(LATEX_OUTSIDE_MATH_REGEX);
    if (leakedCmd) {
      errors.push(`${contextPath}: phát hiện lệnh LaTeX (${leakedCmd[0].trim()}) nằm ngoài cặp dấu $...$.`);
    }
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) => findBrokenLatexControlChars(item, `${contextPath}[${index}]`, errors));
    return;
  }
  if (value && typeof value === 'object') {
    for (const [key, item] of Object.entries(value)) {
      if (['id', 'subjectId', 'topicId', 'questionTypeId', 'src', 'path', 'validatorType', 'responseType'].includes(key)) {
        continue;
      }
      findBrokenLatexControlChars(item, `${contextPath}.${key}`, errors);
    }
  }
}

export async function validateExternalExamPackages(rootDir = process.cwd()) {
  const records = loadAllExternalExamPackages(rootDir);
  const errors = [];
  const publicDir = path.join(rootDir, 'public');

  if (records.length === 0) {
    return { recordCount: 0, questionCount: 0, diagramCount: 0, errors };
  }

  const server = await createServer({
    root: rootDir,
    appType: 'custom',
    logLevel: 'error',
    server: { middlewareMode: true, hmr: false },
  });

  let totalQuestions = 0;
  let totalDiagrams = 0;

  try {
    const [{ loadSubjectData }, validator] = await Promise.all([
      server.ssrLoadModule('/src/data/index.ts'),
      server.ssrLoadModule('/src/utils/answerValidator.ts'),
    ]);

    const subjectCache = new Map();
    const globalExamIds = new Set();
    const globalBlueprintIds = new Set();
    const globalQuestionIds = new Set();
    const globalSolutionIds = new Set();

    for (const record of records) {
      const { grade, subject, examDirRel, examDirAbs, pkg } = record;
      const cohortKey = `${grade}:${subject}`;

      if (!subjectCache.has(cohortKey)) {
        const subjectData = await loadSubjectData(grade, subject);
        subjectCache.set(cohortKey, {
          topicIds: new Set(subjectData.topics.map(t => t.id)),
          questionTypeIds: new Set(subjectData.questionTypes.map(qt => qt.id)),
          questionTypeById: new Map(subjectData.questionTypes.map(qt => [qt.id, qt])),
          bundledExamIds: new Set(subjectData.mockExams.map(e => e.id)),
          bundledQuestionIds: new Set(subjectData.questions.map(q => q.id)),
          bundledSolutionIds: new Set(subjectData.solutions.map(s => s.id)),
        });
      }

      const subjectRef = subjectCache.get(cohortKey);
      const prefix = `${grade}/${subject}/${record.examDirName}`;

      if (!pkg || pkg.schemaVersion !== '1.0.0') {
        errors.push(`${prefix}: schemaVersion phải là "1.0.0".`);
        continue;
      }

      const { exam, blueprint, questions, solutions } = pkg;
      if (!exam || typeof exam.id !== 'string' || !exam.id.trim()) {
        errors.push(`${prefix}: thiếu exam hoặc exam.id.`);
        continue;
      }

      if (exam.id !== record.examDirName) {
        errors.push(`${prefix}: exam.id (${exam.id}) phải khớp tên thư mục (${record.examDirName}).`);
      }
      if (exam.subjectId !== subject) {
        errors.push(`${exam.id}: subjectId (${exam.subjectId}) không khớp thư mục (${subject}).`);
      }
      if (exam.dataSource !== 'r2') {
        errors.push(`${exam.id}: dataSource phải là "r2".`);
      }
      if (exam.externalDataPath !== `${examDirRel}/exam.json`) {
        errors.push(`${exam.id}: externalDataPath phải là "${examDirRel}/exam.json".`);
      }
      if (globalExamIds.has(exam.id) || subjectRef.bundledExamIds.has(exam.id)) {
        errors.push(`${exam.id}: trùng exam.id trong hệ thống.`);
      }
      globalExamIds.add(exam.id);

      if (exam.examOrigin === 'official_reference') {
        if (!exam.province?.trim() || !exam.sourceOrganization?.trim() || !exam.academicYear?.trim()) {
          errors.push(`${exam.id}: đề official_reference thiếu province, sourceOrganization hoặc academicYear.`);
        }
      }

      if (exam.sourceDocuments !== undefined) {
        if (!Array.isArray(exam.sourceDocuments)) {
          errors.push(`${exam.id}: sourceDocuments phải là mảng.`);
        } else {
          const seenDocPaths = new Set();
          for (const doc of exam.sourceDocuments) {
            if (!doc || typeof doc.label !== 'string' || !doc.label.trim() || typeof doc.path !== 'string' || !doc.path.trim()) {
              errors.push(`${exam.id}: phần tử sourceDocuments thiếu label hoặc path.`);
              continue;
            }
            if (doc.kind !== 'exam_page' && doc.kind !== 'answer_key') {
              errors.push(`${exam.id}: sourceDocuments.kind không hợp lệ (${doc.kind}).`);
            }
            if (seenDocPaths.has(doc.path)) {
              errors.push(`${exam.id}: trùng path sourceDocuments (${doc.path}).`);
            }
            seenDocPaths.add(doc.path);
          }
        }
      }

      if (blueprint) {
        if (!blueprint.id?.trim()) {
          errors.push(`${exam.id}: blueprint thiếu id.`);
        } else {
          if (globalBlueprintIds.has(blueprint.id)) {
            errors.push(`${exam.id}: trùng blueprint.id (${blueprint.id}).`);
          }
          globalBlueprintIds.add(blueprint.id);
          if (exam.blueprintId && exam.blueprintId !== blueprint.id) {
            errors.push(`${exam.id}: exam.blueprintId (${exam.blueprintId}) khác blueprint.id (${blueprint.id}).`);
          }
        }
      } else if (exam.examOrigin === 'official_reference' && exam.blueprintId) {
        errors.push(`${exam.id}: thiếu đối tượng blueprint trong exam.json.`);
      }

      if (!Array.isArray(questions) || questions.length === 0) {
        errors.push(`${exam.id}: thiếu danh sách questions.`);
        continue;
      }
      if (!Array.isArray(solutions)) {
        errors.push(`${exam.id}: thiếu danh sách solutions.`);
        continue;
      }

      const questionById = new Map();
      const solutionByQuestionId = new Map();
      const mediaIds = new Set();

      for (const s of solutions) {
        if (!s?.id?.trim() || !s?.questionId?.trim()) {
          errors.push(`${exam.id}: solution thiếu id hoặc questionId.`);
          continue;
        }
        if (globalSolutionIds.has(s.id) || subjectRef.bundledSolutionIds.has(s.id)) {
          errors.push(`${exam.id}: trùng solution.id (${s.id}).`);
        }
        globalSolutionIds.add(s.id);
        if (solutionByQuestionId.has(s.questionId)) {
          errors.push(`${exam.id}: có hơn 1 solution cho ${s.questionId}.`);
        }
        solutionByQuestionId.set(s.questionId, s);
        findBrokenLatexControlChars(s, `${exam.id}/${s.id}`, errors);
      }

      for (const q of questions) {
        totalQuestions++;
        if (!q?.id?.trim()) {
          errors.push(`${exam.id}: câu hỏi thiếu id.`);
          continue;
        }
        if (globalQuestionIds.has(q.id) || subjectRef.bundledQuestionIds.has(q.id)) {
          errors.push(`${exam.id}: trùng question.id (${q.id}).`);
        }
        globalQuestionIds.add(q.id);
        questionById.set(q.id, q);

        if (q.subjectId !== subject) {
          errors.push(`${q.id}: subjectId (${q.subjectId}) không khớp ${subject}.`);
        }
        if (!subjectRef.topicIds.has(q.topicId)) {
          errors.push(`${q.id}: topicId không tồn tại (${q.topicId}).`);
        }
        if (!subjectRef.questionTypeIds.has(q.questionTypeId)) {
          errors.push(`${q.id}: questionTypeId không tồn tại (${q.questionTypeId}).`);
        } else {
          const qt = subjectRef.questionTypeById.get(q.questionTypeId);
          if (qt && qt.topicId !== q.topicId) {
            errors.push(`${q.id}: topicId (${q.topicId}) lệch với questionType (${qt.topicId}).`);
          }
        }

        if (q.responseType === 'single_choice') {
          const minOptions = subject === 'english' ? 2 : 4;
          if (!Array.isArray(q.options) || q.options.length < minOptions || q.options.length > 4) {
            errors.push(`${q.id}: câu single_choice phải có ${minOptions === 4 ? 'đúng 4' : `${minOptions}–4`} phương án.`);
          } else {
            const validLetters = ['A', 'B', 'C', 'D'].slice(0, q.options.length);
            if (!validLetters.includes(String(q.correctAnswer).toUpperCase())) {
              errors.push(`${q.id}: correctAnswer của single_choice phải thuộc ${validLetters.join('/')}.`);
            }
          }
        }

        if (q.validatorType === 'number' || q.validatorType === 'multi-number') {
          const validInputs = q.answerSchema
            ? [q.correctFinalAnswer, ...(q.acceptedFinalAnswers ?? [])].filter(Boolean)
            : [q.correctAnswer, ...(q.acceptedAnswers ?? [])].filter(Boolean);
          if (!validInputs.length || !validInputs.some(ans => validator.validateAnswer(q, ans))) {
            errors.push(`${q.id}: đáp án số không tự vượt qua validator.validateAnswer.`);
          }
        }

        const sol = solutionByQuestionId.get(q.id);
        if (!sol) {
          errors.push(`${q.id}: thiếu lời giải tương ứng.`);
        } else {
          if (!Array.isArray(sol.detailedSteps) || sol.detailedSteps.length === 0) {
            errors.push(`${q.id}: lời giải cần ít nhất 1 bước giải.`);
          }
          if (q.responseType === 'single_choice' && !String(sol.finalAnswer ?? '').toUpperCase().startsWith(String(q.correctAnswer).toUpperCase())) {
            errors.push(`${q.id}: finalAnswer (${sol.finalAnswer}) không khớp đáp án ${q.correctAnswer}.`);
          }
          if (q.responseType === 'constructed_response' && q.validatorType === 'manual') {
            const rubricSum = (sol.rubric ?? []).reduce((sum, item) => sum + (item.points ?? 0), 0);
            if (!sol.rubric?.length || Math.abs(rubricSum - (q.points ?? 0)) > 1e-6) {
              errors.push(`${q.id}: câu tự luận cần rubric có tổng điểm (${rubricSum}) bằng điểm câu (${q.points}).`);
            }
          }
        }

        const mediaItems = [
          ...(Array.isArray(q.stimulus?.media) ? q.stimulus.media : []),
          ...(Array.isArray(q.media) ? q.media : []),
        ];
        for (const media of mediaItems) {
          totalDiagrams++;
          if (!media?.id?.trim()) errors.push(`${q.id}: media thiếu id.`);
          else if (mediaIds.has(media.id)) errors.push(`${q.id}: trùng media id (${media.id}) trong cùng đề.`);
          else mediaIds.add(media.id);

          if (!media?.alt?.trim()) errors.push(`${q.id}: media thiếu alt.`);
          if (!media?.src?.trim()) {
            errors.push(`${q.id}: media thiếu src.`);
          } else if (media.src.startsWith(`${examDirRel}/`)) {
            const relInside = media.src.slice(examDirRel.length + 1);
            const assetAbs = path.resolve(examDirAbs, relInside);
            if (!assetAbs.startsWith(`${examDirAbs}${path.sep}`) || !fs.existsSync(assetAbs)) {
              errors.push(`${q.id}: không tìm thấy tệp media nội bộ đề (${media.src}).`);
            }
          } else if (media.src.startsWith('/')) {
            const assetAbs = path.resolve(publicDir, media.src.slice(1));
            if (!assetAbs.startsWith(`${publicDir}${path.sep}`) || !fs.existsSync(assetAbs)) {
              errors.push(`${q.id}: không tìm thấy media trong public (${media.src}).`);
            }
          } else if (!/^(https?:|data:)/i.test(media.src)) {
            errors.push(`${q.id}: đường dẫn media không thuộc thư mục đề ${examDirRel}/ (${media.src}).`);
          }
        }

        findBrokenLatexControlChars(q, `${exam.id}/${q.id}`, errors);
      }

      if (!Array.isArray(exam.questionIds) || exam.questionIds.length !== questions.length) {
        errors.push(`${exam.id}: độ dài questionIds (${exam.questionIds?.length ?? 0}) không khớp questions (${questions.length}).`);
      } else {
        if (new Set(exam.questionIds).size !== exam.questionIds.length) {
          errors.push(`${exam.id}: questionIds có phần tử trùng lặp.`);
        }
        for (const qId of exam.questionIds) {
          if (!questionById.has(qId)) {
            errors.push(`${exam.id}: questionIds tham chiếu tới câu không tồn tại (${qId}).`);
          }
        }
      }

      const calculatedPoints = questions.reduce((sum, q) => sum + (q.points ?? 1), 0);
      if (typeof exam.totalPoints === 'number' && Math.abs(calculatedPoints - exam.totalPoints) > 1e-6) {
        errors.push(`${exam.id}: tổng điểm câu (${calculatedPoints}) khác exam.totalPoints (${exam.totalPoints}).`);
      }

      if (blueprint) {
        if (typeof blueprint.totalPoints === 'number' && Math.abs(calculatedPoints - blueprint.totalPoints) > 1e-6) {
          errors.push(`${exam.id}: tổng điểm câu (${calculatedPoints}) khác blueprint.totalPoints (${blueprint.totalPoints}).`);
        }
        const assignedQuestionIds = new Set();
        for (const section of blueprint.sections ?? []) {
          const matched = questions.filter((q) => {
            if (assignedQuestionIds.has(q.id)) return false;
            if (!matchesBlueprintSection(q, section)) return false;
            assignedQuestionIds.add(q.id);
            return true;
          });
          const sectionPoints = matched.reduce((sum, q) => sum + (q.points ?? 1), 0);
          if (matched.length !== section.itemCount) {
            errors.push(`${exam.id}/${section.id}: cần ${section.itemCount} câu, hiện có ${matched.length}.`);
          }
          if (Math.abs(sectionPoints - (section.points ?? 0)) > 1e-6) {
            errors.push(`${exam.id}/${section.id}: cần ${section.points} điểm, hiện có ${sectionPoints}.`);
          }
        }
        if ((blueprint.sections?.length ?? 0) > 0 && assignedQuestionIds.size !== questions.length) {
          const unmatchedIds = questions.filter(q => !assignedQuestionIds.has(q.id)).map(q => q.id);
          errors.push(`${exam.id}: có ${unmatchedIds.length} câu chưa khớp section nào trong blueprint (${unmatchedIds.slice(0, 3).join(', ')}).`);
        }
      }
    }
  } finally {
    await server.close();
  }

  return {
    recordCount: records.length,
    questionCount: totalQuestions,
    diagramCount: totalDiagrams,
    errors,
  };
}

const isCli = process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;
if (isCli) {
  const result = await validateExternalExamPackages(process.cwd());
  if (result.errors.length > 0) {
    console.error(`\n❌ PHÁT HIỆN ${result.errors.length} LỖI Ở KHO ĐỀ THI R2 (content-sources/exams):`);
    for (const err of result.errors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }
  console.log(
    `✅ Đề thi R2 (content-sources/exams): ${result.recordCount} đề, ${result.questionCount} câu hỏi, ${result.diagramCount} hình vẽ hợp lệ 100%.`
  );
}
