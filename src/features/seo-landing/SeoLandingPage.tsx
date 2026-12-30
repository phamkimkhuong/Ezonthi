import React from 'react';
import {
  ArrowRight,
  FileCheck2,
  HelpCircle,
  Layers,
  ShieldCheck,
  Target,
} from 'lucide-react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { SeoHead } from '@/components/common/SeoHead';
import { createBreadcrumbSchema, createCourseSchema } from '@/utils/seoSchemas';
import { getSeoLandingPage } from '@/seo/landingPages';
import { GRADE_CATALOG, parseLandingRoute, REAL_PLATFORM_STATS } from './data/catalogData';
import { InteractiveQuizHero } from './components/InteractiveQuizHero';
import { AcademicSeoSections } from './components/AcademicSeoSections';
import { GradeHubView } from './components/GradeHubView';
import { ExamCatalogView } from './components/ExamCatalogView';
import { SubjectDetailLandingView } from './components/SubjectDetailLandingView';

const GuidedLearningJourney = React.lazy(() =>
  import('./components/GuidedLearningJourney').then(m => ({ default: m.GuidedLearningJourney }))
);
const GradeSubjectTabs = React.lazy(() =>
  import('./components/GradeSubjectTabs').then(m => ({ default: m.GradeSubjectTabs }))
);
const TargetScoreCalculator = React.lazy(() =>
  import('./components/TargetScoreCalculator').then(m => ({ default: m.TargetScoreCalculator }))
);

const SeoLandingPage: React.FC = () => {
  const location = useLocation();
  const page = getSeoLandingPage(location.pathname);

  if (!page) return <Navigate to="/" replace />;

  const parsed = parseLandingRoute(page.route);
  const isHomePage = parsed.kind === 'home';

  const breadcrumb = createBreadcrumbSchema([
    { name: 'Trang chủ', item: '/' },
    ...(isHomePage ? [] : [{ name: page.h1, item: page.route }]),
  ]);

  if (parsed.kind === 'exam_catalog' && parsed.grade) {
    return (
      <>
        <SeoHead title={page.title} description={page.description} canonicalUrl={page.route} jsonLd={breadcrumb} />
        <ExamCatalogView page={page} defaultGrade={parsed.grade} />
      </>
    );
  }

  if (parsed.kind === 'grade_hub' && parsed.gradeEntry) {
    return (
      <>
        <SeoHead title={page.title} description={page.description} canonicalUrl={page.route} jsonLd={breadcrumb} />
        <GradeHubView page={page} gradeEntry={parsed.gradeEntry} />
      </>
    );
  }

  if (parsed.kind === 'subject_detail' && parsed.gradeEntry && parsed.subjectMeta) {
    const subjectBreadcrumb = createBreadcrumbSchema([
      { name: 'Trang chủ', item: '/' },
      { name: parsed.gradeEntry.shortLabel, item: parsed.gradeEntry.hubHref },
      { name: parsed.subjectMeta.name, item: page.route },
    ]);
    const courseSchema = createCourseSchema({
      name: parsed.subjectMeta.name,
      description: page.description,
      url: page.route,
      courseCode: `${parsed.gradeEntry.grade}-${parsed.subjectMeta.code}`,
    });
    return (
      <>
        <SeoHead
          title={page.title}
          description={page.description}
          canonicalUrl={page.route}
          jsonLd={[subjectBreadcrumb, courseSchema]}
        />
        <SubjectDetailLandingView page={page} gradeEntry={parsed.gradeEntry} subjectMeta={parsed.subjectMeta} />
      </>
    );
  }

  // Chỉ trang chủ (`/`) mới hiển thị Hero marketing đầy đủ — dùng 100% số liệu thật kiểm chứng được.
  return (
    <div className="w-full bg-background min-h-screen overflow-x-clip">
      <SeoHead
        title={page.title}
        description={page.description}
        canonicalUrl={page.route}
        jsonLd={breadcrumb}
      />

      {/* HERO SECTION — Academic Cobalt Banner (K-emis style) */}
      <section className="academic-hero-banner text-white">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
          <div className="grid lg:grid-cols-[1.12fr_1.08fr] gap-10 lg:gap-12 items-center">
            <div className="space-y-5 text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-100/90">
                {page.eyebrow}
              </p>

              <h1 className="text-3xl sm:text-4xl lg:text-[3.1rem] font-bold tracking-[-0.025em] text-white leading-[1.15] max-w-2xl">
                Làm chủ từng dạng bài,{' '}
                <span className="text-sky-200 whitespace-nowrap">bứt phá điểm thi</span>{' '}
                cùng ezonthi
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-blue-100 font-normal max-w-xl">
                {page.intro}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  to="/dashboard/"
                  className="inline-flex items-center gap-2 rounded-lg bg-white text-[#0a4696] hover:bg-blue-50 px-6 py-3 text-sm sm:text-base font-semibold transition-colors shadow-sm"
                >
                  <span>Bắt đầu học ngay</span>
                  <ArrowRight size={17} />
                </Link>
                <Link
                  to="/de-thi-that-lop-12/"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 hover:bg-white/15 px-5 py-3 text-sm sm:text-base font-medium text-white transition-colors"
                >
                  <FileCheck2 size={17} />
                  <span>Duyệt {REAL_PLATFORM_STATS.totalOfficialExams} đề thi thật</span>
                </Link>
              </div>

              {/* Real Grade Quick-Pick Links */}
              <div className="pt-2 flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-blue-100/80 mr-1">Chọn nhanh:</span>
                {GRADE_CATALOG.map(entry => (
                  <Link
                    key={entry.grade}
                    to={entry.hubHref}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-medium text-white transition-colors"
                  >
                    <span>{entry.shortLabel}</span>
                    {entry.totalRealExams > 0 && (
                      <span className="text-[11px] text-sky-200 tabular-nums">
                        · {entry.totalRealExams} đề
                      </span>
                    )}
                  </Link>
                ))}
              </div>
            </div>

            <div className="w-full text-foreground">
              <InteractiveQuizHero />
            </div>
          </div>
        </div>
      </section>

      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-16 md:space-y-20">
        {/* METRICS BAR — 100% SỐ LIỆU THẬT TỪ KHO DỮ LIỆU */}
        <section className="w-full reveal-on-scroll" aria-label="Quy mô học liệu thật trên ezonthi">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 p-6 sm:p-8 rounded-xl bg-card border border-border">
            <div className="text-center sm:text-left space-y-1">
              <p className="text-3xl sm:text-4xl font-bold text-primary tabular-nums">
                {REAL_PLATFORM_STATS.totalOfficialExams}
              </p>
              <p className="text-xs sm:text-sm text-muted-foreground font-medium">Đề thi thật Sở &amp; trường</p>
            </div>
            <div className="text-center sm:text-left space-y-1 border-l border-border pl-4 sm:pl-6">
              <p className="text-3xl sm:text-4xl font-bold text-primary tabular-nums">
                {REAL_PLATFORM_STATS.totalOfficialQuestions.toLocaleString('vi-VN')}
              </p>
              <p className="text-xs sm:text-sm text-muted-foreground font-medium">Câu thi thật kèm ảnh gốc</p>
            </div>
            <div className="text-center sm:text-left space-y-1 border-l border-border pl-4 sm:pl-6">
              <p className="text-3xl sm:text-4xl font-bold text-primary tabular-nums">
                {REAL_PLATFORM_STATS.totalQuestionTypes}
              </p>
              <p className="text-xs sm:text-sm text-muted-foreground font-medium">Dạng bài chuẩn GDPT 2018</p>
            </div>
            <div className="text-center sm:text-left space-y-1 border-l border-border pl-4 sm:pl-6">
              <p className="text-3xl sm:text-4xl font-bold text-primary tabular-nums">100%</p>
              <p className="text-xs sm:text-sm text-muted-foreground font-medium">Lời giải chi tiết từng bước</p>
            </div>
          </div>
        </section>

        {/* THE GUIDED LEARNING JOURNEY */}
        <React.Suspense fallback={<div className="min-h-[420px]" aria-hidden="true" />}>
          <GuidedLearningJourney />
        </React.Suspense>

        {/* GRADE & SUBJECT EXPLORER */}
        <React.Suspense fallback={<div className="min-h-[460px]" aria-hidden="true" />}>
          <GradeSubjectTabs defaultGradeId="grade-12" />
        </React.Suspense>

        {/* INTERACTIVE TARGET SCORE CALCULATOR */}
        <React.Suspense fallback={<div className="min-h-[380px]" aria-hidden="true" />}>
          <TargetScoreCalculator />
        </React.Suspense>

        {/* THE 3-STEP MASTERY METHOD */}
        <section className="w-full py-10 md:py-14" aria-labelledby="workflow-heading">
          <div className="text-center max-w-2xl mx-auto mb-10 reveal-on-scroll">
            <div className="badge-capsule mb-3">
              <Layers size={14} />
              <span>Phương Pháp Học Gọn</span>
            </div>
            <h2 id="workflow-heading" className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-foreground">
              Một buổi học gọn gàng <span className="text-primary">trong 3 bước</span>
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-muted-foreground font-medium">
              Nắm chắc từng dạng trước khi làm đề tổng hợp, tránh học lan man hoặc học tủ.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 reveal-group">
            <div className="bento-card p-6 sm:p-7">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground font-bold text-sm mb-4">
                01
              </span>
              <h3 className="text-lg font-bold text-foreground">Đọc kiến thức cốt lõi</h3>
              <p className="mt-2 text-xs sm:text-sm text-muted-foreground font-medium leading-relaxed">
                Tóm tắt súc tích công thức, dấu hiệu nhận biết và các lỗi thường gặp cho từng dạng bài.
              </p>
            </div>

            <div className="bento-card p-6 sm:p-7 border-primary/30">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground font-bold text-sm mb-4">
                02
              </span>
              <h3 className="text-lg font-bold text-foreground">Luyện đề thi thật có bấm giờ</h3>
              <p className="mt-2 text-xs sm:text-sm text-muted-foreground font-medium leading-relaxed">
                Làm đề chính thức từ Bộ, Sở GD&amp;ĐT và trường THPT với cấu trúc mới (MCQ, Đúng/Sai, Trả lời ngắn).
              </p>
            </div>

            <div className="bento-card p-6 sm:p-7">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground font-bold text-sm mb-4">
                03
              </span>
              <h3 className="text-lg font-bold text-foreground">Đối chiếu ảnh gốc &amp; sửa lỗi</h3>
              <p className="mt-2 text-xs sm:text-sm text-muted-foreground font-medium leading-relaxed">
                Xem lời giải chi tiết, đối chiếu ảnh trang đề gốc và tự động gom câu sai vào Sổ lỗi sai để ôn lại.
              </p>
            </div>
          </div>
        </section>

        {/* TRANSPARENT QUALITY COMMITMENT (Thay thế testimonial mẫu bằng cam kết thực chất) */}
        <section className="w-full py-6" aria-labelledby="quality-heading">
          <div className="max-w-2xl mb-8 reveal-on-scroll">
            <div className="badge-capsule mb-2.5">
              <ShieldCheck size={14} className="text-emerald-600 dark:text-emerald-400" />
              <span>Minh Bạch Học Liệu</span>
            </div>
            <h2 id="quality-heading" className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
              Vì sao đề thi trên ezonthi <span className="text-primary">dễ kiểm chứng?</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 reveal-group">
            <div className="bento-card p-6 space-y-2.5">
              <FileCheck2 size={22} className="text-emerald-600 dark:text-emerald-400" />
              <h3 className="text-base font-bold text-foreground">Đính kèm ảnh trang đề gốc</h3>
              <p className="text-xs sm:text-sm text-muted-foreground font-medium leading-relaxed">
                Từng đề thi thật đều gắn kèm ảnh scan đề gốc trắng sạch và hình vẽ SVG sắc nét ({REAL_PLATFORM_STATS.totalDiagrams} hình vẽ) để học sinh đối chiếu bất cứ lúc nào.
              </p>
            </div>

            <div className="bento-card p-6 space-y-2.5">
              <Target size={22} className="text-primary" />
              <h3 className="text-base font-bold text-foreground">Chấm sát quy chế mới</h3>
              <p className="text-xs sm:text-sm text-muted-foreground font-medium leading-relaxed">
                Hỗ trợ đầy đủ Trắc nghiệm A/B/C/D, Đúng/Sai độc lập từng ý a–d, Trả lời ngắn chấp nhận cả dấu phẩy/chấm và Tự luận có thang điểm HDC.
              </p>
            </div>

            <div className="bento-card p-6 space-y-2.5">
              <ShieldCheck size={22} className="text-primary" />
              <h3 className="text-base font-bold text-foreground">Không bịa nội dung thiếu nguồn</h3>
              <p className="text-xs sm:text-sm text-muted-foreground font-medium leading-relaxed">
                Các đề Tiếng Anh không có tệp âm thanh gốc sẽ giữ đúng thang điểm phần viết thực tế (5–9 điểm) thay vì tự bịa lời thoại bài nghe.
              </p>
            </div>
          </div>
        </section>

        {/* SEO Academic Sections */}
        <AcademicSeoSections page={page} showLinks={true} />

        {/* CTA Banner */}
        <section className="w-full pt-4 pb-8 reveal-on-scroll" aria-label="Bắt đầu học ngay">
          <div className="academic-hero-banner rounded-xl text-white p-8 sm:p-12">
            <div className="max-w-3xl space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-blue-100/90">
                Sẵn sàng cho kỳ thi quan trọng
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-tight">
                Bắt đầu ôn tập có lộ trình cùng ezonthi ngay hôm nay
              </h2>
              <p className="text-sm sm:text-base text-blue-100 font-normal leading-relaxed max-w-2xl">
                Truy cập lộ trình các môn lớp 9–12, luyện {REAL_PLATFORM_STATS.totalOfficialExams} đề thi thật kèm ảnh đề gốc và lưu lỗi sai tự động trên mọi thiết bị.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  to="/dashboard/"
                  className="inline-flex items-center gap-2 rounded-lg bg-white text-[#0a4696] px-6 py-3 text-sm sm:text-base font-semibold hover:bg-blue-50 transition-colors"
                >
                  <span>Vào lớp học miễn phí</span>
                  <ArrowRight size={17} />
                </Link>
                <Link
                  to="/about/"
                  className="inline-flex items-center gap-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/25 text-white px-5 py-3 text-sm sm:text-base font-medium transition-colors"
                >
                  <HelpCircle size={16} />
                  <span>Tìm hiểu thêm</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default SeoLandingPage;
