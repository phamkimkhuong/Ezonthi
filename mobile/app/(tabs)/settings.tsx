import { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Switch, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import {
  Bell,
  Volume2,
  Vibrate,
  RefreshCcw,
  Clock,
  LogIn,
  LogOut,
  Trophy,
  ChevronRight,
} from 'lucide-react-native';
import { MobileAuthService } from '../../services/authService';
import { ReminderModal } from '../../components/ReminderModal';
import { useUserStore } from '../../stores';
import { formatHourMinute } from '../../utils';
import { NotificationService } from '../../services/notificationService';
import { THEME_COLORS } from '../../constants/theme';

export default function SettingsScreen() {
  const router = useRouter();
  const [reminderModalVisible, setReminderModalVisible] = useState(false);
  const {
    user,
    reminderHour,
    reminderMinute,
    reminderEnabled,
    soundEnabled,
    hapticEnabled,
    toggleSound,
    toggleHaptic,
    updateReminder,
    resetProgress,
    streak,
  } = useUserStore();

  const formattedTime = formatHourMinute(reminderHour, reminderMinute);

  const handleToggleReminder = async (val: boolean) => {
    updateReminder(reminderHour, reminderMinute, val);
    if (val) {
      const id = await NotificationService.scheduleDailyReminder(reminderHour, reminderMinute, streak);
      if (id) {
        Alert.alert('Đã bật thông báo', `Ứng dụng sẽ nhắc bạn lúc ${formattedTime} mỗi tối.`);
      } else {
        Alert.alert('Cần cấp quyền thông báo', 'Vui lòng bật quyền thông báo trong Cài đặt máy.');
      }
    } else {
      await NotificationService.cancelAll();
      Alert.alert('Đã tắt thông báo', 'Bạn có thể bật lại bất cứ lúc nào.');
    }
  };

  const handleSignOut = () => {
    Alert.alert('Đăng xuất', 'Bạn có chắc chắn muốn đăng xuất tài khoản?', [
      { text: 'Hủy', style: 'cancel' },
      {
        text: 'Đăng xuất',
        style: 'destructive',
        onPress: async () => {
          try {
            await MobileAuthService.signOut();
          } catch {
            Alert.alert('Chưa đăng xuất', 'Dữ liệu chưa lưu hoặc phiên chưa đóng. Vui lòng thử lại.');
          }
        },
      },
    ]);
  };

  const handleReset = () => {
    Alert.alert(
      'Đặt lại tiến độ trên thiết bị?',
      'Chỉ đặt lại dữ liệu đã đồng bộ trên máy. Bài chờ đồng bộ và bản nháp được giữ; dữ liệu cloud sẽ được tải lại.',
      [
        { text: 'Hủy', style: 'cancel' },
        { text: 'Đặt lại', style: 'destructive', onPress: resetProgress },
      ]
    );
  };

  return (
    <ScrollView className="flex-1 bg-background px-4 py-3" showsVerticalScrollIndicator={false}>
      <Text className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
        Tài khoản
      </Text>

      <View className="bg-card border border-border rounded-2xl p-4 mb-4">
        {user ? (
          <View className="flex-row items-center justify-between gap-2">
            <View className="flex-row items-center gap-3 flex-1">
              <View className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 items-center justify-center">
                <Text className="text-base font-bold text-primary">
                  {(user.displayName || user.email || 'K').charAt(0).toUpperCase()}
                </Text>
              </View>
              <View className="flex-1">
                <Text className="font-bold text-sm text-foreground" numberOfLines={1}>
                  {user.displayName || user.email || 'Học viên EZ'}
                </Text>
                <Text className="text-xs text-muted-foreground" numberOfLines={1}>
                  {user.email || 'Tài khoản học tập'}
                </Text>
              </View>
            </View>
            <TouchableOpacity
              onPress={handleSignOut}
              accessibilityLabel="Đăng xuất"
              className="p-2.5 bg-muted rounded-xl border border-border"
            >
              <LogOut size={16} color={THEME_COLORS.danger} />
            </TouchableOpacity>
          </View>
        ) : (
          <View className="items-center py-1">
            <Text className="text-sm font-bold text-foreground mb-1">Chưa đăng nhập</Text>
            <Text className="text-xs text-muted-foreground text-center mb-3.5">
              Đăng nhập để đồng bộ tiến độ giữa điện thoại và web.
            </Text>
            <TouchableOpacity
              onPress={() => router.push('/auth')}
              activeOpacity={0.85}
              className="w-full py-3 bg-primary rounded-xl flex-row items-center justify-center gap-2"
            >
              <LogIn size={16} color={THEME_COLORS.primaryForeground} />
              <Text className="text-primary-foreground font-semibold text-xs">
                Đăng nhập bằng Google
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      <TouchableOpacity
        onPress={() => router.push('/(tabs)/rank' as any)}
        activeOpacity={0.75}
        className="bg-card border border-border rounded-2xl p-3.5 mb-5 flex-row items-center gap-3"
      >
        <View className="w-10 h-10 rounded-xl bg-warning/10 items-center justify-center">
          <Trophy size={18} color={THEME_COLORS.warning} />
        </View>
        <View className="flex-1">
          <Text className="text-sm font-bold text-foreground">Bảng xếp hạng</Text>
          <Text className="text-xs text-muted-foreground">Top 20 học sinh toàn hệ thống</Text>
        </View>
        <ChevronRight size={18} color={THEME_COLORS.textMuted} />
      </TouchableOpacity>

      <Text className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
        Nhắc nhở học tập
      </Text>

      <View className="bg-card border border-border rounded-2xl p-4 mb-5 gap-3.5">
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center gap-3 flex-1">
            <View className="w-10 h-10 bg-primary/10 rounded-xl items-center justify-center">
              <Bell size={19} color={THEME_COLORS.primary} />
            </View>
            <View className="flex-1">
              <Text className="font-bold text-sm text-foreground">Nhắc học hằng ngày</Text>
              <Text className="text-xs text-muted-foreground">Chạy cục bộ, không cần mạng</Text>
            </View>
          </View>
          <Switch
            value={reminderEnabled}
            onValueChange={(val) => {
              void handleToggleReminder(val);
            }}
            trackColor={{ false: '#cbd5e1', true: THEME_COLORS.primary }}
            thumbColor="#ffffff"
          />
        </View>

        {reminderEnabled && (
          <TouchableOpacity
            onPress={() => setReminderModalVisible(true)}
            activeOpacity={0.75}
            className="flex-row items-center justify-between p-3 bg-background rounded-xl border border-border"
          >
            <View className="flex-row items-center gap-2">
              <Clock size={16} color={THEME_COLORS.warning} />
              <Text className="text-xs font-medium text-foreground">Khung giờ hiện tại</Text>
            </View>
            <Text className="text-xs font-bold text-warning bg-warning/10 px-2.5 py-1 rounded-lg">
              {formattedTime}
            </Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          onPress={async () => {
            await NotificationService.sendTestNotification();
            Alert.alert('Đã gửi thông báo thử', 'Kiểm tra thanh thông báo của máy.');
          }}
          activeOpacity={0.75}
          className="flex-row items-center justify-center gap-2 p-2.5 bg-primary/10 border border-primary/20 rounded-xl"
        >
          <Bell size={15} color={THEME_COLORS.primary} />
          <Text className="text-xs font-semibold text-primary">Gửi thử chuông thông báo</Text>
        </TouchableOpacity>
      </View>

      <Text className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
        Âm thanh & Rung
      </Text>

      <View className="bg-card border border-border rounded-2xl p-4 mb-5 gap-3.5">
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center gap-3 flex-1">
            <View className="w-10 h-10 bg-success/10 rounded-xl items-center justify-center">
              <Volume2 size={19} color={THEME_COLORS.success} />
            </View>
            <View className="flex-1">
              <Text className="font-bold text-sm text-foreground">Âm thanh phản hồi</Text>
              <Text className="text-xs text-muted-foreground">Phát tiếng khi trả lời đúng</Text>
            </View>
          </View>
          <Switch
            value={soundEnabled}
            onValueChange={toggleSound}
            trackColor={{ false: '#cbd5e1', true: THEME_COLORS.success }}
            thumbColor="#ffffff"
          />
        </View>

        <View className="flex-row items-center justify-between pt-3 border-t border-border">
          <View className="flex-row items-center gap-3 flex-1">
            <View className="w-10 h-10 bg-warning/10 rounded-xl items-center justify-center">
              <Vibrate size={19} color={THEME_COLORS.warning} />
            </View>
            <View className="flex-1">
              <Text className="font-bold text-sm text-foreground">Rung phản hồi</Text>
              <Text className="text-xs text-muted-foreground">Rung nhẹ khi chọn đáp án hoặc ghép cặp</Text>
            </View>
          </View>
          <Switch
            value={hapticEnabled}
            onValueChange={toggleHaptic}
            trackColor={{ false: '#cbd5e1', true: THEME_COLORS.warning }}
            thumbColor="#ffffff"
          />
        </View>
      </View>

      <Text className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
        Dữ liệu thiết bị
      </Text>

      <TouchableOpacity
        onPress={handleReset}
        activeOpacity={0.75}
        className="bg-card border border-destructive/25 rounded-2xl p-4 mb-10 flex-row items-center gap-3"
      >
        <View className="w-10 h-10 bg-destructive/10 rounded-xl items-center justify-center">
          <RefreshCcw size={18} color={THEME_COLORS.danger} />
        </View>
        <View className="flex-1">
          <Text className="font-bold text-sm text-destructive">Đặt lại dữ liệu đã đồng bộ</Text>
          <Text className="text-xs text-muted-foreground">Giữ nguyên bài chờ gửi và bản nháp</Text>
        </View>
      </TouchableOpacity>

      <ReminderModal
        visible={reminderModalVisible}
        onClose={() => setReminderModalVisible(false)}
      />
    </ScrollView>
  );
}
