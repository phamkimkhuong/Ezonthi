import React from 'react';
import {
  BookOpen,
  CheckCircle2,
  Crown,
  Layers,
  Play,
  PlayCircle,
  ShieldCheck,
  X,
  Zap,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LatexRenderer } from '@/components/common/LatexRenderer';
import { cn } from '@/utils/cn';
import {
  formatExamPoints,
  type ExamDifficultyTierKey,
  type ExamPreviewSummary,
} from '../../utils/examPreviewModel';
import { CHAPTER_QUICK_SCAN_SIZE, EXAM_QUICK_SCAN_SIZE } from '@/features/roadmap/examScopeModel';

export interface ExamBlueprintPreviewModalProps {
  isOpen: boolean;
  preview: ExamPreviewSummary | null;
  hasActiveSession?: boolean;
  onClose: () => void;
  onNavigateTheory: (questionTypeId: string, isLocked: boolean) => void;
  onNavigatePractice: (questionTypeId: string, isLocked: boolean) => void;
  onStartQuickScan: (scopeKey: string) => void;
  onStartOrResumeExam: () => void;
}

const TIER_STYLES: Record<
  ExamDifficultyTierKey,
  { card: string; bar: string; badge: string; text: string }
> = {
  easy: {
    card: 'border-emerald-500/25 bg-emerald-500/[0.06]',
    bar: 'bg-emerald-500',
    badge: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
    text: 'text-emerald-700 dark:text-emerald-300',
  },
  medium: {
    card: 'border-sky-500/25 bg-sky-500/[0.06]',
    bar: 'bg-sky-500',
    badge: 'bg-sky-500/15 text-sky-700 dark:text-sky-300',
    text: 'text-sky-700 dark:text-sky-300',
  },
  hard: {
    card: 'border-violet-500/25 bg-violet-500/[0.06]',
    bar: 'bg-violet-500',
    badge: 'bg-violet-500/15 text-violet-700 dark:text-violet-300',
    text: 'text-violet-700 dark:text-violet-300',
  },
};

export const ExamBlueprintPreviewModal: React.FC<ExamBlueprintPreviewModalProps> = ({
  isOpen,
  preview,
  hasActiveSession = false,
  onClose,
  onNavigateTheory,
  onNavigatePractice,
  onStartQuickScan,
  onStartOrResumeExam,
}) => {
  const titleId = React.useId();
  const descId = React.useId();
  const closeButtonRef = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previouslyFocused && document.contains(previouslyFocused)) {
        previouslyFocused.focus();
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen || !preview) return null;

  const quickScanCount = preview.quickScanScope
    ? preview.quickScanScope.kind === 'topic'
      ? CHAPTER_QUICK_SCAN_SIZE
      : EXAM_QUICK_SCAN_SIZE
    : 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 backdrop-blur-xs p-3 sm:p-4 animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
        onClick={(e) => e.stopPropagation()}
        className="relative flex w-full max-w-4xl max-h-[90vh] flex-col overflow-hidden rounded-2xl border border-border/80 bg-card shadow-2xl animate-in zoom-in-95 duration-150"
      >
        {/* Sticky Header */}
        <div className="flex items-start justify-between gap-3 border-b border-border/60 bg-secondary/25 px-5 py-4 sm:px-6">
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-primary/25 bg-primary/10 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-primary">
                <Layers size={11} />
                Chi tiết ma trận đề thi
              </span>
              <span className="inline-flex items-center gap-1 rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                <ShieldCheck size={11} />
                Không lộ câu hỏi · Chưa tính giờ
              </span>
            </div>

            <h3 id={titleId} className="text-base sm:text-lg font-black text-foreground leading-snug">
              {preview.examTitle}
            </h3>

            <p id={descId} className="text-xs text-muted-foreground font-medium">
              Bao phủ <strong className="text-foreground">{preview.topicCount} chương</strong> và{' '}
              <strong className="text-foreground">{preview.questionTypeCount} dạng bài</strong> ({preview.totalQuestions} câu · {formatExamPoints(preview.totalPoints)} điểm · {preview.duration} phút).
              {' '}Hiện em đã đủ nền{' '}
              <strong className="text-emerald-600 dark:text-emerald-400">
                {preview.readyQuestionTypeCount}/{preview.questionTypeCount} dạng
              </strong>.
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Đóng bảng xem chi tiết đề thi"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6 space-y-6">
          {/* Tầng 1: Phân cấp độ khó & mục tiêu điểm số */}
          <section className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-xs font-black uppercase tracking-wider text-foreground">
                1. Phân cấp độ khó & mục tiêu điểm số
              </h4>
              <span className="text-[11px] font-semibold text-muted-foreground">
                Tổng {preview.totalQuestions} câu · {formatExamPoints(preview.totalPoints)} điểm
              </span>
            </div>

            {/* Thanh tỉ lệ điểm 3 mức */}
            <div className="flex h-2.5 w-full gap-0.5 overflow-hidden rounded-full bg-muted">
              {preview.difficultyTiers.map(tier => {
                if (tier.percentOfPoints <= 0) return null;
                return (
                  <div
                    key={tier.key}
                    style={{ width: `${Math.max(8, tier.percentOfPoints)}%` }}
                    className={cn(TIER_STYLES[tier.key].bar, 'h-full transition-all')}
                    title={`${tier.label}: ${tier.count} câu (~${formatExamPoints(tier.points)}đ)`}
                  />
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {preview.difficultyTiers.map(tier => {
                const style = TIER_STYLES[tier.key];
                return (
                  <div
                    key={tier.key}
                    className={cn('rounded-xl border p-3.5 space-y-1.5', style.card)}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className={cn('text-xs font-extrabold', style.text)}>
                        {tier.label}
                      </span>
                      <span className={cn('rounded-md px-1.5 py-0.5 text-[10px] font-black', style.badge)}>
                        {tier.percentOfPoints}% điểm
                      </span>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-lg font-black text-foreground">{tier.count} câu</span>
                      <span className="text-xs font-bold text-muted-foreground">
                        • ~{formatExamPoints(tier.points)} điểm
                      </span>
                    </div>
                    <p className="text-[11px] font-medium text-muted-foreground">
                      {tier.targetScoreHint}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Tầng 2: Cây Chương -> Dạng bài có trong đề */}
          <section className="space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-xs font-black uppercase tracking-wider text-foreground">
                2. Các chương & dạng bài xuất hiện trong đề
              </h4>
              <span className="text-[11px] font-medium text-muted-foreground">
                Sắp xếp ưu tiên dạng nhiều điểm trước • Bấm để ôn luôn
              </span>
            </div>

            {preview.topicGroups.length === 0 ? (
              <div className="rounded-xl border border-dashed border-border p-8 text-center text-xs text-muted-foreground">
                Chưa có dữ liệu phân rã câu hỏi cho mã đề này.
              </div>
            ) : (
              <div className="space-y-4">
                {preview.topicGroups.map((group, groupIdx) => (
                  <div
                    key={group.topicId}
                    className="overflow-hidden rounded-2xl border border-border/80 bg-background/60 shadow-2xs"
                  >
                    {/* Header Chương */}
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 bg-secondary/35 px-4 py-3">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-xs font-black text-primary">
                          {groupIdx + 1}
                        </span>
                        <h5 className="text-xs sm:text-sm font-black text-foreground truncate">
                          {group.topicName}
                        </h5>
                      </div>
                      <span className="text-[11px] font-bold text-muted-foreground shrink-0">
                        {group.questionCount} câu ·{' '}
                        <strong className="text-foreground">~{formatExamPoints(group.estimatedPoints)}đ</strong>
                      </span>
                    </div>

                    {/* Danh sách Dạng bài trong Chương */}
                    <div className="divide-y divide-border/40">
                      {group.questionTypes.map(item => {
                        const diffParts = [
                          item.difficultyCounts.easy > 0 ? `${item.difficultyCounts.easy} Cơ bản` : null,
                          item.difficultyCounts.medium > 0 ? `${item.difficultyCounts.medium} Trung bình` : null,
                          item.difficultyCounts.hard > 0 ? `${item.difficultyCounts.hard} Nâng cao` : null,
                        ].filter(Boolean);

                        return (
                          <div
                            key={item.typeId}
                            className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3 hover:bg-secondary/20 transition-colors"
                          >
                            <div className="min-w-0 flex-1 space-y-1.5">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-xs sm:text-sm font-bold text-foreground leading-snug">
                                  <LatexRenderer text={item.name} />
                                </span>

                                {/* Trạng thái 0/5 cốt lõi của học sinh */}
                                {item.isLocked ? (
                                  <span className="inline-flex items-center gap-1 rounded-md border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[10px] font-bold text-amber-700 dark:text-amber-300">
                                    <Crown size={10} /> Premium
                                  </span>
                                ) : item.coreStatus.hasCoreFoundation ? (
                                  <span className="inline-flex items-center gap-1 rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                                    <CheckCircle2 size={11} /> Đủ nền đi thi ({item.coreStatus.coreDoneCount}/{item.coreStatus.coreTarget})
                                  </span>
                                ) : item.practicePoolCount > 0 ? (
                                  <span className="inline-flex items-center rounded-md bg-indigo-500/10 px-2 py-0.5 text-[10px] font-bold text-indigo-700 dark:text-indigo-300">
                                    {item.coreStatus.coreDoneCount}/{item.coreStatus.coreTarget} cốt lõi
                                  </span>
                                ) : null}
                              </div>

                              {/* Trọng số trong đề + phân bố Phần I/II/III + phân cấp */}
                              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-muted-foreground font-medium">
                                <span className="font-bold text-foreground">
                                  {item.questionCount} câu (~{formatExamPoints(item.estimatedPoints)}đ)
                                </span>

                                {item.sectionBreakdown.length > 0 && (
                                  <>
                                    <span>•</span>
                                    <span>
                                      {item.sectionBreakdown
                                        .map(s => `${s.count} ${s.sectionLabel}`)
                                        .join(' · ')}
                                    </span>
                                  </>
                                )}

                                {diffParts.length > 0 && (
                                  <>
                                    <span>•</span>
                                    <span>{diffParts.join(' · ')}</span>
                                  </>
                                )}
                              </div>
                            </div>

                            {/* Hành động ôn tập trực tiếp */}
                            <div className="flex items-center gap-2 shrink-0">
                              <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() => onNavigateTheory(item.typeId, item.isLocked)}
                                className="h-8 rounded-lg border-border/70 px-2.5 text-xs font-semibold cursor-pointer gap-1.5"
                              >
                                <BookOpen size={13} />
                                <span>{item.isTheoryRead ? 'Xem lý thuyết' : 'Lý thuyết'}</span>
                              </Button>

                              {(item.practicePoolCount > 0 || item.isLocked) && (
                                <Button
                                  type="button"
                                  size="sm"
                                  onClick={() => onNavigatePractice(item.typeId, item.isLocked)}
                                  className="h-8 rounded-lg px-3 text-xs font-bold cursor-pointer gap-1.5 shadow-2xs"
                                >
                                  <PlayCircle size={13} />
                                  <span>{item.isLocked ? 'Mở khóa' : 'Luyện 5 câu'}</span>
                                </Button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Sticky Footer CTA */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/60 bg-secondary/20 px-5 py-3.5 sm:px-6">
          <div>
            {preview.quickScanScope && quickScanCount > 0 && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => onStartQuickScan(preview.quickScanScope!.key)}
                className="h-9 rounded-xl border-primary/35 bg-primary/5 hover:bg-primary/10 text-primary text-xs font-bold cursor-pointer gap-1.5"
              >
                <Zap size={14} className="fill-current" />
                <span>Ôn quét nhanh {quickScanCount} câu theo đề</span>
              </Button>
            )}
          </div>

          <div className="flex items-center gap-2.5 ml-auto">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="h-9 rounded-xl text-xs font-bold text-muted-foreground hover:text-foreground cursor-pointer"
            >
              Đóng
            </Button>
            <Button
              type="button"
              size="sm"
              onClick={onStartOrResumeExam}
              className="h-9 rounded-xl px-4 text-xs font-black shadow-sm cursor-pointer gap-1.5"
            >
              <Play size={13} className="fill-current" />
              <span>{hasActiveSession ? 'Tiếp tục bài đang làm' : 'Sẵn sàng — Bắt đầu thi thử'}</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
