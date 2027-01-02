import React from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { WifiOff } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNetworkStatus } from '../hooks';
import { useUserStore } from '../stores';
import { retryLearningStorage } from '../stores/useUserStore';
import { CloudSyncService } from '../services/cloudSyncService';
import { THEME_COLORS } from '../constants/theme';

export const OfflineBanner: React.FC = () => {
  const insets = useSafeAreaInsets();
  const { isOffline, isInternetReachable } = useNetworkStatus();
  const { user, activeScope, accounts, storageError, isHydrated } = useUserStore();
  const account = accounts[activeScope];
  const pending = account?.attempts.filter((a) => a.syncStatus === 'pending').length || 0;
  const blocked = account?.attempts.filter((a) => a.syncStatus === 'blocked').length || 0;

  if (!isHydrated || (!storageError && !account?.syncError && !isOffline && !pending && !blocked)) {
    return null;
  }

  const message =
    storageError ||
    account?.syncError ||
    (blocked
      ? `${blocked} bài chưa được server chấp nhận. Bản trên máy vẫn được giữ.`
      : isOffline || !isInternetReachable
      ? `Ngoại tuyến · ${pending} bài chờ đồng bộ.`
      : user && !user.isAnonymous
      ? `${pending} bài chờ server xác nhận.`
      : `${pending} bài lưu trên máy. Đăng nhập để đồng bộ.`);

  const retry = async () => {
    try {
      await retryLearningStorage();
      await CloudSyncService.syncToCloud(true);
    } catch {
      Alert.alert(
        'Chưa ghi được bộ nhớ',
        'Giữ ứng dụng mở; dữ liệu cũ chưa bị ghi đè. Vui lòng kiểm tra bộ nhớ thiết bị và thử lại.'
      );
    }
  };

  return (
    <View
      style={{ paddingTop: Math.max(insets.top, 6) }}
      className="bg-accent border-b border-warning/30 px-4 pb-2 flex-row items-center gap-2"
    >
      <WifiOff size={15} color={THEME_COLORS.warning} />
      <Text className="flex-1 text-foreground text-xs font-medium">{message}</Text>
      <TouchableOpacity
        onPress={() => {
          void retry();
        }}
        accessibilityRole="button"
        className="px-2.5 py-1 rounded-lg bg-card border border-warning/30"
      >
        <Text className="text-warning font-semibold text-xs">
          {storageError ? 'Thử lưu' : 'Thử lại'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};
