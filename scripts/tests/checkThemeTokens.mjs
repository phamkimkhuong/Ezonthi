import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, 'src');
const CSS_PATH = path.join(SRC_DIR, 'index.css');
const INDEX_HTML_PATH = path.join(ROOT, 'index.html');
const SEO_SCRIPT_PATH = path.join(ROOT, 'scripts', 'build', 'generateSeoPages.mjs');

const SKIP_DIRS = new Set(['data', 'node_modules']);
const SKIP_FILES = new Set(['HallOfFameWall.tsx', 'LiveActivityTicker.tsx']);

const FORBIDDEN_RULES = [
  { name: 'font-black', re: /\bfont-black\b/g, hint: 'Dùng font-bold (700) cho tiêu đề/số liệu chính.' },
  { name: 'font-extrabold', re: /\bfont-extrabold\b/g, hint: 'Dùng font-semibold (600) cho tiêu đề thẻ/tab/badge/nút.' },
  { name: 'indigo/violet/purple raw palette', re: /\b(?:bg|text|border(?:-[trblxy])?|ring|from|via|to|fill|stroke|shadow|outline|decoration|accent|caret)-(?:indigo|violet|purple)-\d{2,3}\b/g, hint: 'Dùng token ngữ nghĩa (primary, info, success, warning, destructive, subject-*).' },
  { name: 'Sparkles icon', re: /\bSparkles\b/g, hint: 'Thay bằng icon ngữ nghĩa (BookOpen, Bot, Target, Lightbulb, Award, FileCheck2).' },
  { name: 'bg-clip-text gradient text', re: /\bbg-clip-text\b/g, hint: 'Dùng màu chữ đặc (text-foreground / text-primary).' },
  { name: 'Be Vietnam Pro legacy font', re: /be-vietnam-pro|Be Vietnam Pro/g, hint: 'Font chuẩn hiện tại là IBM Plex Sans + Source Serif 4.' },
];

const WARN_RAW_COLOR_RE = /\b(?:bg|text|border(?:-[trblxy])?|ring)-(?:blue|sky|teal|cyan|green|emerald|amber|orange|rose|red)-\d{2,3}\b/g;

function walk(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.isDirectory()) {
      if (SKIP_DIRS.has(ent.name)) continue;
      walk(path.join(dir, ent.name), out);
    } else if (/\.(tsx|ts)$/.test(ent.name)) {
      if (SKIP_FILES.has(ent.name)) continue;
      out.push(path.join(dir, ent.name));
    }
  }
  return out;
}

function readCssToken(css, tokenName) {
  const m = css.match(new RegExp(`--${tokenName}\\s*:\\s*([^;]+);`));
  return m ? m[1].trim() : null;
}

const errors = [];
let rawColorDebtCount = 0;

// 1. Scan active UI files for forbidden legacy / AI-slop tokens
for (const file of walk(SRC_DIR)) {
  const content = fs.readFileSync(file, 'utf8');
  const rel = path.relative(ROOT, file).replace(/\\/g, '/');
  for (const rule of FORBIDDEN_RULES) {
    const matches = content.match(rule.re);
    if (matches && matches.length > 0) {
      errors.push(`${rel}: phát hiện ${matches.length}× "${rule.name}". ${rule.hint}`);
    }
  }
  const rawMatches = content.match(WARN_RAW_COLOR_RE);
  if (rawMatches) rawColorDebtCount += rawMatches.length;
}

// 2. Verify boot-shell sync against src/index.css single source of truth
const css = fs.readFileSync(CSS_PATH, 'utf8');
const primaryHex = readCssToken(css, 'primary')?.toLowerCase();
const bgHex = readCssToken(css, 'background')?.toLowerCase();
const fontSans = readCssToken(css, 'font-sans') || '';
const primaryFontName = fontSans.split(',')[0]?.replace(/["']/g, '').trim();

if (!primaryHex || !bgHex || !primaryFontName) {
  errors.push('src/index.css: thiếu token chuẩn (--primary, --background, hoặc --font-sans).');
} else {
  for (const [label, filePath] of [
    ['index.html', INDEX_HTML_PATH],
    ['scripts/build/generateSeoPages.mjs', SEO_SCRIPT_PATH],
  ]) {
    const txt = fs.readFileSync(filePath, 'utf8');
    if (!txt.toLowerCase().includes(primaryHex)) {
      errors.push(`${label}: chưa đồng bộ màu --primary (${primaryHex}) từ src/index.css.`);
    }
    if (!txt.toLowerCase().includes(bgHex)) {
      errors.push(`${label}: chưa đồng bộ màu --background (${bgHex}) từ src/index.css.`);
    }
    if (!txt.includes(primaryFontName)) {
      errors.push(`${label}: chưa đồng bộ font chính ("${primaryFontName}") từ src/index.css.`);
    }
  }
}

if (errors.length > 0) {
  console.error('\n🎨 KIỂM TRA QUY CHUẨN THEME & TOKEN THẤT BẠI:');
  for (const err of errors) console.error(`  ❌ ${err}`);
  process.exit(1);
}

console.log(
  `🎨 Quy chuẩn theme & token: Đạt (0 vi phạm; đồng bộ ${primaryFontName} / ${primaryHex} / ${bgHex}; ghi chú nợ màu thô cũ cần chuyển dần: ${rawColorDebtCount} vị trí).`
);
