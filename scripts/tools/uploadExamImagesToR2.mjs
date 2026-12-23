/**
 * UPLOAD EXAM ASSETS TO CLOUDFLARE R2 (ZERO-DEPENDENCY AWS SIGV4, INCREMENTAL + PARALLEL)
 *
 * Đọc tệp trong `dist-exams-r2/` (giữ nguyên đường dẫn con làm Object Key),
 * so sánh MD5 nội bộ với ETag trên R2 qua `ListObjectsV2` (1 request / 1.000 tệp)
 * để CHỈ upload tệp mới hoặc đã thay đổi, đồng thời đẩy song song (mặc định 8 luồng).
 *
 * Biến môi trường cần có (nạp từ `.env.local`, `.env`, hoặc shell):
 *   R2_ACCOUNT_ID=...
 *   R2_ACCESS_KEY_ID=...
 *   R2_SECRET_ACCESS_KEY=...
 *   R2_BUCKET=...
 *   (Tùy chọn) R2_ENDPOINT=https://<account-id>.r2.cloudflarestorage.com
 *
 * Ví dụ:
 *   npm run upload:r2-exams -- --prefix=exams                 # Chỉ đẩy tệp mới/đổi (nhanh)
 *   npm run upload:r2-exams -- --prefix=exams --dry-run       # Xem trước danh sách cần đẩy
 *   npm run upload:r2-exams -- --prefix=exams --force         # Bắt buộc đẩy lại toàn bộ
 *   npm run upload:r2-exams -- --prefix=exams --concurrency=12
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

const EMPTY_PAYLOAD_HASH = 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855';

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

function md5Hex(data) {
  return crypto.createHash('md5').update(data).digest('hex');
}

function hmacSha256(key, data) {
  return crypto.createHmac('sha256', key).update(data, 'utf8').digest();
}

function encodeRfc3986(value) {
  return encodeURIComponent(value).replace(
    /[!'()*]/g,
    (ch) => `%${ch.charCodeAt(0).toString(16).toUpperCase()}`,
  );
}

function parseArgs(argv) {
  const options = {
    dir: 'dist-exams-r2',
    prefix: '',
    dryRun: false,
    force: false,
    concurrency: 8,
    help: false,
  };

  for (const arg of argv) {
    if (arg === '--help' || arg === '-h') {
      options.help = true;
    } else if (arg === '--dry-run') {
      options.dryRun = true;
    } else if (arg === '--force') {
      options.force = true;
    } else if (arg.startsWith('--dir=')) {
      options.dir = arg.slice('--dir='.length).trim() || 'dist-exams-r2';
    } else if (arg.startsWith('--prefix=')) {
      options.prefix = arg.slice('--prefix='.length).trim().replace(/^\/+|\/+$/g, '').replace(/\\/g, '/');
    } else if (arg.startsWith('--concurrency=')) {
      const parsed = Number.parseInt(arg.slice('--concurrency='.length), 10);
      if (Number.isFinite(parsed) && parsed >= 1 && parsed <= 32) {
        options.concurrency = parsed;
      }
    }
  }
  return options;
}

function collectFilesRecursively(dirAbs) {
  const results = [];
  const entries = fs.readdirSync(dirAbs, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name.startsWith('.')) continue;
    const fullPath = path.join(dirAbs, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFilesRecursively(fullPath));
    } else if (entry.isFile()) {
      results.push(fullPath);
    }
  }
  return results.sort((a, b) => a.localeCompare(b, 'en'));
}

function buildSigV4Request({
  method,
  endpointUrl,
  bucket,
  objectKey = '',
  queryParams = {},
  headers = {},
  payloadHash,
  accessKeyId,
  secretAccessKey,
}) {
  const now = new Date();
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, '');
  const dateStamp = amzDate.slice(0, 8);
  const region = 'auto';
  const service = 's3';

  const parsedEndpoint = new URL(endpointUrl);
  const baseSegments = parsedEndpoint.pathname.split('/').filter(Boolean).map(encodeRfc3986);
  const keySegments = objectKey ? objectKey.split('/').filter(Boolean).map(encodeRfc3986) : [];
  const canonicalUri = `/${[...baseSegments, encodeRfc3986(bucket), ...keySegments].join('/')}`;

  const canonicalQueryString = Object.entries(queryParams)
    .filter(([, v]) => v !== undefined && v !== null)
    .map(([k, v]) => [encodeRfc3986(k), encodeRfc3986(String(v))])
    .sort(([k1, v1], [k2, v2]) => (k1 === k2 ? v1.localeCompare(v2) : k1.localeCompare(k2)))
    .map(([k, v]) => `${k}=${v}`)
    .join('&');

  const targetUrl = `${parsedEndpoint.origin}${canonicalUri}${canonicalQueryString ? `?${canonicalQueryString}` : ''}`;

  const headersToSign = {
    host: parsedEndpoint.host,
    'x-amz-content-sha256': payloadHash,
    'x-amz-date': amzDate,
  };
  for (const [k, v] of Object.entries(headers)) {
    headersToSign[k.toLowerCase()] = String(v);
  }

  const sortedKeys = Object.keys(headersToSign).sort();
  const canonicalHeaders = sortedKeys.map((k) => `${k}:${headersToSign[k]}\n`).join('');
  const signedHeaders = sortedKeys.join(';');

  const canonicalRequest = [
    method,
    canonicalUri,
    canonicalQueryString,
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

  return {
    targetUrl,
    requestHeaders: {
      ...headers,
      'x-amz-content-sha256': payloadHash,
      'x-amz-date': amzDate,
      Authorization: authorization,
    },
  };
}

function decodeXmlEntities(str) {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'");
}

async function listRemoteObjects({ endpointUrl, bucket, prefix, accessKeyId, secretAccessKey }) {
  const remoteMap = new Map();
  let continuationToken = null;
  let pages = 0;

  do {
    const queryParams = {
      'list-type': '2',
      'max-keys': '1000',
      ...(prefix ? { prefix: prefix.endsWith('/') ? prefix : `${prefix}/` } : {}),
      ...(continuationToken ? { 'continuation-token': continuationToken } : {}),
    };

    const { targetUrl, requestHeaders } = buildSigV4Request({
      method: 'GET',
      endpointUrl,
      bucket,
      queryParams,
      payloadHash: EMPTY_PAYLOAD_HASH,
      accessKeyId,
      secretAccessKey,
    });

    const response = await fetch(targetUrl, { method: 'GET', headers: requestHeaders });
    if (!response.ok) {
      const errText = await response.text().catch(() => '');
      throw new Error(`HTTP ${response.status} khi ListObjectsV2: ${errText.slice(0, 300)}`);
    }

    const xml = await response.text();
    pages += 1;

    const contentsRegex = /<Contents>([\s\S]*?)<\/Contents>/g;
    let match;
    while ((match = contentsRegex.exec(xml)) !== null) {
      const block = match[1];
      const keyMatch = block.match(/<Key>([\s\S]*?)<\/Key>/);
      const etagMatch = block.match(/<ETag>([\s\S]*?)<\/ETag>/);
      const sizeMatch = block.match(/<Size>(\d+)<\/Size>/);
      if (keyMatch && etagMatch) {
        const key = decodeXmlEntities(keyMatch[1]);
        const etag = decodeXmlEntities(etagMatch[1]).replace(/^"|"$/g, '').toLowerCase();
        const size = sizeMatch ? Number(sizeMatch[1]) : -1;
        remoteMap.set(key, { etag, size });
      }
    }

    const truncated = /<IsTruncated>true<\/IsTruncated>/i.test(xml);
    const nextMatch = xml.match(/<NextContinuationToken>([\s\S]*?)<\/NextContinuationToken>/);
    continuationToken = truncated && nextMatch ? decodeXmlEntities(nextMatch[1]) : null;
  } while (continuationToken);

  return { remoteMap, pages };
}

async function putObjectWithRetry({
  endpointUrl,
  bucket,
  objectKey,
  bodyBuffer,
  contentType,
  cacheControl,
  accessKeyId,
  secretAccessKey,
  maxRetries = 2,
}) {
  const payloadHash = sha256Hex(bodyBuffer);

  for (let attempt = 0; attempt <= maxRetries; attempt += 1) {
    try {
      const { targetUrl, requestHeaders } = buildSigV4Request({
        method: 'PUT',
        endpointUrl,
        bucket,
        objectKey,
        headers: {
          'Cache-Control': cacheControl,
          'Content-Type': contentType,
        },
        payloadHash,
        accessKeyId,
        secretAccessKey,
      });

      const response = await fetch(targetUrl, {
        method: 'PUT',
        headers: requestHeaders,
        body: bodyBuffer,
      });

      if (!response.ok) {
        const errText = await response.text().catch(() => '');
        const retryable = response.status === 429 || response.status >= 500;
        if (retryable && attempt < maxRetries) {
          await new Promise((r) => setTimeout(r, 400 * (attempt + 1)));
          continue;
        }
        throw new Error(`HTTP ${response.status} khi PUT ${objectKey}: ${errText.slice(0, 300)}`);
      }
      return;
    } catch (err) {
      if (attempt < maxRetries && !String(err.message || '').startsWith('HTTP 4')) {
        await new Promise((r) => setTimeout(r, 400 * (attempt + 1)));
        continue;
      }
      throw err;
    }
  }
}

async function runWithConcurrency(items, concurrency, worker) {
  let cursor = 0;
  const workerCount = Math.min(concurrency, items.length);
  const workers = Array.from({ length: workerCount }, async () => {
    while (true) {
      const idx = cursor;
      cursor += 1;
      if (idx >= items.length) return;
      await worker(items[idx]);
    }
  });
  await Promise.all(workers);
}

function isIndexJsonKey(key) {
  return key === 'index.json' || key.endsWith('/index.json');
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  if (options.help) {
    console.log(`
Sử dụng:
  npm run upload:r2-exams -- [--dry-run] [--force] [--concurrency=8] [--prefix=exams/...] [--dir=dist-exams-r2]

Cần thiết lập 4 biến trong .env.local hoặc biến môi trường shell:
  R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET

Mặc định script so sánh MD5 cục bộ với ETag trên R2 (ListObjectsV2) để CHỈ upload
các tệp mới hoặc đã thay đổi, đẩy song song 8 luồng và cập nhật index.json sau cùng.
`);
    process.exit(0);
  }

  // Nạp .env.local trước .env (chỉ ở phía CLI, không lộ ra frontend Vite)
  loadEnvFileIfPresent(path.resolve(process.cwd(), '.env.local'));
  loadEnvFileIfPresent(path.resolve(process.cwd(), '.env'));

  const rootDirAbs = path.resolve(process.cwd(), options.dir);
  if (!fs.existsSync(rootDirAbs) || !fs.statSync(rootDirAbs).isDirectory()) {
    console.error(`❌ Chưa có thư mục ảnh đầu ra: ${rootDirAbs}`);
    console.error('💡 Chạy script xuất gói trước: npm run export:exams');
    process.exit(1);
  }

  const allFiles = collectFilesRecursively(rootDirAbs);
  const items = allFiles
    .map((fileAbs) => {
      const key = path.relative(rootDirAbs, fileAbs).split(path.sep).join('/');
      const size = fs.statSync(fileAbs).size;
      return { fileAbs, key, size };
    })
    .filter(({ key }) => !options.prefix || key.startsWith(`${options.prefix}/`) || key === options.prefix);

  if (items.length === 0) {
    console.error('❌ Không tìm thấy tệp nào khớp để upload.');
    process.exit(1);
  }

  const accountId = (process.env.R2_ACCOUNT_ID || '').trim();
  const accessKeyId = (process.env.R2_ACCESS_KEY_ID || '').trim();
  const secretAccessKey = (process.env.R2_SECRET_ACCESS_KEY || '').trim();
  const bucket = (process.env.R2_BUCKET || '').trim();
  const endpointUrl = (
    process.env.R2_ENDPOINT || (accountId ? `https://${accountId}.r2.cloudflarestorage.com` : '')
  ).trim();
  const hasCredentials = Boolean(endpointUrl && accessKeyId && secretAccessKey && bucket);

  if (!options.dryRun && !hasCredentials) {
    console.error('\n❌ Chưa tìm thấy khóa S3 API của Cloudflare R2 trong .env.local / .env / môi trường:');
    console.error('   Cần đủ: R2_ACCOUNT_ID (hoặc R2_ENDPOINT), R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET.');
    console.error('   (Hiện tại repo mới chỉ lưu VITE_R2_PUBLIC_URL để frontend đọc ảnh công khai.)');
    process.exit(1);
  }

  let toUpload = items;
  let skippedCount = 0;

  if (!options.force && hasCredentials) {
    const startMs = Date.now();
    process.stdout.write(`🔎 Đang kiểm tra tệp đã có trên R2 (${options.prefix || 'toàn bộ bucket'})...`);
    const { remoteMap, pages } = await listRemoteObjects({
      endpointUrl,
      bucket,
      prefix: options.prefix,
      accessKeyId,
      secretAccessKey,
    });
    console.log(` ${remoteMap.size} tệp trên R2 (${pages} trang, ${Date.now() - startMs} ms).`);

    toUpload = [];
    for (const item of items) {
      const remote = remoteMap.get(item.key);
      if (remote && remote.size === item.size && !remote.etag.includes('-')) {
        const buf = fs.readFileSync(item.fileAbs);
        if (md5Hex(buf) === remote.etag) {
          skippedCount += 1;
          continue;
        }
        toUpload.push({ ...item, bodyBuffer: buf, reason: 'đã đổi' });
      } else {
        toUpload.push({ ...item, reason: remote ? 'đã đổi' : 'mới' });
      }
    }
  } else if (options.dryRun && !hasCredentials) {
    console.log('ℹ️  Chưa có khóa R2 trong môi trường nên dry-run liệt kê toàn bộ tệp cục bộ.');
  }

  // Đẩy tài nguyên (ảnh, SVG, exam.json) trước; cập nhật index.json sau cùng để tránh 404 tạm thời
  const assetItems = toUpload.filter((item) => !isIndexJsonKey(item.key));
  const indexItems = toUpload.filter((item) => isIndexJsonKey(item.key));
  const orderedToUpload = [...assetItems, ...indexItems];

  const totalUploadKB = (orderedToUpload.reduce((sum, item) => sum + item.size, 0) / 1024).toFixed(1);
  console.log(
    `\n📦 Tổng cục bộ: ${items.length} | Bỏ qua (không đổi): ${skippedCount} | Cần upload: ${orderedToUpload.length} (${totalUploadKB} KB)${options.force ? ' [--force]' : ''}`,
  );

  const previewLimit = 60;
  for (const item of orderedToUpload.slice(0, previewLimit)) {
    const kb = (item.size / 1024).toFixed(1);
    const tag = item.reason ? `[${item.reason}] ` : '';
    console.log(`  - ${tag}${item.key} (${kb} KB)`);
  }
  if (orderedToUpload.length > previewLimit) {
    console.log(`  ... và ${orderedToUpload.length - previewLimit} tệp nữa.`);
  }

  if (options.dryRun) {
    console.log('\n✅ Dry-run hoàn tất (chưa upload tệp nào lên Cloudflare R2).');
    process.exit(0);
  }

  if (orderedToUpload.length === 0) {
    console.log('\n✨ Mọi tệp trên Cloudflare R2 đều đã đồng bộ — không cần upload gì thêm!');
    process.exit(0);
  }

  const startUploadMs = Date.now();
  let completed = 0;
  const uploadOne = async (item) => {
    const ext = path.extname(item.fileAbs).toLowerCase();
    const contentType = CONTENT_TYPE_BY_EXT[ext] || 'application/octet-stream';
    const cacheControl = ext === '.json' ? 'no-cache' : 'public, max-age=604800';
    const bodyBuffer = item.bodyBuffer || fs.readFileSync(item.fileAbs);

    await putObjectWithRetry({
      endpointUrl,
      bucket,
      objectKey: item.key,
      bodyBuffer,
      contentType,
      cacheControl,
      accessKeyId,
      secretAccessKey,
    });
    completed += 1;
    console.log(`  ☁️  [${completed}/${orderedToUpload.length}] Đã upload: ${item.key}`);
  };

  console.log(`\n🚀 Đang upload song song ${options.concurrency} luồng (tài nguyên trước, index.json sau)...`);
  if (assetItems.length > 0) {
    await runWithConcurrency(assetItems, options.concurrency, uploadOne);
  }
  if (indexItems.length > 0) {
    await runWithConcurrency(indexItems, options.concurrency, uploadOne);
  }

  const elapsedSec = ((Date.now() - startUploadMs) / 1000).toFixed(1);
  console.log(`\n🎉 Đồng bộ Cloudflare R2 hoàn tất: ${completed} tệp mới/đổi, bỏ qua ${skippedCount} tệp (${elapsedSec}s)!`);
}

main().catch((err) => {
  console.error('\n❌ Upload R2 thất bại:', err);
  process.exit(1);
});
