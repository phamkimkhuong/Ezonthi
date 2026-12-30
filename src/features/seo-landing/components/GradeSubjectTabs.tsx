import React, { useState } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { GRADE_CATALOG } from '../data/catalogData';
import { SubjectIcon } from './SubjectIcon';

interface GradeSubjectTabsProps {
  defaultGradeId?: string;
}

export const GradeSubjectTabs: React.FC<GradeSubjectTabsProps> = ({ defaultGradeId = 'grade-12' }) => {
  const [activeGradeId, setActiveGradeId] = useState(defaultGradeId);

  React.useEffect(() => {
    setActiveGradeId(defaultGradeId);
  }, [defaultGradeId]);

  const currentGrade = GRADE_CATALOG.find(g => g.id === activeGradeId) || GRADE_CATALOG[0];

  return (
    <section className="w-full py-10 md:py-16" aria-labelledby="subjects-explorer-heading">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 text-left reveal-on-scroll">
        <div>
          <div className="badge-capsule mb-2.5">
            <BookOpen size={14} />
            <span>Chương Trình GDPT 2018</span>
          </div>
          <h2 id="subjects-explorer-heading" className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Chọn đúng <span className="text-primary">khối lớp và môn học</span>
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-muted-foreground font-medium">
            Mỗi môn hiển thị đúng số chương, dạng bài và đề thi thật đang có trên hệ thống.
          </p>
        </div>

        <div role="tablist" aria-label="Chọn khối lớp" className="flex items-center gap-1 p-1 rounded-lg bg-card border border-border shrink-0 self-start md:self-auto overflow-x-auto max-w-full">
          {GRADE_CATALOG.map(grade => {
            const isActive = grade.id === activeGradeId;
            return (
              <button
                key={grade.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveGradeId(grade.id)}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                }`}
              >
                <span>{grade.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 reveal-group">
        {currentGrade.subjects.map(sub => (
          <Link
            key={sub.id}
            to={sub.href}
            className="bento-card p-6 flex flex-col justify-between group hover:border-primary/50 hover:shadow-xl transition-all relative overflow-hidden"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${sub.colorClass} shadow-2xs group-hover:scale-105 transition-transform`}>
                  <SubjectIcon subject={sub.code} size={22} />
                </span>
                <span className="text-[11px] font-bold text-muted-foreground px-2.5 py-1 rounded-full bg-secondary border border-border/80">
                  {sub.badge}
                </span>
              </div>

              <h3 className="mt-5 text-lg sm:text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                {sub.name}
              </h3>
              <p className="text-[11px] font-semibold text-primary/90 mt-0.5">
                {sub.sgkBadge}
              </p>

              <p className="mt-2.5 text-xs sm:text-sm text-muted-foreground font-medium leading-relaxed line-clamp-2">
                {sub.description}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-border/80 space-y-2.5">
              <div className="text-[11px] font-bold text-muted-foreground truncate">
                {sub.curriculumDepth}
              </div>
              <div className="flex items-center justify-between text-xs font-bold text-primary pt-0.5">
                <span>Xem môn học</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};
