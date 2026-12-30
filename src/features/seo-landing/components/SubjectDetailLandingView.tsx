import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, BookOpen, FileCheck2, ListOrdered, MapPin, Timer } from 'lucide-react';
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

interface CurriculumQuestionTypeRef {
  id?: string;
  name: string;
}

interface CurriculumTopicSummary {
  id: string;
  name: string;
  tier?: number;
  questionTypeCount: number;
  questionTypes: CurriculumQuestionTypeRef[];
}

type CurriculumSummaryMap = Record<string, CurriculumTopicSummary[]>;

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
  const [topics, setTopics] = useState<CurriculumTopicSummary[] | null>(null);

  useEffect(() => {
    return examDataService.subscribe(() => setRevision(examDataService.getRevision()));
  }, []);

  useEffect(() => {
    if (subjectMeta.realExamCount > 0) {
      void examDataService.ensureCourseManifestLoaded(gradeEntry.grade, subjectMeta.code);
    }
  }, [gradeEntry.grade, subjectMeta.code, subjectMeta.realExamCount]);

  useEffect(() => {
    let cancelled = false;
    setTopics(null);
    void import('@/seo/generatedCurriculumSummary.json')
      .then(mod => {
        if (cancelled) return;
        const map = mod.default as CurriculumSummaryMap;
        setTopics(map[page.route] ?? []);
      })
      .catch(() => {
        if (!cancelled) setTopics([]);
      });
    return () => {
      cancelled = true;
    };
  }, [page.route]);

  const previewExams = useMemo<MockExam[]>(() => {
    if (subjectMeta.realExamCount <= 0) return [];
    return examDataService.getExternalExams(gradeEntry.grade, subjectMeta.code).slice(0, 6);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gradeEntry.grade, subjectMeta.code, subjectMeta.realExamCount, revision]);

  const totalQuestionTypes = useMemo(
    () => (topics ?? []).reduce((sum, topic) => sum + topic.questionTypeCount, 0),
    [topics]
  );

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
                <h1 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-foreground leading-[1.15]">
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
                className="inline-flex items-center gap-2 rounded-lg bg-primary hover:bg-primary/90 px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors"
              >
                <span>Vào lộ trình</span>
                <ArrowRight size={16} />
              </Link>
              {subjectMeta.examHref && (
                <Link
                  to={subjectMeta.examHref}
                  className="inline-flex items-center gap-2 rounded-lg border border-emerald-600/30 bg-emerald-50 dark:bg-emerald-950/30 hover:bg-emerald-100/70 dark:hover:bg-emerald-950/50 px-5 py-2.5 text-sm font-semibold text-emerald-700 dark:text-emerald-300 transition-colors"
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
              <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                Đề thi thật mới nhất ({subjectMeta.realExamCount} đề)
              </h2>
              {subjectMeta.examHref && (
                <Link
                  to={subjectMeta.examHref}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                >
                  Xem tất cả <ArrowRight size={13} />
                </Link>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {previewExams.map(exam => (
                <Link
                  key={exam.id}
                  to={subjectMeta.examHref || `/app/${gradeEntry.grade}/${subjectMeta.code}/exam/`}
                  className="bento-card p-5 flex flex-col justify-between group hover:border-primary/50 transition-all"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-md bg-blue-500/10 text-blue-700 dark:text-blue-300 border border-blue-500/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider">
                        {formatExamCategoryLabel(exam)}
                      </span>
                      {(exam.province || exam.academicYear) && (
                        <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 px-2 py-0.5 text-[10px] font-bold">
                          <MapPin size={10} />
                          {[exam.province, exam.academicYear].filter(Boolean).join(' · ')}
                        </span>
                      )}
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                      {formatExamCardTitle(exam)}
                    </h3>
                  </div>
                  <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-2">
                      <span className="inline-flex items-center gap-1"><Timer size={12} /> {exam.duration}′</span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1"><BookOpen size={12} /> {exam.questionIds.length} câu</span>
                    </span>
                    <span className="font-semibold text-primary inline-flex items-center gap-1">
                      Thi ngay <ArrowRight size={12} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Real Chapter & Question-Type Curriculum Outline */}
        <section className="space-y-5" aria-labelledby="curriculum-outline-heading">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="space-y-1.5">
              <div className="badge-capsule">
                <ListOrdered size={14} className="text-primary" />
                <span>Mục Lục Chương Trình</span>
              </div>
              <h2 id="curriculum-outline-heading" className="text-xl sm:text-2xl font-bold text-foreground">
                {topics && topics.length > 0
                  ? `${topics.length} chương & chuyên đề (${totalQuestionTypes} dạng bài)`
                  : 'Các chương và dạng bài trong lộ trình'}
              </h2>
            </div>
            <Link
              to={subjectMeta.roadmapHref}
              className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline shrink-0"
            >
              Mở lộ trình tương tác <ArrowRight size={13} />
            </Link>
          </div>

          {topics === null ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4" aria-hidden="true">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="bento-card p-5 space-y-3 animate-pulse">
                  <div className="h-5 w-3/4 rounded bg-secondary" />
                  <div className="h-3.5 w-full rounded bg-secondary" />
                  <div className="h-3.5 w-5/6 rounded bg-secondary" />
                </div>
              ))}
            </div>
          ) : topics.length > 0 ? (
            <ol className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {topics.map((topic, index) => (
                <li key={topic.id} className="bento-card p-5 flex flex-col gap-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 min-w-0">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary text-xs font-bold tabular-nums">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <h3 className="text-sm sm:text-base font-bold text-foreground leading-snug">
                        {topic.name}
                      </h3>
                    </div>
                    {topic.questionTypeCount > 0 && (
                      <span className="shrink-0 rounded-full bg-secondary border border-border/80 px-2.5 py-0.5 text-[11px] font-bold text-muted-foreground whitespace-nowrap">
                        {topic.questionTypeCount} dạng
                      </span>
                    )}
                  </div>

                  {topic.questionTypes.length > 0 && (
                    <ul className="space-y-1.5 pl-10 text-xs sm:text-sm text-muted-foreground font-medium">
                      {topic.questionTypes.map((qt, qtIdx) => (
                        <li key={qt.id || `${topic.id}-qt-${qtIdx}`} className="leading-snug">
                          {qt.id ? (
                            <Link
                              to={`/question-types/${qt.id}/`}
                              className="hover:text-primary hover:underline transition-colors"
                            >
                              {qt.name}
                            </Link>
                          ) : (
                            <span>{qt.name}</span>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ol>
          ) : (
            <div className="rounded-2xl border border-dashed border-border bg-card p-6 text-sm text-muted-foreground font-medium">
              Mở lộ trình tương tác để xem đầy đủ danh sách chương và dạng bài mới nhất.
            </div>
          )}
        </section>

        <AcademicSeoSections page={page} showLinks={true} />
      </main>
    </div>
  );
};
