import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { ArrowLeft, CheckCircle2, Clock, Flame, XCircle } from 'lucide-react-native';
import type { SortingBucketsActivity } from '../../../src/features/interactive-lab/types';
import { formatElapsedTime, shuffleItems } from '../../../src/features/interactive-lab/progress';
import { MathRenderer } from '../MathRenderer';
import { HapticService } from '../../services/hapticService';
import { THEME_COLORS } from '../../constants/theme';

interface SortingGameProps {
  activity: SortingBucketsActivity;
  hapticEnabled: boolean;
  onExit: () => void;
  onComplete: (result: { accuracy: number; elapsedMs: number; bestStreak: number }) => void;
}

export const SortingGame: React.FC<SortingGameProps> = ({
  activity,
  hapticEnabled,
  onExit,
  onComplete,
}) => {
  const deck = useMemo(() => shuffleItems(activity.items), [activity]);
  const [index, setIndex] = useState(0);
  const [selectedBucketId, setSelectedBucketId] = useState<string | null>(null);
  const [answeredCorrect, setAnsweredCorrect] = useState<boolean | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [elapsedMs, setElapsedMs] = useState(0);

  const startedAtRef = useRef(Date.now());
  const finishedRef = useRef(false);
  const autoNextRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      if (!finishedRef.current) {
        setElapsedMs(Date.now() - startedAtRef.current);
      }
    }, 250);
    return () => {
      clearInterval(timer);
      if (autoNextRef.current) clearTimeout(autoNextRef.current);
    };
  }, []);

  const currentItem = deck[index];
  const buckets = currentItem?.buckets ?? activity.buckets;
  const instruction = currentItem?.instruction ?? activity.instruction;
  const total = deck.length;

  const advanceNext = (nextCorrect: number, nextBestStreak: number) => {
    if (index + 1 < total) {
      setIndex((i) => i + 1);
      setSelectedBucketId(null);
      setAnsweredCorrect(null);
    } else if (!finishedRef.current) {
      finishedRef.current = true;
      const totalElapsed = Date.now() - startedAtRef.current;
      const accuracy = total > 0 ? Math.round((nextCorrect / total) * 100) : 100;
      onComplete({ accuracy, elapsedMs: totalElapsed, bestStreak: nextBestStreak });
    }
  };

  const handleChooseBucket = (bucketId: string) => {
    if (!currentItem || selectedBucketId !== null) return;
    const ok = bucketId === currentItem.bucketId;
    setSelectedBucketId(bucketId);
    setAnsweredCorrect(ok);

    if (ok) {
      if (hapticEnabled) HapticService.success();
      const nextCorrect = correctCount + 1;
      const nextStreak = streak + 1;
      const nextBest = Math.max(bestStreak, nextStreak);
      setCorrectCount(nextCorrect);
      setStreak(nextStreak);
      setBestStreak(nextBest);
      // Trả lời đúng => tự chuyển câu mượt sau 650ms
      autoNextRef.current = setTimeout(() => {
        advanceNext(nextCorrect, nextBest);
      }, 650);
    } else {
      if (hapticEnabled) HapticService.warning();
      setStreak(0);
      // Trả lời sai => dừng lại để học sinh đọc lý do rồi tự bấm Tiếp tục
    }
  };

  if (!currentItem) return null;

  const rightBucket = buckets.find((b) => b.id === currentItem.bucketId);

  return (
    <View className="flex-1 bg-background">
      {/* HUD */}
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
              {index + 1}/{total}
            </Text>
          </View>
        </View>

        <View className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
          <View
            style={{ width: `${total > 0 ? ((index + (answeredCorrect !== null ? 1 : 0)) / total) * 100 : 0}%` }}
            className="h-full bg-success rounded-full"
          />
        </View>
      </View>

      <ScrollView className="flex-1 px-4 py-4" showsVerticalScrollIndicator={false}>
        <Text className="text-xs font-medium text-muted-foreground mb-3">
          {instruction}
        </Text>

        {/* Active Card */}
        <View className="bg-card border border-border rounded-2xl p-5 mb-5 min-h-[140px] justify-center">
          <MathRenderer
            content={currentItem.content}
            className="text-base font-medium text-foreground leading-relaxed"
          />
        </View>

        {/* Bucket Buttons */}
        <View className="gap-2.5 mb-4">
          {buckets.map((bucket) => {
            const isChosen = selectedBucketId === bucket.id;
            const isCorrectBucket = bucket.id === currentItem.bucketId;
            let cls = 'bg-card border-border';
            if (selectedBucketId !== null) {
              if (isCorrectBucket) cls = 'bg-success/10 border-success';
              else if (isChosen && !isCorrectBucket) cls = 'bg-destructive/10 border-destructive';
              else cls = 'bg-muted border-border opacity-55';
            }

            return (
              <TouchableOpacity
                key={bucket.id}
                disabled={selectedBucketId !== null}
                onPress={() => handleChooseBucket(bucket.id)}
                activeOpacity={0.8}
                className={`border rounded-2xl px-4 py-3.5 flex-row items-center justify-between gap-2 ${cls}`}
              >
                <View className="flex-1">
                  <Text className="text-sm font-bold text-foreground">{bucket.label}</Text>
                  {bucket.subtitle ? (
                    <Text className="text-xs text-muted-foreground mt-0.5">{bucket.subtitle}</Text>
                  ) : null}
                </View>
                {selectedBucketId !== null && isCorrectBucket && (
                  <CheckCircle2 size={19} color={THEME_COLORS.success} />
                )}
                {selectedBucketId !== null && isChosen && !isCorrectBucket && (
                  <XCircle size={19} color={THEME_COLORS.danger} />
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Feedback Drawer: right = brief confirmation, wrong = explanation + manual Next */}
        {answeredCorrect !== null && (
          <View
            className={`rounded-2xl p-4 border mb-6 ${
              answeredCorrect
                ? 'bg-success/10 border-success/30'
                : 'bg-destructive/10 border-destructive/30'
            }`}
          >
            <Text
              className={`text-sm font-bold mb-1 ${
                answeredCorrect ? 'text-success' : 'text-destructive'
              }`}
            >
              {answeredCorrect
                ? 'Chính xác!'
                : `Chưa đúng — Đáp án: ${rightBucket?.label || ''}`}
            </Text>
            <MathRenderer
              content={currentItem.explanation}
              className="text-xs text-foreground leading-relaxed"
            />
            {!answeredCorrect && (
              <TouchableOpacity
                onPress={() => advanceNext(correctCount, bestStreak)}
                className="mt-3.5 bg-primary py-3 rounded-xl items-center"
              >
                <Text className="text-xs font-semibold text-primary-foreground">
                  {index + 1 < total ? 'Tiếp tục →' : 'Xem kết quả'}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      </ScrollView>
    </View>
  );
};
