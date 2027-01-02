import { useState } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator, Alert, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ChevronLeft, ShieldCheck, Target, Trophy, BookOpen } from 'lucide-react-native';
import {
  GoogleSignin,
  isErrorWithCode,
  isSuccessResponse,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import { MobileAuthService } from '../services/authService';
import { HapticService } from '../services/hapticService';
import { THEME_COLORS } from '../constants/theme';
import Svg, { Path } from 'react-native-svg';

const GoogleIcon = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24">
    <Path
      fill="#4285F4"
      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
    />
    <Path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.36 24 12 24z"
    />
    <Path
      fill="#FBBC05"
      d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
    />
    <Path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.36 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
    />
  </Svg>
);

const GOOGLE_WEB_CLIENT_ID =
  process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID ||
  '326319018998-73pqsa6c3nj5jbd0tulch4m0e1ajemc9.apps.googleusercontent.com';

try {
  GoogleSignin.configure({
    webClientId: GOOGLE_WEB_CLIENT_ID,
    scopes: ['profile', 'email'],
  });
} catch (e) {
  console.warn('[GoogleSignin] Native module chưa sẵn sàng (cần build APK mới):', e);
}

export default function AuthScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [loading, setLoading] = useState(false);

  const handleGoogleLoginPress = async () => {
    HapticService.selection();
    setLoading(true);
    try {
      await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
      const response = await GoogleSignin.signIn();

      if (isSuccessResponse(response)) {
        const idToken = response.data.idToken;
        if (idToken) {
          await MobileAuthService.signInWithGoogleCredential(idToken);
          HapticService.success();
          Alert.alert('Đăng nhập thành công', 'Tiến độ học tập sẽ được đồng bộ với tài khoản web.', [
            { text: 'Bắt đầu học', onPress: () => router.back() },
          ]);
        } else {
          HapticService.warning();
          Alert.alert('Lỗi đăng nhập', 'Không nhận được mã xác thực Google. Vui lòng thử lại.');
        }
      }
    } catch (error: any) {
      if (isErrorWithCode(error)) {
        if (
          error.code === statusCodes.SIGN_IN_CANCELLED ||
          error.code === statusCodes.IN_PROGRESS
        ) {
          return;
        }
        if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
          HapticService.warning();
          Alert.alert('Thông báo', 'Thiết bị cần cài đặt hoặc cập nhật Google Play Services.');
          return;
        }
      }
      console.error('Google Sign-In Error:', error);
      HapticService.warning();
      Alert.alert('Đăng nhập gián đoạn', 'Không thể kết nối đến tài khoản Google.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-1 bg-background">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        <View
          style={{ paddingTop: Math.max(insets.top, 16) }}
          className="px-5 pb-4 flex-row items-center justify-between"
        >
          <TouchableOpacity
            onPress={() => router.back()}
            accessibilityLabel="Quay lại"
            className="w-10 h-10 rounded-xl bg-card border border-border items-center justify-center"
          >
            <ChevronLeft size={20} color={THEME_COLORS.textPrimary} />
          </TouchableOpacity>
          <Text className="text-base font-bold text-foreground">Đăng nhập</Text>
          <View className="w-10" />
        </View>

        <View className="items-center px-6 mt-6 mb-8">
          <View className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 items-center justify-center mb-4">
            <BookOpen size={30} color={THEME_COLORS.primary} />
          </View>
          <Text className="text-2xl font-bold text-foreground text-center font-reading-bold">
            EZ Ôn Thi
          </Text>
          <Text className="text-xs text-muted-foreground text-center mt-1.5 font-medium">
            Đồng bộ tiến độ học tập giữa ứng dụng di động và web
          </Text>
        </View>

        <View className="mx-5 bg-card border border-border rounded-2xl p-5 mb-8 gap-4">
          <View className="flex-row items-center gap-3">
            <View className="w-9 h-9 rounded-xl bg-success/10 items-center justify-center">
              <Target size={17} color={THEME_COLORS.success} />
            </View>
            <View className="flex-1">
              <Text className="text-sm font-bold text-foreground">Lộ trình cá nhân hóa</Text>
              <Text className="text-xs text-muted-foreground">
                Lưu kết quả theo từng chuyên đề và dạng bài.
              </Text>
            </View>
          </View>

          <View className="flex-row items-center gap-3">
            <View className="w-9 h-9 rounded-xl bg-warning/10 items-center justify-center">
              <Trophy size={17} color={THEME_COLORS.warning} />
            </View>
            <View className="flex-1">
              <Text className="text-sm font-bold text-foreground">Đồng bộ XP & Chuỗi học</Text>
              <Text className="text-xs text-muted-foreground">
                Ghi nhận kết quả Chơi mà học và bài luyện tập chung 1 tài khoản.
              </Text>
            </View>
          </View>

          <View className="flex-row items-center gap-3">
            <View className="w-9 h-9 rounded-xl bg-primary/10 items-center justify-center">
              <BookOpen size={17} color={THEME_COLORS.primary} />
            </View>
            <View className="flex-1">
              <Text className="text-sm font-bold text-foreground">Sổ lỗi sai thông minh</Text>
              <Text className="text-xs text-muted-foreground">
                Tự động lưu câu sai để ôn lại đúng lịch.
              </Text>
            </View>
          </View>
        </View>

        <View className="mx-5 mb-6">
          <TouchableOpacity
            onPress={() => {
              void handleGoogleLoginPress();
            }}
            disabled={loading}
            activeOpacity={0.85}
            className="w-full bg-card border border-input py-4 px-6 rounded-xl flex-row items-center justify-center gap-3"
          >
            {loading ? (
              <ActivityIndicator color={THEME_COLORS.primary} />
            ) : (
              <>
                <GoogleIcon />
                <Text className="text-foreground font-semibold text-sm">
                  Tiếp tục với Google
                </Text>
              </>
            )}
          </TouchableOpacity>
        </View>

        <View className="mx-6 mb-8 flex-row items-center justify-center gap-1.5">
          <ShieldCheck size={14} color={THEME_COLORS.textMuted} />
          <Text className="text-xs text-muted-foreground text-center">
            Xác thực an toàn qua tài khoản Google
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}
