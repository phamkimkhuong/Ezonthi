import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Star, RotateCcw, ArrowLeft, Clock, Flame, Zap } from 'lucide-react-native';
import {
  formatElapsedTime,
  getStarsFromAccuracy,
  getXpFromAccuracy,
} from '../../../src/features/interactive-lab/progress';
import { THEME_COLORS } from '../../constants/theme';

interface GameCompleteCardProps {
  title: string;
  accuracy: number;
  elapsedMs: number;
  bestStreak: number;
  onReplay: () => void;
  onBackToHub: () => void;
}

export const GameCompleteCard: React.FC<GameCompleteCardProps> = ({
  title,
  accuracy,
  elapsedMs,
  bestStreak,
  onReplay,
  onBackToHub,
}) => {
  const safeAccuracy = Math.max(0, Math.min(100, Math.round(accuracy)));
  const stars = getStarsFromAccuracy(safeAccuracy);
  const xp = getXpFromAccuracy(safeAccuracy);

  return (
    <View className="bg-card border border-border rounded-2xl p-5 my-4 items-center">
      <View className="flex-row items-center gap-1.5 mb-3">
        {[1, 2, 3].map((idx) => (
          <Star
            key={idx}
            size={28}
            color={idx <= stars ? '#d97706' : '#cbd5e1'}
            fill={idx <= stars ? '#d97706' : 'transparent'}
          />
        ))}
      </View>

      <Text className="text-xl font-bold text-foreground text-center font-reading-bold">
        {safeAccuracy >= 85
          ? 'Phản xạ rất tốt!'
          : safeAccuracy >= 60
          ? 'Hoàn thành phiên chơi'
          : 'Ôn lại thêm một lượt nhé'}
      </Text>
      <Text className="text-xs text-muted-foreground text-center mt-1 mb-5">
        {title}
      </Text>

      <View className="flex-row gap-2 w-full mb-5">
        <View className="flex-1 bg-background border border-border rounded-xl p-3 items-center">
          <Text className="text-[11px] text-muted-foreground mb-0.5">Chính xác</Text>
          <Text className="text-base font-bold text-success">{safeAccuracy}%</Text>
        </View>
        <View className="flex-1 bg-background border border-border rounded-xl p-3 items-center">
          <View className="flex-row items-center gap-1 mb-0.5">
            <Clock size={11} color={THEME_COLORS.textMuted} />
            <Text className="text-[11px] text-muted-foreground">Thời gian</Text>
          </View>
          <Text className="text-base font-bold text-foreground">
            {formatElapsedTime(elapsedMs)}
          </Text>
        </View>
        <View className="flex-1 bg-background border border-border rounded-xl p-3 items-center">
          <View className="flex-row items-center gap-1 mb-0.5">
            <Flame size={11} color={THEME_COLORS.brandAction} />
            <Text className="text-[11px] text-muted-foreground">Chuỗi</Text>
          </View>
          <Text className="text-base font-bold text-accent-foreground">x{bestStreak}</Text>
        </View>
      </View>

      <View className="flex-row items-center gap-1.5 bg-primary/10 border border-primary/20 px-3 py-1.5 rounded-full mb-5">
        <Zap size={13} color={THEME_COLORS.primary} />
        <Text className="text-xs font-bold text-primary">+{xp} XP</Text>
      </View>

      <View className="w-full gap-2.5">
        <TouchableOpacity
          onPress={onReplay}
          activeOpacity={0.85}
          className="w-full py-3.5 bg-primary rounded-xl flex-row items-center justify-center gap-2"
        >
          <RotateCcw size={16} color={THEME_COLORS.primaryForeground} />
          <Text className="text-sm font-semibold text-primary-foreground">Chơi lại lượt mới</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={onBackToHub}
          activeOpacity={0.75}
          className="w-full py-3 bg-muted border border-border rounded-xl flex-row items-center justify-center gap-2"
        >
          <ArrowLeft size={16} color={THEME_COLORS.textSecondary} />
          <Text className="text-sm font-semibold text-foreground">Chọn màn khác</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
