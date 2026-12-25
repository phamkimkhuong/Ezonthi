import fs from 'node:fs';
import path from 'node:path';
import { loadSeoCatalog } from '../validators/lib/loadSeoCatalog.mjs';

const DOMAIN = 'https://ezonthi.com';
const DIST_DIR = path.join(process.cwd(), 'dist');
const TEMPLATE_PATH = path.join(DIST_DIR, 'index.html');

if (!fs.existsSync(TEMPLATE_PATH)) {
  console.error('❌ Không tìm thấy dist/index.html. Hãy chạy vite build trước!');
  process.exit(1);
}

const htmlTemplate = fs.readFileSync(TEMPLATE_PATH, 'utf8');
const { questionTypes, landingPages } = await loadSeoCatalog();
const curriculumSummaryPath = path.join(process.cwd(), 'src', 'seo', 'generatedCurriculumSummary.json');
const curriculumSummary = fs.existsSync(curriculumSummaryPath)
  ? JSON.parse(fs.readFileSync(curriculumSummaryPath, 'utf8'))
  : {};
const monetizationEnabled = /export\s+const\s+MONETIZATION_ENABLED\s*=\s*true\b/.test(
  fs.readFileSync(path.join(process.cwd(), 'src', 'utils', 'premium.ts'), 'utf8')
);

const escapeHtml = value => String(value ?? '')
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&#039;');

const safeJson = value => JSON.stringify(value).replaceAll('<', '\\u003c');

function normalizeRoute(route) {
  if (route === '/') return '/';
  return `/${route.replace(/^\/+|\/+$/g, '')}/`;
}

function canonical(route) {
  return `${DOMAIN}${normalizeRoute(route)}`;
}

function renderCurriculumHtml(topics) {
  if (!Array.isArray(topics) || topics.length === 0) return '';
  const totalQts = topics.reduce((sum, topic) => sum + (topic.questionTypeCount || 0), 0);
  const items = topics.map((topic, index) => {
    const num = String(index + 1).padStart(2, '0');
    const qts = Array.isArray(topic.questionTypes) ? topic.questionTypes : [];
    const qtList = qts.length
      ? `<ul>${qts.map(qt => (qt.id
          ? `<li><a href="/question-types/${escapeHtml(qt.id)}/">${escapeHtml(qt.name)}</a></li>`
          : `<li>${escapeHtml(qt.name)}</li>`)).join('')}</ul>`
      : '';
    return `<li><h3>${num}. ${escapeHtml(topic.name)}</h3>${qtList}</li>`;
  }).join('');
  return `
      <section>
        <h2>Mục lục chương trình (${topics.length} chương &amp; chuyên đề, ${totalQts} dạng bài)</h2>
        <ol>${items}</ol>
      </section>`;
}

function getSubjectPageMeta(route) {
  const match = route.match(/^\/(lop-12|lop-11|lop-10|on-thi-vao-10)\/([^/]+)\/$/);
  if (!match) return null;
  const hubMap = {
    'lop-12': { hubRoute: '/lop-12/', gradeLabel: 'Lớp 12', gradeCode: 'grade12' },
    'lop-11': { hubRoute: '/lop-11/', gradeLabel: 'Lớp 11', gradeCode: 'grade11' },
    'lop-10': { hubRoute: '/lop-10/', gradeLabel: 'Lớp 10', gradeCode: 'grade10' },
    'on-thi-vao-10': { hubRoute: '/on-thi-vao-10/', gradeLabel: 'Lớp 9', gradeCode: 'grade9' },
  };
  const codeMap = {
    toan: 'math',
    'tieng-anh': 'english',
    'vat-ly': 'physics',
    'hoa-hoc': 'chemistry',
    'sinh-hoc': 'biology',
    'lich-su': 'history',
  };
  const hub = hubMap[match[1]];
  const subjectCode = codeMap[match[2]];
  if (!hub || !subjectCode) return null;
  return { ...hub, subjectCode };
}

function staticShell({ h1, intro, sections = [], links = [], extraHtml = '' }) {
  const sectionHtml = sections.map(section => `
      <section>
        <h2>${escapeHtml(section.heading)}</h2>
        ${(section.paragraphs || []).map(text => `<p>${escapeHtml(text)}</p>`).join('')}
        ${section.bullets?.length ? `<ul>${section.bullets.map(text => `<li>${escapeHtml(text)}</li>`).join('')}</ul>` : ''}
      </section>`).join('');
  const linksHtml = links.length ? `
      <nav aria-label="Nội dung liên quan">
        <h2>Học tiếp trên ezonthi</h2>
        <ul>${links.map(link => `<li><a href="${escapeHtml(normalizeRoute(link.href))}">${escapeHtml(link.label)}</a><span>${escapeHtml(link.description || '')}</span></li>`).join('')}</ul>
      </nav>` : '';

  return `<main data-seo-static>
      <p class="seo-eyebrow">ezonthi · Học đúng trọng tâm</p>
      <h1>${escapeHtml(h1)}</h1>
      <p class="seo-intro">${escapeHtml(intro)}</p>
      ${extraHtml}
      ${sectionHtml}
      ${linksHtml}
    </main>`;
}

const staticStyle = `<style id="seo-static-style">
  [data-seo-static]{max-width:960px;margin:0 auto;padding:48px 24px 80px;font-family:"Be Vietnam Pro",Arial,sans-serif;color:#1f2a30;line-height:1.7}
  [data-seo-static] h1{font-size:clamp(2rem,5vw,3.5rem);line-height:1.12;margin:12px 0 20px;letter-spacing:-.035em}
  [data-seo-static] h2{font-size:1.35rem;margin:32px 0 10px}
  [data-seo-static] section,[data-seo-static] nav{padding:20px 0;border-top:1px solid #e5e7eb}
  [data-seo-static] p,[data-seo-static] li{font-size:1rem}
  [data-seo-static] .seo-eyebrow{color:#a64216;font-weight:800;text-transform:uppercase;letter-spacing:.08em;font-size:.8rem}
  [data-seo-static] .seo-intro{font-size:1.15rem;color:#5e6662;max-width:760px}
  [data-seo-static] ul{padding-left:22px}
  [data-seo-static] nav li{margin:10px 0}
  [data-seo-static] nav a{font-weight:800;color:#174a5b;margin-right:10px}
  [data-seo-static] nav span{color:#5e6662}
</style>`;

const bootCommonScript = `<script>
  (function(){
    try{
      var t=localStorage.getItem('otv10_theme');
      if(t==='dark'||(!t&&window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches)){
        document.documentElement.classList.add('ez-dark');
      }
    }catch(e){}
    window.setTimeout(function(){
      var root=document.getElementById('app-initial-loader');
      var box=document.getElementById('ez-boot-timeout');
      if(root&&box){box.hidden=false;}
    },7000);
  })();
</script>`;

const bootTimeoutBanner = `<div id="ez-boot-timeout" class="ez-boot-timeout" hidden>
  <button type="button" class="ez-boot-close" aria-label="Đóng thông báo" onclick="this.parentElement.hidden=true">×</button>
  <p>Trang đang tải lâu hơn dự kiến (có thể do mạng chậm hoặc bộ nhớ đệm cũ).</p>
  <div class="ez-boot-actions">
    <button type="button" onclick="window.location.reload()">Tải lại trang</button>
    <button type="button" class="ez-btn-ghost" onclick="window.location.replace(window.location.pathname+'?_r='+Date.now())">Tải mới bỏ cache</button>
  </div>
</div>`;

const landingShellStyle = `<style id="ez-boot-style">
  #app-initial-loader.ez-landing-shell{min-height:100vh;background:#f8fafc;background-image:radial-gradient(circle at 12% 15%,rgba(37,99,235,0.11) 0%,transparent 45%),radial-gradient(circle at 88% 18%,rgba(147,51,234,0.09) 0%,transparent 50%),radial-gradient(circle at 50% 55%,rgba(245,158,11,0.05) 0%,transparent 60%);color:#0f172a;font-family:"Be Vietnam Pro",system-ui,-apple-system,sans-serif;overflow-x:clip}
  .ez-boot-bar{position:fixed;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,transparent,#2563eb,#6366f1,transparent);background-size:200% 100%;animation:ez-bar 1.3s linear infinite;z-index:60}
  .ez-nav-wrap{position:sticky;top:12px;z-index:50;padding:0 12px}
  .ez-nav{max-width:1024px;margin:0 auto;height:56px;padding:0 16px;border-radius:999px;background:rgba(255,255,255,0.9);border:1px solid rgba(226,232,240,0.95);box-shadow:0 10px 30px -10px rgba(15,23,42,0.08);display:flex;align-items:center;justify-content:space-between;gap:12px;box-sizing:border-box}
  .ez-brand{display:flex;align-items:center;gap:10px;text-decoration:none}
  .ez-brand img{height:32px;width:auto;display:block}
  .ez-pill{display:none;align-items:center;padding:2px 8px;border-radius:999px;font-size:10px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;background:rgba(37,99,235,0.1);color:#2563eb;border:1px solid rgba(37,99,235,0.2)}
  .ez-links{display:none;align-items:center;gap:4px}
  .ez-links a{padding:6px 12px;border-radius:999px;font-size:13px;font-weight:700;color:#475569;text-decoration:none;white-space:nowrap}
  .ez-links a:hover{background:#f1f5f9;color:#0f172a}
  .ez-cta{display:inline-flex;align-items:center;gap:6px;border-radius:999px;background:#2563eb;color:#fff;padding:8px 18px;font-size:12px;font-weight:800;text-decoration:none;white-space:nowrap;box-shadow:0 6px 18px -4px rgba(37,99,235,0.45)}
  .ez-hero{max-width:1280px;margin:0 auto;padding:36px 16px 48px;display:grid;grid-template-columns:1fr;gap:36px;align-items:center;box-sizing:border-box}
  .ez-eyebrow{display:inline-flex;align-items:center;gap:6px;padding:6px 14px;border-radius:999px;font-size:12px;font-weight:700;background:rgba(37,99,235,0.08);color:#2563eb;border:1px solid rgba(37,99,235,0.2);margin-bottom:20px}
  .ez-h1{margin:0 0 18px;font-size:clamp(1.9rem,4.6vw,3.55rem);line-height:1.12;font-weight:900;letter-spacing:-0.04em;color:#0f172a;max-width:640px}
  .ez-grad{background:linear-gradient(135deg,#0f172a 0%,#1d4ed8 45%,#2563eb 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
  .ez-intro{margin:0 0 24px;font-size:15.5px;line-height:1.65;color:#475569;font-weight:500;max-width:620px}
  .ez-hero-actions{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-bottom:20px}
  .ez-btn-lg{display:inline-flex;align-items:center;gap:8px;border-radius:999px;padding:13px 26px;font-size:14.5px;font-weight:800;text-decoration:none;white-space:nowrap}
  .ez-btn-primary{background:#2563eb;color:#fff;box-shadow:0 8px 24px -4px rgba(37,99,235,0.42)}
  .ez-btn-secondary{background:rgba(255,255,255,0.9);color:#0f172a;border:1px solid #e2e8f0}
  .ez-proof{display:flex;align-items:center;gap:10px;font-size:12px;color:#475569;font-weight:600}
  .ez-stars{color:#f59e0b;font-weight:900}
  .ez-stage{background:#fff;border:1px solid rgba(226,232,240,0.95);border-radius:24px;padding:20px;box-shadow:0 25px 60px -15px rgba(15,23,42,0.1);min-height:300px;display:flex;flex-direction:column;justify-content:space-between;gap:14px;box-sizing:border-box}
  .ez-stage-head{display:flex;align-items:center;gap:8px;padding-bottom:12px;border-bottom:1px solid #f1f5f9}
  .ez-dot{width:10px;height:10px;border-radius:50%;background:#e2e8f0}
  .ez-sk{border-radius:10px;background:linear-gradient(90deg,#f1f5f9 25%,#e2e8f0 50%,#f1f5f9 75%);background-size:200% 100%;animation:ez-shimmer 1.5s linear infinite}
  .ez-boot-timeout{position:fixed;bottom:18px;left:50%;transform:translateX(-50%);width:min(92vw,470px);background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:14px 36px 14px 16px;box-shadow:0 16px 36px -10px rgba(15,23,42,0.2);text-align:center;z-index:70;box-sizing:border-box}
  .ez-boot-close{position:absolute;top:8px;right:10px;border:none;background:transparent;color:#64748b;font-size:20px;line-height:1;cursor:pointer;padding:2px 6px}
  .ez-boot-timeout p{margin:0 0 10px;font-size:13px;line-height:1.5;color:#334155;font-weight:500}
  .ez-boot-actions{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
  .ez-boot-actions button{border:none;border-radius:999px;padding:8px 16px;font-size:12px;font-weight:700;cursor:pointer;background:#2563eb;color:#fff;font-family:inherit}
  .ez-boot-actions .ez-btn-ghost{background:#f1f5f9;color:#0f172a;border:1px solid #cbd5e1}
  html.ez-dark #app-initial-loader.ez-landing-shell{background:#0b0f19;background-image:radial-gradient(circle at 12% 15%,rgba(59,130,246,0.16) 0%,transparent 45%),radial-gradient(circle at 88% 18%,rgba(168,85,247,0.13) 0%,transparent 50%);color:#f8fafc}
  html.ez-dark .ez-nav{background:rgba(11,15,25,0.9);border-color:rgba(255,255,255,0.12)}
  html.ez-dark .ez-links a{color:#cbd5e1}
  html.ez-dark .ez-links a:hover{background:#1f2937;color:#fff}
  html.ez-dark .ez-h1{color:#f8fafc}
  html.ez-dark .ez-grad{background:linear-gradient(135deg,#fff 0%,#93c5fd 45%,#60a5fa 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
  html.ez-dark .ez-intro,html.ez-dark .ez-proof{color:#94a3b8}
  html.ez-dark .ez-btn-secondary{background:#111827;color:#f8fafc;border-color:#1e293b}
  html.ez-dark .ez-stage{background:#111827;border-color:rgba(255,255,255,0.12)}
  html.ez-dark .ez-stage-head{border-bottom-color:#1e293b}
  html.ez-dark .ez-dot{background:#1e293b}
  html.ez-dark .ez-sk{background:linear-gradient(90deg,#1f2937 25%,#334155 50%,#1f2937 75%);background-size:200% 100%}
  html.ez-dark .ez-boot-timeout{background:#111827;border-color:#1e293b}
  html.ez-dark .ez-boot-timeout p{color:#e2e8f0}
  html.ez-dark .ez-boot-actions .ez-btn-ghost{background:#1f2937;color:#f8fafc;border-color:#334155}
  .ez-compact-head{max-width:1280px;margin:0 auto;padding:32px 16px 18px;box-sizing:border-box}
  .ez-compact-h1{margin:0 0 10px;font-size:clamp(1.75rem,3.6vw,2.6rem);line-height:1.15;font-weight:900;letter-spacing:-0.03em;color:#0f172a;max-width:820px}
  .ez-compact-grid{max-width:1280px;margin:0 auto;padding:8px 16px 56px;display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:16px;box-sizing:border-box}
  .ez-compact-card{background:#fff;border:1px solid #e2e8f0;border-radius:18px;padding:20px;display:grid;gap:12px}
  html.ez-dark .ez-compact-h1{color:#f8fafc}
  html.ez-dark .ez-compact-card{background:#111827;border-color:#1e293b}
  @media (min-width:640px){.ez-pill{display:inline-flex}.ez-nav{height:62px;padding:0 22px}.ez-hero{padding:52px 24px 64px}.ez-compact-head{padding:40px 24px 20px}.ez-compact-grid{padding:8px 24px 64px}}
  @media (min-width:768px){.ez-links{display:flex}}
  @media (min-width:1024px){.ez-hero{grid-template-columns:1.15fr 1.05fr;gap:56px;padding:64px 32px 72px}.ez-stage{min-height:360px}}
  @keyframes ez-bar{0%{background-position:200% 0}100%{background-position:-200% 0}}
  @keyframes ez-shimmer{0%{background-position:200% 0}100%{background-position:-200% 0}}
  @media (prefers-reduced-motion: reduce){.ez-boot-bar,.ez-sk{animation:none}}
</style>`;

function renderStaticNav() {
  return `<div class="ez-nav-wrap">
    <header class="ez-nav">
      <div class="ez-brand">
        <a href="/"><img src="/logo.webp" alt="ezonthi" width="120" height="66" fetchpriority="high" /></a>
        <span class="ez-pill">GDPT 2018</span>
      </div>
      <nav class="ez-links" aria-label="Điều hướng chính">
        <a href="/lop-12/">Chương trình</a>
        <a href="/de-thi-that-lop-12/">Kho đề thi thật</a>
        <a href="/about/">Giới thiệu</a>
      </nav>
      <a class="ez-cta" href="/dashboard/">Vào lớp học →</a>
    </header>
  </div>`;
}

function renderLandingShell({ route, eyebrow, h1, intro, primaryHref = '/dashboard/' }) {
  const safeEyebrow = escapeHtml(eyebrow || 'ezonthi · Học đúng trọng tâm');
  const safeIntro = escapeHtml(intro || '');
  const safePrimaryHref = escapeHtml(normalizeRoute(primaryHref));

  if (route === '/') {
    return `<div id="app-initial-loader" class="ez-landing-shell">
  <div class="ez-boot-bar" aria-hidden="true"></div>
  ${renderStaticNav()}
  <main class="ez-hero">
    <div>
      <div class="ez-eyebrow">✦ ${safeEyebrow}</div>
      <h1 class="ez-h1">Làm chủ từng dạng bài, <span class="ez-grad">bứt phá điểm thi</span> cùng ezonthi</h1>
      <p class="ez-intro">${safeIntro}</p>
      <div class="ez-hero-actions">
        <a class="ez-btn-lg ez-btn-primary" href="/dashboard/">Bắt đầu học ngay →</a>
        <a class="ez-btn-lg ez-btn-secondary" href="/de-thi-that-lop-12/">Duyệt 133 đề thi thật</a>
      </div>
      <div class="ez-proof"><span>133 đề Sở &amp; trường thật · 3.423 câu hỏi kèm ảnh đề gốc · Chuẩn GDPT 2018</span></div>
    </div>
    <div class="ez-stage" aria-hidden="true">
      <div class="ez-stage-head">
        <span class="ez-dot"></span><span class="ez-dot"></span><span class="ez-dot"></span>
        <div class="ez-sk" style="height:14px;width:44%;margin-left:8px"></div>
      </div>
      <div class="ez-sk" style="height:22px;width:78%"></div>
      <div class="ez-sk" style="height:14px;width:92%"></div>
      <div style="display:grid;gap:10px;margin-top:6px">
        <div class="ez-sk" style="height:44px;width:100%"></div>
        <div class="ez-sk" style="height:44px;width:100%"></div>
        <div class="ez-sk" style="height:44px;width:100%"></div>
        <div class="ez-sk" style="height:44px;width:100%"></div>
      </div>
    </div>
  </main>
  ${bootTimeoutBanner}
  ${landingShellStyle}
  ${bootCommonScript}
</div>`;
  }

  const cardCount = route.startsWith('/de-thi-that-') ? 6 : route.match(/^\/(lop-12|lop-11|lop-10|on-thi-vao-10)\/[^/]+\/$/) ? 3 : 5;
  const skeletonCards = Array.from({ length: cardCount }).map(() => `<div class="ez-compact-card" aria-hidden="true">
      <div class="ez-sk" style="height:16px;width:45%"></div>
      <div class="ez-sk" style="height:22px;width:82%"></div>
      <div class="ez-sk" style="height:14px;width:94%"></div>
      <div class="ez-sk" style="height:36px;width:100%;margin-top:6px"></div>
    </div>`).join('');

  return `<div id="app-initial-loader" class="ez-landing-shell">
  <div class="ez-boot-bar" aria-hidden="true"></div>
  ${renderStaticNav()}
  <main>
    <div class="ez-compact-head">
      <div class="ez-eyebrow">✦ ${safeEyebrow}</div>
      <h1 class="ez-compact-h1">${escapeHtml(h1)}</h1>
      <p class="ez-intro" style="margin-bottom:16px">${safeIntro}</p>
      <div class="ez-hero-actions" style="margin-bottom:0">
        <a class="ez-btn-lg ez-btn-primary" href="${safePrimaryHref}">Vào học ngay →</a>
      </div>
    </div>
    <div class="ez-compact-grid">${skeletonCards}</div>
  </main>
  ${bootTimeoutBanner}
  ${landingShellStyle}
  ${bootCommonScript}
</div>`;
}

const compactBootShell = `<div id="app-initial-loader" class="ez-boot-shell" role="status" aria-live="polite" aria-label="Đang mở ezonthi">
  <div class="ez-boot-bar" aria-hidden="true"></div>
  <div class="ez-boot-center">
    <img src="/logo.webp" alt="ezonthi" width="120" height="66" class="ez-boot-logo" fetchpriority="high" />
    <div class="ez-boot-spinner" aria-hidden="true"></div>
    <p class="ez-boot-hint">Đang chuẩn bị nội dung học tập…</p>
  </div>
  ${bootTimeoutBanner}
  <style>
    .ez-boot-shell{min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#f8fafc;color:#0f172a;font-family:"Be Vietnam Pro",system-ui,-apple-system,sans-serif;padding:24px;box-sizing:border-box;position:relative}
    .ez-boot-bar{position:fixed;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,transparent,#2563eb,#6366f1,transparent);background-size:200% 100%;animation:ez-bar 1.3s linear infinite;z-index:60}
    .ez-boot-center{display:flex;flex-direction:column;align-items:center;gap:14px;text-align:center}
    .ez-boot-logo{height:40px;width:auto;display:block}
    .ez-boot-spinner{width:30px;height:30px;border:2.5px solid rgba(37,99,235,0.16);border-top-color:#2563eb;border-radius:50%;animation:ez-spin 0.8s linear infinite}
    .ez-boot-hint{margin:0;font-size:13px;font-weight:600;color:#64748b}
    .ez-boot-timeout{position:fixed;bottom:18px;left:50%;transform:translateX(-50%);width:min(92vw,470px);background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:14px 36px 14px 16px;box-shadow:0 16px 36px -10px rgba(15,23,42,0.2);text-align:center;z-index:70;box-sizing:border-box}
    .ez-boot-close{position:absolute;top:8px;right:10px;border:none;background:transparent;color:#64748b;font-size:20px;line-height:1;cursor:pointer;padding:2px 6px}
    .ez-boot-timeout p{margin:0 0 10px;font-size:13px;line-height:1.5;color:#334155;font-weight:500}
    .ez-boot-actions{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
    .ez-boot-actions button{border:none;border-radius:999px;padding:8px 16px;font-size:12px;font-weight:700;cursor:pointer;background:#2563eb;color:#fff;font-family:inherit}
    .ez-boot-actions .ez-btn-ghost{background:#f1f5f9;color:#0f172a;border:1px solid #cbd5e1}
    html.ez-dark .ez-boot-shell{background:#0b0f19;color:#f8fafc}
    html.ez-dark .ez-boot-hint{color:#94a3b8}
    html.ez-dark .ez-boot-timeout{background:#111827;border-color:#1e293b}
    html.ez-dark .ez-boot-timeout p{color:#e2e8f0}
    html.ez-dark .ez-boot-actions .ez-btn-ghost{background:#1f2937;color:#f8fafc;border-color:#334155}
    @keyframes ez-spin{to{transform:rotate(360deg)}}
    @keyframes ez-bar{0%{background-position:200% 0}100%{background-position:-200% 0}}
    @media (prefers-reduced-motion: reduce){.ez-boot-spinner,.ez-boot-bar{animation:none}}
  </style>
  ${bootCommonScript}
</div>`;

function injectSeo(html, { title, description, canonicalUrl, robots = 'index, follow', jsonLd, body, shellHtml, staticOnly = false }) {
  const escapedTitle = escapeHtml(title);
  const escapedDescription = escapeHtml(description);
  const escapedCanonical = escapeHtml(canonicalUrl);
  let result = html
    .replace(/<title>.*?<\/title>/s, `<title>${escapedTitle}</title>`)
    .replace(/<meta name="description"[\s\S]*?>/i, `<meta name="description" content="${escapedDescription}" />`)
    .replace(/<meta name="robots"[\s\S]*?>/i, `<meta name="robots" content="${escapeHtml(robots)}" />`)
    .replace(/<link rel="canonical"[\s\S]*?>/i, `<link rel="canonical" href="${escapedCanonical}" />`)
    .replace(/<meta property="og:title"[\s\S]*?>/i, `<meta property="og:title" content="${escapedTitle}" />`)
    .replace(/<meta property="og:description"[\s\S]*?>/i, `<meta property="og:description" content="${escapedDescription}" />`)
    .replace(/<meta property="og:url"[\s\S]*?>/i, `<meta property="og:url" content="${escapedCanonical}" />`)
    .replace(/<meta name="twitter:title"[\s\S]*?>/i, `<meta name="twitter:title" content="${escapedTitle}" />`)
    .replace(/<meta name="twitter:description"[\s\S]*?>/i, `<meta name="twitter:description" content="${escapedDescription}" />`);

  if (jsonLd) {
    const schemas = Array.isArray(jsonLd) ? jsonLd : [jsonLd];
    const tags = schemas.map(schema => `<script type="application/ld+json">${safeJson(schema)}</script>`).join('\n');
    result = result.replace('</head>', `${tags}\n${staticStyle}\n</head>`);
  } else {
    result = result.replace('</head>', `${staticStyle}\n</head>`);
  }

  if (staticOnly) {
    return result.replace(/<div id="root">[\s\S]*?<\/div>(?=\s*<\/body>)/i, `<div id="root">${body}</div>`);
  }

  const initialLoader = shellHtml || compactBootShell;
  return result.replace(/<div id="root">[\s\S]*?<\/div>(?=\s*<\/body>)/i, `<div id="root"><noscript><style>#app-initial-loader{display:none!important}</style>${body}</noscript>${initialLoader}</div>`);
}

function writePage(route, html) {
  const relative = normalizeRoute(route).replace(/^\/+|\/+$/g, '');
  const targetDir = relative ? path.join(DIST_DIR, ...relative.split('/')) : DIST_DIR;
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');
}

function breadcrumb(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: canonical(item.route)
    }))
  };
}

const publicPages = [
  ...landingPages,
  {
    route: '/about/',
    title: 'Giới thiệu nền tảng học tập ezonthi',
    description: 'Tìm hiểu cách ezonthi tổ chức lý thuyết, dạng bài, luyện tập, sổ lỗi sai, lộ trình học và đề thi thật cho học sinh lớp 9 đến lớp 12.',
    h1: 'Giới thiệu nền tảng ezonthi',
    intro: 'ezonthi giúp học sinh lớp 9–12 học kiến thức, luyện theo từng dạng bài và làm đề thi thật trong cùng một trải nghiệm.',
    sections: [{ heading: 'Học theo tiến độ của chính em', paragraphs: ['Dữ liệu học tập được tổ chức theo lớp, môn, chương và dạng bài để học sinh biết mình cần học gì tiếp theo.'] }],
    links: [
      { label: 'Luyện thi TN THPT 2026/2027', href: '/luyen-thi-thpt-2026-2027/', description: 'Lộ trình 5 môn Lớp 12 chuẩn GDPT 2018.' },
      { label: 'Đề thi thật Lớp 12', href: '/de-thi-that-lop-12/', description: '23 đề thi thật từ Bộ GD&ĐT và các Sở/trường.' },
      { label: 'Ôn thi vào 10', href: '/on-thi-vao-10/', description: 'Xem lộ trình dành cho học sinh lớp 9.' },
      { label: 'Ôn tập lớp 10', href: '/lop-10/', description: 'Xem các môn học lớp 10.' },
      { label: 'Đề thi thật Lớp 11', href: '/de-thi-that-lop-11/', description: '20 đề thi thật HK1 & HK2 từ các Sở/trường.' },
      { label: 'Ôn tập lớp 11', href: '/lop-11/', description: '5 môn học Lớp 11 chuẩn GDPT 2018.' }
    ]
  },
  ...(monetizationEnabled
    ? [{
        route: '/premium/',
        title: 'Gói học tập Premium | ezonthi',
        description: 'Tìm hiểu quyền lợi gói Premium trên ezonthi dành cho học sinh muốn mở rộng lộ trình và nội dung luyện tập.',
        h1: 'Gói học tập Premium trên ezonthi',
        intro: 'So sánh quyền lợi trước khi lựa chọn gói học phù hợp với nhu cầu.',
        sections: [{ heading: 'Chỉ nâng cấp khi em cần', paragraphs: ['Học sinh vẫn có thể tìm hiểu lộ trình và nội dung nền tảng trước khi quyết định nâng cấp.'] }],
        links: [{ label: 'Xem lộ trình', href: '/roadmap/', description: 'Kiểm tra nội dung học hiện có.' }]
      }]
    : []),
  {
    route: '/support/',
    title: 'Hỗ trợ và góp ý | ezonthi',
    description: 'Liên hệ hỗ trợ, báo lỗi nội dung hoặc gửi góp ý cải thiện nền tảng học tập ezonthi.',
    h1: 'Hỗ trợ và góp ý cho ezonthi',
    intro: 'Gửi thông tin rõ ràng về môn, lớp và câu hỏi để đội ngũ có thể kiểm tra nhanh hơn.',
    sections: [{ heading: 'Khi báo lỗi nội dung', paragraphs: ['Hãy cho biết tên dạng bài, nội dung câu hỏi và điểm em thấy chưa hợp lý.'] }],
    links: [{ label: 'Về trang chủ', href: '/', description: 'Quay lại chọn lộ trình học.' }]
  }
];

for (const page of publicPages) {
  const route = normalizeRoute(page.route);
  const topics = curriculumSummary[route];
  const extraHtml = renderCurriculumHtml(topics);
  const subjectMeta = getSubjectPageMeta(route);
  const body = staticShell({ h1: page.h1, intro: page.intro, sections: page.sections, links: page.links, extraHtml });
  const shellHtml = renderLandingShell({
    route,
    eyebrow: page.eyebrow || 'ezonthi · Học đúng trọng tâm',
    h1: page.h1,
    intro: page.intro,
    primaryHref: page.links?.[0]?.href || '/dashboard/',
  });
  const cleanSubjectName = (page.eyebrow || page.h1).split('·')[0].trim();
  const jsonLd = subjectMeta
    ? [
        breadcrumb([
          { name: 'Trang chủ', route: '/' },
          { name: subjectMeta.gradeLabel, route: subjectMeta.hubRoute },
          { name: cleanSubjectName, route },
        ]),
        {
          '@context': 'https://schema.org',
          '@type': 'Course',
          name: cleanSubjectName,
          description: page.description,
          courseCode: `${subjectMeta.gradeCode}-${subjectMeta.subjectCode}`,
          url: canonical(route),
          provider: {
            '@type': 'EducationalOrganization',
            name: 'ezonthi',
            sameAs: DOMAIN,
            url: DOMAIN,
          },
        },
      ]
    : breadcrumb([
        { name: 'Trang chủ', route: '/' },
        ...(route === '/' ? [] : [{ name: page.h1, route }]),
      ]);
  writePage(route, injectSeo(htmlTemplate, {
    title: page.title,
    description: page.description,
    canonicalUrl: canonical(route),
    body,
    shellHtml,
    jsonLd,
  }));
}

const subjectLanding = key => {
  const map = {
    'g9-math': '/on-thi-vao-10/toan/',
    'g9-english': '/on-thi-vao-10/tieng-anh/',
    'g10-math': '/lop-10/toan/',
    'g10-english': '/lop-10/tieng-anh/',
    'g10-physics': '/lop-10/vat-ly/',
    'g10-chemistry': '/lop-10/hoa-hoc/',
    'g10-biology': '/lop-10/sinh-hoc/',
    'g10-history': '/lop-10/lich-su/',
    'g11-math': '/lop-11/toan/',
    'g11-english': '/lop-11/tieng-anh/',
    'g11-physics': '/lop-11/vat-ly/',
    'g11-chemistry': '/lop-11/hoa-hoc/',
    'g11-biology': '/lop-11/sinh-hoc/',
    'g12-math': '/lop-12/toan/',
    'g12-physics': '/lop-12/vat-ly/',
    'g12-chemistry': '/lop-12/hoa-hoc/',
    'g12-english': '/lop-12/tieng-anh/',
    'g12-biology': '/lop-12/sinh-hoc/'
  };
  return map[key] || '/roadmap/';
};

for (const item of questionTypes) {
  const route = `/question-types/${item.id}/`;
  const title = `${item.name} – ${item.subject} ${item.grade} | ezonthi`;
  const description = `${item.description} Xem kiến thức cần nhớ, dấu hiệu nhận biết, lỗi thường gặp và luyện tập dạng ${item.name} trên ezonthi.`.slice(0, 300);
  const sections = [
    ...(item.theory.length ? [{ heading: 'Kiến thức cần nhớ', paragraphs: item.theory.slice(0, 8) }] : []),
    ...(item.recognitionSigns.length ? [{ heading: 'Dấu hiệu nhận biết', paragraphs: [], bullets: item.recognitionSigns.slice(0, 8) }] : []),
    ...(item.solvingSteps.length ? [{ heading: 'Các bước làm bài', paragraphs: [], bullets: item.solvingSteps.slice(0, 8) }] : []),
    ...(item.commonMistakes.length ? [{ heading: 'Lỗi thường gặp', paragraphs: [], bullets: item.commonMistakes.slice(0, 8) }] : [])
  ];
  const body = staticShell({
    h1: item.name,
    intro: `${item.subject} ${item.grade}. ${item.description}`,
    sections,
    links: [
      { label: `Xem nội dung ${item.subject} ${item.grade}`, href: subjectLanding(item.subjectKey), description: 'Quay lại trang môn học.' },
      { label: 'Luyện dạng bài này', href: `/practice/${item.id}/`, description: 'Làm câu hỏi sau khi đã đọc lý thuyết.' }
    ]
  });
  const schemas = [
    breadcrumb([
      { name: 'Trang chủ', route: '/' },
      { name: `${item.subject} ${item.grade}`, route: subjectLanding(item.subjectKey) },
      { name: item.name, route }
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'LearningResource',
      name: item.name,
      description: item.description,
      educationalLevel: item.grade,
      teaches: item.name,
      inLanguage: 'vi',
      url: canonical(route)
    }
  ];
  writePage(route, injectSeo(htmlTemplate, { title, description, canonicalUrl: canonical(route), body, jsonLd: schemas }));

  const practiceRoute = `/practice/${item.id}/`;
  const practiceBody = staticShell({
    h1: `Luyện tập: ${item.name}`,
    intro: `Phần làm bài tương tác cho dạng ${item.name}. Hãy đọc kiến thức và phương pháp trước khi luyện tập.`,
    links: [{ label: 'Đọc lý thuyết dạng bài', href: route, description: 'Xem phần cần nhớ và lỗi thường gặp.' }]
  });
  writePage(practiceRoute, injectSeo(htmlTemplate, {
    title: `Luyện tập ${item.name} | ezonthi`,
    description: `Luyện tập dạng ${item.name} ${item.subject} ${item.grade} trên ezonthi.`,
    canonicalUrl: canonical(route),
    robots: 'noindex, follow',
    body: practiceBody
  }));
}

const noIndexPages = [
  ['/dashboard/', 'Bảng điều khiển học tập'],
  ['/roadmap/', 'Lộ trình học cá nhân'],
  ['/practice/', 'Luyện tập'],
  ['/exam/', 'Thi thử và kiểm tra'],
  ['/ai-tutor/', 'Gia sư học tập'],
  ['/mistakes/', 'Sổ lỗi sai'],
  ['/teacher/', 'Góc giáo viên'],
  ...(monetizationEnabled ? [] : [['/premium/', 'Mở khóa miễn phí 100%']]),
  ...(monetizationEnabled ? [['/affiliate/', 'Góc đối tác']] : []),
  ['/vocabulary/', 'Luyện từ vựng'],
  ['/grammar/', 'Cẩm nang ngữ pháp'],
  ['/news/', 'Bảng tin']
];

for (const [route, h1] of noIndexPages) {
  writePage(route, injectSeo(htmlTemplate, {
    title: `${h1} | ezonthi`,
    description: `${h1} dành cho người dùng ezonthi.`,
    canonicalUrl: canonical(route),
    robots: 'noindex, follow',
    body: staticShell({ h1, intro: 'Nội dung tương tác được tải khi em mở trang.', links: [{ label: 'Về trang chủ', href: '/', description: '' }] })
  }));
}

const notFound = injectSeo(htmlTemplate, {
  title: 'Không tìm thấy trang | ezonthi',
  description: 'Địa chỉ này không tồn tại trên ezonthi.',
  canonicalUrl: `${DOMAIN}/404/`,
  robots: 'noindex, nofollow',
  staticOnly: true,
  body: staticShell({ h1: 'Không tìm thấy trang', intro: 'Đường dẫn có thể đã thay đổi hoặc không tồn tại.', links: [{ label: 'Về trang chủ', href: '/', description: 'Chọn lại nội dung cần học.' }] })
}).replace(/<script type="module"[\s\S]*?<\/script>/, '');
fs.writeFileSync(path.join(DIST_DIR, '404.html'), notFound, 'utf8');

console.log(`✅ Prerender: ${publicPages.length} trang công khai, ${questionTypes.length} dạng bài, ${questionTypes.length} trang luyện tập noindex và ${noIndexPages.length} trang ứng dụng.`);
