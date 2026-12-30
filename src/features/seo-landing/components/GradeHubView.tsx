import React from 'react';
import { ArrowRight, FileCheck2, GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { SeoLandingPageConfig } from '@/seo/landingPages';
import { GRADE_CATALOG, type GradeCatalogEntry } from '../data/catalogData';
import { SubjectIcon } from './SubjectIcon';
import { AcademicSeoSections } from './AcademicSeoSections';

interface GradeHubViewProps {
  page: SeoLandingPageConfig;
  gradeEntry: GradeCatalogEntry;
}

export const GradeHubView: React.FC<GradeHubViewProps> = ({ page, gradeEntry }) => {
  const defaultRoadmapHref = `/app/${gradeEntry.grade}/${gradeEntry.defaultSubject}/roadmap/`;

  return (
    <div className="w-full min-h-screen bg-background">
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-12 md:space-y-16">
        {/* Compact Grade Hub Header (Không lặp Hero marketing / fake stats) */}
        <section className="space-y-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="badge-capsule">
                <GraduationCap size={14} className="text-primary" />
                <span>{page.eyebrow}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-foreground leading-[1.15]">
                {page.h1}
              </h1>
              <p className="text-sm sm:text-base text-muted-foreground font-medium leading-relaxed max-w-2xl">
                {page.intro}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Link
                to={defaultRoadmapHref}
                className="inline-flex items-center gap-2 rounded-lg bg-primary hover:bg-primary/90 px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors"
              >
                <span>Vào học ngay</span>
                <ArrowRight size={16} />
              </Link>
              {gradeEntry.examCatalogHref && gradeEntry.totalRealExams > 0 && (
                <Link
                  to={gradeEntry.examCatalogHref}
                  className="inline-flex items-center gap-2 rounded-lg border border-emerald-600/30 bg-emerald-50 dark:bg-emerald-950/30 hover:bg-emerald-100/70 dark:hover:bg-emerald-950/50 px-5 py-2.5 text-sm font-semibold text-emerald-700 dark:text-emerald-300 transition-colors"
                >
                  <FileCheck2 size={16} />
                  <span>{gradeEntry.totalRealExams} đề thi thật</span>
                </Link>
              )}
            </div>
          </div>

          {/* Quick Grade Switcher Strip */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-border/70">
            <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mr-1">Chuyển khối:</span>
            {GRADE_CATALOG.map(entry => {
              const active = entry.grade === gradeEntry.grade;
              return (
                <Link
                  key={entry.grade}
                  to={entry.hubHref}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                    active
                      ? 'bg-primary text-primary-foreground border-primary shadow-2xs'
                      : 'bg-card text-muted-foreground hover:text-foreground border-border/80 hover:border-border'
                  }`}
                >
                  {entry.shortLabel}
                </Link>
              );
            })}
          </div>
        </section>

        {/* Subject Cards Grid — Nội dung chính ngay màn hình đầu */}
        <section aria-label="Danh sách môn học">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {gradeEntry.subjects.map(sub => (
              <div
                key={sub.id}
                className="bento-card p-6 flex flex-col justify-between group hover:border-primary/50 hover:shadow-xl transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${sub.colorClass} shadow-2xs`}>
                      <SubjectIcon subject={sub.code} size={22} />
                    </span>
                    <span className="text-[11px] font-bold text-muted-foreground px-2.5 py-1 rounded-full bg-secondary border border-border/80">
                      {sub.badge}
                    </span>
                  </div>

                  <Link to={sub.href} className="block mt-4">
                    <h2 className="text-lg sm:text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                      {sub.name}
                    </h2>
                  </Link>
                  <p className="mt-2 text-xs sm:text-sm text-muted-foreground font-medium leading-relaxed line-clamp-2">
                    {sub.description}
                  </p>
                  <p className="mt-3 text-[11px] font-bold text-foreground/80">
                    {sub.curriculumDepth}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-border/80 flex items-center gap-2">
                  <Link
                    to={sub.roadmapHref}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground px-3.5 py-2.5 text-xs font-semibold transition-colors"
                  >
                    <span>Vào lộ trình</span>
                    <ArrowRight size={13} />
                  </Link>
                  {sub.examHref && sub.realExamCount > 0 && (
                    <Link
                      to={sub.examHref}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-border bg-secondary/60 hover:bg-secondary text-foreground px-3.5 py-2.5 text-xs font-bold transition-colors whitespace-nowrap"
                    >
                      <FileCheck2 size={13} className="text-emerald-600 dark:text-emerald-400" />
                      <span>{sub.realExamCount} đề</span>
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Banner trỏ sang Kho đề thi thật nếu khối có dữ liệu R2 */}
        {gradeEntry.examCatalogHref && gradeEntry.totalRealExams > 0 && (
          <section className="rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.06] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                <FileCheck2 size={14} /> Ngân hàng đề kiểm chứng từ nguồn thật
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                {gradeEntry.totalRealExams} đề thi thật {gradeEntry.shortLabel} ({gradeEntry.totalRealQuestions.toLocaleString('vi-VN')} câu hỏi)
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground font-medium">
                Đính kèm ảnh từng trang đề gốc, hình vẽ tách nét và lời giải chi tiết từng bước.
              </p>
            </div>
            <Link
              to={gradeEntry.examCatalogHref}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 text-xs sm:text-sm font-bold shadow-sm transition-colors shrink-0"
            >
              <span>Duyệt toàn bộ đề thật</span>
              <ArrowRight size={15} />
            </Link>
          </section>
        )}

        {/* Academic SEO Sections */}
        <AcademicSeoSections page={page} showLinks={false} />
      </main>
    </div>
  );
};
