import { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { BookMarked, CheckCircle2, RotateCcw, Lightbulb, Check, X } from 'lucide-react-native';
import { useUserStore } from '../../stores';
import { DataService } from '../../services/dataService';
import { MathRenderer } from '../../components/MathRenderer';
import { HapticService } from '../../services/hapticService';
import { THEME_COLORS } from '../../constants/theme';

export default function MistakesScreen() {
  const router = useRouter();
  const { mistakes, resolveMistake, activeScope } = useUserStore();
  const [filter, setFilter] = useState<'all' | 'pending' | 'fixed'>('pending');
  const [retestQuestionId, setRetestQuestionId] = useState<string | null>(null);

  const allQuestions = DataService.getAllQuestions();
  const questionMap = new Map(allQuestions.map((q) => [q.id, q]));

  const filteredMistakes = mistakes.filter((m) => {
    if (filter === 'pending') return m.reviewStatus !== 'fixed';
    if (filter === 'fixed') return m.reviewStatus === 'fixed';
    return true;
  });

  const pendingCount = mistakes.filter((m) => m.reviewStatus !== 'fixed').length;
  const fixedCount = mistakes.filter((m) => m.reviewStatus === 'fixed').length;

  const handleRetestAnswer = async (
    questionId: string,
    selectedLetter: string,
    correctAnswer: string
  ) => {
    const isCorrect = selectedLetter === correctAnswer;
    try {
      await resolveMistake(questionId, isCorrect, selectedLetter, activeScope);
    } catch {
      Alert.alert('Chưa lưu được bài ôn', 'Vui lòng thử lưu trước khi tiếp tục.');
      return;
    }
    if (useUserStore.getState().activeScope !== activeScope) return;
    if (isCorrect) {
      HapticService.success();
      Alert.alert('Chính xác', 'Câu trả lời đã được ghi nhận.');
      setRetestQuestionId(null);
    } else {
      HapticService.warning();
      Alert.alert('Chưa đúng', `Đáp án đúng là ${correctAnswer}. Xem lại lời giải bên dưới.`);
    }
  };

  return (
    <View className="flex-1 bg-background">
      <View className="bg-card border-b border-border p-4">
        <View className="flex-row items-center justify-between mb-3">
          <View className="flex-1 mr-2">
            <Text className="text-lg font-bold text-foreground font-reading-bold">
              Sổ lỗi của bạn
            </Text>
            <Text className="text-xs text-muted-foreground">
              Ôn tập ngắt quãng để ghi nhớ lâu dài
            </Text>
          </View>
          <View className="w-10 h-10 rounded-xl bg-destructive/10 items-center justify-center">
            <BookMarked size={19} color={THEME_COLORS.danger} />
          </View>
        </View>

        <View className="flex-row gap-2">
          <View className="flex-1 bg-background p-2.5 rounded-xl border border-border items-center">
            <Text className="text-[11px] text-muted-foreground font-medium">Tổng lỗi</Text>
            <Text className="text-base font-bold text-foreground">{mistakes.length}</Text>
          </View>
          <View className="flex-1 bg-destructive/10 p-2.5 rounded-xl border border-destructive/20 items-center">
            <Text className="text-[11px] text-destructive font-medium">Cần ôn</Text>
            <Text className="text-base font-bold text-destructive">{pendingCount}</Text>
          </View>
          <View className="flex-1 bg-success/10 p-2.5 rounded-xl border border-success/20 items-center">
            <Text className="text-[11px] text-success font-medium">Đã ổn</Text>
            <Text className="text-base font-bold text-success">{fixedCount}</Text>
          </View>
        </View>

        <View className="flex-row gap-2 mt-3">
          <TouchableOpacity
            onPress={() => setFilter('pending')}
            className={`px-3 py-1.5 rounded-full border ${
              filter === 'pending'
                ? 'bg-destructive border-destructive'
                : 'bg-card border-border'
            }`}
          >
            <Text
              className={`text-xs font-semibold ${
                filter === 'pending' ? 'text-white' : 'text-muted-foreground'
              }`}
            >
              Cần ôn ({pendingCount})
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setFilter('fixed')}
            className={`px-3 py-1.5 rounded-full border ${
              filter === 'fixed' ? 'bg-success border-success' : 'bg-card border-border'
            }`}
          >
            <Text
              className={`text-xs font-semibold ${
                filter === 'fixed' ? 'text-white' : 'text-muted-foreground'
              }`}
            >
              Đã ổn ({fixedCount})
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-full border ${
              filter === 'all' ? 'bg-primary border-primary' : 'bg-card border-border'
            }`}
          >
            <Text
              className={`text-xs font-semibold ${
                filter === 'all' ? 'text-primary-foreground' : 'text-muted-foreground'
              }`}
            >
              Tất cả ({mistakes.length})
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView className="flex-1 px-4 py-3" showsVerticalScrollIndicator={false}>
        {filteredMistakes.length === 0 ? (
          <View className="bg-card border border-border rounded-2xl p-6 my-6 items-center">
            <View className="w-14 h-14 rounded-2xl bg-success/10 items-center justify-center mb-3">
              <CheckCircle2 size={28} color={THEME_COLORS.success} />
            </View>
            <Text className="text-base font-bold text-foreground text-center mb-1">
              {filter === 'pending' ? 'Chưa có câu cần ôn' : 'Danh sách đang trống'}
            </Text>
            <Text className="text-xs text-muted-foreground text-center leading-relaxed mb-4">
              Khi làm sai câu hỏi trong bài luyện tập, hệ thống sẽ tự động lưu vào đây để bạn ôn lại.
            </Text>
            <TouchableOpacity
              onPress={() => router.push('/(tabs)/subjects')}
              className="bg-primary px-5 py-2.5 rounded-xl"
            >
              <Text className="text-xs font-semibold text-primary-foreground">Mở môn học</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View className="gap-3.5 mb-8">
            {filteredMistakes.map((mistake) => {
              const question = questionMap.get(mistake.questionId);
              if (!question) return null;
              const isRetesting = retestQuestionId === mistake.questionId;
              const isFixed = mistake.reviewStatus === 'fixed';

              return (
                <View
                  key={mistake.id}
                  className="bg-card border border-border rounded-2xl p-4"
                >
                  <View className="flex-row items-center justify-between mb-2.5">
                    <View className="flex-row items-center gap-2">
                      <Text
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                          isFixed
                            ? 'bg-success/10 text-success'
                            : 'bg-destructive/10 text-destructive'
                        }`}
                      >
                        {isFixed ? 'Đã ổn' : `Ôn lần ${mistake.reviewCount + 1}`}
                      </Text>
                      <Text className="text-xs text-muted-foreground uppercase">
                        {question.subjectId}
                      </Text>
                    </View>
                  </View>

                  <View className="mb-3">
                    <MathRenderer
                      content={question.content}
                      className="text-sm text-foreground font-medium leading-relaxed"
                    />
                  </View>

                  {isRetesting ? (
                    <View className="bg-background p-3 rounded-xl border border-primary/30 mb-3 gap-2">
                      <Text className="text-xs font-semibold text-primary mb-0.5">
                        Chọn đáp án để làm lại:
                      </Text>
                      {question.options.map((opt, i) => {
                        const letter = ['A', 'B', 'C', 'D'][i] || opt.charAt(0);
                        return (
                          <TouchableOpacity
                            key={letter}
                            onPress={() =>
                              void handleRetestAnswer(question.id, letter, question.correctAnswer)
                            }
                            className="flex-row items-center p-2.5 bg-card rounded-xl border border-border"
                          >
                            <View className="w-6 h-6 rounded-lg bg-primary/10 items-center justify-center mr-2.5">
                              <Text className="text-xs font-bold text-primary">{letter}</Text>
                            </View>
                            <View className="flex-1">
                              <MathRenderer
                                content={opt.replace(/^[A-D]\.\s*/, '')}
                                className="text-xs text-foreground"
                              />
                            </View>
                          </TouchableOpacity>
                        );
                      })}
                      <TouchableOpacity
                        onPress={() => setRetestQuestionId(null)}
                        className="py-1.5 items-center"
                      >
                        <Text className="text-xs text-muted-foreground font-semibold">Hủy</Text>
                      </TouchableOpacity>
                    </View>
                  ) : (
                    <View className="bg-background p-3 rounded-xl border border-border mb-3 flex-row items-center justify-between flex-wrap gap-2">
                      <View className="flex-row items-center gap-1.5">
                        <X size={14} color={THEME_COLORS.danger} />
                        <Text className="text-xs text-destructive font-semibold">
                          Bạn chọn: {mistake.wrongAnswer}
                        </Text>
                      </View>
                      <View className="flex-row items-center gap-1.5">
                        <Check size={14} color={THEME_COLORS.success} />
                        <Text className="text-xs text-success font-bold">
                          Đáp án đúng: {question.correctAnswer}
                        </Text>
                      </View>
                    </View>
                  )}

                  {question.recognition && (
                    <View className="bg-primary/5 p-3 rounded-xl border border-primary/20 mb-2.5">
                      <View className="flex-row items-center gap-1.5 mb-1">
                        <Lightbulb size={14} color={THEME_COLORS.primary} />
                        <Text className="text-xs font-bold text-primary">Dấu hiệu nhận biết</Text>
                      </View>
                      <MathRenderer
                        content={question.recognition}
                        className="text-xs text-foreground"
                      />
                    </View>
                  )}

                  <View className="bg-background p-3 rounded-xl border border-border mb-3">
                    <Text className="text-[11px] font-bold text-muted-foreground mb-1">
                      Lời giải chi tiết:
                    </Text>
                    <MathRenderer
                      content={question.explanation}
                      className="text-xs text-foreground leading-relaxed"
                    />
                  </View>

                  {!isRetesting && (
                    <TouchableOpacity
                      onPress={() => {
                        HapticService.selection();
                        setRetestQuestionId(mistake.questionId);
                      }}
                      className="w-full py-2.5 bg-primary/10 border border-primary/25 rounded-xl items-center flex-row justify-center gap-1.5"
                    >
                      <RotateCcw size={14} color={THEME_COLORS.primary} />
                      <Text className="text-xs font-semibold text-primary">Làm lại câu này</Text>
                    </TouchableOpacity>
                  )}
                </View>
              );
            })}
          </View>
        )}
      </ScrollView>
    </View>
  );
}
