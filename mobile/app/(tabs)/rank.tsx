import { useEffect, useState, useCallback } from 'react';
import { View, Text, ScrollView, RefreshControl, TouchableOpacity } from 'react-native';
import { Trophy, Flame, Zap, WifiOff, RefreshCw } from 'lucide-react-native';
import { useUserStore } from '../../stores';
import { useNetworkStatus } from '../../hooks';
import {
  FirebaseSyncService,
  LeaderboardItem,
  LeaderboardFetchResult,
} from '../../services/firebaseSyncService';
import { HapticService } from '../../services/hapticService';
import { THEME_COLORS } from '../../constants/theme';

export default function RankScreen() {
  const { xp, streak, user } = useUserStore();
  const { isConnected } = useNetworkStatus();
  const [leaderboard, setLeaderboard] = useState<LeaderboardItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [fetchResult, setFetchResult] = useState<LeaderboardFetchResult | null>(null);

  const fetchRankings = useCallback(async (isPullToRefresh = false) => {
    if (isPullToRefresh) setRefreshing(true);
    else setLoading(true);
    try {
      const res = await FirebaseSyncService.getLiveLeaderboard();
      setFetchResult(res);
      setLeaderboard(res.rankings);
    } catch {
      setFetchResult({ rankings: [], fromCache: false, error: 'FETCH_FAILED' });
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void fetchRankings();
  }, [fetchRankings]);

  useEffect(() => {
    if (isConnected && (leaderboard.length === 0 || fetchResult?.fromCache)) {
      void fetchRankings(false);
    }
  }, [isConnected, leaderboard.length, fetchResult?.fromCache, fetchRankings]);

  const isFromCache = fetchResult?.fromCache === true;
  const userEntry = user?.uid ? leaderboard.find((item) => item.userId === user.uid) : undefined;
  const rankDisplay = userEntry
    ? `Hạng #${userEntry.rank}`
    : xp > 0
    ? 'Ngoài Top 20'
    : 'Chưa có thứ hạng';

  return (
    <ScrollView
      className="flex-1 bg-background px-4 py-3"
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={() => {
            HapticService.selection();
            void fetchRankings(true);
          }}
          tintColor={THEME_COLORS.primary}
        />
      }
    >
      <View className="bg-card border border-border rounded-2xl p-4 my-2 flex-row items-center justify-between gap-2">
        <View className="flex-row items-center gap-3 flex-1">
          <View className="w-11 h-11 bg-warning/10 rounded-xl items-center justify-center">
            <Trophy size={22} color={THEME_COLORS.warning} />
          </View>
          <View className="flex-1">
            <Text className="text-xs text-muted-foreground font-medium" numberOfLines={1}>
              {user?.displayName || (user?.email ? user.email.split('@')[0] : 'Vị trí của bạn')}
            </Text>
            <Text className="text-lg font-bold text-foreground">{rankDisplay}</Text>
          </View>
        </View>

        <View className="items-end">
          <View className="flex-row items-center gap-1">
            <Zap size={14} color={THEME_COLORS.primary} />
            <Text className="text-sm font-bold text-primary">{xp} XP</Text>
          </View>
          <View className="flex-row items-center gap-1 mt-0.5">
            <Flame size={13} color={THEME_COLORS.brandAction} />
            <Text className="text-xs text-accent-foreground font-semibold">{streak} ngày</Text>
          </View>
        </View>
      </View>

      {isFromCache && (
        <View className="bg-accent border border-warning/30 rounded-xl p-3 my-2 flex-row items-center gap-2">
          <WifiOff size={15} color={THEME_COLORS.warning} />
          <Text className="text-xs text-foreground flex-1">
            Đang hiển thị bản lưu ngoại tuyến. Kéo xuống để cập nhật.
          </Text>
        </View>
      )}

      <View className="flex-row items-center justify-between mt-4 mb-2">
        <Text className="text-base font-bold text-foreground font-reading-bold">
          Top 20 toàn hệ thống
        </Text>
        <Text className="text-[11px] font-medium text-muted-foreground">
          {isFromCache ? 'Bản lưu cũ' : 'Cập nhật 00:00'}
        </Text>
      </View>

      {loading && !refreshing && (
        <View className="gap-2.5 my-2">
          {[1, 2, 3, 4, 5].map((item) => (
            <View key={item} className="bg-card border border-border p-4 rounded-xl h-16" />
          ))}
        </View>
      )}

      {!loading && leaderboard.length === 0 && (
        <View className="bg-card border border-border rounded-2xl p-6 my-4 items-center">
          <WifiOff size={28} color={THEME_COLORS.danger} />
          <Text className="text-sm font-bold text-foreground mt-3 text-center">
            Chưa tải được bảng xếp hạng
          </Text>
          <Text className="text-xs text-muted-foreground text-center mt-1 mb-4">
            Kiểm tra kết nối mạng hoặc thử tải lại.
          </Text>
          <TouchableOpacity
            onPress={() => void fetchRankings(false)}
            className="bg-primary px-4 py-2 rounded-xl flex-row items-center gap-1.5"
          >
            <RefreshCw size={14} color={THEME_COLORS.primaryForeground} />
            <Text className="text-xs font-semibold text-primary-foreground">Thử lại</Text>
          </TouchableOpacity>
        </View>
      )}

      {!loading && leaderboard.length > 0 && (
        <View className="gap-2 mb-10">
          {leaderboard.map((student) => {
            const rankColor =
              student.rank === 1
                ? '#b45309'
                : student.rank === 2
                ? '#475569'
                : student.rank === 3
                ? '#c2410c'
                : '#526277';
            return (
              <View
                key={student.userId || `rank-${student.rank}`}
                className="bg-card border border-border p-3.5 rounded-2xl flex-row items-center justify-between"
              >
                <View className="flex-row items-center gap-3 flex-1">
                  <View className="w-8 h-8 rounded-lg bg-muted border border-border items-center justify-center">
                    <Text style={{ color: rankColor }} className="font-bold text-sm">
                      {student.rank}
                    </Text>
                  </View>
                  <View className="flex-1">
                    <Text className="font-bold text-sm text-foreground" numberOfLines={1}>
                      {student.name}
                    </Text>
                    <Text className="text-[11px] text-muted-foreground" numberOfLines={1}>
                      {student.province || 'Thí sinh tự do'} · {student.masteredCount || 0} dạng đạt
                    </Text>
                  </View>
                </View>

                <View className="items-end ml-2">
                  <Text className="font-bold text-xs text-primary">{student.xpScore || 0} XP</Text>
                  <Text className="text-[11px] text-muted-foreground">
                    {student.totalAttempts || 0} lượt
                  </Text>
                </View>
              </View>
            );
          })}
        </View>
      )}
    </ScrollView>
  );
}
