import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, BookOpen, FileCheck2, MapPin, Timer } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { MockExam } from '@/types';
import type { SeoLandingPageConfig } from '@/seo/landingPages';
import { examDataService } from '@/services/examDataService';
import {
  formatExamCardTitle,
  formatExamCategoryLabel,
} from '@/features/exam-engine/utils/examFormatters';
import type { GradeCatalogEntry, GradeSubjectMeta } from '../data/catalogData';
import { SubjectIcon } from './SubjectIcon';
import { AcademicSeoSections } from './AcademicSeoSections';

interface SubjectDetailLandingViewProps {
  page: SeoLandingPageConfig;
  gradeEntry: GradeCatalogEntry;
  subjectMeta: GradeSubjectMeta;
}

export const SubjectDetailLandingView: React.FC<SubjectDetailLandingViewProps> = ({
  page,
  gradeEntry,
  subjectMeta,
}) => {
  const [revision, setRevision] = useState(() => examDataService.getRevision());

  useEffect(() => {
    return examDataService.subscribe(() => setRevision(examDataService.getRevision()));
  }, []);

  useEffect(() => {
    if (subjectMeta.realExamCount > 0) {
      void examDataService.ensureCourseManifestLoaded(gradeEntry.grade, subjectMeta.code);
    }
  }, [gradeEntry.grade, subjectMeta.code, subjectMeta.realExamCount]);

  const previewExams = useMemo<MockExam[]>(() => {
    if (subjectMeta.realExamCount <= 0) return [];
    return examDataService.getExternalExams(gradeEntry.grade, subjectMeta.code).slice(0, 6);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gradeEntry.grade, subjectMeta.code, subjectMeta.realExamCount, revision]);

  return (
    <div className="w-full min-h-screen bg-background">
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-12">
        {/* Compact Subject Header */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-muted-foreground">
            <Link to="/" className="hover:text-primary transition-colors">Trang chủ</Link>
            <span>/</span>
            <Link to={gradeEntry.hubHref} className="hover:text-primary transition-colors">{gradeEntry.shortLabel}</Link>
            <span>/</span>
            <span className="text-foreground font-bold">{subjectMeta.name}</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex items-start gap-4 max-w-3xl">
              <span className={`flex h-14 w-14 items-center justify-center rounded-2xl border shrink-0 ${subjectMeta.colorClass}`}>
                <SubjectIcon subject={subjectMeta.code} size={26} />
              </span>
              <div className="space-y-2">
                <h1 className="text-3xl sm:text-4xl font-black tracking-[-0.03em] text-foreground leading-[1.15]">
                  {page.h1}
                </h1>
                <p className="text-sm sm:text-base text-muted-foreground font-medium leading-relaxed">
                  {page.intro}
                </p>
                <p className="text-xs font-bold text-primary">
                  {subjectMeta.sgkBadge} · {subjectMeta.curriculumDepth}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Link
                to={subjectMeta.roadmapHref}
                className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-black text-primary-foreground shadow-md shadow-primary/20"
              >
                <span>Vào lộ trình</span>
                <ArrowRight size={16} />
              </Link>
              {subjectMeta.examHref && (
                <Link
                  to={subjectMeta.examHref}
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/15 px-5 py-3 text-sm font-bold text-emerald-700 dark:text-emerald-300 transition-colors"
                >
                  <FileCheck2 size={16} />
                  <span>{subjectMeta.realExamCount > 0 ? `${subjectMeta.realExamCount} đề thi thật` : 'Phòng thi thử'}</span>
                </Link>
              )}
            </div>
          </div>
        </section>

        {/* Live preview of real R2 exams for this exact subject */}
        {previewExams.length > 0 && (
          <section className="space-y-4" aria-label="Đề thi thật nổi bật">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-xl sm:text-2xl font-black text-foreground">
                Đề thi thật mới nhất ({subjectMeta.realExamCount} đề)
              </h2>
              {subjectMeta.examHref && (
                <Link
                  to={subjectMeta.examHref}
                  className="inline-flex items-center gap-1 text-xs font-extrabold text-primary hover:underline"
                >
                  Xem tất cả <ArrowRight size={13} />
                </Link>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {previewExams.map(exam => (
                <Link
                  key={exam.id}
                  to={subjectMeta.examHref || `/app/${gradeEntry.grade}/${subjectMeta.code}/exam`}
                  className="bento-card p-5 flex flex-col justify-between group hover:border-primary/50 transition-all"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-md bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                        {formatExamCategoryLabel(exam)}
                      </span>
                      {(exam.province || exam.academicYear) && (
                        <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 px-2 py-0.5 text-[10px] font-bold">
                          <MapPin size={10} />
                          {[exam.province, exam.academicYear].filter(Boolean).join(' · ')}
                        </span>
                      )}
                    </div>
                    <h3 className="text-sm sm:text-base font-black text-foreground group-hover:text-primary transition-colors line-clamp-2">
                      {formatExamCardTitle(exam)}
                    </h3>
                  </div>
                  <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-2">
                      <span className="inline-flex items-center gap-1"><Timer size={12} /> {exam.duration}′</span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1"><BookOpen size={12} /> {exam.questionIds.length} câu</span>
                    </span>
                    <span className="font-extrabold text-primary inline-flex items-center gap-1">
                      Thi ngay <ArrowRight size={12} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        <AcademicSeoSections page={page} showLinks={true} />
      </main>
    </div>
  );
};
