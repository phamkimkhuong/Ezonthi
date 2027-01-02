import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { ArrowLeft, CheckCircle2, Clock, Flame, XCircle } from 'lucide-react-native';
import type { MatchPairsActivity } from '../../../src/features/interactive-lab/types';
import { formatElapsedTime, shuffleItems } from '../../../src/features/interactive-lab/progress';
import { MathRenderer } from '../MathRenderer';
import { HapticService } from '../../services/hapticService';
import { THEME_COLORS } from '../../constants/theme';

const MAX_PAIRS_PER_WAVE = 4;

interface MatchPairsGameProps {
  activity: MatchPairsActivity;
  hapticEnabled: boolean;
  onExit: () => void;
  onComplete: (result: { accuracy: number; elapsedMs: number; bestStreak: number }) => void;
}

interface FeedbackState {
  ok: boolean;
  title: string;
  explanation: string;
}

export const MatchPairsGame: React.FC<MatchPairsGameProps> = ({
  activity,
  hapticEnabled,
  onExit,
  onComplete,
}) => {
  const waves = useMemo(() => {
    const shuffled = shuffleItems(activity.pairs);
    const groups: typeof shuffled[] = [];
    for (let i = 0; i < shuffled.length; i += MAX_PAIRS_PER_WAVE) {
      groups.push(shuffled.slice(i, i + MAX_PAIRS_PER_WAVE));
    }
    return groups;
  }, [activity]);

  const [waveIndex, setWaveIndex] = useState(0);
  const currentWave = useMemo(() => waves[waveIndex] || [], [waves, waveIndex]);

  const rightOptions = useMemo(() => {
    const valid = currentWave.map((p) => ({
      id: p.id,
      label: p.match,
      isDistractor: false,
    }));
    const distractorCount = currentWave.length <= 2 ? 1 : Math.min(2, activity.distractors.length);
    const pickedDistractors = shuffleItems(activity.distractors)
      .slice(0, distractorCount)
      .map((d) => ({ id: `d:${d.id}`, label: d.label, isDistractor: true }));
    return shuffleItems([...valid, ...pickedDistractors]);
  }, [currentWave, activity.distractors]);

  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongRightId, setWrongRightId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);
  const [attempts, setAttempts] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [elapsedMs, setElapsedMs] = useState(0);

  const startedAtRef = useRef(Date.now());
  const finishedRef = useRef(false);
  const advanceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      if (!finishedRef.current) {
        setElapsedMs(Date.now() - startedAtRef.current);
      }
    }, 250);
    return () => {
      clearInterval(timer);
      if (advanceTimerRef.current) clearTimeout(advanceTimerRef.current);
    };
  }, []);

  const totalPairs = activity.pairs.length;
  const totalMatched =
    waves.slice(0, waveIndex).reduce((sum, w) => sum + w.length, 0) + matchedIds.length;

  const handleRightTap = (optionId: string) => {
    if (!selectedLeftId || matchedIds.includes(selectedLeftId)) return;
    const leftItem = currentWave.find((p) => p.id === selectedLeftId);
    if (!leftItem) return;

    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);

    if (optionId === selectedLeftId) {
      if (hapticEnabled) HapticService.success();
      const nextMatched = [...matchedIds, leftItem.id];
      const nextCorrect = correctCount + 1;
      const nextStreak = streak + 1;
      const nextBest = Math.max(bestStreak, nextStreak);
      setMatchedIds(nextMatched);
      setCorrectCount(nextCorrect);
      setStreak(nextStreak);
      setBestStreak(nextBest);
      setSelectedLeftId(null);
      setWrongRightId(null);
      setFeedback({
        ok: true,
        title: `Ghép đúng${nextStreak >= 2 ? ` · Chuỗi x${nextStreak}` : ''}`,
        explanation: leftItem.explanation,
      });

      if (nextMatched.length === currentWave.length) {
        advanceTimerRef.current = setTimeout(() => {
          if (waveIndex + 1 < waves.length) {
            setWaveIndex((w) => w + 1);
            setMatchedIds([]);
            setSelectedLeftId(null);
            setWrongRightId(null);
            setFeedback(null);
          } else if (!finishedRef.current) {
            finishedRef.current = true;
            const totalElapsed = Date.now() - startedAtRef.current;
            const accuracy = nextAttempts > 0 ? Math.round((nextCorrect / nextAttempts) * 100) : 100;
            onComplete({ accuracy, elapsedMs: totalElapsed, bestStreak: nextBest });
          }
        }, 550);
      }
    } else {
      if (hapticEnabled) HapticService.warning();
      setStreak(0);
      setWrongRightId(optionId);
      setFeedback({
        ok: false,
        title: 'Chưa khớp — thử chọn lại nhé',
        explanation: leftItem.hint || leftItem.explanation,
      });
      setTimeout(() => setWrongRightId((prev) => (prev === optionId ? null : prev)), 450);
    }
  };

  return (
    <View className="flex-1 bg-background">
      {/* Compact Game HUD */}
      <View className="bg-card border-b border-border px-4 py-3">
        <View className="flex-row items-center justify-between gap-2 mb-2">
          <TouchableOpacity
            onPress={onExit}
            className="flex-row items-center gap-1 px-2.5 py-1.5 rounded-lg bg-muted"
          >
            <ArrowLeft size={14} color={THEME_COLORS.textPrimary} />
            <Text className="text-xs font-semibold text-foreground">Thoát</Text>
          </TouchableOpacity>

          <View className="flex-row items-center gap-2.5">
            {streak >= 2 && (
              <View className="flex-row items-center gap-1 bg-accent px-2 py-1 rounded-full">
                <Flame size={12} color={THEME_COLORS.brandAction} />
                <Text className="text-[11px] font-bold text-accent-foreground">x{streak}</Text>
              </View>
            )}
            <View className="flex-row items-center gap-1">
              <Clock size={12} color={THEME_COLORS.textMuted} />
              <Text className="text-xs font-semibold text-muted-foreground">
                {formatElapsedTime(elapsedMs)}
              </Text>
            </View>
            <Text className="text-xs font-bold text-primary">
              {totalMatched}/{totalPairs}
            </Text>
          </View>
        </View>

        <View className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
          <View
            style={{ width: `${totalPairs > 0 ? (totalMatched / totalPairs) * 100 : 0}%` }}
            className="h-full bg-success rounded-full"
          />
        </View>
      </View>

      <ScrollView className="flex-1 px-4 py-3" showsVerticalScrollIndicator={false}>
        <Text className="text-xs text-muted-foreground mb-3">
          Chạm 1 thẻ ở mục <Text className="font-semibold text-foreground">{activity.leftColumnLabel}</Text>, rồi chạm đáp án tương ứng bên dưới
          {waves.length > 1 ? ` (Đợt ${waveIndex + 1}/${waves.length})` : ''}.
        </Text>

        {/* Left prompts */}
        <Text className="text-[11px] font-semibold uppercase tracking-wider text-primary mb-1.5">
          {activity.leftColumnLabel}
        </Text>
        <View className="gap-2 mb-4">
          {currentWave.map((pair) => {
            const done = matchedIds.includes(pair.id);
            const active = selectedLeftId === pair.id;
            return (
              <TouchableOpacity
                key={pair.id}
                disabled={done}
                onPress={() => {
                  if (hapticEnabled) HapticService.selection();
                  setSelectedLeftId(active ? null : pair.id);
                  setWrongRightId(null);
                }}
                className={`p-3 rounded-xl border ${
                  done
                    ? 'bg-success/10 border-success/40 opacity-65'
                    : active
                    ? 'bg-primary/10 border-primary'
                    : 'bg-card border-border'
                }`}
              >
                <View className="flex-row items-center justify-between gap-2">
                  <View className="flex-1">
                    <MathRenderer
                      content={pair.prompt}
                      className="text-sm font-medium text-foreground"
                    />
                  </View>
                  {done && <CheckCircle2 size={17} color={THEME_COLORS.success} />}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Right choices */}
        <Text className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
          {activity.rightColumnLabel}
        </Text>
        <View className="gap-2 mb-4">
          {rightOptions.map((opt) => {
            const done = !opt.isDistractor && matchedIds.includes(opt.id);
            const isWrong = wrongRightId === opt.id;
            return (
              <TouchableOpacity
                key={opt.id}
                disabled={done || !selectedLeftId}
                onPress={() => handleRightTap(opt.id)}
                className={`p-3 rounded-xl border ${
                  done
                    ? 'bg-success/10 border-success/40 opacity-60'
                    : isWrong
                    ? 'bg-destructive/10 border-destructive'
                    : selectedLeftId
                    ? 'bg-card border-input'
                    : 'bg-muted border-border opacity-75'
                }`}
              >
                <View className="flex-row items-center justify-between gap-2">
                  <View className="flex-1">
                    <MathRenderer
                      content={opt.label}
                      className="text-sm text-foreground"
                    />
                  </View>
                  {done && <CheckCircle2 size={16} color={THEME_COLORS.success} />}
                  {isWrong && <XCircle size={16} color={THEME_COLORS.danger} />}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Instant feedback strip */}
        {feedback && (
          <View
            className={`p-3.5 rounded-xl border mb-6 ${
              feedback.ok
                ? 'bg-success/10 border-success/30'
                : 'bg-destructive/10 border-destructive/30'
            }`}
          >
            <Text
              className={`text-xs font-bold mb-1 ${
                feedback.ok ? 'text-success' : 'text-destructive'
              }`}
            >
              {feedback.title}
            </Text>
            <MathRenderer
              content={feedback.explanation}
              className="text-xs text-foreground leading-relaxed"
            />
          </View>
        )}
      </ScrollView>
    </View>
  );
};
