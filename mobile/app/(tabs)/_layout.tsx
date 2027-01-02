import { Tabs } from 'expo-router';
import { Home, BookOpen, Gamepad2, BookMarked, Settings } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useUserStore } from '../../stores';
import { THEME_COLORS, THEME_FONTS } from '../../constants/theme';

export default function TabLayout() {
  const { mistakes } = useUserStore();
  const insets = useSafeAreaInsets();
  const pendingMistakesCount = mistakes.filter((m) => m.reviewStatus !== 'fixed').length;

  return (
    <Tabs
      screenOptions={{
        headerStyle: {
          backgroundColor: THEME_COLORS.card,
          borderBottomColor: THEME_COLORS.border,
          borderBottomWidth: 1,
          elevation: 0,
          shadowOpacity: 0,
        },
        headerTintColor: THEME_COLORS.textPrimary,
        headerTitleStyle: {
          fontFamily: THEME_FONTS.sansBold,
          fontSize: 17,
          color: THEME_COLORS.textPrimary,
        },
        tabBarStyle: {
          backgroundColor: THEME_COLORS.card,
          borderTopColor: THEME_COLORS.border,
          borderTopWidth: 1,
          height: 58 + Math.max(insets.bottom, 8),
          paddingBottom: Math.max(insets.bottom, 8),
          paddingTop: 6,
        },
        tabBarLabelStyle: {
          fontFamily: THEME_FONTS.sansMedium,
          fontSize: 11,
        },
        tabBarActiveTintColor: THEME_COLORS.primary,
        tabBarInactiveTintColor: THEME_COLORS.textMuted,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Trang chủ',
          headerTitle: 'EZ Ôn Thi',
          tabBarIcon: ({ color, size }) => <Home size={size - 2} color={color} />,
        }}
      />
      <Tabs.Screen
        name="subjects"
        options={{
          title: 'Môn học',
          headerTitle: 'Lộ trình & Đề thi',
          tabBarIcon: ({ color, size }) => <BookOpen size={size - 2} color={color} />,
        }}
      />
      <Tabs.Screen
        name="play"
        options={{
          title: 'Chơi học',
          headerTitle: 'Chơi mà học',
          tabBarIcon: ({ color, size }) => <Gamepad2 size={size - 2} color={color} />,
        }}
      />
      <Tabs.Screen
        name="mistakes"
        options={{
          title: 'Sổ lỗi',
          headerTitle: 'Sổ lỗi & Ôn tập',
          tabBarBadge: pendingMistakesCount > 0 ? pendingMistakesCount : undefined,
          tabBarBadgeStyle: {
            backgroundColor: THEME_COLORS.danger,
            fontSize: 10,
            fontFamily: THEME_FONTS.sansBold,
          },
          tabBarIcon: ({ color, size }) => <BookMarked size={size - 2} color={color} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Cá nhân',
          headerTitle: 'Tài khoản & Cài đặt',
          tabBarIcon: ({ color, size }) => <Settings size={size - 2} color={color} />,
        }}
      />
      {/* Giữ route /rank hoạt động (mở từ Trang chủ & Cá nhân) mà không làm chật thanh tab */}
      <Tabs.Screen
        name="rank"
        options={{
          href: null,
          title: 'Xếp hạng',
          headerTitle: 'Bảng xếp hạng',
        }}
      />
    </Tabs>
  );
}
