import katexBundle from '../assets/katex/katexBundle.json';

const SUB_MAP: Record<string, string> = {
  '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄',
  '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉',
  '+': '₊', '-': '₋', '=': '₌', '(': '₍', ')': '₎',
  'a': 'ₐ', 'e': 'ₑ', 'h': 'ₕ', 'i': 'ᵢ', 'j': 'ⱼ',
  'k': 'ₖ', 'l': 'ₗ', 'm': 'ₘ', 'n': 'ₙ', 'o': 'ₒ',
  'p': 'ₚ', 'r': 'ᵣ', 's': 'ₛ', 't': 'ₜ', 'u': 'ᵤ',
  'v': 'ᵥ', 'x': 'ₓ',
};

const SUP_MAP: Record<string, string> = {
  '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
  '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹',
  '+': '⁺', '-': '⁻', '=': '⁼', '(': '⁽', ')': '⁾',
  'n': 'ⁿ', 'i': 'ⁱ',
};

const toSub = (str: string) => str.split('').map((c) => SUB_MAP[c] ?? c).join('');
const toSup = (str: string) => str.split('').map((c) => SUP_MAP[c] ?? c).join('');

const COMPLEX_LATEX_PATTERN =
  /(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|\\(?:d|t)?frac\b|\\begin\{|\\vec\{|\\overrightarrow|\\overleftarrow|\\overline|\\underline|\\hat\{|\\tilde\{|\\bar\{|\\dot\{|\\ddot\{|\\sum\b|\\int\b|\\iint\b|\\oint\b|\\lim\b|\\prod\b|\\binom\b|\\choose\b|\\mathbb\{|\\mathcal\{|\\mathfrak\{|\\mathrm\{[^}]*\}_|\\sqrt\[|\\sqrt\{[^}]*\{|\\left\b|\\right\b|\\cancel\b|\\boxed\b|\\stackrel\b|\\underset\b|\\overset\b|\\cdot|\\propto|\\equiv|\\perp|\\parallel|\\angle\b|\\triangle\b|\\cong\b|\\sim\b|\\not\\|\\in\b|\\notin\b|\\subset\b|\\subseteq\b|\\supset\b|\\supseteq\b|\^\{[^}]+\}_|_\{[^}]+\}\^|\^\\circ_)/;

/**
 * Quyết định nhanh khi nào cần KaTeX WebView offline thay vì native <Text>.
 * Các biểu thức phức tạp (phân số, hệ phương trình, căn lồng, vectơ, tổng/tích phân,
 * ký hiệu tập hợp có phân biệt \subset vs \subseteq) luôn đi qua KaTeX thật.
 */
export function hasComplexLatex(content: string): boolean {
  if (!content) return false;
  if (COMPLEX_LATEX_PATTERN.test(content)) return true;
  // Phát hiện dấu \frac / \sqrt nằm ngoài $...$
  if (/\\sqrt\{[^}]+\}/.test(content)) return true;
  // Phát hiện nhiều phân đoạn công thức hoặc công thức chứa dấu = dài
  const inlineMatches = content.match(/\$([^$]+)\$/g);
  if (inlineMatches) {
    for (const seg of inlineMatches) {
      if (seg.includes('\\') && /\\[a-zA-Z]+/.test(seg)) {
        // Các lệnh đơn giản đã map chính xác Unicode có thể dùng native Text
        const inner = seg.slice(1, -1);
        const stripped = inner
          .replace(/\\(text|mathrm)\{[^}]*\}/g, '')
          .replace(/\\(Delta|pi|alpha|beta|gamma|theta|lambda|omega|Omega|rho|sigma|mu|tau|phi|circ|times|div|pm|mp|approx|neq|leq|le|geq|ge|to|rightarrow|leftarrow|rightleftharpoons|uparrow|downarrow|infty|varnothing|emptyset|forall|exists|cap|cup|setminus)\b/g, '');
        if (/\\[a-zA-Z]+/.test(stripped)) return true;
        if (/\{[^}]*\{/.test(inner)) return true;
      }
    }
  }
  return false;
}

/**
 * Fallback Unicode chính xác cho chuỗi văn bản ngắn/đơn giản (không tốn WebView).
 * Sửa lỗi cũ: \subset => ⊂ (không gộp với \subseteq => ⊆).
 */
export function formatSimpleMathText(text: string): string {
  if (!text) return '';
  return text
    .replace(/\$([^$]+)\$/g, (_, math: string) =>
      math
        .replace(/\\cap\b/g, '∩')
        .replace(/\\cup\b/g, '∪')
        .replace(/\\setminus\b/g, '∖')
        .replace(/\\neq\b/g, '≠')
        .replace(/\\leq?\b/g, '≤')
        .replace(/\\geq?\b/g, '≥')
        .replace(/\\subseteq\b/g, '⊆')
        .replace(/\\subset\b/g, '⊂')
        .replace(/\\supseteq\b/g, '⊇')
        .replace(/\\supset\b/g, '⊃')
        .replace(/\\notin\b/g, '∉')
        .replace(/\\in\b/g, '∈')
        .replace(/\\varnothing|\\emptyset/g, '∅')
        .replace(/\\forall\b/g, '∀')
        .replace(/\\exists\b/g, '∃')
        .replace(/\\Delta\b/g, 'Δ')
        .replace(/\\pi\b/g, 'π')
        .replace(/\\alpha\b/g, 'α')
        .replace(/\\beta\b/g, 'β')
        .replace(/\\gamma\b/g, 'γ')
        .replace(/\\theta\b/g, 'θ')
        .replace(/\\lambda\b/g, 'λ')
        .replace(/\\omega\b/g, 'ω')
        .replace(/\\Omega\b/g, 'Ω')
        .replace(/\\rho\b/g, 'ρ')
        .replace(/\\sigma\b/g, 'σ')
        .replace(/\\mu\b/g, 'μ')
        .replace(/\\tau\b/g, 'τ')
        .replace(/\\phi\b/g, 'φ')
        .replace(/\\circ\b/g, '°')
        .replace(/\\times\b/g, '×')
        .replace(/\\cdot\b/g, '·')
        .replace(/\\div\b/g, '÷')
        .replace(/\\pm\b/g, '±')
        .replace(/\\mp\b/g, '∓')
        .replace(/\\approx\b/g, '≈')
        .replace(/\\equiv\b/g, '≡')
        .replace(/\\infty\b/g, '∞')
        .replace(/\\rightleftharpoons\b/g, '⇌')
        .replace(/\\to\b|\\rightarrow\b/g, '→')
        .replace(/\\leftarrow\b/g, '←')
        .replace(/\\downarrow\b/g, '↓')
        .replace(/\\uparrow\b/g, '↑')
        .replace(/\\sqrt\{([^}]+)\}/g, '√($1)')
        .replace(/\\sqrt\b/g, '√')
        .replace(/\\(text|mathrm)\{([^}]+)\}/g, '$2')
        .replace(/_\{([^}]+)\}/g, (_m: string, sub: string) => toSub(sub))
        .replace(/_([0-9a-zA-Z+-])/g, (_m: string, ch: string) => toSub(ch))
        .replace(/\^\{([^}]+)\}/g, (_m: string, sup: string) => toSup(sup))
        .replace(/\^([0-9a-zA-Z+-])/g, (_m: string, ch: string) => toSup(ch))
        .replace(/\{,\}/g, ',')
    )
    .replace(/\\Delta\b/g, 'Δ')
    .replace(/\\pi\b/g, 'π')
    .replace(/\\sqrt\b/g, '√')
    .replace(/\\circ\b/g, '°');
}

export interface KatexHtmlOptions {
  color: string;
  fontSize: number;
  lineHeight: number;
  fontWeight: string;
}

/**
 * Tạo trang HTML tự chứa (offline 100%, không cần CDN) dùng KaTeX đã nhúng font woff2 base64.
 */
export function buildKatexDocumentHtml(content: string, opts: KatexHtmlOptions): string {
  const safePayload = JSON.stringify(content).replace(/</g, '\\u003c').replace(/>/g, '\\u003e');
  return `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no" />
<style>
${katexBundle.css}
html,body{margin:0;padding:0;background:transparent;color:${opts.color};font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;font-size:${opts.fontSize}px;line-height:${opts.lineHeight};font-weight:${opts.fontWeight};overflow:hidden;-webkit-text-size-adjust:100%;}
#root{padding:1px 0;word-wrap:break-word;overflow-wrap:break-word;}
#root strong{font-weight:700;}
#root p{margin:0 0 6px 0;}
#root p:last-child{margin-bottom:0;}
.math-error{color:#e11d48;font-family:monospace;font-size:0.92em;}
</style>
</head>
<body>
<div id="root"></div>
<script>${katexBundle.js}</script>
<script>
(function(){
  var raw = ${safePayload};
  function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
  function renderLatex(tex, display){
    try {
      return katex.renderToString(tex.trim(), { displayMode: display, throwOnError: false, strict: false, trust: false });
    } catch (e) {
      return '<span class="math-error">' + esc(tex) + '</span>';
    }
  }
  function formatInlineText(seg){
    var h = esc(seg);
    h = h.replace(/\\*\\*([^*]+)\\*\\*/g, '<strong>$1</strong>');
    h = h.replace(/\\n/g, '<br/>');
    return h;
  }
  var tokenRe = /(\\$\\$[\\s\\S]+?\\$\\$|\\\\\\[[\\s\\S]+?\\\\\\]|\\\\\\([\\s\\S]+?\\\\\\)|\\$(?:\\\\.|[^$\\\\\\n])+?\\$)/g;
  var html = '';
  var last = 0;
  var m;
  while ((m = tokenRe.exec(raw)) !== null) {
    if (m.index > last) html += formatInlineText(raw.slice(last, m.index));
    var tok = m[0];
    if (tok.startsWith('$$') && tok.endsWith('$$')) html += renderLatex(tok.slice(2, -2), true);
    else if (tok.startsWith('\\\\[') && tok.endsWith('\\\\]')) html += renderLatex(tok.slice(2, -2), true);
    else if (tok.startsWith('\\\\(') && tok.endsWith('\\\\)')) html += renderLatex(tok.slice(2, -2), false);
    else if (tok.startsWith('$') && tok.endsWith('$')) html += renderLatex(tok.slice(1, -1), false);
    last = m.index + tok.length;
  }
  if (last < raw.length) html += formatInlineText(raw.slice(last));
  document.getElementById('root').innerHTML = html;

  function reportHeight(){
    var root = document.getElementById('root');
    var h = Math.ceil(root.getBoundingClientRect().height) + 2;
    if (window.ReactNativeWebView && h > 0) {
      window.ReactNativeWebView.postMessage(JSON.stringify({ height: h }));
    }
  }
  reportHeight();
  setTimeout(reportHeight, 60);
  setTimeout(reportHeight, 220);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(reportHeight);
  }
})();
</script>
</body>
</html>`;
}
