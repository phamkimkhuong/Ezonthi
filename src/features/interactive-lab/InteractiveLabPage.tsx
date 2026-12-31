import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Gamepad2,
  Layers,
  Link2,
  Play,
  ShieldAlert,
  Star,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { LatexRenderer } from '@/components/common/LatexRenderer';
import { useAppStore } from '@/services/store';
import { authService } from '@/services/authService';
import type { GradeCode, SubjectCode } from '@/types';
import { cn } from '@/utils/cn';
import { buildCoursePath, isCourseContext } from '@/utils/courseRoutes';
import { getSubjectTheme } from '@/utils/theme';
import { isQuestionTypePremiumLocked } from '@/utils/subject';
import { getInteractiveActivitiesForCourse } from './data';
import {
  getAllInteractiveProgress,
  getStarsFromAccuracy,
  getXpFromAccuracy,
} from './progress';
import { getActivityCategory, getActivityVisualStyle } from './gameTheme';
import { isSoundEnabled, playSound, setSoundEnabled } from './soundFx';
import type { InteractiveActivity, InteractiveProgressRecord } from './types';
import { MatchPairsEngine } from './components/MatchPairsEngine';
import { SortingBucketsEngine } from './components/SortingBucketsEngine';

type FilterKind = 'all' | 'match' | 'sort' | 'tf';

const FILTER_OPTIONS: { id: FilterKind; label: string }[] = [
  { id: 'all', label: 'Tất cả' },
  { id: 'match', label: 'Ghép cặp' },
  { id: 'sort', label: 'Phân loại' },
  { id: 'tf', label: 'Quét bẫy Đ/S' },
];

export const InteractiveLabPage: React.FC = () => {
  const { grade: routeGradeParam, subject: routeSubjectParam } = useParams<{
    grade?: GradeCode;
    subject?: SubjectCode;
  }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { selectedGrade, selectedSubject, user, isPremium } = useAppStore();

  const effectiveGrade =
    routeGradeParam && isCourseContext(routeGradeParam, routeSubjectParam)
      ? routeGradeParam
      : selectedGrade;
  const effectiveSubject = (
    routeSubjectParam && isCourseContext(effectiveGrade, routeSubjectParam)
      ? routeSubjectParam
      : selectedSubject
  ) as SubjectCode;

  const subjectTheme = getSubjectTheme(effectiveSubject);
  const activities = useMemo(
    () => getInteractiveActivitiesForCourse(effectiveGrade, effectiveSubject),
    [effectiveGrade, effectiveSubject]
  );

  const [filter, setFilter] = useState<FilterKind>('all');
  const [soundOn, setSoundOn] = useState<boolean>(() => isSoundEnabled());
  const [progressMap, setProgressMap] = useState<Record<string, InteractiveProgressRecord>>(
    () => getAllInteractiveProgress()
  );

  const activeActivityIdFromUrl = searchParams.get('activity');
  const qtFromUrl = searchParams.get('qt');

  const activeActivity = useMemo<InteractiveActivity | null>(() => {
    if (activeActivityIdFromUrl) {
      return activities.find((a) => a.id === activeActivityIdFromUrl) ?? null;
    }
    if (qtFromUrl) {
      return activities.find((a) => a.questionTypeIds.includes(qtFromUrl)) ?? null;
    }
    return null;
  }, [activities, activeActivityIdFromUrl, qtFromUrl]);

  useEffect(() => {
    setFilter('all');
    setProgressMap(getAllInteractiveProgress());
  }, [effectiveGrade, effectiveSubject]);

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
    if (next) playSound('click');
  };

  const openActivity = (activityId: string) => {
    playSound('click');
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('activity', activityId);
    nextParams.delete('qt');
    setSearchParams(nextParams);
  };

  const backToHub = () => {
    playSound('click');
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete('activity');
    nextParams.delete('qt');
    setSearchParams(nextParams);
    setProgressMap(getAllInteractiveProgress());
  };

  const handleComplete = () => {
    setProgressMap(getAllInteractiveProgress());
  };

  const handlePracticeBridge = (activity: InteractiveActivity) => {
    const targetQt = activity.questionTypeIds[0];
    if (!targetQt) return;
    if (!user) {
      authService.signInWithGoogle().catch((err: unknown) => {
        const message = err instanceof Error ? err.message : 'Lỗi đăng nhập bằng Google.';
        alert(message);
      });
      return;
    }
    if (isQuestionTypePremiumLocked(targetQt, 1, effectiveSubject, effectiveGrade) && !isPremium) {
      navigate('/premium');
      return;
    }
    navigate(buildCoursePath(effectiveGrade, effectiveSubject, 'practice', targetQt));
  };

  const getPracticeBridgeLabel = (activity: InteractiveActivity): string => {
    const targetQt = activity.questionTypeIds[0];
    if (!user) return 'Đăng nhập để luyện đề';
    if (
      targetQt &&
      isQuestionTypePremiumLocked(targetQt, 1, effectiveSubject, effectiveGrade) &&
      !isPremium
    ) {
      return 'Mở khóa luyện đề';
    }
    return 'Luyện câu chuẩn đề';
  };

  const filteredActivities = useMemo(() => {
    if (filter === 'all') return activities;
    return activities.filter((a) => getActivityCategory(a) === filter);
  }, [activities, filter]);

  const summary = useMemo(() => {
    let completed = 0;
    let totalStars = 0;
    let totalXp = 0;
    for (const act of activities) {
      const prog = progressMap[act.id];
      if (prog?.completed) {
        completed++;
        totalStars += getStarsFromAccuracy(prog.bestAccuracy);
        totalXp += getXpFromAccuracy(prog.bestAccuracy);
      }
    }
    return {
      completed,
      total: activities.length,
      totalStars,
      maxStars: activities.length * 3,
      totalXp,
    };
  }, [activities, progressMap]);

  if (activities.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <EmptyState
          icon={<Gamepad2 className="h-7 w-7 text-primary" />}
          title="Chưa có màn Chơi mà học cho môn này"
          description="Hiện tại khu Chơi mà học đang mở thí điểm cho Vật lí 10 và Hóa học 10. Bạn hãy học theo Lộ trình học hoặc chuyển sang hai môn đó để trải nghiệm."
          action={
            <Button
              type="button"
              onClick={() => navigate(buildCoursePath(effectiveGrade, effectiveSubject, 'roadmap'))}
              className="gap-1.5 rounded-xl cursor-pointer"
            >
              Về Lộ trình học <ArrowRight size={15} />
            </Button>
          }
        />
      </div>
    );
  }

  // CHẾ ĐỘ CHƠI TOÀN MÀN HÌNH NỘI DUNG
  if (activeActivity) {
    const activeIndex = activities.findIndex((a) => a.id === activeActivity.id);
    const nextActivity =
      activeIndex >= 0 && activities.length > 1
        ? activities[(activeIndex + 1) % activities.length]
        : null;
    const style = getActivityVisualStyle(activeActivity);

    return (
      <MotionConfig reducedMotion="user">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-5">
          {/* Thanh điều hướng trên cùng */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={backToHub}
              className="inline-flex items-center gap-1.5 rounded-xl border-2 border-b-4 border-border bg-card px-3.5 py-2 text-xs sm:text-sm font-bold text-foreground hover:bg-muted/60 active:translate-y-0.5 active:border-b-2 transition-all cursor-pointer"
            >
              <ArrowLeft size={15} /> Chọn màn chơi
            </button>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-xl border border-border bg-card px-3 py-1.5 text-xs font-semibold text-muted-foreground tabular-nums">
                <Clock size={13} /> ~{activeActivity.estimatedSeconds}s
              </span>
              <button
                type="button"
                onClick={toggleSound}
                aria-label={soundOn ? 'Tắt âm thanh' : 'Bật âm thanh'}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-xl border-2 border-b-4 px-3 py-1.5 text-xs font-bold transition-all active:translate-y-0.5 active:border-b-2 cursor-pointer',
                  soundOn
                    ? 'border-primary/35 bg-primary/10 text-primary'
                    : 'border-border bg-card text-muted-foreground'
                )}
              >
                {soundOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
                <span className="hidden sm:inline">{soundOn ? 'Âm thanh: Bật' : 'Đã tắt tiếng'}</span>
              </button>
            </div>
          </div>

          {/* Tiêu đề màn chơi */}
          <div className={cn('rounded-2xl border-2 p-4 sm:p-5 space-y-1.5', style.cardBg, style.cardBorder)}>
            <div className="flex flex-wrap items-center gap-2">
              <span className={cn('rounded-full px-2.5 py-0.5 text-[11px] font-bold', style.badgeClass)}>
                {style.kindLabel}
              </span>
              {progressMap[activeActivity.id]?.completed && (
                <span className="inline-flex items-center gap-1 rounded-full bg-success/15 text-success border border-success/30 px-2.5 py-0.5 text-[11px] font-bold tabular-nums">
                  <CheckCircle2 size={12} /> Kỷ lục {progressMap[activeActivity.id].bestAccuracy}%
                </span>
              )}
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-foreground leading-snug">
              {activeActivity.title}
            </h1>
            <p className="text-xs sm:text-sm font-medium text-muted-foreground leading-relaxed">
              <LatexRenderer text={activeActivity.subtitle} />
            </p>
          </div>

          {/* Sân chơi rộng 100% */}
          <div className="rounded-3xl border-2 border-border bg-card p-4 sm:p-6 shadow-sm">
            {activeActivity.kind === 'match_pairs' ? (
              <MatchPairsEngine
                activity={activeActivity}
                onComplete={handleComplete}
                onPracticeBridge={() => handlePracticeBridge(activeActivity)}
                practiceBridgeLabel={getPracticeBridgeLabel(activeActivity)}
                onNextActivity={nextActivity ? () => openActivity(nextActivity.id) : undefined}
                nextActivityLabel={nextActivity ? `Tiếp: ${nextActivity.title}` : undefined}
              />
            ) : (
              <SortingBucketsEngine
                activity={activeActivity}
                onComplete={handleComplete}
                onPracticeBridge={() => handlePracticeBridge(activeActivity)}
                practiceBridgeLabel={getPracticeBridgeLabel(activeActivity)}
                onNextActivity={nextActivity ? () => openActivity(nextActivity.id) : undefined}
                nextActivityLabel={nextActivity ? `Tiếp: ${nextActivity.title}` : undefined}
              />
            )}
          </div>
        </div>
      </MotionConfig>
    );
  }

  // CHẾ ĐỘ GAME HUB (DANH SÁCH MÀN CHƠI)
  return (
    <MotionConfig reducedMotion="user">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Hero Hub giàu năng lượng theo đúng màu môn học */}
        <section
          className={cn(
            'rounded-3xl border-2 p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5 shadow-xs',
            subjectTheme.bg,
            subjectTheme.border
          )}
        >
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold',
                  subjectTheme.badge
                )}
              >
                <Gamepad2 size={14} /> Chế độ tương tác 90 giây
              </span>
              <span className="rounded-full bg-card border border-border px-2.5 py-1 text-[11px] font-semibold text-muted-foreground">
                30% lý thuyết · 40% bẫy · 30% vận dụng
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
              Chơi mà học
            </h1>
            <p className="text-sm text-muted-foreground font-medium leading-relaxed">
              Kéo-thả, ghép cặp và phân loại biến thể mới bám sát các bẫy thường gặp trong đề thi — không sao chép đề thi thật để giữ nguyên độ công bằng khi thi thử.
            </p>
          </div>

          {/* Thanh thành tích + Bật/Tắt âm thanh */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0 tabular-nums">
            <div className="rounded-2xl border-2 border-border bg-card px-3.5 py-2.5 flex items-center gap-2">
              <Award size={18} className="text-success shrink-0" />
              <div>
                <p className="text-[10px] font-semibold text-muted-foreground leading-none">
                  Màn đã vượt
                </p>
                <p className="text-base font-bold text-foreground mt-0.5 leading-none">
                  {summary.completed}/{summary.total}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border-2 border-border bg-card px-3.5 py-2.5 flex items-center gap-2">
              <Star size={18} className="text-warning fill-warning shrink-0" />
              <div>
                <p className="text-[10px] font-semibold text-muted-foreground leading-none">
                  Tổng sao
                </p>
                <p className="text-base font-bold text-foreground mt-0.5 leading-none">
                  {summary.totalStars}/{summary.maxStars}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border-2 border-border bg-card px-3.5 py-2.5 flex items-center gap-2">
              <Zap size={18} className="text-primary shrink-0" />
              <div>
                <p className="text-[10px] font-semibold text-muted-foreground leading-none">
                  Điểm XP
                </p>
                <p className="text-base font-bold text-primary mt-0.5 leading-none">
                  {summary.totalXp}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={toggleSound}
              aria-label={soundOn ? 'Tắt âm thanh' : 'Bật âm thanh'}
              className={cn(
                'h-[52px] w-[52px] rounded-2xl border-2 border-b-4 flex items-center justify-center transition-all active:translate-y-0.5 active:border-b-2 cursor-pointer',
                soundOn
                  ? 'border-primary/35 bg-primary/10 text-primary'
                  : 'border-border bg-card text-muted-foreground'
              )}
              title={soundOn ? 'Tắt âm thanh' : 'Bật âm thanh'}
            >
              {soundOn ? <Volume2 size={19} /> : <VolumeX size={19} />}
            </button>
          </div>
        </section>

        {/* Bộ lọc dạng game */}
        <div
          className="flex flex-wrap items-center justify-between gap-3"
          role="tablist"
          aria-label="Lọc theo dạng trò chơi"
        >
          <div className="flex flex-wrap items-center gap-2">
            {FILTER_OPTIONS.map((opt) => {
              const isSelected = filter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    playSound('click');
                    setFilter(opt.id);
                  }}
                  className={cn(
                    'rounded-xl border-2 border-b-4 px-4 py-2 text-xs sm:text-sm font-bold transition-all active:translate-y-0.5 active:border-b-2 cursor-pointer',
                    isSelected
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-card text-foreground hover:bg-muted/60'
                  )}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
          <p className="text-xs font-medium text-muted-foreground">
            Hỗ trợ kéo-thả cảm ứng, bấm chọn hoặc phím 1–3 trên laptop.
          </p>
        </div>

        {/* Lưới thẻ màn chơi 3D nhấn lún */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          <AnimatePresence mode="popLayout">
            {filteredActivities.map((activity, idx) => {
              const style = getActivityVisualStyle(activity);
              const category = getActivityCategory(activity);
              const prog = progressMap[activity.id];
              const stars = prog?.completed ? getStarsFromAccuracy(prog.bestAccuracy) : 0;
              const itemCount =
                activity.kind === 'match_pairs' ? activity.pairs.length : activity.items.length;
              const unitLabel = activity.kind === 'match_pairs' ? 'cặp' : 'thẻ';

              return (
                <motion.article
                  key={activity.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.24, delay: idx * 0.04 }}
                  className={cn(
                    'rounded-3xl border-2 border-b-4 p-5 flex flex-col gap-4 transition-colors shadow-xs',
                    style.cardBg,
                    style.cardBorder
                  )}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={cn(
                        'h-12 w-12 rounded-2xl flex items-center justify-center shrink-0',
                        style.iconWrap
                      )}
                    >
                      {category === 'match' ? (
                        <Link2 size={22} />
                      ) : category === 'tf' ? (
                        <ShieldAlert size={22} />
                      ) : (
                        <Layers size={22} />
                      )}
                    </span>

                    <div className="flex items-center gap-0.5 pt-1" aria-label={`${stars}/3 sao`}>
                      {[1, 2, 3].map((s) => (
                        <Star
                          key={s}
                          size={17}
                          className={
                            s <= stars
                              ? 'text-warning fill-warning'
                              : 'text-muted-foreground/25'
                          }
                        />
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={cn(
                          'rounded-full px-2.5 py-0.5 text-[10px] font-bold',
                          style.badgeClass
                        )}
                      >
                        {style.kindLabel}
                      </span>
                      <span className="text-[11px] font-semibold text-muted-foreground tabular-nums">
                        {itemCount} {unitLabel} · ~{activity.estimatedSeconds}s
                      </span>
                    </div>
                    <h2 className="text-base font-bold text-foreground leading-snug">
                      {activity.title}
                    </h2>
                    <p className="text-xs font-medium text-muted-foreground leading-relaxed">
                      <LatexRenderer text={activity.subtitle} />
                    </p>
                  </div>

                  <div className="space-y-2.5 pt-1">
                    {prog?.completed && (
                      <div className="flex items-center justify-between text-[11px] font-bold tabular-nums text-success">
                        <span className="inline-flex items-center gap-1">
                          <CheckCircle2 size={13} /> Đã hoàn thành
                        </span>
                        <span>Kỷ lục {prog.bestAccuracy}%</span>
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => openActivity(activity.id)}
                      className={cn(
                        'w-full inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-bold transition-all cursor-pointer',
                        style.playBtn
                      )}
                    >
                      <Play size={15} className="fill-current" />
                      {prog?.completed ? 'Chơi lại' : 'Chơi ngay'}
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </MotionConfig>
  );
};

export default InteractiveLabPage;
