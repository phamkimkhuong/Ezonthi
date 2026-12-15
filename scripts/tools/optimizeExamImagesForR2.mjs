/**
 * OPTIMIZE EXAM IMAGES FOR CLOUDFLARE R2 (.WEBP)
 *
 * Nén ảnh đề thi gốc (.jpg/.jpeg/.png/.webp) sang .webp dung lượng nhẹ bằng Sharp
 * vào thư mục staging cục bộ (mặc định `dist-exams-r2/`, được gitignore) sẵn sàng đẩy lên R2.
 *
 * Ví dụ:
 *   npm run export:exam-images -- --prefix=exams/grade10/chemistry/chem10-bac-ninh-2025-ck1 page1.jpg page2.jpg
 *   npm run export:exam-images -- --prefix=exams/grade10/chemistry/chem10-bac-ninh-2025-ck1 --input-dir=./raw-scans
 */

import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import sharp from 'sharp';

const SUPPORTED_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp']);

function printUsage() {
  console.log(`
Sử dụng:
  node scripts/tools/optimizeExamImagesForR2.mjs --prefix=<r2-prefix> [tùy chọn] <file1> <file2> ...

Tùy chọn:
  --prefix=<path>       Thư mục đích trên R2 (bắt buộc), ví dụ: exams/grade10/chemistry/chem10-bac-ninh-2025-ck1
  --input-dir=<dir>     Đọc toàn bộ ảnh hợp lệ trong thư mục nguồn (sắp xếp tự nhiên theo tên)
  --out-root=<dir>      Thư mục gốc cục bộ (mặc định: dist-exams-r2)
  --name-prefix=<name>  Tiền tố tên file đầu ra (mặc định: page -> page-1.webp, page-2.webp...)
  --preserve-names      Giữ nguyên tên gốc thay vì đánh số page-1.webp, page-2.webp...
  --max-width=<px>      Chiều rộng tối đa (mặc định: 1280)
  --quality=<1-100>     Chất lượng WebP (mặc định: 84)
  --help                Hiện hướng dẫn này
`);
}

function parseArgs(argv) {
  const options = {
    prefix: '',
    inputDir: '',
    outRoot: 'dist-exams-r2',
    namePrefix: 'page',
    preserveNames: false,
    maxWidth: 1280,
    quality: 84,
    files: [],
    help: false,
  };

  for (const arg of argv) {
    if (arg === '--help' || arg === '-h') {
      options.help = true;
    } else if (arg === '--preserve-names') {
      options.preserveNames = true;
    } else if (arg.startsWith('--prefix=')) {
      options.prefix = arg.slice('--prefix='.length).trim();
    } else if (arg.startsWith('--input-dir=')) {
      options.inputDir = arg.slice('--input-dir='.length).trim();
    } else if (arg.startsWith('--out-root=')) {
      options.outRoot = arg.slice('--out-root='.length).trim() || 'dist-exams-r2';
    } else if (arg.startsWith('--name-prefix=')) {
      options.namePrefix = arg.slice('--name-prefix='.length).trim() || 'page';
    } else if (arg.startsWith('--max-width=')) {
      const parsed = Number.parseInt(arg.slice('--max-width='.length), 10);
      if (Number.isFinite(parsed) && parsed >= 320) options.maxWidth = parsed;
    } else if (arg.startsWith('--quality=')) {
      const parsed = Number.parseInt(arg.slice('--quality='.length), 10);
      if (Number.isFinite(parsed) && parsed >= 20 && parsed <= 100) options.quality = parsed;
    } else if (!arg.startsWith('--')) {
      options.files.push(arg);
    }
  }

  return options;
}

function formatKb(bytes) {
  return `${(bytes / 1024).toFixed(1)} KB`;
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  if (options.help) {
    printUsage();
    process.exit(0);
  }

  const cleanPrefix = options.prefix.replace(/^\/+|\/+$/g, '').replace(/\\/g, '/');
  if (!cleanPrefix || cleanPrefix.includes('..')) {
    console.error('❌ Thiếu hoặc sai định dạng --prefix=<r2-prefix> (ví dụ: exams/grade10/chemistry/chem10-bac-ninh-2025-ck1).');
    printUsage();
    process.exit(1);
  }

  const inputPaths = [];
  if (options.inputDir) {
    const resolvedDir = path.resolve(process.cwd(), options.inputDir);
    if (!fs.existsSync(resolvedDir) || !fs.statSync(resolvedDir).isDirectory()) {
      console.error(`❌ Không tìm thấy thư mục --input-dir: ${resolvedDir}`);
      process.exit(1);
    }
    const entries = fs
      .readdirSync(resolvedDir, { withFileTypes: true })
      .filter((entry) => entry.isFile() && SUPPORTED_EXTENSIONS.has(path.extname(entry.name).toLowerCase()))
      .map((entry) => path.join(resolvedDir, entry.name))
      .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
    inputPaths.push(...entries);
  }

  for (const fileArg of options.files) {
    const resolvedFile = path.resolve(process.cwd(), fileArg);
    if (!fs.existsSync(resolvedFile) || !fs.statSync(resolvedFile).isFile()) {
      console.error(`❌ Không tìm thấy file ảnh đầu vào: ${resolvedFile}`);
      process.exit(1);
    }
    const ext = path.extname(resolvedFile).toLowerCase();
    if (!SUPPORTED_EXTENSIONS.has(ext)) {
      console.error(`❌ Định dạng không hỗ trợ (${ext}): ${resolvedFile}`);
      process.exit(1);
    }
    inputPaths.push(resolvedFile);
  }

  if (inputPaths.length === 0) {
    console.error('❌ Chưa có file ảnh nào để chuyển đổi.');
    printUsage();
    process.exit(1);
  }

  const outRootAbs = path.resolve(process.cwd(), options.outRoot);
  const targetDirAbs = path.join(outRootAbs, ...cleanPrefix.split('/'));
  fs.mkdirSync(targetDirAbs, { recursive: true });

  console.log(`\n🖼️  Bắt đầu nén ${inputPaths.length} ảnh đề sang WebP (maxWidth=${options.maxWidth}px, quality=${options.quality})...`);
  console.log(`📁 Thư mục đầu ra cục bộ: ${path.relative(process.cwd(), targetDirAbs)}`);

  let totalInBytes = 0;
  let totalOutBytes = 0;
  const generatedDocs = [];

  for (let i = 0; i < inputPaths.length; i += 1) {
    const srcPath = inputPaths[i];
    const inStat = fs.statSync(srcPath);
    totalInBytes += inStat.size;

    const stem = options.preserveNames
      ? path.basename(srcPath, path.extname(srcPath)).replace(/[^a-zA-Z0-9._-]/g, '-')
      : `${options.namePrefix}-${i + 1}`;
    const outFileName = `${stem}.webp`;
    const outFileAbs = path.join(targetDirAbs, outFileName);
    const r2Key = `${cleanPrefix}/${outFileName}`;

    await sharp(srcPath)
      .rotate()
      .resize({
        width: options.maxWidth,
        fit: 'inside',
        withoutEnlargement: true,
      })
      .webp({
        quality: options.quality,
        effort: 5,
      })
      .toFile(outFileAbs);

    const outStat = fs.statSync(outFileAbs);
    const outMeta = await sharp(outFileAbs).metadata();
    totalOutBytes += outStat.size;
    const savedPct = inStat.size > 0 ? Math.round(((inStat.size - outStat.size) / inStat.size) * 100) : 0;

    console.log(
      `  ✅ [${i + 1}/${inputPaths.length}] ${path.basename(srcPath)} (${formatKb(inStat.size)}) -> ${outFileName} (${formatKb(outStat.size)}, ${outMeta.width}x${outMeta.height}, giảm ${savedPct}%)`,
    );

    generatedDocs.push({
      id: `${stem}`,
      label: `Trang ${i + 1}`,
      path: r2Key,
      kind: 'exam_page',
      pageNumber: i + 1,
    });
  }

  console.log(`\n📊 Tổng dung lượng: ${formatKb(totalInBytes)} -> ${formatKb(totalOutBytes)}`);
  console.log('\n📋 Gợi ý cấu hình sourceDocuments trong MockExam:');
  console.log(JSON.stringify(generatedDocs, null, 2));
  console.log(`\n☁️  Bước tiếp theo: đẩy thư mục '${options.outRoot}/${cleanPrefix}' lên Cloudflare R2 (giữ nguyên key '${cleanPrefix}/...').`);
}

main().catch((err) => {
  console.error('❌ Lỗi khi nén ảnh đề:', err);
  process.exit(1);
});
