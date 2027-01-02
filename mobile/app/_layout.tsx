import { useEffect, useState } from 'react';
import { AppState, View, Text } from 'react-native';
import { Stack, router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as Notifications from 'expo-notifications';
import * as SplashScreen from 'expo-splash-screen';
import { useFonts } from 'expo-font';
import { IBMPlexSans_400Regular } from '@expo-google-fonts/ibm-plex-sans/400Regular';
import { IBMPlexSans_500Medium } from '@expo-google-fonts/ibm-plex-sans/500Medium';
import { IBMPlexSans_600SemiBold } from '@expo-google-fonts/ibm-plex-sans/600SemiBold';
import { IBMPlexSans_700Bold } from '@expo-google-fonts/ibm-plex-sans/700Bold';
import { SourceSerif4_400Regular } from '@expo-google-fonts/source-serif-4/400Regular';
import { SourceSerif4_500Medium } from '@expo-google-fonts/source-serif-4/500Medium';
import { SourceSerif4_600SemiBold } from '@expo-google-fonts/source-serif-4/600SemiBold';
import { SourceSerif4_700Bold } from '@expo-google-fonts/source-serif-4/700Bold';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../services/firebase';
import { Sentry } from '../services/sentry';
import { NotificationService } from '../services/notificationService';
import { useUserStore } from '../stores';
import { useNetworkStatus } from '../hooks';
import { OfflineBanner } from '../components/OfflineBanner';
import { THEME_COLORS, THEME_FONTS } from '../constants/theme';
import '../global.css';

import { CloudSyncService } from '../services/cloudSyncService';
import { waitForLearningHydration } from '../stores/useUserStore';
import { VocabularyService } from '../services/vocabularyService';

void SplashScreen.preventAutoHideAsync().catch(() => {});

function RootLayout() {
  const [authReady, setAuthReady] = useState(false);
  const { isConnected, isInternetReachable } = useNetworkStatus();
  const { reminderHour, reminderMinute, reminderEnabled, streak, setUser, isHydrated, activeScope } =
    useUserStore();

  const [fontsLoaded, fontError] = useFonts({
    IBMPlexSans_400Regular,
    IBMPlexSans_500Medium,
    IBMPlexSans_600SemiBold,
    IBMPlexSans_700Bold,
    SourceSerif4_400Regular,
    SourceSerif4_500Medium,
    SourceSerif4_600SemiBold,
    SourceSerif4_700Bold,
  });

  const fontsReady = fontsLoaded || Boolean(fontError);

  useEffect(() => {
    if (fontsReady && isHydrated && authReady) {
      void SplashScreen.hideAsync().catch(() => {});
    }
  }, [fontsReady, isHydrated, authReady]);

  useEffect(() => {
    let revision = 0;
    const unsubscribeAuth = onAuthStateChanged(auth, (firebaseUser) => {
      const current = ++revision;
      void (async () => {
        await waitForLearningHydration();
        try {
          await VocabularyService.migrateLegacyProgress();
        } catch (error) {
          console.warn('Chưa chuyển được dữ liệu từ vựng cũ:', error);
        }
        if (current !== revision) return;
        setUser(
          firebaseUser
            ? {
                uid: firebaseUser.uid,
                email: firebaseUser.email,
                displayName: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || null,
                photoURL: firebaseUser.photoURL,
                isAnonymous: firebaseUser.isAnonymous,
              }
            : null
        );
        setAuthReady(true);
      })().catch((error) => {
        console.warn('Khởi tạo dữ liệu tài khoản chưa hoàn tất:', error);
        setAuthReady(true);
      });
    });
    return () => {
      revision++;
      unsubscribeAuth();
    };
  }, [setUser]);

  useEffect(() => {
    if (!isHydrated || !isConnected || !isInternetReachable) return;
    let debounce: ReturnType<typeof setTimeout> | undefined;
    const schedule = () => {
      if (debounce) clearTimeout(debounce);
      debounce = setTimeout(() => {
        void CloudSyncService.syncToCloud();
      }, 750);
    };
    const unsubscribe = useUserStore.subscribe((state, previous) => {
      if (state.activeScope !== previous.activeScope || state.attempts !== previous.attempts) {
        schedule();
      }
    });
    const foreground = AppState.addEventListener('change', (state) => {
      if (state === 'active') schedule();
    });
    const retry = setInterval(schedule, 30_000);
    schedule();
    return () => {
      unsubscribe();
      foreground.remove();
      clearInterval(retry);
      if (debounce) clearTimeout(debounce);
    };
  }, [isConnected, isInternetReachable, isHydrated]);

  useEffect(() => {
    if (reminderEnabled) {
      NotificationService.scheduleDailyReminder(reminderHour, reminderMinute, streak);
    }

    const subscription = Notifications.addNotificationResponseReceivedListener((response) => {
      const screen = response.notification.request.content.data?.screen;
      if (screen) {
        router.push(screen as any);
      }
    });

    return () => subscription.remove();
  }, [reminderHour, reminderMinute, reminderEnabled, streak]);

  if (!fontsReady || !isHydrated || !authReady) {
    return (
      <SafeAreaProvider>
        <StatusBar style="dark" />
        <OfflineBanner />
        <View
          style={{ backgroundColor: THEME_COLORS.background }}
          className="flex-1 items-center justify-center px-6"
        >
          <Text
            style={{
              color: THEME_COLORS.textSecondary,
              fontFamily: fontsReady ? THEME_FONTS.sansMedium : undefined,
            }}
            className="text-sm"
          >
            Đang khôi phục dữ liệu học tập…
          </Text>
        </View>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <OfflineBanner />
      <Stack
        key={activeScope}
        screenOptions={{
          headerStyle: {
            backgroundColor: THEME_COLORS.card,
          },
          headerShadowVisible: true,
          headerTintColor: THEME_COLORS.textPrimary,
          headerTitleStyle: {
            fontFamily: THEME_FONTS.sansBold,
            fontSize: 16,
            color: THEME_COLORS.textPrimary,
          },
          contentStyle: {
            backgroundColor: THEME_COLORS.background,
          },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="practice/[topicId]"
          options={{
            title: 'Luyện tập trắc nghiệm',
            headerBackTitle: 'Quay lại',
          }}
        />
        <Stack.Screen
          name="auth"
          options={{
            presentation: 'modal',
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="ai-chat"
          options={{
            presentation: 'modal',
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="exam/[examId]"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="vocabulary/index"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="vocabulary/[unitId]"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="roadmap/[grade]/[subject]/[qtId]"
          options={{
            title: 'Lý thuyết & Dạng bài',
            headerBackTitle: 'Quay lại',
          }}
        />
        <Stack.Screen
          name="r2-exam/[grade]/[subject]/[examId]"
          options={{
            headerShown: false,
          }}
        />
      </Stack>
    </SafeAreaProvider>
  );
}

export default Sentry.wrap(RootLayout);
