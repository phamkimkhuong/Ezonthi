import { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Trophy, RotateCcw, Lock } from 'lucide-react-native';
import { QuestionCard } from '../../components/QuestionCard';
import { DataService } from '../../services/dataService';
import { useUserStore } from '../../stores';
import { HapticService } from '../../services/hapticService';
import { CloudSyncService } from '../../services/cloudSyncService';
import { THEME_COLORS } from '../../constants/theme';

export default function PracticeScreen() {
  const { topicId } = useLocalSearchParams<{ topicId: string }>();
  const router = useRouter();
  const { user, streak } = useUserStore();

  const topic = DataService.getTopic(topicId || '');
  const questions = DataService.getQuestionsForTopic(topicId || '');

  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [correctCount, setCorrectCount] = useState<number>(0);

  if (!topic || questions.length === 0) {
    return (
      <View className="flex-1 bg-background items-center justify-center p-6">
        <Text className="text-foreground font-bold text-base text-center mb-4">
          {topic ? 'Chuyên đề đang được bổ sung câu hỏi.' : 'Chuyên đề không tồn tại.'}
        </Text>
        <TouchableOpacity
          onPress={() => router.back()}
          className="bg-primary px-5 py-3 rounded-xl"
        >
          <Text className="text-primary-foreground font-semibold">Quay lại</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (!user) {
    return (
      <View className="flex-1 bg-background items-center justify-center p-6">
        <View className="w-14 h-14 rounded-2xl bg-primary/10 items-center justify-center mb-4">
          <Lock size={26} color={THEME_COLORS.primary} />
        </View>
        <Text className="text-lg font-bold text-foreground text-center font-reading-bold">
          Đăng nhập để luyện tập
        </Text>
        <Text className="text-xs text-muted-foreground text-center mt-2 mb-6 leading-relaxed max-w-xs">
          Đăng nhập Google để lưu lịch sử làm bài và đồng bộ tiến độ giữa điện thoại và web.
        </Text>
        <TouchableOpacity
          onPress={() => router.push('/auth')}
          className="bg-primary px-6 py-3.5 rounded-xl items-center w-full max-w-xs mb-3"
        >
          <Text className="text-primary-foreground font-semibold text-sm">
            Đăng nhập bằng Google
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.back()} className="py-2 px-4">
          <Text className="text-xs text-muted-foreground font-medium">Quay lại</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const currentQuestion = questions[currentIndex] || questions[0];
  const isLastQuestion = currentIndex === questions.length - 1;

  const handleAnswer = (isCorrect: boolean) => {
    if (isCorrect) setCorrectCount((prev) => prev + 1);
  };

  const handleNext = () => {
    if (isLastQuestion) {
      HapticService.heavy();
      setIsCompleted(true);
      void CloudSyncService.syncToCloud();
    } else {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setCorrectCount(0);
    setIsCompleted(false);
  };

  const earnedXp = correctCount * 10 + (questions.length - correctCount) * 2;

  return (
    <View className="flex-1 bg-background">
      <View className="bg-card border-b border-border px-4 py-3">
        <View className="flex-row items-center justify-between mb-2">
          <Text className="font-bold text-sm text-foreground flex-1 mr-2" numberOfLines={1}>
            {topic.title}
          </Text>
          <Text className="text-xs font-bold text-primary">
            Câu {currentIndex + 1}/{questions.length}
          </Text>
        </View>
        <View className="w-full h-2 bg-muted rounded-full overflow-hidden">
          <View
            style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
            className="h-full bg-primary rounded-full"
          />
        </View>
      </View>

      <ScrollView className="flex-1 px-4 py-3" showsVerticalScrollIndicator={false}>
        {!isCompleted ? (
          <QuestionCard
            key={currentQuestion.id}
            question={currentQuestion}
            onNext={handleNext}
            onAnswer={handleAnswer}
            isLast={isLastQuestion}
          />
        ) : (
          <View className="bg-card border border-border rounded-2xl p-6 my-4 items-center">
            <View className="w-16 h-16 bg-warning/10 rounded-2xl items-center justify-center mb-4">
              <Trophy size={32} color={THEME_COLORS.warning} />
            </View>
            <Text className="text-xl font-bold text-foreground text-center mb-1 font-reading-bold">
              {correctCount / questions.length >= 0.8
                ? 'Làm bài rất chắc!'
                : 'Hoàn thành phiên luyện'}
            </Text>
            <Text className="text-xs text-muted-foreground text-center mb-5 leading-relaxed">
              Chuyên đề: {topic.title}
            </Text>

            <View className="flex-row gap-2 w-full mb-5">
              <View className="flex-1 bg-background p-3 rounded-xl border border-border items-center">
                <Text className="text-[11px] text-muted-foreground">Đúng</Text>
                <Text className="text-base font-bold text-success">
                  {correctCount}/{questions.length}
                </Text>
              </View>
              <View className="flex-1 bg-background p-3 rounded-xl border border-border items-center">
                <Text className="text-[11px] text-muted-foreground">XP</Text>
                <Text className="text-base font-bold text-primary">+{earnedXp}</Text>
              </View>
              <View className="flex-1 bg-background p-3 rounded-xl border border-border items-center">
                <Text className="text-[11px] text-muted-foreground">Chuỗi ngày</Text>
                <Text className="text-base font-bold text-accent-foreground">{streak}</Text>
              </View>
            </View>

            <View className="w-full gap-2.5">
              <TouchableOpacity
                onPress={() => router.push('/(tabs)/subjects')}
                className="w-full py-3.5 bg-primary rounded-xl items-center"
              >
                <Text className="text-primary-foreground font-semibold text-sm">
                  Quay lại danh sách môn
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleRestart}
                className="w-full py-3 bg-muted rounded-xl items-center flex-row justify-center gap-2 border border-border"
              >
                <RotateCcw size={16} color={THEME_COLORS.textSecondary} />
                <Text className="text-foreground font-semibold text-sm">Làm lại</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
