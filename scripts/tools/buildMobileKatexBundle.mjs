import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '../..');

const katexDistDir = path.join(rootDir, 'node_modules/katex/dist');
const fontsDir = path.join(katexDistDir, 'fonts');
const outDir = path.join(rootDir, 'mobile/assets/katex');
const outFile = path.join(outDir, 'katexBundle.json');

const js = fs.readFileSync(path.join(katexDistDir, 'katex.min.js'), 'utf8');
let css = fs.readFileSync(path.join(katexDistDir, 'katex.min.css'), 'utf8');

// Rewrite @font-face src declarations to inline only woff2 as base64 data URIs
// so KaTeX renders 100% offline inside React Native WebView with minimal bundle size.
let inlinedCount = 0;
css = css.replace(/src:\s*[^;}]+/g, (srcDecl) => {
  const woff2Match = srcDecl.match(/url\((?:['"]?)fonts\/([^)'"]+\.woff2)(?:['"]?)\)/);
  if (!woff2Match) return srcDecl;
  const fontFile = woff2Match[1];
  const fontPath = path.join(fontsDir, fontFile);
  if (!fs.existsSync(fontPath)) {
    throw new Error(`Missing KaTeX font file: ${fontPath}`);
  }
  const base64 = fs.readFileSync(fontPath).toString('base64');
  inlinedCount += 1;
  return `src:url(data:font/woff2;base64,${base64}) format("woff2")`;
});

// Ensure clean transparent sizing inside mobile WebView
css += '\n.katex{font-size:1.06em;line-height:1.35;}.katex-display{margin:0.45em 0;overflow-x:auto;overflow-y:hidden;}';

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, JSON.stringify({ version: '0.18.0', css, js }), 'utf8');

const sizeKb = (fs.statSync(outFile).size / 1024).toFixed(1);
console.log(`Built ${path.relative(rootDir, outFile)} (${sizeKb} KB, ${inlinedCount} woff2 fonts inlined)`);
