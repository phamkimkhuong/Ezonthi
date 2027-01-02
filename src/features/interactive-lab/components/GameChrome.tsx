import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Flame,
  Lightbulb,
  RotateCcw,
  Star,
  Timer,
  Trophy,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { LatexRenderer } from '@/components/common/LatexRenderer';
import { Button } from '@/components/ui/button';
import { cn } from '@/utils/cn';
import { formatElapsedTime } from '../progress';

export interface GameHudControls {
  onBack: () => void;
  soundOn: boolean;
  onToggleSound: () => void;
  kindLabel: string;
  previousBestTimeMs?: number;
}

interface GameHudProps {
  title: string;
  progressPct: number;
  progressLabel: string;
  streak: number;
  elapsedMs: number;
  accentBarClass?: string;
  hud?: GameHudControls;
}

export const GameHud: React.FC<GameHudProps> = ({
  title,
  progressPct,
  progressLabel,
  streak,
  elapsedMs,
  accentBarClass = 'bg-primary',
  hud,
}) => {
  const isHotStreak = streak >= 3;

  return (
    <div className="space-y-2.5">
      <div className="flex items-center gap-2.5 sm:gap-3">
        {hud && (
          <button
            type="button"
            onClick={hud.onBack}
            aria-label="Quay lại chọn màn chơi"
            className="shrink-0 h-10 w-10 sm:w-auto sm:px-3 rounded-xl border-2 border-b-[4px] border-border bg-card text-foreground hover:bg-muted/70 active:translate-y-0.5 active:border-b-2 transition-all flex items-center justify-center gap-1.5 text-xs font-bold cursor-pointer"
          >
            <ArrowLeft size={16} />
            <span className="hidden sm:inline">Thoát</span>
          </button>
        )}

        {/* Thanh tiến độ dày, nảy spring và đổi sắc ấm khi Combo >= 3 */}
        <div className="flex-1 min-w-0 flex items-center gap-2.5">
          <div className="relative h-4 flex-1 rounded-full bg-muted overflow-hidden p-0.5 shadow-inner">
            <motion.div
              className={cn(
                'h-full rounded-full transition-colors duration-300 relative',
                isHotStreak ? 'bg-warning' : accentBarClass
              )}
              animate={{ width: `${Math.max(progressPct, 2)}%` }}
              transition={{ type: 'spring', stiffness: 280, damping: 26 }}
            >
              <div className="absolute inset-x-2 top-0.5 h-1 rounded-full bg-card/45" />
            </motion.div>
          </div>
          <span className="shrink-0 text-xs font-bold text-foreground tabular-nums min-w-[44px] text-right">
            {progressLabel}
          </span>
        </div>

        {/* Huy hiệu Combo lửa */}
        <AnimatePresence mode="popLayout">
          {streak >= 2 && (
            <motion.span
              key={streak}
              initial={{ scale: 0.5, rotate: -10, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              exit={{ scale: 0.6, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 520, damping: 18 }}
              className={cn(
                'shrink-0 inline-flex items-center gap-1 rounded-xl border-2 border-b-[3px] px-2.5 py-1 text-xs font-bold tabular-nums',
                isHotStreak
                  ? 'border-warning bg-warning text-warning-foreground'
                  : 'border-warning/40 bg-warning/15 text-warning'
              )}
            >
              <Flame size={14} className={isHotStreak ? 'fill-current' : ''} />
              ×{streak}
            </motion.span>
          )}
        </AnimatePresence>

        {/* Đồng hồ đếm giờ phá kỷ lục */}
        <span className="inline-flex shrink-0 items-center gap-1 rounded-xl border-2 border-border bg-card px-2 sm:px-2.5 py-1.5 text-xs font-bold text-foreground tabular-nums min-w-[56px] sm:min-w-[64px] justify-center">
          <Timer size={13} className="text-muted-foreground" />
          {formatElapsedTime(elapsedMs)}
        </span>

        {hud && (
          <button
            type="button"
            onClick={hud.onToggleSound}
            aria-label={hud.soundOn ? 'Tắt âm thanh' : 'Bật âm thanh'}
            title={hud.soundOn ? 'Tắt âm thanh' : 'Bật âm thanh'}
            className={cn(
              'shrink-0 h-10 w-10 rounded-xl border-2 border-b-[4px] flex items-center justify-center transition-all active:translate-y-0.5 active:border-b-2 cursor-pointer',
              hud.soundOn
                ? 'border-primary/40 bg-primary/10 text-primary'
                : 'border-border bg-card text-muted-foreground'
            )}
          >
            {hud.soundOn ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>
        )}
      </div>

      {/* Dòng tiêu đề cực gọn 1 hàng — giữ nguyên diện tích cho sân chơi */}
      <div className="flex items-center justify-between gap-2 px-0.5 text-xs">
        <div className="flex items-center gap-2 min-w-0">
          {hud && (
            <span className="shrink-0 rounded-md bg-muted px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
              {hud.kindLabel}
            </span>
          )}
          <span className="font-bold text-foreground truncate">
            <LatexRenderer text={title} />
          </span>
        </div>
        {hud?.previousBestTimeMs !== undefined && (
          <span className="shrink-0 inline-flex items-center gap-1 text-[11px] font-semibold text-muted-foreground tabular-nums">
            <Trophy size={12} className="text-warning" />
            Kỷ lục: {formatElapsedTime(hud.previousBestTimeMs)}
          </span>
        )}
      </div>
    </div>
  );
};

export const FloatingXpPop: React.FC<{ burstKey: number; xp: number; combo: number }> = ({
  burstKey,
  xp,
  combo,
}) => (
  <AnimatePresence>
    {burstKey > 0 && (
      <motion.div
        key={burstKey}
        initial={{ opacity: 0, y: 12, scale: 0.7 }}
        animate={{ opacity: [0, 1, 1, 0], y: -42, scale: [0.7, 1.15, 1.05, 0.95] }}
        transition={{ duration: 0.85, ease: 'easeOut' }}
        className="pointer-events-none fixed left-1/2 top-24 z-40 -translate-x-1/2"
        aria-hidden="true"
      >
        <span className="inline-flex items-center gap-1 rounded-full border-2 border-warning/60 bg-card px-3 py-1 text-xs font-bold text-warning shadow-lg tabular-nums">
          <Zap size={13} className="fill-warning" />+{xp} XP
          {combo >= 3 && <span className="ml-0.5">🔥×{combo}</span>}
        </span>
      </motion.div>
    )}
  </AnimatePresence>
);

export const FeedbackDrawer: React.FC<{
  tone: 'success' | 'error';
  title: string;
  detail: string;
  actionLabel?: string;
  onAction?: () => void;
}> = ({ tone, title, detail, actionLabel, onAction }) => (
  <motion.div
    initial={{ opacity: 0, y: 16, scale: 0.98 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, y: 12, scale: 0.98 }}
    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
    role="status"
    aria-live="polite"
    className={cn(
      'rounded-2xl border-2 border-b-[4px] px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md',
      tone === 'success'
        ? 'border-success/45 bg-success/10 text-foreground'
        : 'border-destructive/45 bg-destructive/10 text-foreground'
    )}
  >
    <div className="flex items-start gap-2.5 min-w-0">
      <div
        className={cn(
          'h-8 w-8 rounded-xl flex items-center justify-center shrink-0',
          tone === 'success'
            ? 'bg-success text-success-foreground'
            : 'bg-destructive text-destructive-foreground'
        )}
      >
        {tone === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
      </div>
      <div className="min-w-0 text-xs sm:text-sm leading-relaxed">
        <p className={cn('font-bold', tone === 'success' ? 'text-success' : 'text-destructive')}>
          <LatexRenderer text={title} />
        </p>
        <p className="text-foreground/90 font-medium mt-0.5">
          <LatexRenderer text={detail} />
        </p>
      </div>
    </div>

    {onAction && actionLabel && (
      <Button
        type="button"
        onClick={onAction}
        className={cn(
          'shrink-0 gap-1.5 rounded-xl border-b-[4px] active:translate-y-0.5 active:border-b-0 cursor-pointer self-end sm:self-center font-bold',
          tone === 'error'
            ? 'bg-destructive hover:bg-destructive/90 text-destructive-foreground border-foreground/25'
            : 'border-foreground/20'
        )}
      >
        {actionLabel} <ArrowRight size={15} />
      </Button>
    )}
  </motion.div>
);

export interface ResultMissedItem {
  id: string;
  primary: string;
  answerLabel: string;
  explanation: string;
}

export const GameResultPanel: React.FC<{
  headline: string;
  subline: string;
  accuracy: number;
  earnedStars: 0 | 1 | 2 | 3;
  earnedXp: number;
  bestStreak: number;
  elapsedMs: number;
  isNewBestTime: boolean;
  missedItems: ResultMissedItem[];
  missedHeading: string;
  onRestart: () => void;
  onPracticeBridge?: () => void;
  practiceBridgeLabel?: string;
  onNextActivity?: () => void;
  nextActivityLabel?: string;
  onBack?: () => void;
}> = ({
  headline,
  subline,
  accuracy,
  earnedStars,
  earnedXp,
  bestStreak,
  elapsedMs,
  isNewBestTime,
  missedItems,
  missedHeading,
  onRestart,
  onPracticeBridge,
  practiceBridgeLabel,
  onNextActivity,
  nextActivityLabel,
  onBack,
}) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.96, y: 12 }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    transition={{ type: 'spring', stiffness: 300, damping: 24 }}
    className="space-y-5 py-2"
  >
    <div className="rounded-3xl border-2 border-b-[5px] border-success/40 bg-success/10 p-6 sm:p-7 text-center space-y-5">
      <div className="flex justify-center items-end gap-2">
        {[1, 2, 3].map((s) => (
          <motion.div
            key={s}
            initial={{ scale: 0, rotate: -25 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: s * 0.1, type: 'spring', stiffness: 420, damping: 16 }}
            className={s === 2 ? '-translate-y-2' : ''}
          >
            <Star
              size={s === 2 ? 46 : 34}
              className={cn(
                'drop-shadow-xs',
                s <= earnedStars
                  ? 'text-warning fill-warning'
                  : 'text-muted-foreground/25'
              )}
            />
          </motion.div>
        ))}
      </div>

      <div className="space-y-1">
        <h2 className="text-xl sm:text-2xl font-bold text-foreground">{headline}</h2>
        <p className="text-xs sm:text-sm font-medium text-muted-foreground">{subline}</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 max-w-2xl mx-auto tabular-nums">
        <div className="rounded-2xl border-2 border-b-[4px] border-border bg-card px-3 py-2.5">
          <p className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
            Chính xác
          </p>
          <p className="text-lg sm:text-xl font-bold text-success mt-0.5">{accuracy}%</p>
        </div>

        <div className="rounded-2xl border-2 border-b-[4px] border-border bg-card px-3 py-2.5 relative">
          <p className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
            Thời gian
          </p>
          <p className="text-lg sm:text-xl font-bold text-foreground mt-0.5">
            {formatElapsedTime(elapsedMs)}
          </p>
          {isNewBestTime && (
            <span className="absolute -top-2.5 right-2 rounded-full bg-warning text-warning-foreground px-2 py-0.5 text-[10px] font-bold shadow-xs">
              Kỷ lục mới
            </span>
          )}
        </div>

        <div className="rounded-2xl border-2 border-b-[4px] border-border bg-card px-3 py-2.5">
          <p className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
            Combo đỉnh
          </p>
          <p className="text-lg sm:text-xl font-bold text-warning mt-0.5 inline-flex items-center gap-1 justify-center">
            <Flame size={16} className="fill-warning" />×{bestStreak}
          </p>
        </div>

        <div className="rounded-2xl border-2 border-b-[4px] border-border bg-card px-3 py-2.5">
          <p className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
            Nhận được
          </p>
          <p className="text-lg sm:text-xl font-bold text-primary mt-0.5 inline-flex items-center gap-1 justify-center">
            <Zap size={16} className="fill-primary" />+{earnedXp}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
        <Button
          type="button"
          variant="outline"
          onClick={onRestart}
          className="gap-1.5 rounded-xl border-2 border-b-[4px] active:translate-y-0.5 active:border-b-0 cursor-pointer font-bold"
        >
          <RotateCcw size={15} /> Chơi lại phá kỷ lục
        </Button>
        {onPracticeBridge && practiceBridgeLabel && (
          <Button
            type="button"
            variant="outline"
            onClick={onPracticeBridge}
            className="gap-1.5 rounded-xl border-2 border-primary/40 text-primary hover:bg-primary/10 border-b-[4px] active:translate-y-0.5 active:border-b-0 cursor-pointer font-bold"
          >
            {practiceBridgeLabel} <ArrowRight size={15} />
          </Button>
        )}
        {onNextActivity && nextActivityLabel ? (
          <Button
            type="button"
            onClick={onNextActivity}
            className="gap-1.5 rounded-xl border-b-[4px] border-foreground/20 active:translate-y-0.5 active:border-b-0 cursor-pointer font-bold"
          >
            {nextActivityLabel} <ArrowRight size={15} />
          </Button>
        ) : (
          onBack && (
            <Button
              type="button"
              onClick={onBack}
              className="gap-1.5 rounded-xl border-b-[4px] border-foreground/20 active:translate-y-0.5 active:border-b-0 cursor-pointer font-bold"
            >
              Về chọn màn chơi
            </Button>
          )
        )}
      </div>
    </div>

    {missedItems.length > 0 && (
      <div className="rounded-2xl border-2 border-warning/35 bg-warning/10 p-4 space-y-2.5">
        <p className="text-xs sm:text-sm font-bold text-foreground flex items-center gap-1.5">
          <Lightbulb size={15} className="text-warning shrink-0" />
          {missedHeading} ({missedItems.length}):
        </p>
        <ul className="space-y-2">
          {missedItems.map((it) => (
            <li
              key={it.id}
              className="rounded-xl border border-border bg-card px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed space-y-1"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-foreground">
                  <LatexRenderer text={it.primary} />
                </span>
                <span className="rounded-full bg-primary/10 text-primary px-2.5 py-0.5 text-[11px] font-bold">
                  → <LatexRenderer text={it.answerLabel} />
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                <LatexRenderer text={it.explanation} />
              </p>
            </li>
          ))}
        </ul>
      </div>
    )}
  </motion.div>
);
