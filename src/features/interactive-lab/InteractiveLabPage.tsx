import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Filter,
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
import { getQuestionTypeLabel, getTopicLabel, getTopicShortLabel } from './data/labels';
import {
  getAllInteractiveProgress,
  getStarsFromAccuracy,
  getXpFromAccuracy,
} from './progress';
import { getActivityCategory, getActivityVisualStyle } from './gameTheme';
import { isSoundEnabled, playSound, setSoundEnabled } from './soundFx';
import {
  INTERACTIVE_FOCUS_META,
  type InteractiveActivity,
  type InteractiveFocusMode,
  type InteractiveProgressRecord,
} from './types';
import {
  buildCustomMatchActivity,
  buildCustomSortingActivity,
  buildCustomTfActivity,
  extractQuestionTypeSummaries,
  extractTopicSummaries,
  filterInteractivePool,
  getActivityTopics,
  type ScopeMode,
} from './sessionBuilder';
import { MatchPairsEngine } from './components/MatchPairsEngine';
import { SortingBucketsEngine } from './components/SortingBucketsEngine';

const SCOPE_OPTIONS: { id: ScopeMode; label: string }[] = [
  { id: 'topics', label: 'Theo chương' },
  { id: 'question_type', label: 'Theo dạng bài' },
];

const FOCUS_OPTIONS: InteractiveFocusMode[] = ['all', 'theory', 'apply'];

function getActivityItemCount(activity: InteractiveActivity): number {
  return activity.kind === 'match_pairs' ? activity.pairs.length : activity.items.length;
}

interface HubCardDescriptor {
  activity: InteractiveActivity;
  isCustom: boolean;
  badgeText?: string;
  metaText: string;
  onPlay: () => void;
}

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

  const topicSummaries = useMemo(() => extractTopicSummaries(activities), [activities]);
  const qtSummaries = useMemo(() => extractQuestionTypeSummaries(activities), [activities]);
  const allTopicIds = useMemo(() => topicSummaries.map((t) => t.topicId), [topicSummaries]);

  const qtFromUrl = searchParams.get('qt');
  const activeActivityIdFromUrl = searchParams.get('activity');

  const [scopeMode, setScopeMode] = useState<ScopeMode>('topics');
  const [selectedTopicIds, setSelectedTopicIds] = useState<string[]>([]);
  const [selectedQtId, setSelectedQtId] = useState<string>('');
  const [focusMode, setFocusMode] = useState<InteractiveFocusMode>('all');
  const [customSession, setCustomSession] = useState<InteractiveActivity | null>(null);
  const [soundOn, setSoundOn] = useState<boolean>(() => isSoundEnabled());
  const [progressMap, setProgressMap] = useState<Record<string, InteractiveProgressRecord>>(
    () => getAllInteractiveProgress()
  );

  // Đồng bộ khi đổi môn/lớp hoặc mở từ liên kết dạng bài (?qt=...)
  useEffect(() => {
    setCustomSession(null);
    setProgressMap(getAllInteractiveProgress());
    setFocusMode('all');

    if (qtFromUrl && qtSummaries.some((q) => q.questionTypeId === qtFromUrl)) {
      setScopeMode('question_type');
      setSelectedQtId(qtFromUrl);
      setSelectedTopicIds(allTopicIds);
    } else {
      setScopeMode('topics');
      setSelectedTopicIds(allTopicIds);
      setSelectedQtId(qtSummaries[0]?.questionTypeId ?? '');
    }
  }, [effectiveGrade, effectiveSubject, qtFromUrl, allTopicIds, qtSummaries]);

  const activeCuratedActivity = useMemo<InteractiveActivity | null>(() => {
    if (!activeActivityIdFromUrl) return null;
    return activities.find((a) => a.id === activeActivityIdFromUrl) ?? null;
  }, [activities, activeActivityIdFromUrl]);

  const activeActivity = customSession ?? activeCuratedActivity;

  // Giữ selectedTopicIds luôn khớp với môn hiện tại ngay cả trong frame chuyển route
  const effectiveSelectedTopicIds = useMemo(() => {
    const valid = selectedTopicIds.filter((id) => allTopicIds.includes(id));
    return valid.length > 0 ? valid : allTopicIds;
  }, [selectedTopicIds, allTopicIds]);

  const filteredPool = useMemo(
    () =>
      filterInteractivePool(
        activities,
        scopeMode,
        effectiveSelectedTopicIds,
        selectedQtId,
        focusMode
      ),
    [activities, scopeMode, effectiveSelectedTopicIds, selectedQtId, focusMode]
  );

  const activitiesByTopic = useMemo(() => {
    const map = new Map<string, InteractiveActivity[]>();
    for (const act of activities) {
      const topics = getActivityTopics(act);
      const tid = topics[0] ?? act.topicId;
      const list = map.get(tid) ?? [];
      list.push(act);
      map.set(tid, list);
    }
    return map;
  }, [activities]);

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
    if (next) playSound('click');
  };

  const toggleTopicSelection = (topicId: string) => {
    playSound('click');
    setSelectedTopicIds((prev) => {
      const current = prev.filter((id) => allTopicIds.includes(id));
      const base = current.length > 0 ? current : allTopicIds;
      if (base.includes(topicId)) {
        return base.length > 1 ? base.filter((id) => id !== topicId) : base;
      }
      return [...base, topicId];
    });
  };

  const selectAllTopics = () => {
    playSound('click');
    setSelectedTopicIds(allTopicIds);
  };

  const openCuratedActivity = (activityId: string) => {
    playSound('click');
    setCustomSession(null);
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('activity', activityId);
    setSearchParams(nextParams);
  };

  const launchCustomSession = (session: InteractiveActivity | null) => {
    if (!session) return;
    playSound('click');
    setCustomSession(session);
  };

  const backToHub = () => {
    playSound('click');
    setCustomSession(null);
    if (activeActivityIdFromUrl) {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.delete('activity');
      setSearchParams(nextParams);
    }
    setProgressMap(getAllInteractiveProgress());
  };

  const resetToDefaultHub = () => {
    playSound('click');
    setScopeMode('topics');
    setSelectedTopicIds(allTopicIds);
    setFocusMode('all');
    if (qtFromUrl) {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.delete('qt');
      setSearchParams(nextParams);
    }
  };

  const handleExpandToChapter = () => {
    playSound('click');
    const currentQt = qtSummaries.find((q) => q.questionTypeId === selectedQtId);
    if (currentQt) {
      setScopeMode('topics');
      setSelectedTopicIds([currentQt.topicId]);
    } else {
      setScopeMode('topics');
      setSelectedTopicIds(allTopicIds);
    }
    if (qtFromUrl) {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.delete('qt');
      setSearchParams(nextParams);
    }
  };

  const handleComplete = () => {
    setProgressMap(getAllInteractiveProgress());
  };

  const handlePracticeBridge = (activity: InteractiveActivity) => {
    const targetQt =
      scopeMode === 'question_type' && selectedQtId
        ? selectedQtId
        : activity.questionTypeIds[0];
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
    const targetQt =
      scopeMode === 'question_type' && selectedQtId
        ? selectedQtId
        : activity.questionTypeIds[0];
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
    const nextCuratedActivity =
      !activeActivity.isCustomSession && activeIndex >= 0 && activities.length > 1
        ? activities[(activeIndex + 1) % activities.length]
        : null;
    const style = getActivityVisualStyle(activeActivity);

    const onNextHandler = nextCuratedActivity
      ? () => openCuratedActivity(nextCuratedActivity.id)
      : undefined;
    const nextLabel = nextCuratedActivity ? `Tiếp: ${nextCuratedActivity.title}` : undefined;

    return (
      <MotionConfig reducedMotion="user">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-5">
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

          <div className={cn('rounded-2xl border-2 p-4 sm:p-5 space-y-1.5', style.cardBg, style.cardBorder)}>
            <div className="flex flex-wrap items-center gap-2">
              <span className={cn('rounded-full px-2.5 py-0.5 text-[11px] font-bold', style.badgeClass)}>
                {style.kindLabel}
              </span>
              {activeActivity.isCustomSession && (
                <span className="rounded-full bg-primary/15 text-primary border border-primary/30 px-2.5 py-0.5 text-[11px] font-bold">
                  Phiên tự chọn
                </span>
              )}
              {!activeActivity.isCustomSession && progressMap[activeActivity.id]?.completed && (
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

          <div className="rounded-3xl border-2 border-border bg-card p-4 sm:p-6 shadow-sm">
            {activeActivity.kind === 'match_pairs' ? (
              <MatchPairsEngine
                key={activeActivity.id}
                activity={activeActivity}
                onComplete={handleComplete}
                onPracticeBridge={() => handlePracticeBridge(activeActivity)}
                practiceBridgeLabel={getPracticeBridgeLabel(activeActivity)}
                onNextActivity={onNextHandler}
                nextActivityLabel={nextLabel}
              />
            ) : (
              <SortingBucketsEngine
                key={activeActivity.id}
                activity={activeActivity}
                onComplete={handleComplete}
                onPracticeBridge={() => handlePracticeBridge(activeActivity)}
                practiceBridgeLabel={getPracticeBridgeLabel(activeActivity)}
                onNextActivity={onNextHandler}
                nextActivityLabel={nextLabel}
              />
            )}
          </div>
        </div>
      </MotionConfig>
    );
  }

  // ============================================================
  // TẠO ĐÚNG 1 HÀNG TỐI ĐA 3 THẺ KHỚP 100% VỚI BỘ LỌC PHÍA TRÊN
  // ============================================================
  const isSingleChapterCurated =
    scopeMode === 'topics' && effectiveSelectedTopicIds.length === 1 && focusMode === 'all';
  const isDefaultView =
    scopeMode === 'topics' &&
    effectiveSelectedTopicIds.length === allTopicIds.length &&
    focusMode === 'all';

  let sectionHeading: string;
  let displayCards: HubCardDescriptor[];

  if (isSingleChapterCurated) {
    const tid = effectiveSelectedTopicIds[0];
    sectionHeading = getTopicLabel(tid);
    const chapterActivities = activitiesByTopic.get(tid) ?? [];
    displayCards = chapterActivities.map((act) => {
      const unitLabel = act.kind === 'match_pairs' ? 'cặp' : 'thẻ';
      return {
        activity: act,
        isCustom: false,
        metaText: `${getActivityItemCount(act)} ${unitLabel} · ~${act.estimatedSeconds}s`,
        onPlay: () => openCuratedActivity(act.id),
      };
    });
  } else {
    if (scopeMode === 'question_type' && selectedQtId) {
      sectionHeading = getQuestionTypeLabel(selectedQtId);
    } else if (effectiveSelectedTopicIds.length > 2) {
      sectionHeading = `${effectiveSelectedTopicIds.length} chương đã chọn`;
    } else {
      sectionHeading = effectiveSelectedTopicIds.map(getTopicShortLabel).join(' + ');
    }

    const matchCustom = buildCustomMatchActivity(
      filteredPool,
      effectiveGrade,
      effectiveSubject,
      scopeMode,
      effectiveSelectedTopicIds,
      selectedQtId,
      focusMode
    );
    const sortingCustom = buildCustomSortingActivity(
      filteredPool,
      effectiveGrade,
      effectiveSubject,
      scopeMode,
      effectiveSelectedTopicIds,
      selectedQtId,
      focusMode
    );
    const tfCustom = buildCustomTfActivity(
      filteredPool,
      effectiveGrade,
      effectiveSubject,
      scopeMode,
      effectiveSelectedTopicIds,
      selectedQtId,
      focusMode
    );

    const badgeLabel =
      focusMode !== 'all' || scopeMode === 'question_type' ? 'Phiên lọc' : undefined;

    displayCards = [];
    if (matchCustom) {
      displayCards.push({
        activity: matchCustom,
        isCustom: true,
        badgeText: badgeLabel,
        metaText: `${matchCustom.pairs.length} cặp · ~${matchCustom.estimatedSeconds}s`,
        onPlay: () => launchCustomSession(matchCustom),
      });
    }
    if (sortingCustom) {
      displayCards.push({
        activity: sortingCustom,
        isCustom: true,
        badgeText: badgeLabel,
        metaText: `${sortingCustom.items.length} thẻ · ~${sortingCustom.estimatedSeconds}s`,
        onPlay: () => launchCustomSession(sortingCustom),
      });
    }
    if (tfCustom) {
      displayCards.push({
        activity: tfCustom,
        isCustom: true,
        badgeText: badgeLabel,
        metaText: `${tfCustom.items.length} thẻ · ~${tfCustom.estimatedSeconds}s`,
        onPlay: () => launchCustomSession(tfCustom),
      });
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Hero Hub */}
        <section
          className={cn(
            'rounded-3xl border-2 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5 shadow-xs',
            subjectTheme.bg,
            subjectTheme.border
          )}
        >
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold',
                  subjectTheme.badge
                )}
              >
                <Gamepad2 size={14} /> Phiên tương tác ~90 giây
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
              Chơi mà học
            </h1>
            <p className="text-sm text-muted-foreground font-medium leading-relaxed">
              Chọn 1 hoặc nhiều chương, lọc đúng dạng bài, hoặc chỉ ôn Lý thuyết khi cần chắc nền tảng.
            </p>
          </div>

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
              title={soundOn ? 'Tắt âm thanh' : 'Bật âm thanh'}
              className={cn(
                'h-[52px] w-[52px] rounded-2xl border-2 border-b-4 flex items-center justify-center transition-all active:translate-y-0.5 active:border-b-2 cursor-pointer',
                soundOn
                  ? 'border-primary/35 bg-primary/10 text-primary'
                  : 'border-border bg-card text-muted-foreground'
              )}
            >
              {soundOn ? <Volume2 size={19} /> : <VolumeX size={19} />}
            </button>
          </div>
        </section>

        {/* Bộ lọc thống nhất — điều khiển 100% đúng 1 hàng tối đa 3 thẻ phía dưới */}
        <section
          aria-label="Lọc phạm vi và trọng tâm ôn luyện"
          className="rounded-3xl border-2 border-border bg-card p-5 sm:p-6 shadow-xs"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Bước 1: Phạm vi */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Filter size={15} className="text-primary shrink-0" />
                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  1. Chọn phạm vi
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {SCOPE_OPTIONS.map((opt) => {
                  const active = scopeMode === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        playSound('click');
                        setScopeMode(opt.id);
                      }}
                      className={cn(
                        'rounded-xl border-2 border-b-4 px-3.5 py-1.5 text-xs font-bold transition-all active:translate-y-0.5 active:border-b-2 cursor-pointer',
                        active
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'border-border bg-muted/40 text-foreground hover:bg-muted'
                      )}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              {scopeMode === 'topics' && topicSummaries.length > 1 && (
                <div className="flex flex-wrap items-center gap-2">
                  {topicSummaries.map((topic) => {
                    const checked = effectiveSelectedTopicIds.includes(topic.topicId);
                    return (
                      <button
                        key={topic.topicId}
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        onClick={() => toggleTopicSelection(topic.topicId)}
                        className={cn(
                          'inline-flex items-center gap-1.5 rounded-xl border-2 px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer tabular-nums',
                          checked
                            ? 'border-primary/60 bg-primary/10 text-primary'
                            : 'border-border bg-card text-foreground hover:bg-muted/60'
                        )}
                      >
                        <span
                          className={cn(
                            'h-4 w-4 rounded flex items-center justify-center border shrink-0',
                            checked
                              ? 'bg-primary border-primary text-primary-foreground'
                              : 'border-border bg-background'
                          )}
                        >
                          {checked && <Check size={11} strokeWidth={3} />}
                        </span>
                        <span>{topic.shortLabel}</span>
                      </button>
                    );
                  })}
                  {effectiveSelectedTopicIds.length < topicSummaries.length && (
                    <button
                      type="button"
                      onClick={selectAllTopics}
                      className="text-xs font-semibold text-primary hover:underline cursor-pointer px-1"
                    >
                      Chọn cả {topicSummaries.length} chương
                    </button>
                  )}
                </div>
              )}

              {scopeMode === 'topics' && topicSummaries.length === 1 && (
                <p className="text-xs font-medium text-muted-foreground">
                  Hiện có: <span className="font-semibold text-foreground">{topicSummaries[0].label}</span>
                </p>
              )}

              {scopeMode === 'question_type' && (
                <select
                  id="interactive-qt-select"
                  name="interactive-qt-select"
                  aria-label="Chọn dạng bài cần ôn"
                  value={selectedQtId}
                  onChange={(e) => {
                    playSound('click');
                    setSelectedQtId(e.target.value);
                  }}
                  className="w-full rounded-xl border-2 border-border bg-background px-3 py-2 text-xs sm:text-sm font-semibold text-foreground focus:outline-none focus:border-primary"
                >
                  {topicSummaries.map((topic) => {
                    const qtsInTopic = qtSummaries.filter((q) => q.topicId === topic.topicId);
                    return (
                      <optgroup key={topic.topicId} label={topic.label}>
                        {qtsInTopic.map((qt) => (
                          <option key={qt.questionTypeId} value={qt.questionTypeId}>
                            {qt.label} ({qt.counts.total} thẻ)
                          </option>
                        ))}
                      </optgroup>
                    );
                  })}
                </select>
              )}
            </div>

            {/* Bước 2: Trọng tâm */}
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                2. Trọng tâm kiến thức
              </p>
              <div className="flex flex-wrap gap-2">
                {FOCUS_OPTIONS.map((mode) => {
                  const active = focusMode === mode;
                  const meta = INTERACTIVE_FOCUS_META[mode];
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => {
                        playSound('click');
                        setFocusMode(mode);
                      }}
                      className={cn(
                        'inline-flex items-center gap-1.5 rounded-xl border-2 border-b-4 px-3.5 py-1.5 text-xs font-bold transition-all active:translate-y-0.5 active:border-b-2 cursor-pointer',
                        active && mode === 'theory'
                          ? 'border-info bg-info text-info-foreground'
                          : active && mode === 'apply'
                            ? 'border-success bg-success text-success-foreground'
                            : active
                              ? 'border-primary bg-primary text-primary-foreground'
                              : 'border-border bg-muted/40 text-foreground hover:bg-muted'
                      )}
                    >
                      {mode === 'theory' && <BookOpen size={13} />}
                      {mode === 'apply' && <Zap size={13} />}
                      {meta.label}
                    </button>
                  );
                })}
              </div>
              <p className="text-xs font-medium text-muted-foreground leading-relaxed">
                {INTERACTIVE_FOCUS_META[focusMode].description}
              </p>
            </div>
          </div>
        </section>

        {/* LUÔN ĐÚNG 1 HÀNG TỐI ĐA 3 THẺ KHỚP 100% VỚI BỘ LỌC */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-base sm:text-lg font-bold text-foreground">
                {sectionHeading}
              </h2>
              {focusMode !== 'all' && (
                <span className="rounded-full bg-primary/10 text-primary border border-primary/25 px-2.5 py-0.5 text-[11px] font-bold">
                  {INTERACTIVE_FOCUS_META[focusMode].label}
                </span>
              )}
            </div>

            <div className="flex items-center gap-3">
              {isSingleChapterCurated ? (
                <span className="text-xs font-medium text-muted-foreground tabular-nums">
                  {topicSummaries.find((t) => t.topicId === effectiveSelectedTopicIds[0])?.counts.total ?? 0} thẻ
                </span>
              ) : (
                displayCards.length > 0 && (
                  <span className="text-xs font-medium text-muted-foreground tabular-nums">
                    {filteredPool.totalMatchingCards} thẻ trong kho
                  </span>
                )
              )}
              {!isDefaultView && displayCards.length > 0 && (
                <button
                  type="button"
                  onClick={resetToDefaultHub}
                  className="text-xs font-bold text-primary hover:underline cursor-pointer"
                >
                  Đặt lại
                </button>
              )}
            </div>
          </div>

          {displayCards.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              <AnimatePresence mode="popLayout">
                {displayCards.map((card, idx) => {
                  const { activity, isCustom, badgeText, metaText, onPlay } = card;
                  const style = getActivityVisualStyle(activity);
                  const category = getActivityCategory(activity);
                  const prog = isCustom ? undefined : progressMap[activity.id];
                  const stars = prog?.completed ? getStarsFromAccuracy(prog.bestAccuracy) : 0;
                  const qtPreview = activity.questionTypeIds.slice(0, 3).map(getQuestionTypeLabel);
                  const extraQtCount = Math.max(0, activity.questionTypeIds.length - 3);

                  return (
                    <motion.article
                      key={activity.id}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.22, delay: idx * 0.04 }}
                      className={cn(
                        'rounded-3xl border-2 border-b-4 p-5 flex flex-col gap-3.5 transition-colors shadow-xs',
                        style.cardBg,
                        style.cardBorder
                      )}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <span
                          className={cn(
                            'h-11 w-11 rounded-2xl flex items-center justify-center shrink-0',
                            style.iconWrap
                          )}
                        >
                          {category === 'match' ? (
                            <Link2 size={20} />
                          ) : category === 'tf' ? (
                            <ShieldAlert size={20} />
                          ) : (
                            <Layers size={20} />
                          )}
                        </span>

                        {isCustom ? (
                          badgeText ? (
                            <span className="rounded-full bg-primary/10 text-primary border border-primary/25 px-2.5 py-0.5 text-[10px] font-bold">
                              {badgeText}
                            </span>
                          ) : null
                        ) : (
                          <div className="flex items-center gap-0.5 pt-1" aria-label={`${stars}/3 sao`}>
                            {[1, 2, 3].map((s) => (
                              <Star
                                key={s}
                                size={17}
                                className={
                                  s <= stars ? 'text-warning fill-warning' : 'text-muted-foreground/25'
                                }
                              />
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="space-y-2 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={cn(
                              'rounded-full px-2.5 py-0.5 text-[10px] font-bold',
                              style.badgeClass
                            )}
                          >
                            {style.kindLabel}
                          </span>
                          <span className="text-[11px] font-semibold text-muted-foreground tabular-nums">
                            {metaText}
                          </span>
                        </div>

                        <h3 className="text-base font-bold text-foreground leading-snug">
                          {activity.title}
                        </h3>

                        {qtPreview.length > 0 && (
                          <p className="text-[11px] font-medium text-muted-foreground/90 leading-snug">
                            <span className="font-semibold text-foreground/80">Dạng bài: </span>
                            {qtPreview.join(', ')}
                            {extraQtCount > 0 ? ` +${extraQtCount} dạng khác` : ''}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2 pt-1">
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
                          onClick={onPlay}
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
          ) : (
            <div className="rounded-3xl border-2 border-warning/35 bg-warning/5 p-6 text-center space-y-3">
              <p className="text-sm font-bold text-foreground">
                Lọc hiện tại có {filteredPool.totalMatchingCards} thẻ (cần ít nhất 2 thẻ cùng loại chơi để mở màn).
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                {scopeMode === 'question_type' && (
                  <button
                    type="button"
                    onClick={handleExpandToChapter}
                    className="rounded-xl border-2 border-b-4 border-primary bg-primary text-primary-foreground px-3.5 py-1.5 text-xs font-bold cursor-pointer active:translate-y-0.5 active:border-b-2 transition-all"
                  >
                    Mở rộng cả chương
                  </button>
                )}
                {focusMode !== 'all' && (
                  <button
                    type="button"
                    onClick={() => {
                      playSound('click');
                      setFocusMode('all');
                    }}
                    className="rounded-xl border-2 border-b-4 border-border bg-card text-foreground hover:bg-muted px-3.5 py-1.5 text-xs font-bold cursor-pointer active:translate-y-0.5 active:border-b-2 transition-all"
                  >
                    Chuyển sang Hỗn hợp
                  </button>
                )}
                <button
                  type="button"
                  onClick={resetToDefaultHub}
                  className="rounded-xl border-2 border-border bg-transparent text-muted-foreground hover:text-foreground px-3.5 py-1.5 text-xs font-bold cursor-pointer transition-colors"
                >
                  Đặt lại bộ lọc
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    </MotionConfig>
  );
};

export default InteractiveLabPage;
