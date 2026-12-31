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
  buildCustomGroupActivity,
  buildCustomMatchActivity,
  buildCustomTfActivity,
  extractQuestionTypeSummaries,
  extractTopicSummaries,
  filterInteractivePool,
  getActivityTierCounts,
  getActivityTopics,
  type ScopeMode,
} from './sessionBuilder';
import { MatchPairsEngine } from './components/MatchPairsEngine';
import { SortingBucketsEngine } from './components/SortingBucketsEngine';

const SCOPE_OPTIONS: { id: ScopeMode; label: string }[] = [
  { id: 'all', label: 'Tổng hợp nhiều chương' },
  { id: 'topics', label: 'Theo chương' },
  { id: 'question_type', label: 'Theo dạng bài' },
];

const FOCUS_OPTIONS: InteractiveFocusMode[] = ['all', 'theory', 'trap', 'apply'];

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

  const qtFromUrl = searchParams.get('qt');
  const activeActivityIdFromUrl = searchParams.get('activity');

  const [scopeMode, setScopeMode] = useState<ScopeMode>('all');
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

    const defaultTopic = topicSummaries[0]?.topicId ? [topicSummaries[0].topicId] : [];
    if (qtFromUrl && qtSummaries.some((q) => q.questionTypeId === qtFromUrl)) {
      setScopeMode('question_type');
      setSelectedQtId(qtFromUrl);
      setSelectedTopicIds(defaultTopic);
    } else {
      setScopeMode('all');
      setSelectedTopicIds(defaultTopic);
      setSelectedQtId(qtSummaries[0]?.questionTypeId ?? '');
    }
  }, [effectiveGrade, effectiveSubject, qtFromUrl, topicSummaries, qtSummaries]);

  const activeCuratedActivity = useMemo<InteractiveActivity | null>(() => {
    if (!activeActivityIdFromUrl) return null;
    return activities.find((a) => a.id === activeActivityIdFromUrl) ?? null;
  }, [activities, activeActivityIdFromUrl]);

  const activeActivity = customSession ?? activeCuratedActivity;

  const filteredPool = useMemo(
    () =>
      filterInteractivePool(
        activities,
        scopeMode,
        selectedTopicIds,
        selectedQtId,
        focusMode
      ),
    [activities, scopeMode, selectedTopicIds, selectedQtId, focusMode]
  );

  const poolTierBreakdown = useMemo(() => {
    const counts = { theory: 0, trap: 0, apply: 0 };
    for (const p of filteredPool.matchPairs) counts[p.tier]++;
    for (const t of filteredPool.tfItems) counts[t.tier]++;
    for (const g of filteredPool.groupActivities) {
      for (const it of g.items) counts[it.tier]++;
    }
    return counts;
  }, [filteredPool]);

  const groupedCuratedSections = useMemo(() => {
    const byTopic = new Map<string, InteractiveActivity[]>();
    const multiTopic: InteractiveActivity[] = [];

    for (const act of activities) {
      const topics = getActivityTopics(act);
      if (topics.length > 1) {
        multiTopic.push(act);
      } else {
        const tid = topics[0] ?? act.topicId;
        const list = byTopic.get(tid) ?? [];
        list.push(act);
        byTopic.set(tid, list);
      }
    }

    const sections: {
      id: string;
      heading: string;
      description: string;
      items: InteractiveActivity[];
    }[] = [];

    for (const [tid, items] of [...byTopic.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
      const topicInfo = topicSummaries.find((t) => t.topicId === tid);
      sections.push({
        id: tid,
        heading: getTopicLabel(tid),
        description: topicInfo
          ? `${topicInfo.counts.total} thẻ (${topicInfo.counts.theory} lý thuyết · ${topicInfo.counts.trap} bẫy · ${topicInfo.counts.apply} vận dụng)`
          : '',
        items,
      });
    }

    if (multiTopic.length > 0) {
      sections.push({
        id: 'multi-topic',
        heading: 'Tổng hợp nhiều chương',
        description: 'Trộn kiến thức liên chương để luyện phản xạ như đề thi thật.',
        items: multiTopic,
      });
    }

    return sections;
  }, [activities, topicSummaries]);

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
    if (next) playSound('click');
  };

  const toggleTopicSelection = (topicId: string) => {
    playSound('click');
    setSelectedTopicIds((prev) => {
      if (prev.includes(topicId)) {
        return prev.length > 1 ? prev.filter((id) => id !== topicId) : prev;
      }
      return [...prev, topicId];
    });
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

  const handleExpandToChapter = () => {
    playSound('click');
    const currentQt = qtSummaries.find((q) => q.questionTypeId === selectedQtId);
    if (currentQt) {
      setScopeMode('topics');
      setSelectedTopicIds([currentQt.topicId]);
    } else {
      setScopeMode('all');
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
    const nextActivity =
      !activeActivity.isCustomSession && activeIndex >= 0 && activities.length > 1
        ? activities[(activeIndex + 1) % activities.length]
        : null;
    const style = getActivityVisualStyle(activeActivity);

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
                activity={activeActivity}
                onComplete={handleComplete}
                onPracticeBridge={() => handlePracticeBridge(activeActivity)}
                practiceBridgeLabel={getPracticeBridgeLabel(activeActivity)}
                onNextActivity={nextActivity ? () => openCuratedActivity(nextActivity.id) : undefined}
                nextActivityLabel={nextActivity ? `Tiếp: ${nextActivity.title}` : undefined}
              />
            ) : (
              <SortingBucketsEngine
                activity={activeActivity}
                onComplete={handleComplete}
                onPracticeBridge={() => handlePracticeBridge(activeActivity)}
                practiceBridgeLabel={getPracticeBridgeLabel(activeActivity)}
                onNextActivity={nextActivity ? () => openCuratedActivity(nextActivity.id) : undefined}
                nextActivityLabel={nextActivity ? `Tiếp: ${nextActivity.title}` : undefined}
              />
            )}
          </div>
        </div>
      </MotionConfig>
    );
  }

  // Tạo sẵn các phiên chơi khả dụng theo bộ lọc hiện tại
  const matchCustom = buildCustomMatchActivity(
    filteredPool,
    effectiveGrade,
    effectiveSubject,
    scopeMode,
    selectedTopicIds,
    selectedQtId,
    focusMode
  );
  const tfCustom = buildCustomTfActivity(
    filteredPool,
    effectiveGrade,
    effectiveSubject,
    scopeMode,
    selectedTopicIds,
    selectedQtId,
    focusMode
  );
  const groupCustoms = filteredPool.groupActivities
    .map((g) =>
      buildCustomGroupActivity(
        g.source,
        g.items,
        effectiveGrade,
        effectiveSubject,
        scopeMode,
        selectedTopicIds,
        selectedQtId,
        focusMode
      )
    )
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const hasAnyPlayableCustom = Boolean(matchCustom || tfCustom || groupCustoms.length > 0);
  const showCustomBuilderActions =
    scopeMode !== 'all' || focusMode !== 'all' || Boolean(qtFromUrl);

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
              <span className="rounded-full bg-card border border-border px-2.5 py-1 text-[11px] font-semibold text-muted-foreground">
                Biến thể mới · không lộ đề thi thật
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
              Chơi mà học
            </h1>
            <p className="text-sm text-muted-foreground font-medium leading-relaxed">
              Chọn đúng 1 chương, 1 dạng bài, gộp nhiều chương, hoặc lọc riêng phần Lý thuyết khi bạn cần ôn chắc nền tảng.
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

        {/* Bộ tạo phiên chơi thực tế: Phạm vi (Tổng hợp / Chương / Dạng bài) + Trọng tâm (Hỗn hợp / Chỉ Lý thuyết / Bẫy / Vận dụng) */}
        <section
          aria-label="Tự chọn phạm vi và trọng tâm ôn luyện"
          className="rounded-3xl border-2 border-border bg-card p-5 sm:p-6 space-y-5 shadow-xs"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-border/60">
            <h2 className="text-base font-bold text-foreground flex items-center gap-2">
              <Filter size={17} className="text-primary shrink-0" />
              Tự chọn phiên chơi theo nhu cầu
            </h2>
            <span className="text-xs font-semibold text-muted-foreground tabular-nums">
              {filteredPool.totalMatchingCards} thẻ khớp ({poolTierBreakdown.theory} lý thuyết ·{' '}
              {poolTierBreakdown.trap} bẫy · {poolTierBreakdown.apply} vận dụng)
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Bước 1: Phạm vi */}
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                1. Bạn muốn ôn phạm vi nào?
              </p>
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

              {scopeMode === 'topics' && (
                <div className="space-y-1.5">
                  <p className="text-[11px] font-medium text-muted-foreground">
                    Có thể chọn 1 chương hoặc tích nhiều chương để trộn chung:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {topicSummaries.map((topic) => {
                      const checked = selectedTopicIds.includes(topic.topicId);
                      return (
                        <button
                          key={topic.topicId}
                          type="button"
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
                          <span className="text-[10px] text-muted-foreground">
                            ({topic.counts.total})
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {scopeMode === 'question_type' && (
                <div className="space-y-1.5">
                  <label
                    htmlFor="interactive-qt-select"
                    className="block text-[11px] font-medium text-muted-foreground"
                  >
                    Chọn đúng dạng bài cần ôn:
                  </label>
                  <select
                    id="interactive-qt-select"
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
                              {qt.label} ({qt.counts.total} thẻ: {qt.counts.theory} LT · {qt.counts.trap} Bẫy · {qt.counts.apply} VD)
                            </option>
                          ))}
                        </optgroup>
                      );
                    })}
                  </select>
                </div>
              )}
            </div>

            {/* Bước 2: Trọng tâm */}
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                2. Tập trung vào kiểu kiến thức nào?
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
                          : active && mode === 'trap'
                            ? 'border-warning bg-warning text-warning-foreground'
                            : active && mode === 'apply'
                              ? 'border-success bg-success text-success-foreground'
                              : active
                                ? 'border-primary bg-primary text-primary-foreground'
                                : 'border-border bg-muted/40 text-foreground hover:bg-muted'
                      )}
                    >
                      {mode === 'theory' && <BookOpen size={13} />}
                      {mode === 'trap' && <ShieldAlert size={13} />}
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

          {/* Hàng nút bắt đầu phiên chơi theo đúng lựa chọn */}
          <div className="pt-4 border-t border-border/60 flex flex-wrap items-center justify-between gap-3">
            {hasAnyPlayableCustom ? (
              <div className="flex flex-wrap items-center gap-2.5">
                {matchCustom && (
                  <button
                    type="button"
                    onClick={() => launchCustomSession(matchCustom)}
                    className="inline-flex items-center gap-2 rounded-2xl bg-info hover:bg-info/90 text-info-foreground border-b-4 border-foreground/20 active:translate-y-0.5 active:border-b-0 px-4 py-2 text-xs sm:text-sm font-bold transition-all cursor-pointer tabular-nums"
                  >
                    <Link2 size={15} /> Chơi Ghép cặp ({matchCustom.pairs.length} cặp)
                  </button>
                )}
                {groupCustoms.map((gc) => (
                  <button
                    key={gc.id}
                    type="button"
                    onClick={() => launchCustomSession(gc)}
                    className="inline-flex items-center gap-2 rounded-2xl bg-success hover:bg-success/90 text-success-foreground border-b-4 border-foreground/20 active:translate-y-0.5 active:border-b-0 px-4 py-2 text-xs sm:text-sm font-bold transition-all cursor-pointer tabular-nums"
                  >
                    <Layers size={15} /> Chơi Phân loại ({gc.items.length} thẻ)
                  </button>
                ))}
                {tfCustom && (
                  <button
                    type="button"
                    onClick={() => launchCustomSession(tfCustom)}
                    className="inline-flex items-center gap-2 rounded-2xl bg-warning hover:bg-warning/90 text-warning-foreground border-b-4 border-foreground/20 active:translate-y-0.5 active:border-b-0 px-4 py-2 text-xs sm:text-sm font-bold transition-all cursor-pointer tabular-nums"
                  >
                    <ShieldAlert size={15} /> Chơi Đúng / Sai ({tfCustom.items.length} ý)
                  </button>
                )}
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium text-warning">
                <span>
                  Lọc hẹp hiện có {filteredPool.totalMatchingCards} thẻ (cần tối thiểu 2 thẻ cùng loại để chơi).
                </span>
                {scopeMode === 'question_type' && (
                  <button
                    type="button"
                    onClick={handleExpandToChapter}
                    className="rounded-lg border border-primary/40 bg-primary/10 px-2.5 py-1 font-bold text-primary hover:bg-primary/15 cursor-pointer"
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
                    className="rounded-lg border border-border bg-muted px-2.5 py-1 font-bold text-foreground hover:bg-muted/80 cursor-pointer"
                  >
                    Chuyển sang Hỗn hợp
                  </button>
                )}
              </div>
            )}

            {showCustomBuilderActions && (
              <button
                type="button"
                onClick={() => {
                  playSound('click');
                  setScopeMode('all');
                  setFocusMode('all');
                }}
                className="text-xs font-semibold text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
              >
                Đặt lại bộ lọc
              </button>
            )}
          </div>
        </section>

        {/* Danh sách bộ màn chơi chuẩn — PHÂN NHÓM THEO TỪNG CHƯƠNG */}
        <div className="space-y-7">
          {groupedCuratedSections.map((section) => (
            <section key={section.id} className="space-y-3.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-2">
                <h2 className="text-base sm:text-lg font-bold text-foreground">
                  {section.heading}
                </h2>
                {section.description && (
                  <p className="text-xs font-medium text-muted-foreground tabular-nums">
                    {section.description}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                <AnimatePresence mode="popLayout">
                  {section.items.map((activity, idx) => {
                    const style = getActivityVisualStyle(activity);
                    const category = getActivityCategory(activity);
                    const prog = progressMap[activity.id];
                    const stars = prog?.completed ? getStarsFromAccuracy(prog.bestAccuracy) : 0;
                    const counts = getActivityTierCounts(activity);
                    const topics = getActivityTopics(activity);
                    const unitLabel = activity.kind === 'match_pairs' ? 'cặp' : 'thẻ';
                    const qtPreview = activity.questionTypeIds
                      .slice(0, 3)
                      .map(getQuestionTypeLabel);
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
                              {counts.total} {unitLabel} · ~{activity.estimatedSeconds}s
                            </span>
                          </div>

                          <h3 className="text-base font-bold text-foreground leading-snug">
                            {activity.title}
                          </h3>
                          <p className="text-xs font-medium text-muted-foreground leading-relaxed">
                            <LatexRenderer text={activity.subtitle} />
                          </p>

                          {/* Phân bổ LT / Bẫy / VD + Dạng bài bao phủ */}
                          <div className="space-y-1.5 pt-1">
                            <div className="flex flex-wrap gap-1.5 text-[10px] font-semibold tabular-nums">
                              <span className="rounded-md bg-info/10 text-info px-1.5 py-0.5">
                                {counts.theory} LT
                              </span>
                              <span className="rounded-md bg-warning/10 text-warning px-1.5 py-0.5">
                                {counts.trap} Bẫy
                              </span>
                              <span className="rounded-md bg-success/10 text-success px-1.5 py-0.5">
                                {counts.apply} VD
                              </span>
                              {topics.length > 1 && (
                                <span className="rounded-md bg-card border border-border text-muted-foreground px-1.5 py-0.5">
                                  {topics.map(getTopicShortLabel).join(' + ')}
                                </span>
                              )}
                            </div>

                            <p className="text-[11px] font-medium text-muted-foreground/90 leading-snug">
                              <span className="font-semibold text-foreground/80">Dạng bài: </span>
                              {qtPreview.join(', ')}
                              {extraQtCount > 0 ? ` +${extraQtCount} dạng khác` : ''}
                            </p>
                          </div>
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
                            onClick={() => openCuratedActivity(activity.id)}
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
            </section>
          ))}
        </div>
      </div>
    </MotionConfig>
  );
};

export default InteractiveLabPage;
