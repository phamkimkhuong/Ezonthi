import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ArrowRight, BookOpen, FileCheck2, Loader2, MapPin, Timer } from 'lucide-react';
import type { GradeCode, MockExam, SubjectCode } from '@/types';
import type { SeoLandingPageConfig } from '@/seo/landingPages';
import { examDataService } from '@/services/examDataService';
import {
  formatExamCardTitle,
  formatExamCategoryLabel,
} from '@/features/exam-engine/utils/examFormatters';
import { GRADE_CATALOG, type GradeCatalogEntry } from '../data/catalogData';
import { AcademicSeoSections } from './AcademicSeoSections';

interface ExamCatalogViewProps {
  page: SeoLandingPageConfig;
  defaultGrade: GradeCode;
}

const R2_GRADES: GradeCatalogEntry[] = GRADE_CATALOG.filter(g => g.totalRealExams > 0);
const SUBJECT_LABELS: Record<SubjectCode, string> = {
  math: 'Toán',
  physics: 'Vật lí',
  chemistry: 'Hóa học',
  english: 'Tiếng Anh',
  biology: 'Sinh học',
  history: 'Lịch sử',
};

interface CatalogExamItem {
  exam: MockExam;
  grade: GradeCode;
  subject: SubjectCode;
}

export const ExamCatalogView: React.FC<ExamCatalogViewProps> = ({ page, defaultGrade }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const paramGrade = searchParams.get('grade') as GradeCode | null;
  const initialGrade: GradeCode =
    paramGrade && R2_GRADES.some(g => g.grade === paramGrade) ? paramGrade : defaultGrade;

  const [activeGrade, setActiveGrade] = useState<GradeCode>(initialGrade);
  const [activeSubject, setActiveSubject] = useState<SubjectCode | 'all'>('all');
  const [isLoading, setIsLoading] = useState(true);
  const [revision, setRevision] = useState(() => examDataService.getRevision());

  useEffect(() => {
    setActiveGrade(initialGrade);
    setActiveSubject('all');
  }, [initialGrade]);

  useEffect(() => {
    return examDataService.subscribe(() => {
      setRevision(examDataService.getRevision());
    });
  }, []);

  const currentGradeEntry = useMemo(
    () => R2_GRADES.find(g => g.grade === activeGrade) || R2_GRADES[0],
    [activeGrade]
  );

  const gradeSubjects = useMemo(
    () => currentGradeEntry.subjects.filter(s => s.realExamCount > 0),
    [currentGradeEntry]
  );

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    const subjectsToLoad = gradeSubjects.map(s => s.code);
    void Promise.all(
      subjectsToLoad.map(subject => examDataService.ensureCourseManifestLoaded(activeGrade, subject))
    ).finally(() => {
      if (!cancelled) setIsLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [activeGrade, gradeSubjects]);

  const allLoadedExams = useMemo<CatalogExamItem[]>(() => {
    const items: CatalogExamItem[] = [];
    for (const sub of gradeSubjects) {
      const exams = examDataService.getExternalExams(activeGrade, sub.code);
      for (const exam of exams) {
        items.push({ exam, grade: activeGrade, subject: sub.code });
      }
    }
    return items;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeGrade, gradeSubjects, revision]);

  const filteredExams = useMemo(() => {
    if (activeSubject === 'all') return allLoadedExams;
    return allLoadedExams.filter(item => item.subject === activeSubject);
  }, [allLoadedExams, activeSubject]);

  const handleGradeChange = (grade: GradeCode) => {
    setActiveGrade(grade);
    setActiveSubject('all');
    if (grade === defaultGrade) {
      setSearchParams({}, { replace: true });
    } else {
      setSearchParams({ grade }, { replace: true });
    }
  };

  return (
    <div className="w-full min-h-screen bg-background">
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-8 md:space-y-12">
        {/* Compact Catalog Header (Không lặp Hero marketing / fake stats) */}
        <section className="space-y-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2.5 max-w-3xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 text-xs font-extrabold">
                <FileCheck2 size={13} />
                <span>{page.eyebrow}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-black tracking-[-0.03em] text-foreground leading-[1.15]">
                {activeGrade === defaultGrade
                  ? page.h1
                  : `Kho ${currentGradeEntry.totalRealExams} đề thi thật ${currentGradeEntry.shortLabel}`}
              </h1>
              <p className="text-sm sm:text-base text-muted-foreground font-medium leading-relaxed max-w-2xl">
                Số hóa từ bản gốc Bộ GD&amp;ĐT, các Sở GD&amp;ĐT và trường THPT — kèm ảnh đề gốc, hình vẽ tách nét và lời giải chi tiết.
              </p>
            </div>

            <Link
              to={currentGradeEntry.hubHref}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card hover:bg-secondary px-4 py-2 text-xs font-bold text-foreground transition-colors shrink-0 self-start md:self-auto"
            >
              <span>Xem lộ trình {currentGradeEntry.shortLabel}</span>
              <ArrowRight size={13} />
            </Link>
          </div>

          {/* Grade & Subject Filters */}
          <div className="space-y-3 pt-4 border-t border-border/70">
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Chọn khối lớp">
              {R2_GRADES.map(entry => {
                const active = entry.grade === activeGrade;
                return (
                  <button
                    key={entry.grade}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleGradeChange(entry.grade)}
                    className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer inline-flex items-center gap-1.5 border ${
                      active
                        ? 'bg-primary text-primary-foreground border-primary shadow-2xs'
                        : 'bg-card text-muted-foreground hover:text-foreground border-border/80'
                    }`}
                  >
                    <span>{entry.shortLabel}</span>
                    <span className={`text-[10px] px-1.5 rounded-full font-black ${
                      active ? 'bg-white/20 text-white' : 'bg-secondary text-muted-foreground'
                    }`}>
                      {entry.totalRealExams}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Lọc theo môn học">
              <button
                type="button"
                role="tab"
                aria-selected={activeSubject === 'all'}
                onClick={() => setActiveSubject('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer border ${
                  activeSubject === 'all'
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-secondary/60 text-muted-foreground hover:text-foreground border-border/60'
                }`}
              >
                Tất cả môn ({allLoadedExams.length || currentGradeEntry.totalRealExams})
              </button>
              {gradeSubjects.map(sub => {
                const count = allLoadedExams.filter(x => x.subject === sub.code).length;
                const active = activeSubject === sub.code;
                return (
                  <button
                    key={sub.code}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveSubject(sub.code)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer border ${
                      active
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-secondary/60 text-muted-foreground hover:text-foreground border-border/60'
                    }`}
                  >
                    {SUBJECT_LABELS[sub.code]} ({count || sub.realExamCount})
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Real R2 Exam Cards Grid */}
        <section aria-label="Danh sách đề thi thật">
          {isLoading && filteredExams.length === 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="rounded-2xl border border-border bg-card p-5 space-y-3 animate-pulse">
                  <div className="h-4 w-28 rounded bg-secondary" />
                  <div className="h-5 w-3/4 rounded bg-secondary" />
                  <div className="h-4 w-1/2 rounded bg-secondary" />
                </div>
              ))}
              <div className="col-span-full flex items-center justify-center gap-2 py-2 text-xs font-semibold text-muted-foreground">
                <Loader2 size={14} className="animate-spin" />
                <span>Đang tải danh sách đề thi thật từ kho R2…</span>
              </div>
            </div>
          ) : filteredExams.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredExams.map(({ exam, grade, subject }) => (
                <Link
                  key={exam.id}
                  to={`/app/${grade}/${subject}/exam/`}
                  className="bento-card p-5 flex flex-col justify-between group hover:border-primary/50 hover:shadow-lg transition-all"
                >
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {activeSubject === 'all' && (
                        <span className="rounded-md bg-primary/10 text-primary border border-primary/20 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider">
                          {SUBJECT_LABELS[subject]}
                        </span>
                      )}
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

                    <h2 className="text-base font-black text-foreground group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                      {formatExamCardTitle(exam)}
                    </h2>
                  </div>

                  <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between gap-2 text-xs text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1">
                        <Timer size={12} /> {exam.duration}′
                      </span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1">
                        <BookOpen size={12} /> {exam.questionIds.length} câu
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-primary">
                      Thi ngay <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-border bg-card p-10 text-center space-y-3">
              <p className="text-sm font-bold text-foreground">
                Không tải được danh sách đề thi (có thể do mất kết nối mạng).
              </p>
              <Link
                to={`/app/${activeGrade}/${activeSubject === 'all' ? currentGradeEntry.defaultSubject : activeSubject}/exam/`}
                className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-xs font-black text-primary-foreground"
              >
                Mở phòng thi trực tuyến <ArrowRight size={13} />
              </Link>
            </div>
          )}
        </section>

        <AcademicSeoSections page={page} showLinks={false} />
      </main>
    </div>
  );
};
