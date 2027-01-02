import { useState, useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { CheckCircle2, XCircle, Lightbulb, Bot } from 'lucide-react-native';
import { MathRenderer } from './MathRenderer';
import { MobileQuestion, DataService } from '../services/dataService';
import { HapticService } from '../services/hapticService';
import { useUserStore } from '../stores';
import { flushLearningStorage } from '../stores/useUserStore';
import { newLocalId } from '../services/accountLearningState';

interface QuestionCardProps {
  question: MobileQuestion;
  onNext?: () => void;
  isLast?: boolean;
  onAnswer?: (isCorrect: boolean) => void;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({ question, onNext, isLast, onAnswer }) => {
  const router = useRouter();
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);
  const [showExplanation, setShowExplanation] = useState<boolean>(false);
  const { recordAttempt, hapticEnabled, activeScope, storageError } = useUserStore();
  const attemptId = useRef(`att_${newLocalId()}`);
  const answerLock = useRef(false);
  const [isSaved, setIsSaved] = useState(false);

  const scope = DataService.getTopicScope(question.topicId);
  useEffect(() => {
    if (!selectedLetter || isSaved || storageError || answerLock.current) return;
    let alive = true;
    void flushLearningStorage().then(() => {
      const state = useUserStore.getState();
      if (alive && state.activeScope === activeScope && state.attempts.some(a => a.id === attemptId.current)) {
        setIsSaved(true); onAnswer?.(selectedLetter === question.correctAnswer);
      }
    }).catch(() => {});
    return () => { alive = false; };
  }, [storageError, selectedLetter, isSaved, activeScope]);

  const subjectName = scope ? DataService.getSubject(question.subjectId, scope.gradeId)?.name || 'Môn học' : 'Môn học';
  const topicName = DataService.getTopic(question.topicId)?.title || '';

  const isAnswered = selectedLetter !== null;
  const isCorrect = selectedLetter === question.correctAnswer;

  const handleOpenAiTutor = () => {
    router.push({
      pathname: '/ai-chat',
      params: {
        questionId: question.id,
        questionText: question.content,
        options: JSON.stringify(question.options),
        explanation: question.explanation,
        subjectId: question.subjectId,
        subjectName,
        topicName,
        topicId: question.topicId,
        gradeId: scope?.gradeId,
      }
    });
  };

  const handleSelectOption = async (optionStr: string) => {
    if (isAnswered || answerLock.current) return;
    answerLock.current = true;

    const letter = optionStr.charAt(0).toUpperCase();
    setSelectedLetter(letter);

    const correct = letter === question.correctAnswer;
    setShowExplanation(true);

    if (hapticEnabled) {
      if (correct) {
        HapticService.success();
      } else {
        HapticService.warning();
      }
    }

    try {
      await recordAttempt(question.id, question.topicId, question.subjectId, correct, letter, correct ? 10 : 0,
        attemptId.current, 0, activeScope);
      if (useUserStore.getState().activeScope === activeScope) { setIsSaved(true); onAnswer?.(correct); }
    } catch {
      Alert.alert('Chưa lưu được câu trả lời', 'Giữ ứng dụng mở và dùng nút Thử lưu trước khi tiếp tục.');
    } finally { answerLock.current = false; }
  };

  return (
    <View className="bg-card rounded-2xl p-4 border border-border mb-4">
      <View className="flex-row items-center justify-between mb-3 pb-3 border-b border-border gap-2">
        <View className="flex-row items-center gap-1.5 flex-1">
          <View className="bg-primary/10 px-2.5 py-1 rounded-full">
            <Text className="text-[11px] font-semibold text-primary">
              {subjectName}
            </Text>
          </View>
          {topicName ? (
            <View className="bg-muted px-2.5 py-1 rounded-full flex-shrink">
              <Text className="text-[11px] font-medium text-muted-foreground" numberOfLines={1}>
                {topicName}
              </Text>
            </View>
          ) : null}
        </View>

        <TouchableOpacity
          onPress={handleOpenAiTutor}
          activeOpacity={0.75}
          className="bg-primary/10 px-2.5 py-1 rounded-full border border-primary/20 flex-row items-center gap-1"
        >
          <Bot size={13} color="#0b5cc4" />
          <Text className="text-[11px] font-semibold text-primary">Hỏi thầy</Text>
        </TouchableOpacity>
      </View>

      <View className="mb-4">
        <MathRenderer content={question.content} className="text-base text-foreground font-medium leading-relaxed" />
      </View>

      <View className="gap-2.5">
        {question.options.map((option) => {
          const letter = option.charAt(0).toUpperCase();
          const isThisSelected = selectedLetter === letter;
          const isThisCorrect = letter === question.correctAnswer;

          let buttonStyle = 'border-border bg-background';
          let badgeBg = 'bg-card border-input';
          let badgeText = 'text-foreground';
          let textStyle = 'text-foreground';

          if (isAnswered) {
            if (isThisCorrect) {
              buttonStyle = 'border-success bg-success/10';
              badgeBg = 'bg-success border-success';
              badgeText = 'text-white';
              textStyle = 'text-foreground font-semibold';
            } else if (isThisSelected && !isThisCorrect) {
              buttonStyle = 'border-destructive bg-destructive/10';
              badgeBg = 'bg-destructive border-destructive';
              badgeText = 'text-white';
              textStyle = 'text-foreground font-semibold';
            } else {
              buttonStyle = 'border-border bg-muted opacity-60';
              textStyle = 'text-muted-foreground';
            }
          }

          return (
            <TouchableOpacity
              key={letter}
              onPress={() => handleSelectOption(option)}
              disabled={isAnswered}
              activeOpacity={0.75}
              className={`flex-row items-center p-3.5 rounded-xl border ${buttonStyle}`}
            >
              <View className={`w-7 h-7 rounded-lg items-center justify-center border mr-3 ${badgeBg}`}>
                <Text className={`font-bold text-xs ${badgeText}`}>{letter}</Text>
              </View>

              <View className="flex-1">
                <MathRenderer
                  content={option.replace(/^[A-D]\.\s*/, '')}
                  className={`text-sm ${textStyle}`}
                />
              </View>

              {isAnswered && isThisCorrect && (
                <CheckCircle2 size={19} color="#047857" />
              )}
              {isAnswered && isThisSelected && !isThisCorrect && (
                <XCircle size={19} color="#dc2626" />
              )}
            </TouchableOpacity>
          );
        })}
      </View>

      {showExplanation && (
        <View className="mt-4 pt-4 border-t border-border">
          <View className={`p-3 rounded-xl mb-3 flex-row items-center gap-2 ${isCorrect ? 'bg-success/10 border border-success/25' : 'bg-destructive/10 border border-destructive/25'}`}>
            {isCorrect ? (
              <CheckCircle2 size={18} color="#047857" />
            ) : (
              <XCircle size={18} color="#dc2626" />
            )}
            <Text className={`font-bold text-sm ${isCorrect ? 'text-success' : 'text-destructive'}`}>
              {isCorrect ? 'Chính xác! +10 XP' : `Chưa đúng — Đáp án đúng là ${question.correctAnswer}`}
            </Text>
          </View>

          {question.recognition && (
            <View className="bg-primary/5 p-3 rounded-xl border border-primary/20 mb-2.5">
              <View className="flex-row items-center gap-1.5 mb-1">
                <Lightbulb size={15} color="#0b5cc4" />
                <Text className="text-xs font-bold text-primary">Dấu hiệu nhận biết</Text>
              </View>
              <MathRenderer content={question.recognition} className="text-xs text-foreground leading-relaxed" />
            </View>
          )}

          <View className="bg-background p-3.5 rounded-xl border border-border">
            <Text className="text-xs font-bold text-muted-foreground mb-1">Lời giải chi tiết:</Text>
            <MathRenderer content={question.explanation} className="text-xs text-foreground leading-relaxed" />
          </View>

          <View className="mt-4 flex-row items-center gap-2">
            <TouchableOpacity
              onPress={handleOpenAiTutor}
              activeOpacity={0.8}
              className="flex-1 bg-primary/10 border border-primary/25 p-3 rounded-xl flex-row items-center justify-center gap-1.5"
            >
              <Bot size={15} color="#0b5cc4" />
              <Text className="text-primary font-semibold text-xs">Hỏi Thầy EZ</Text>
            </TouchableOpacity>

            {onNext && (
              <TouchableOpacity
                onPress={onNext}
                disabled={!isSaved}
                activeOpacity={0.85}
                className="flex-1 bg-primary p-3 rounded-xl flex-row items-center justify-center"
              >
                <Text className="text-primary-foreground font-semibold text-xs">
                  {isLast ? 'Hoàn thành' : 'Câu tiếp theo →'}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      )}
    </View>
  );
};
