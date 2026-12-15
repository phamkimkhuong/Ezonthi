/**
 * UPLOAD EXAM IMAGES TO CLOUDFLARE R2 (ZERO-DEPENDENCY AWS SIGV4)
 *
 * Đọc tệp ảnh trong `dist-exams-r2/` (giữ nguyên cấu trúc đường dẫn con làm Object Key)
 * và đẩy lên Cloudflare R2 qua S3-compatible API bằng `node:crypto` + `fetch`.
 *
 * Biến môi trường cần có (nạp từ `.env.local`, `.env`, hoặc shell):
 *   R2_ACCOUNT_ID=...
 *   R2_ACCESS_KEY_ID=...
 *   R2_SECRET_ACCESS_KEY=...
 *   R2_BUCKET=...
 *   (Tùy chọn) R2_ENDPOINT=https://<account-id>.r2.cloudflarestorage.com
 *
 * Ví dụ:
 *   npm run upload:r2-exams -- --dry-run
 *   npm run upload:r2-exams -- --prefix=exams/grade10/chemistry/chem10-bac-ninh-2025-ck1
 */

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const CONTENT_TYPE_BY_EXT = {
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.json': 'application/json; charset=utf-8',
};

function loadEnvFileIfPresent(filePath) {
  if (!fs.existsSync(filePath)) return;
  const lines = fs.readFileSync(filePath, 'utf8').split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIndex = line.indexOf('=');
    if (eqIndex <= 0) continue;
    const key = line.slice(0, eqIndex).trim();
    let value = line.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (process.env[key] === undefined) {
      process.env[key] = value;
    }
  }
}

function sha256Hex(data) {
  return crypto.createHash('sha256').update(data).digest('hex');
}

function hmacSha256(key, data) {
  return crypto.createHmac('sha256', key).update(data, 'utf8').digest();
}

function encodeRfc3986PathSegment(segment) {
  return encodeURIComponent(segment).replace(
    /[!'()*]/g,
    (ch) => `%${ch.charCodeAt(0).toString(16).toUpperCase()}`,
  );
}

function parseArgs(argv) {
  const options = {
    dir: 'dist-exams-r2',
    prefix: '',
    dryRun: false,
    help: false,
  };

  for (const arg of argv) {
    if (arg === '--help' || arg === '-h') {
      options.help = true;
    } else if (arg === '--dry-run') {
      options.dryRun = true;
    } else if (arg.startsWith('--dir=')) {
      options.dir = arg.slice('--dir='.length).trim() || 'dist-exams-r2';
    } else if (arg.startsWith('--prefix=')) {
      options.prefix = arg.slice('--prefix='.length).trim().replace(/^\/+|\/+$/g, '').replace(/\\/g, '/');
    }
  }
  return options;
}

function collectFilesRecursively(dirAbs) {
  const results = [];
  const entries = fs.readdirSync(dirAbs, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dirAbs, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFilesRecursively(fullPath));
    } else if (entry.isFile()) {
      results.push(fullPath);
    }
  }
  return results.sort((a, b) => a.localeCompare(b, 'en'));
}

async function putObjectSigV4({
  endpointUrl,
  bucket,
  objectKey,
  bodyBuffer,
  contentType,
  cacheControl,
  accessKeyId,
  secretAccessKey,
}) {
  const now = new Date();
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, '');
  const dateStamp = amzDate.slice(0, 8);
  const region = 'auto';
  const service = 's3';

  const parsedEndpoint = new URL(endpointUrl);
  const baseSegments = parsedEndpoint.pathname
    .split('/')
    .filter(Boolean)
    .map(encodeRfc3986PathSegment);
  const keySegments = objectKey.split('/').filter(Boolean).map(encodeRfc3986PathSegment);
  const canonicalUri = `/${[...baseSegments, encodeRfc3986PathSegment(bucket), ...keySegments].join('/')}`;
  const targetUrl = `${parsedEndpoint.origin}${canonicalUri}`;

  const payloadHash = sha256Hex(bodyBuffer);
  const headersToSign = {
    'cache-control': cacheControl,
    'content-type': contentType,
    host: parsedEndpoint.host,
    'x-amz-content-sha256': payloadHash,
    'x-amz-date': amzDate,
  };

  const sortedKeys = Object.keys(headersToSign).sort();
  const canonicalHeaders = sortedKeys.map((k) => `${k}:${headersToSign[k]}\n`).join('');
  const signedHeaders = sortedKeys.join(';');

  const canonicalRequest = [
    'PUT',
    canonicalUri,
    '',
    canonicalHeaders,
    signedHeaders,
    payloadHash,
  ].join('\n');

  const credentialScope = `${dateStamp}/${region}/${service}/aws4_request`;
  const stringToSign = [
    'AWS4-HMAC-SHA256',
    amzDate,
    credentialScope,
    sha256Hex(canonicalRequest),
  ].join('\n');

  const kDate = hmacSha256(`AWS4${secretAccessKey}`, dateStamp);
  const kRegion = hmacSha256(kDate, region);
  const kService = hmacSha256(kRegion, service);
  const kSigning = hmacSha256(kService, 'aws4_request');
  const signature = crypto
    .createHmac('sha256', kSigning)
    .update(stringToSign, 'utf8')
    .digest('hex');

  const authorization =
    `AWS4-HMAC-SHA256 Credential=${accessKeyId}/${credentialScope}, ` +
    `SignedHeaders=${signedHeaders}, Signature=${signature}`;

  const response = await fetch(targetUrl, {
    method: 'PUT',
    headers: {
      'Cache-Control': cacheControl,
      'Content-Type': contentType,
      'x-amz-content-sha256': payloadHash,
      'x-amz-date': amzDate,
      Authorization: authorization,
    },
    body: bodyBuffer,
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    throw new Error(`HTTP ${response.status} khi PUT ${objectKey}: ${errText.slice(0, 300)}`);
  }
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  if (options.help) {
    console.log(`
Sử dụng:
  npm run upload:r2-exams -- [--dry-run] [--prefix=exams/...] [--dir=dist-exams-r2]

Cần thiết lập 4 biến trong .env.local hoặc biến môi trường shell:
  R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET
`);
    process.exit(0);
  }

  // Nạp .env.local trước .env (chỉ ở phía CLI, không lộ ra frontend Vite)
  loadEnvFileIfPresent(path.resolve(process.cwd(), '.env.local'));
  loadEnvFileIfPresent(path.resolve(process.cwd(), '.env'));

  const rootDirAbs = path.resolve(process.cwd(), options.dir);
  if (!fs.existsSync(rootDirAbs) || !fs.statSync(rootDirAbs).isDirectory()) {
    console.error(`❌ Chưa có thư mục ảnh đầu ra: ${rootDirAbs}`);
    console.error('💡 Chạy script nén ảnh trước: npm run export:exam-images -- --help');
    process.exit(1);
  }

  const allFiles = collectFilesRecursively(rootDirAbs);
  const items = allFiles
    .map((fileAbs) => {
      const key = path.relative(rootDirAbs, fileAbs).split(path.sep).join('/');
      return { fileAbs, key };
    })
    .filter(({ key }) => !options.prefix || key.startsWith(`${options.prefix}/`) || key === options.prefix);

  if (items.length === 0) {
    console.error('❌ Không tìm thấy tệp nào khớp để upload.');
    process.exit(1);
  }

  console.log(`\n📦 Chuẩn bị ${options.dryRun ? '(DRY-RUN) ' : ''}${items.length} tệp từ ${options.dir}/:`);
  for (const item of items) {
    const kb = (fs.statSync(item.fileAbs).size / 1024).toFixed(1);
    console.log(`  - ${item.key} (${kb} KB)`);
  }

  if (options.dryRun) {
    console.log('\n✅ Dry-run hoàn tất (chưa gửi request lên Cloudflare R2).');
    process.exit(0);
  }

  const accountId = (process.env.R2_ACCOUNT_ID || '').trim();
  const accessKeyId = (process.env.R2_ACCESS_KEY_ID || '').trim();
  const secretAccessKey = (process.env.R2_SECRET_ACCESS_KEY || '').trim();
  const bucket = (process.env.R2_BUCKET || '').trim();
  const endpointUrl = (
    process.env.R2_ENDPOINT || (accountId ? `https://${accountId}.r2.cloudflarestorage.com` : '')
  ).trim();

  if (!endpointUrl || !accessKeyId || !secretAccessKey || !bucket) {
    console.error('\n❌ Chưa tìm thấy khóa S3 API của Cloudflare R2 trong .env.local / .env / môi trường:');
    console.error('   Cần đủ: R2_ACCOUNT_ID (hoặc R2_ENDPOINT), R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET.');
    console.error('   (Hiện tại repo mới chỉ lưu VITE_R2_PUBLIC_URL để frontend đọc ảnh công khai.)');
    console.error('💡 Bạn có thể thêm 4 khóa trên vào file .env.local rồi chạy lại lệnh này, hoặc kéo thả thư mục exams/ vào Cloudflare R2 Dashboard.');
    process.exit(1);
  }

  for (let i = 0; i < items.length; i += 1) {
    const { fileAbs, key } = items[i];
    const ext = path.extname(fileAbs).toLowerCase();
    const contentType = CONTENT_TYPE_BY_EXT[ext] || 'application/octet-stream';
    const cacheControl = ext === '.json' ? 'no-cache' : 'public, max-age=604800';
    const bodyBuffer = fs.readFileSync(fileAbs);

    await putObjectSigV4({
      endpointUrl,
      bucket,
      objectKey: key,
      bodyBuffer,
      contentType,
      cacheControl,
      accessKeyId,
      secretAccessKey,
    });
    console.log(`  ☁️  [${i + 1}/${items.length}] Đã upload: ${key}`);
  }

  console.log('\n🎉 Đẩy ảnh lên Cloudflare R2 thành công!');
}

main().catch((err) => {
  console.error('\n❌ Upload R2 thất bại:', err);
  process.exit(1);
});
