/**
 * EXPORT EXTERNAL EXAMS TO CLOUDFLARE R2 BUNDLES
 *
 * Biên dịch toàn bộ đề thi trong `content-sources/exams/<grade>/<subject>/<examId>/exam.json`
 * thành cấu trúc CDN sẵn sàng upload lên Cloudflare R2:
 *   - dist-exams-r2/exams/index.json
 *   - dist-exams-r2/exams/<grade>/<subject>/index.json (mục lục nhẹ + previewQuestionSummaries)
 *   - dist-exams-r2/exams/<grade>/<subject>/<examId>/exam.json (gói đề đầy đủ tải lười)
 *   - dist-exams-r2/exams/<grade>/<subject>/<examId>/diagrams/*.svg (giữ nguyên page-*.webp sẵn có)
 */

import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import {
  buildPreviewQuestionSummaries,
  loadAllExternalExamPackages,
} from '../validators/lib/loadExternalExams.mjs';
import { validateExternalExamPackages } from '../validators/validateExternalExams.mjs';

const root = process.cwd();
const outRoot = path.join(root, 'dist-exams-r2', 'exams');

async function main() {
  console.log('🚀 Kiểm định & đóng gói kho đề thi R2 từ content-sources/exams/...\n');
  const validation = await validateExternalExamPackages(root);
  if (validation.errors.length > 0) {
    console.error(`❌ Dừng xuất gói vì có ${validation.errors.length} lỗi dữ liệu:`);
    for (const err of validation.errors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }

  const records = loadAllExternalExamPackages(root);
  fs.mkdirSync(outRoot, { recursive: true });
  const nowIso = new Date().toISOString();

  const groupedByCourse = new Map();
  let exportedExamCount = 0;
  let copiedDiagramCount = 0;

  for (const record of records) {
    const { grade, subject, examDirAbs, pkg } = record;
    const exam = pkg.exam;
    const courseKey = `${grade}:${subject}`;

    const examOutDir = path.join(outRoot, grade, subject, exam.id);
    fs.mkdirSync(examOutDir, { recursive: true });

    // Ghi gói đề đầy đủ (minified JSON) để tải lười khi bấm làm bài
    const examPayload = {
      schemaVersion: '1.0.0',
      exam,
      ...(pkg.blueprint ? { blueprint: pkg.blueprint } : {}),
      questions: pkg.questions,
      solutions: pkg.solutions,
    };
    fs.writeFileSync(path.join(examOutDir, 'exam.json'), JSON.stringify(examPayload), 'utf8');
    exportedExamCount++;

    // Sao chép thư mục diagrams/*.svg (nếu có), không xóa page-*.webp đã nén sẵn
    const srcDiagramsDir = path.join(examDirAbs, 'diagrams');
    if (fs.existsSync(srcDiagramsDir) && fs.statSync(srcDiagramsDir).isDirectory()) {
      const destDiagramsDir = path.join(examOutDir, 'diagrams');
      fs.mkdirSync(destDiagramsDir, { recursive: true });
      for (const fileName of fs.readdirSync(srcDiagramsDir)) {
        const srcFile = path.join(srcDiagramsDir, fileName);
        if (fs.statSync(srcFile).isFile()) {
          fs.copyFileSync(srcFile, path.join(destDiagramsDir, fileName));
          copiedDiagramCount++;
        }
      }
    }

    if (!groupedByCourse.has(courseKey)) {
      groupedByCourse.set(courseKey, { grade, subject, entries: [] });
    }
    groupedByCourse.get(courseKey).entries.push({
      exam: {
        ...exam,
        previewQuestionSummaries: buildPreviewQuestionSummaries(pkg.questions),
      },
      ...(pkg.blueprint ? { blueprint: pkg.blueprint } : {}),
    });
  }

  const globalCourses = {};
  for (const [courseKey, group] of groupedByCourse.entries()) {
    const { grade, subject, entries } = group;
    entries.sort((a, b) => (a.exam.seriesOrder ?? 9999) - (b.exam.seriesOrder ?? 9999) || a.exam.id.localeCompare(b.exam.id, 'en'));

    const courseIndex = {
      schemaVersion: '1.0.0',
      updatedAt: nowIso,
      grade,
      subject,
      exams: entries,
    };
    const courseOutDir = path.join(outRoot, grade, subject);
    fs.mkdirSync(courseOutDir, { recursive: true });
    fs.writeFileSync(path.join(courseOutDir, 'index.json'), JSON.stringify(courseIndex), 'utf8');

    const manifestPath = `exams/${grade}/${subject}/index.json`;
    globalCourses[courseKey] = {
      path: manifestPath,
      examCount: entries.length,
      updatedAt: nowIso,
    };

    const kb = (Buffer.byteLength(JSON.stringify(courseIndex), 'utf8') / 1024).toFixed(1);
    console.log(`  📦 ${manifestPath}: ${entries.length} đề (${kb} KB)`);
  }

  const globalIndex = {
    schemaVersion: '1.0.0',
    updatedAt: nowIso,
    courses: globalCourses,
  };
  fs.writeFileSync(path.join(outRoot, 'index.json'), JSON.stringify(globalIndex), 'utf8');

  console.log(`\n✅ Đã xuất ${exportedExamCount} đề R2, ${copiedDiagramCount} hình vẽ SVG và ${Object.keys(globalCourses).length} mục lục môn vào dist-exams-r2/exams/.`);
}

main().catch((err) => {
  console.error('❌ Lỗi xuất đề thi R2:', err);
  process.exit(1);
});
