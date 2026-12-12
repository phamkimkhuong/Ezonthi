import React from 'react';
import { ChevronDown, CheckCircle2, Lightbulb } from 'lucide-react';
import { LatexRenderer } from '@/components/common/LatexRenderer';
import { cn } from '@/utils/cn';
import type { Question, Solution } from '@/types';

interface WorkedExampleTheme {
  border: string;
  bg: string;
  dot: string;
  text: string;
}

interface WorkedExampleBlockProps {
  question: Question;
  solution: Solution | null;
  theme: WorkedExampleTheme;
  defaultOpen?: boolean;
  label?: string;
}

export const WorkedExampleBlock: React.FC<WorkedExampleBlockProps> = ({
  question,
  solution,
  theme,
  defaultOpen = false,
  label = 'Ví dụ minh họa',
}) => {
  return (
    <div className={cn('rounded-2xl border bg-background/70 overflow-hidden', theme.border)}>
      <div className="p-4 sm:p-4.5 space-y-3">
        <div className="text-[10px] font-black uppercase tracking-wider text-muted-foreground">
          {label}
        </div>
        <div className="text-xs md:text-sm font-semibold leading-relaxed text-foreground">
          <LatexRenderer text={question.content} />
        </div>
        {question.options && question.options.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
            {question.options.map((opt, idx) => (
              <div
                key={idx}
                className="px-3 py-2 rounded-xl bg-secondary/40 border border-border/30 text-xs font-medium text-foreground/90"
              >
                <LatexRenderer text={opt} />
              </div>
            ))}
          </div>
        )}
      </div>

      {solution && (
        <details open={defaultOpen} className="group border-t border-border/40 bg-card/60">
          <summary className="flex items-center justify-between gap-2 px-4 py-2.5 text-xs font-extrabold text-primary cursor-pointer list-none select-none hover:bg-secondary/40 transition-colors">
            <span className="flex items-center gap-1.5">
              <Lightbulb size={14} className="text-amber-500 shrink-0" />
              <span>Xem đáp án & hướng dẫn giải chi tiết</span>
            </span>
            <ChevronDown
              size={15}
              className="text-muted-foreground transition-transform duration-200 group-open:rotate-180 shrink-0"
            />
          </summary>

          <div className="px-4 pb-4 pt-3 space-y-4 border-t border-border/30 bg-card/90">
            {solution.recognition && (
              <div
                className={cn(
                  'text-xs font-medium text-foreground/85 p-3 rounded-xl border leading-relaxed',
                  theme.bg,
                  theme.border
                )}
              >
                <span className="font-extrabold text-foreground">Nhận xét nhanh: </span>
                <LatexRenderer text={solution.recognition} />
              </div>
            )}

            <div className="space-y-3 pl-0.5">
              {solution.detailedSteps.map((step, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="font-extrabold text-xs text-foreground flex items-center gap-2">
                    <span
                      className={cn(
                        'w-5 h-5 rounded-md flex items-center justify-center text-[10px] text-white shrink-0',
                        theme.dot
                      )}
                    >
                      {step.order}
                    </span>
                    <LatexRenderer text={step.title} />
                  </div>
                  <div className="pl-7 space-y-1.5 text-xs font-medium text-muted-foreground leading-relaxed">
                    <LatexRenderer text={step.explanation} />
                    {step.formula && (
                      <div className="p-2.5 bg-secondary/40 rounded-xl text-foreground border border-border/20">
                        <LatexRenderer text={step.formula} block={true} />
                      </div>
                    )}
                    {step.result && (
                      <p className={cn('font-bold text-xs', theme.text)}>
                        Kết quả: <LatexRenderer text={step.result} />
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2.5 border-t border-border/40 flex items-center gap-2 text-xs font-extrabold text-foreground">
              <CheckCircle2 size={15} className="text-emerald-500 shrink-0" />
              <span>Đáp án đúng:</span>
              <span className={cn('font-black', theme.text)}>
                <LatexRenderer text={solution.finalAnswer} />
              </span>
            </div>
          </div>
        </details>
      )}
    </div>
  );
};
