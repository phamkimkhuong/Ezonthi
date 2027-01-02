import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Flame, Zap, Bell } from 'lucide-react-native';
import { useUserStore } from '../stores';
import { formatHourMinute } from '../utils';
import { THEME_COLORS } from '../constants/theme';

interface StreakBannerProps {
  onPressReminder?: () => void;
}

export const StreakBanner: React.FC<StreakBannerProps> = ({ onPressReminder }) => {
  const { streak, xp, reminderHour, reminderMinute, reminderEnabled } = useUserStore();
  const formattedTime = formatHourMinute(reminderHour, reminderMinute);

  return (
    <View className="bg-card border border-border rounded-2xl p-4 my-2.5">
      <View className="flex-row items-center justify-between gap-2">
        <View className="flex-row items-center gap-3 flex-1">
          <View className="w-11 h-11 bg-accent rounded-xl items-center justify-center border border-accent-foreground/20">
            <Flame size={22} color={THEME_COLORS.brandAction} />
          </View>
          <View className="flex-1">
            <Text className="text-lg font-bold text-foreground">{streak} ngày học liên tiếp</Text>
            <Text className="text-xs text-muted-foreground mt-0.5">
              {streak > 0 ? 'Giữ nhịp mỗi ngày để nhớ kiến thức lâu.' : 'Bắt đầu một bài nhỏ hôm nay.'}
            </Text>
          </View>
        </View>

        <View className="flex-row items-center gap-1 bg-primary/10 px-2.5 py-1.5 rounded-full border border-primary/20">
          <Zap size={13} color={THEME_COLORS.primary} />
          <Text className="text-xs font-bold text-primary">{xp} XP</Text>
        </View>
      </View>

      <TouchableOpacity
        onPress={onPressReminder}
        activeOpacity={0.7}
        className="mt-3 pt-2.5 border-t border-border flex-row items-center justify-between"
      >
        <View className="flex-row items-center gap-1.5">
          <Bell size={13} color={THEME_COLORS.textSecondary} />
          <Text className="text-xs text-muted-foreground font-medium">
            Nhắc học: {reminderEnabled ? `${formattedTime} hằng ngày` : 'Đang tắt'}
          </Text>
        </View>
        <Text className="text-xs text-primary font-semibold">Đổi giờ →</Text>
      </TouchableOpacity>
    </View>
  );
};
