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
  let copiedPageCount = 0;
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
    const examJsonPath = path.join(examOutDir, 'exam.json');
    const examJsonStr = JSON.stringify(examPayload);
    if (!fs.existsSync(examJsonPath) || fs.readFileSync(examJsonPath, 'utf8') !== examJsonStr) {
      fs.writeFileSync(examJsonPath, examJsonStr, 'utf8');
    }
    exportedExamCount++;

    // Sao chép ảnh trang đề gốc page-*.webp (nếu có) từ content-sources sang dist-exams-r2
    for (const fileName of fs.readdirSync(examDirAbs)) {
      if (!/^page-\d+\.(?:webp|png|jpe?g)$/i.test(fileName)) continue;
      const srcPage = path.join(examDirAbs, fileName);
      if (!fs.statSync(srcPage).isFile()) continue;
      const destPage = path.join(examOutDir, fileName);
      if (!fs.existsSync(destPage) || !fs.readFileSync(srcPage).equals(fs.readFileSync(destPage))) {
        fs.copyFileSync(srcPage, destPage);
      }
      copiedPageCount++;
    }

    // Sao chép thư mục diagrams/* (nếu có), không xóa page-*.webp đã nén sẵn
    const srcDiagramsDir = path.join(examDirAbs, 'diagrams');
    if (fs.existsSync(srcDiagramsDir) && fs.statSync(srcDiagramsDir).isDirectory()) {
      const destDiagramsDir = path.join(examOutDir, 'diagrams');
      fs.mkdirSync(destDiagramsDir, { recursive: true });
      for (const fileName of fs.readdirSync(srcDiagramsDir)) {
        const srcFile = path.join(srcDiagramsDir, fileName);
        if (!fs.statSync(srcFile).isFile()) continue;
        const destFile = path.join(destDiagramsDir, fileName);
        if (!fs.existsSync(destFile) || !fs.readFileSync(srcFile).equals(fs.readFileSync(destFile))) {
          fs.copyFileSync(srcFile, destFile);
        }
        copiedDiagramCount++;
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

    const courseOutDir = path.join(outRoot, grade, subject);
    fs.mkdirSync(courseOutDir, { recursive: true });
    const courseIndexPath = path.join(courseOutDir, 'index.json');

    // Giữ nguyên updatedAt nếu danh sách đề không đổi để upload R2 bỏ qua tệp này
    let courseUpdatedAt = nowIso;
    let shouldWriteCourseIndex = true;
    const serializedEntries = JSON.stringify(entries);
    if (fs.existsSync(courseIndexPath)) {
      try {
        const prev = JSON.parse(fs.readFileSync(courseIndexPath, 'utf8'));
        if (prev?.schemaVersion === '1.0.0' && JSON.stringify(prev.exams) === serializedEntries && prev.updatedAt) {
          courseUpdatedAt = prev.updatedAt;
          shouldWriteCourseIndex = false;
        }
      } catch {
        // Ghi lại nếu tệp cũ hỏng JSON
      }
    }

    const courseIndex = {
      schemaVersion: '1.0.0',
      updatedAt: courseUpdatedAt,
      grade,
      subject,
      exams: entries,
    };
    const courseIndexJson = JSON.stringify(courseIndex);
    if (shouldWriteCourseIndex) {
      fs.writeFileSync(courseIndexPath, courseIndexJson, 'utf8');
    }

    const manifestPath = `exams/${grade}/${subject}/index.json`;
    globalCourses[courseKey] = {
      path: manifestPath,
      examCount: entries.length,
      updatedAt: courseUpdatedAt,
    };

    const kb = (Buffer.byteLength(courseIndexJson, 'utf8') / 1024).toFixed(1);
    console.log(`  📦 ${manifestPath}: ${entries.length} đề (${kb} KB)${shouldWriteCourseIndex ? ' [cập nhật]' : ''}`);
  }

  const sortedGlobalCourses = Object.fromEntries(
    Object.entries(globalCourses).sort(([a], [b]) => a.localeCompare(b, 'en'))
  );
  const globalIndexPath = path.join(outRoot, 'index.json');
  let globalUpdatedAt = nowIso;
  let shouldWriteGlobalIndex = true;
  if (fs.existsSync(globalIndexPath)) {
    try {
      const prev = JSON.parse(fs.readFileSync(globalIndexPath, 'utf8'));
      if (prev?.schemaVersion === '1.0.0' && JSON.stringify(prev.courses) === JSON.stringify(sortedGlobalCourses) && prev.updatedAt) {
        globalUpdatedAt = prev.updatedAt;
        shouldWriteGlobalIndex = false;
      }
    } catch {
      // Ghi lại nếu tệp cũ hỏng JSON
    }
  }
  const globalIndex = {
    schemaVersion: '1.0.0',
    updatedAt: globalUpdatedAt,
    courses: sortedGlobalCourses,
  };
  if (shouldWriteGlobalIndex) {
    fs.writeFileSync(globalIndexPath, JSON.stringify(globalIndex), 'utf8');
  }

  console.log(`\n✅ Đã xuất ${exportedExamCount} đề R2, ${copiedPageCount} ảnh trang đề, ${copiedDiagramCount} hình vẽ và ${Object.keys(sortedGlobalCourses).length} mục lục môn vào dist-exams-r2/exams/.`);
}

main().catch((err) => {
  console.error('❌ Lỗi xuất đề thi R2:', err);
  process.exit(1);
});
