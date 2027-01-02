import { useEffect, useMemo, useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { CheckCircle2, Layers, Link2, ListFilter } from 'lucide-react-native';
import { getInteractiveActivitiesForCourse } from '../../../src/features/interactive-lab/data';
import {
  buildCustomMatchActivity,
  buildCustomSortingActivity,
  buildCustomTfActivity,
  extractQuestionTypeSummaries,
  extractTopicSummaries,
  filterInteractivePool,
  type ScopeMode,
} from '../../../src/features/interactive-lab/sessionBuilder';
import { getXpFromAccuracy } from '../../../src/features/interactive-lab/progress';
import {
  INTERACTIVE_FOCUS_META,
  type InteractiveActivity,
  type InteractiveFocusMode,
} from '../../../src/features/interactive-lab/types';
import type { SubjectCode } from '../../../src/types';
import { MatchPairsGame } from '../../components/interactive/MatchPairsGame';
import { SortingGame } from '../../components/interactive/SortingGame';
import { GameCompleteCard } from '../../components/interactive/GameCompleteCard';
import {
  hydrateInteractiveProgressMobile,
  recordLocalCompletion,
  syncInteractiveCompletionMobile,
} from '../../services/interactiveProgressService';
import { useUserStore } from '../../stores';
import { THEME_COLORS, getSubjectColor } from '../../constants/theme';

const GRADE10_SUBJECTS: { id: SubjectCode; label: string }[] = [
  { id: 'physics', label: 'Vật lí' },
  { id: 'chemistry', label: 'Hóa học' },
  { id: 'biology', label: 'Sinh học' },
  { id: 'history', label: 'Lịch sử' },
  { id: 'english', label: 'Tiếng Anh' },
  { id: 'math', label: 'Toán' },
];

const FOCUS_OPTIONS: InteractiveFocusMode[] = ['all', 'theory', 'apply'];

interface CompletedState {
  accuracy: number;
  elapsedMs: number;
  bestStreak: number;
}

export default function PlayHubScreen() {
  const { user, selectedGrade, hapticEnabled } = useUserStore();
  const [subject, setSubject] = useState<SubjectCode>('physics');
  const [scopeMode, setScopeMode] = useState<ScopeMode>('topics');
  const [selectedTopicIds, setSelectedTopicIds] = useState<string[]>([]);
  const [selectedQtId, setSelectedQtId] = useState<string>('');
  const [focusMode, setFocusMode] = useState<InteractiveFocusMode>('all');

  const [activeActivity, setActiveActivity] = useState<InteractiveActivity | null>(null);
  const [runSeed, setRunSeed] = useState(0);
  const [completed, setCompleted] = useState<CompletedState | null>(null);

  const activities = useMemo(
    () => getInteractiveActivitiesForCourse('grade10', subject),
    [subject]
  );

  const topicSummaries = useMemo(() => extractTopicSummaries(activities), [activities]);
  const qtSummaries = useMemo(() => extractQuestionTypeSummaries(activities), [activities]);

  // Chọn sẵn toàn bộ chương khi đổi môn
  useEffect(() => {
    setSelectedTopicIds(topicSummaries.map((t) => t.topicId));
    setSelectedQtId(qtSummaries[0]?.questionTypeId || '');
  }, [subject, topicSummaries, qtSummaries]);

  // Kéo tiến độ Firestore tối đa 1 Read / môn / phiên app khi đã đăng nhập
  useEffect(() => {
    if (!user?.uid || user.isAnonymous) return;
    void hydrateInteractiveProgressMobile(user.uid, 'grade10', subject);
  }, [user?.uid, user?.isAnonymous, subject]);

  const pool = useMemo(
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

  const matchCard = useMemo(
    () =>
      buildCustomMatchActivity(
        pool,
        'grade10',
        subject,
        scopeMode,
        selectedTopicIds,
        selectedQtId,
        focusMode
      ),
    [pool, subject, scopeMode, selectedTopicIds, selectedQtId, focusMode]
  );

  const tfCard = useMemo(
    () =>
      buildCustomTfActivity(
        pool,
        'grade10',
        subject,
        scopeMode,
        selectedTopicIds,
        selectedQtId,
        focusMode
      ),
    [pool, subject, scopeMode, selectedTopicIds, selectedQtId, focusMode]
  );

  const sortCard = useMemo(
    () =>
      buildCustomSortingActivity(
        pool,
        'grade10',
        subject,
        scopeMode,
        selectedTopicIds,
        selectedQtId,
        focusMode
      ),
    [pool, subject, scopeMode, selectedTopicIds, selectedQtId, focusMode]
  );

  const toggleTopic = (topicId: string) => {
    setSelectedTopicIds((prev) => {
      if (prev.includes(topicId)) {
        return prev.length > 1 ? prev.filter((id) => id !== topicId) : prev;
      }
      return [...prev, topicId];
    });
  };

  const handleStart = (activity: InteractiveActivity) => {
    setCompleted(null);
    setRunSeed((n) => n + 1);
    setActiveActivity(activity);
  };

  const handleComplete = async (result: CompletedState) => {
    if (!activeActivity) return;
    setCompleted(result);
    const xp = getXpFromAccuracy(result.accuracy);
    const record = await recordLocalCompletion(activeActivity.id, result.accuracy, {
      elapsedMs: result.elapsedMs,
      bestStreak: result.bestStreak,
    });
    // Ghi đúng 1 Write Firestore duy nhất khi hoàn thành màn
    if (user?.uid && !user.isAnonymous) {
      await syncInteractiveCompletionMobile({
        userId: user.uid,
        activity: activeActivity,
        accuracy: result.accuracy,
        elapsedMs: result.elapsedMs,
        earnedXp: xp,
        record,
      });
    }
  };

  if (activeActivity) {
    if (completed) {
      return (
        <ScrollView className="flex-1 bg-background px-4 py-4">
          <GameCompleteCard
            title={activeActivity.title}
            accuracy={completed.accuracy}
            elapsedMs={completed.elapsedMs}
            bestStreak={completed.bestStreak}
            onReplay={() => handleStart(activeActivity)}
            onBackToHub={() => {
              setActiveActivity(null);
              setCompleted(null);
            }}
          />
        </ScrollView>
      );
    }

    if (activeActivity.kind === 'match_pairs') {
      return (
        <MatchPairsGame
          key={`${activeActivity.id}-${runSeed}`}
          activity={activeActivity}
          hapticEnabled={hapticEnabled}
          onExit={() => setActiveActivity(null)}
          onComplete={(res) => {
            void handleComplete(res);
          }}
        />
      );
    }

    return (
      <SortingGame
        key={`${activeActivity.id}-${runSeed}`}
        activity={activeActivity}
        hapticEnabled={hapticEnabled}
        onExit={() => setActiveActivity(null)}
        onComplete={(res) => {
          void handleComplete(res);
        }}
      />
    );
  }

  const gameCards: {
    key: string;
    label: string;
    icon: React.ReactNode;
    activity: InteractiveActivity | null;
    color: string;
  }[] = [
    {
      key: 'match',
      label: 'Ghép cặp',
      icon: <Link2 size={19} color={THEME_COLORS.primary} />,
      activity: matchCard,
      color: THEME_COLORS.primary,
    },
    {
      key: 'tf',
      label: 'Đúng / Sai',
      icon: <CheckCircle2 size={19} color={THEME_COLORS.success} />,
      activity: tfCard,
      color: THEME_COLORS.success,
    },
    {
      key: 'sort',
      label: 'Phân loại',
      icon: <Layers size={19} color={THEME_COLORS.brandAction} />,
      activity: sortCard,
      color: THEME_COLORS.brandAction,
    },
  ].filter((c) => c.activity !== null);

  return (
    <ScrollView className="flex-1 bg-background px-4 py-3" showsVerticalScrollIndicator={false}>
      {selectedGrade !== 'grade10' && (
        <View className="bg-accent border border-accent-foreground/20 rounded-xl px-3.5 py-2.5 mb-3">
          <Text className="text-xs text-foreground">
            Kho Chơi mà học hiện mở đầy đủ 6 môn Lớp 10.
          </Text>
        </View>
      )}

      {/* Subject Pills */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-4">
        {GRADE10_SUBJECTS.map((s) => {
          const active = subject === s.id;
          const color = getSubjectColor(s.id);
          return (
            <TouchableOpacity
              key={s.id}
              onPress={() => setSubject(s.id)}
              style={{
                borderColor: active ? color : THEME_COLORS.border,
                backgroundColor: active ? `${color}12` : THEME_COLORS.card,
              }}
              className="px-3.5 py-2 rounded-xl border mr-2 flex-row items-center gap-1.5"
            >
              <View style={{ backgroundColor: color }} className="w-2 h-2 rounded-full" />
              <Text
                style={{ color: active ? color : THEME_COLORS.textSecondary }}
                className={`text-xs ${active ? 'font-bold' : 'font-medium'}`}
              >
                {s.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Filter Card */}
      <View className="bg-card border border-border rounded-2xl p-4 mb-4 gap-4">
        {/* 1. Scope */}
        <View>
          <View className="flex-row items-center justify-between mb-2">
            <View className="flex-row items-center gap-1.5">
              <ListFilter size={14} color={THEME_COLORS.textSecondary} />
              <Text className="text-xs font-bold text-foreground">1. Phạm vi ôn</Text>
            </View>
            <View className="flex-row bg-muted rounded-lg p-0.5">
              <TouchableOpacity
                onPress={() => setScopeMode('topics')}
                className={`px-2.5 py-1 rounded-md ${
                  scopeMode === 'topics' ? 'bg-card border border-border' : ''
                }`}
              >
                <Text
                  className={`text-[11px] font-semibold ${
                    scopeMode === 'topics' ? 'text-primary' : 'text-muted-foreground'
                  }`}
                >
                  Theo chương
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setScopeMode('question_type')}
                className={`px-2.5 py-1 rounded-md ${
                  scopeMode === 'question_type' ? 'bg-card border border-border' : ''
                }`}
              >
                <Text
                  className={`text-[11px] font-semibold ${
                    scopeMode === 'question_type' ? 'text-primary' : 'text-muted-foreground'
                  }`}
                >
                  Theo dạng bài
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {scopeMode === 'topics' ? (
            <View className="flex-row flex-wrap gap-2">
              {topicSummaries.map((t) => {
                const selected = selectedTopicIds.includes(t.topicId);
                return (
                  <TouchableOpacity
                    key={t.topicId}
                    onPress={() => toggleTopic(t.topicId)}
                    className={`px-3 py-1.5 rounded-full border ${
                      selected
                        ? 'bg-primary/10 border-primary'
                        : 'bg-background border-border'
                    }`}
                  >
                    <Text
                      className={`text-xs ${
                        selected ? 'text-primary font-semibold' : 'text-muted-foreground font-medium'
                      }`}
                    >
                      {t.shortLabel}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          ) : (
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {qtSummaries.map((qt) => {
                const selected = selectedQtId === qt.questionTypeId;
                return (
                  <TouchableOpacity
                    key={qt.questionTypeId}
                    onPress={() => setSelectedQtId(qt.questionTypeId)}
                    className={`px-3 py-1.5 rounded-xl border mr-2 ${
                      selected
                        ? 'bg-primary/10 border-primary'
                        : 'bg-background border-border'
                    }`}
                  >
                    <Text
                      className={`text-xs ${
                        selected ? 'text-primary font-semibold' : 'text-muted-foreground font-medium'
                      }`}
                      numberOfLines={1}
                    >
                      {qt.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          )}
        </View>

        {/* 2. Knowledge Focus */}
        <View className="pt-3 border-t border-border">
          <Text className="text-xs font-bold text-foreground mb-2">2. Trọng tâm kiến thức</Text>
          <View className="flex-row gap-2">
            {FOCUS_OPTIONS.map((f) => {
              const active = focusMode === f;
              return (
                <TouchableOpacity
                  key={f}
                  onPress={() => setFocusMode(f)}
                  className={`flex-1 py-2 px-2 rounded-xl border items-center ${
                    active ? 'bg-primary border-primary' : 'bg-background border-border'
                  }`}
                >
                  <Text
                    className={`text-xs font-semibold ${
                      active ? 'text-primary-foreground' : 'text-foreground'
                    }`}
                    numberOfLines={1}
                  >
                    {INTERACTIVE_FOCUS_META[f].label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </View>

      {/* Exactly up to 3 matching game cards */}
      <Text className="text-sm font-bold text-foreground mb-2.5 font-reading-bold">
        Chọn dạng chơi ({pool.totalMatchingCards} thẻ)
      </Text>

      {gameCards.length === 0 ? (
        <View className="bg-card border border-border rounded-2xl p-5 mb-8 items-center">
          <Text className="text-sm font-bold text-foreground">Chưa đủ thẻ khớp bộ lọc</Text>
          <Text className="text-xs text-muted-foreground text-center mt-1">
            Thử chọn thêm chương hoặc chuyển trọng tâm sang Hỗn hợp.
          </Text>
        </View>
      ) : (
        <View className="gap-2.5 mb-8">
          {gameCards.map((card) => (
            <TouchableOpacity
              key={card.key}
              onPress={() => handleStart(card.activity!)}
              activeOpacity={0.8}
              className="bg-card border border-border rounded-2xl p-4 flex-row items-center gap-3"
            >
              <View
                style={{ backgroundColor: `${card.color}14` }}
                className="w-11 h-11 rounded-xl items-center justify-center"
              >
                {card.icon}
              </View>
              <View className="flex-1">
                <Text className="text-sm font-bold text-foreground">{card.activity!.title}</Text>
                <Text className="text-xs text-muted-foreground mt-0.5" numberOfLines={2}>
                  {card.activity!.subtitle}
                </Text>
              </View>
              <View className="px-3 py-1.5 rounded-lg bg-primary">
                <Text className="text-xs font-semibold text-primary-foreground">Chơi</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </ScrollView>
  );
}
