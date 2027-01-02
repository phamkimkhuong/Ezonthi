import React, { useEffect, useState } from 'react';
import { View, Text, Modal, TouchableOpacity, Alert } from 'react-native';
import { Bell, Clock, Check, X } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useUserStore } from '../stores';
import { NotificationService } from '../services/notificationService';
import { THEME_COLORS } from '../constants/theme';

interface ReminderModalProps {
  visible: boolean;
  onClose: () => void;
}

const PRESET_TIMES = [
  { hour: 19, minute: 0, label: '19:00 · Sau bữa tối' },
  { hour: 19, minute: 30, label: '19:30 · Giờ vàng học tập' },
  { hour: 20, minute: 0, label: '20:00 · Tập trung cao độ' },
  { hour: 20, minute: 30, label: '20:30 · Ôn nhanh trước khi ngủ' },
  { hour: 21, minute: 0, label: '21:00 · Học buổi tối muộn' },
];

export const ReminderModal: React.FC<ReminderModalProps> = ({ visible, onClose }) => {
  const insets = useSafeAreaInsets();
  const { reminderHour, reminderMinute, reminderEnabled, updateReminder, streak } = useUserStore();
  const [selectedHour, setSelectedHour] = useState<number>(reminderHour);
  const [selectedMinute, setSelectedMinute] = useState<number>(reminderMinute);

  useEffect(() => {
    if (visible) {
      setSelectedHour(reminderHour);
      setSelectedMinute(reminderMinute);
    }
  }, [visible, reminderHour, reminderMinute, reminderEnabled]);

  const handleSave = async (enabled: boolean) => {
    updateReminder(selectedHour, selectedMinute, enabled);

    if (enabled) {
      const scheduledId = await NotificationService.scheduleDailyReminder(
        selectedHour,
        selectedMinute,
        streak
      );
      if (scheduledId) {
        Alert.alert(
          'Đã đặt lịch nhắc học',
          `Hằng ngày lúc ${String(selectedHour).padStart(2, '0')}:${String(selectedMinute).padStart(2, '0')}, EZ Ôn Thi sẽ nhắc bạn vào ôn bài.`,
          [{ text: 'Đóng', onPress: onClose }]
        );
      } else {
        Alert.alert(
          'Cần cấp quyền thông báo',
          'Vui lòng cho phép ứng dụng gửi thông báo trong Cài đặt của máy.'
        );
        onClose();
      }
    } else {
      await NotificationService.cancelAll();
      Alert.alert('Đã tắt thông báo', 'Bạn có thể bật lại bất cứ lúc nào.', [
        { text: 'Đóng', onPress: onClose },
      ]);
    }
  };

  const handleTestNow = async () => {
    await NotificationService.sendTestNotification();
    Alert.alert(
      'Đã gửi thông báo thử',
      'Kiểm tra thanh thông báo trên điện thoại của bạn.'
    );
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View className="flex-1 bg-foreground/40 justify-end">
        <View
          style={{ paddingBottom: Math.max(insets.bottom, 20) }}
          className="bg-card border-t border-border rounded-t-3xl px-5 pt-5"
        >
          <View className="flex-row items-center justify-between pb-4 border-b border-border">
            <View className="flex-row items-center gap-2.5 flex-1">
              <View className="w-10 h-10 bg-primary/10 rounded-xl items-center justify-center">
                <Bell size={19} color={THEME_COLORS.primary} />
              </View>
              <View className="flex-1">
                <Text className="text-base font-bold text-foreground">Cài đặt giờ nhắc học</Text>
                <Text className="text-xs text-muted-foreground">
                  Tự động nhắc bạn giữ nhịp học mỗi ngày
                </Text>
              </View>
            </View>
            <TouchableOpacity
              onPress={onClose}
              accessibilityLabel="Đóng"
              className="w-9 h-9 bg-muted rounded-full items-center justify-center"
            >
              <X size={18} color={THEME_COLORS.textSecondary} />
            </TouchableOpacity>
          </View>

          <View className="my-4 gap-2">
            <Text className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-0.5">
              Chọn khung giờ
            </Text>
            {PRESET_TIMES.map((t) => {
              const isSelected = selectedHour === t.hour && selectedMinute === t.minute;
              return (
                <TouchableOpacity
                  key={`${t.hour}:${t.minute}`}
                  onPress={() => {
                    setSelectedHour(t.hour);
                    setSelectedMinute(t.minute);
                  }}
                  activeOpacity={0.75}
                  className={`flex-row items-center justify-between px-3.5 py-3 rounded-xl border ${
                    isSelected
                      ? 'bg-primary/10 border-primary'
                      : 'bg-background border-border'
                  }`}
                >
                  <View className="flex-row items-center gap-2.5">
                    <Clock
                      size={17}
                      color={isSelected ? THEME_COLORS.primary : THEME_COLORS.textMuted}
                    />
                    <Text
                      className={`text-sm ${
                        isSelected
                          ? 'text-primary font-semibold'
                          : 'text-foreground font-medium'
                      }`}
                    >
                      {t.label}
                    </Text>
                  </View>
                  {isSelected && <Check size={17} color={THEME_COLORS.primary} />}
                </TouchableOpacity>
              );
            })}
          </View>

          <TouchableOpacity
            onPress={() => {
              void handleTestNow();
            }}
            activeOpacity={0.75}
            className="flex-row items-center justify-center gap-2 p-3 bg-accent rounded-xl border border-accent-foreground/20 mb-4"
          >
            <Bell size={15} color={THEME_COLORS.brandAction} />
            <Text className="text-xs font-semibold text-accent-foreground">
              Gửi thông báo thử ngay
            </Text>
          </TouchableOpacity>

          <View className="flex-row gap-3">
            <TouchableOpacity
              onPress={() => {
                void handleSave(false);
              }}
              activeOpacity={0.75}
              className="flex-1 py-3.5 bg-muted rounded-xl items-center border border-border"
            >
              <Text className="text-muted-foreground font-semibold text-sm">Tắt nhắc</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                void handleSave(true);
              }}
              activeOpacity={0.85}
              className="flex-1 py-3.5 bg-primary rounded-xl items-center"
            >
              <Text className="text-primary-foreground font-semibold text-sm">Lưu cài đặt</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};
