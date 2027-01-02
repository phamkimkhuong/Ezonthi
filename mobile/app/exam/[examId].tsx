import { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Alert,
  Modal,
  AppState
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  Clock,
  ChevronLeft,
  ChevronRight,
  Send,
  CheckCircle2,
  XCircle,
  Award,
  RotateCcw,
  Home,
  Bot,
  Grid
} from 'lucide-react-native';
import { getExamById, evaluateExam, Exam, ExamResult } from '../../services/examService';
import { DataService } from '../../services/dataService';
import { MathRenderer } from '../../components/MathRenderer';
import { useUserStore } from '../../stores';
import { formatSecondsToTimer } from '../../utils';
import { HapticService } from '../../services/hapticService';
import { newLocalId, remainingExamSeconds, type ExamDraft } from '../../services/accountLearningState';

export default function ExamDetailScreen() {
  const router = useRouter();
  const { examId } = useLocalSearchParams<{ examId: string }>();
  const { activeScope, isHydrated, hapticEnabled, saveExamDraft, submitExamDraft } = useUserStore();

  const [exam, setExam] = useState<Exam | null>(null);
  const [currentIndex, setIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [result, setResult] = useState<ExamResult | null>(null);
  const [showPalette, setShowPalette] = useState<boolean>(false);
  const draftRef = useRef<ExamDraft | null>(null);
  const scopeRef = useRef(activeScope);
  const submissionLock = useRef(false);
  const submitRef = useRef<(force?: boolean) => void>(() => {});

  const persistDraft = (draft: ExamDraft) => {
    draftRef.current = draft;
    void saveExamDraft(scopeRef.current, draft).catch(() => {
      // Store exposes disk errors globally; no silent success claim.
    });
  };

  useEffect(() => {
    if (!isHydrated || !examId) return;
    scopeRef.current = activeScope;
    submissionLock.current = false;
    const existing = useUserStore.getState().accounts[activeScope]?.examDrafts[examId];
    const foundExam = getExamById(examId);
    if (!foundExam) { setExam(null); draftRef.current = null; return; }
    const now = Date.now();
    const draft: ExamDraft = existing || {
      sessionId: newLocalId(), exam: foundExam, startedAt: now,
      deadlineAt: now + foundExam.durationMinutes * 60_000, answers: {}, currentIndex: 0,
    };
    draftRef.current = draft;
    setExam(draft.exam);
    setAnswers(draft.answers);
    setIndex(draft.currentIndex);
    setTimeLeft(remainingExamSeconds(draft));
    setIsSubmitted(!!draft.submittedAt);
    setResult(draft.result || null);
    setShowPalette(false);
    if (!existing) persistDraft(draft);
  }, [examId, activeScope, isHydrated]);

  useEffect(() => {
    if (!exam || isSubmitted) return;
    const tick = () => {
      const draft = draftRef.current;
      if (!draft || draft.submittedAt || useUserStore.getState().activeScope !== scopeRef.current) return;
      const seconds = remainingExamSeconds(draft);
      setTimeLeft(seconds);
      if (seconds === 0) submitRef.current(true);
    };
    tick();
    const timer = setInterval(tick, 1000);
    const foreground = AppState.addEventListener('change', state => { if (state === 'active') tick(); });
    return () => { clearInterval(timer); foreground.remove(); };
  }, [exam, isSubmitted, activeScope]);

  const formatTime = formatSecondsToTimer;

  const setCurrentIndex = (value: number | ((previous: number) => number)) => {
    const draft = draftRef.current;
    if (!draft || useUserStore.getState().activeScope !== scopeRef.current) return;
    const next = typeof value === 'function' ? value(draft.currentIndex) : value;
    setIndex(next);
    persistDraft({ ...draft, currentIndex: next });
  };

  const handleSelectAnswer = (letter: string) => {
    const draft = draftRef.current;
    if (!draft || draft.submittedAt || submissionLock.current || !exam ||
        useUserStore.getState().activeScope !== scopeRef.current) return;
    if (remainingExamSeconds(draft) === 0) { submitRef.current(true); return; }
    const q = draft.exam.questions[draft.currentIndex];
    if (!q) return;
    if (hapticEnabled) HapticService.selection();
    const updated = { ...draft, answers: { ...draft.answers, [q.id]: letter } };
    setAnswers(updated.answers);
    persistDraft(updated);
  };

  const processSubmission = async () => {
    const draft = draftRef.current;
    const scope = scopeRef.current;
    if (!draft || isSubmitted || submissionLock.current || useUserStore.getState().activeScope !== scope) return;
    submissionLock.current = true;
    const now = Date.now();
    const timeSpent = Math.min(draft.exam.durationMinutes * 60, Math.max(0, Math.floor((now - draft.startedAt) / 1000)));
    const submitted: ExamDraft = draft.submittedAt ? draft : {
      ...draft, submittedAt: now, result: evaluateExam(draft.exam, draft.answers, timeSpent),
    };
    draftRef.current = submitted;
    try {
      // Result and all question attempts enter one durable account snapshot.
      await submitExamDraft(scope, submitted);
      if (useUserStore.getState().activeScope !== scope || draftRef.current?.sessionId !== submitted.sessionId) return;
      setResult(submitted.result!);
      setIsSubmitted(true);
      if (hapticEnabled) HapticService.success();
    } catch {
      Alert.alert('Chưa lưu được bài thi', 'Bài vẫn được giữ trong bộ nhớ. Giữ ứng dụng mở và bấm nộp lại để thử lưu, hoặc dùng nút Thử lưu ở thông báo.');
    } finally { submissionLock.current = false; }
  };

  const handleSubmitExam = (force = false) => {
    const draft = draftRef.current;
    if (!draft || isSubmitted || submissionLock.current) return;
    const unansweredCount = draft.exam.questions.filter(q => !draft.answers[q.id]).length;
    if (!force && unansweredCount > 0 && !draft.submittedAt) {
      Alert.alert('Xác nhận nộp bài', `Em vẫn còn ${unansweredCount} câu chưa chọn đáp án. Em có chắc chắn muốn nộp bài không?`, [
        { text: 'Làm tiếp', style: 'cancel' },
        { text: 'Nộp bài ngay', style: 'destructive', onPress: () => { void processSubmission(); } },
      ]);
      return;
    }
    void processSubmission();
  };
  submitRef.current = handleSubmitExam;

  const handleExit = () => {
    if (useUserStore.getState().storageError) {
      Alert.alert('Bản nháp chưa lưu', 'Vui lòng thử lưu trước khi rời bài thi.');
      return;
    }
    if (!isSubmitted) {
      Alert.alert('Rời phòng thi?', 'Bản nháp được giữ trên thiết bị cho tài khoản này. Đồng hồ vẫn chạy khi rời phòng hoặc tắt ứng dụng.', [
        { text: 'Làm tiếp', style: 'cancel' },
        { text: 'Rời phòng', onPress: () => router.back() },
      ]);
    } else router.back();
  };

  const handleRestart = () => {
    if (!exam || submissionLock.current) return;
    const now = Date.now();
    const draft: ExamDraft = { sessionId: newLocalId(), exam,
      startedAt: now, deadlineAt: now + exam.durationMinutes * 60_000,
      answers: {}, currentIndex: 0,
    };
    persistDraft(draft);
    setAnswers({}); setIndex(0); setTimeLeft(remainingExamSeconds(draft));
    setIsSubmitted(false); setResult(null);
  };

  if (!exam) {
    return (
      <SafeAreaView className="flex-1 bg-card items-center justify-center">
        <Text className="text-foreground text-base">Đề thi chưa có nội dung phù hợp hoặc không tồn tại.</Text>
        <TouchableOpacity
          onPress={() => router.back()}
          className="mt-4 bg-primary px-5 py-2.5 rounded-xl"
        >
          <Text className="text-white font-bold">Quay lại</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const currentQ = exam.questions[currentIndex];
  const isTimeCritical = timeLeft < 300; // Còn dưới 5 phút

  return (
    <SafeAreaView className="flex-1 bg-background">
      <StatusBar barStyle="dark-content" />

      {/* Top Header */}
      <View className="bg-card border-b border-border px-4 py-3 flex-row items-center justify-between">
        <TouchableOpacity
          onPress={handleExit}
          className="w-9 h-9 rounded-full bg-muted items-center justify-center"
        >
          <ChevronLeft size={20} color="#CBD5E1" />
        </TouchableOpacity>

        <View className="items-center flex-1 mx-2">
          <Text className="text-foreground font-bold text-sm" numberOfLines={1}>
            {exam.title}
          </Text>
          <Text className="text-muted-foreground text-xs">
            {isSubmitted ? 'Đã hoàn thành' : `Câu ${currentIndex + 1} / ${exam.questions.length}`}
          </Text>
        </View>

        {!isSubmitted ? (
          <View className="flex-row items-center space-x-2 gap-2">
            {/* Timer Badge */}
            <View
              className={`px-3 py-1.5 rounded-xl flex-row items-center space-x-1 gap-1 border ${isTimeCritical
                  ? 'bg-destructive/10 border-destructive/30'
                  : 'bg-warning/10 border-warning/30'
                }`}
            >
              <Clock size={14} color={isTimeCritical ? '#F43F5E' : '#F59E0B'} />
              <Text
                className={`font-mono text-xs font-bold ${isTimeCritical ? 'text-destructive' : 'text-warning'
                  }`}
              >
                {formatTime(timeLeft)}
              </Text>
            </View>

            {/* Question Palette Trigger */}
            <TouchableOpacity
              onPress={() => setShowPalette(true)}
              className="w-9 h-9 rounded-xl bg-muted border border-border items-center justify-center"
            >
              <Grid size={16} color="#526277" />
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity
            onPress={() => router.back()}
            className="w-9 h-9 rounded-full bg-muted items-center justify-center"
          >
            <Home size={18} color="#CBD5E1" />
          </TouchableOpacity>
        )}
      </View>

      {/* RESULT SCREEN VIEW */}
      {isSubmitted && result ? (
        <ScrollView className="flex-1 px-4 py-6" showsVerticalScrollIndicator={false}>
          {/* Score Hero Card */}
          <View className="bg-card  to-slate-900 p-6 rounded-3xl border border-primary/30 items-center shadow-xl mb-6">
            <View className="w-20 h-20 rounded-full bg-primary/10 items-center justify-center mb-3 border border-primary/30">
              <Award size={40} color="#0b5cc4" />
            </View>
            <Text className="text-muted-foreground text-xs uppercase tracking-wider font-semibold">
              KẾT QUẢ THI THỬ VÀO 10
            </Text>
            <View className="flex-row items-baseline my-2">
              <Text className="text-5xl font-bold text-foreground">{result.score10.toFixed(1)}</Text>
              <Text className="text-xl font-bold text-muted-foreground"> / 10</Text>
            </View>
            <View className="bg-primary/10 px-3.5 py-1 rounded-full border border-primary/30 mb-3">
              <Text className="text-xs font-bold text-primary">Xếp loại: {result.classification}</Text>
            </View>
            <Text className="text-center text-xs text-muted-foreground leading-relaxed px-2">
              {result.feedback}
            </Text>
          </View>

          {/* Detailed Statistics Grid */}
          <View className="flex-row gap-3 mb-6">
            <View className="flex-1 bg-card p-3.5 rounded-2xl border border-border items-center">
              <Text className="text-success text-lg font-bold">{result.correctCount}</Text>
              <Text className="text-[11px] text-muted-foreground">Câu đúng</Text>
            </View>
            <View className="flex-1 bg-card p-3.5 rounded-2xl border border-border items-center">
              <Text className="text-destructive text-lg font-bold">{result.wrongCount}</Text>
              <Text className="text-[11px] text-muted-foreground">Câu sai</Text>
            </View>
            <View className="flex-1 bg-card p-3.5 rounded-2xl border border-border items-center">
              <Text className="text-warning text-lg font-bold">{result.unansweredCount}</Text>
              <Text className="text-[11px] text-muted-foreground">Bỏ qua</Text>
            </View>
            <View className="flex-1 bg-card p-3.5 rounded-2xl border border-border items-center">
              <Text className="text-primary text-lg font-bold font-mono">
                {formatTime(result.timeSpentSeconds)}
              </Text>
              <Text className="text-[11px] text-muted-foreground">Thời gian</Text>
            </View>
          </View>

          {/* Action Buttons */}
          <View className="flex-row gap-3 mb-8">
            <TouchableOpacity
              onPress={handleRestart}
              activeOpacity={0.8}
              className="flex-1 bg-muted border border-border p-3.5 rounded-2xl flex-row items-center justify-center space-x-2 gap-2"
            >
              <RotateCcw size={16} color="#CBD5E1" />
              <Text className="text-foreground font-bold text-xs">Làm lại đề này</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => router.back()}
              activeOpacity={0.8}
              className="flex-1 bg-primary p-3.5 rounded-2xl flex-row items-center justify-center space-x-2 gap-2 shadow-lg "
            >
              <Home size={16} color="#FFFFFF" />
              <Text className="text-foreground font-bold text-xs">Về Trang chủ</Text>
            </TouchableOpacity>
          </View>

          {/* Detailed Question Review List */}
          <Text className="text-sm font-bold text-foreground mb-3">CHI TIẾT BÀI THI & ĐÁP ÁN</Text>
          {exam.questions.map((q, idx) => {
            const userChoice = answers[q.id];
            const isRight = userChoice === q.correctAnswer;
            const topicTitle = DataService.getTopic(q.topicId)?.title || exam.subjectName;
            const scope = DataService.getTopicScope(q.topicId);
            const subjectTitle = (scope && DataService.getSubject(q.subjectId, scope.gradeId)?.name) || exam.subjectName;

            return (
              <View
                key={q.id}
                className="bg-card rounded-2xl p-4 border border-border mb-4"
              >
                <View className="flex-row items-center justify-between mb-2">
                  <View className="flex-row items-center space-x-2 gap-2">
                    <View className="w-6 h-6 rounded-full bg-muted items-center justify-center">
                      <Text className="text-xs font-bold text-muted-foreground">{idx + 1}</Text>
                    </View>
                    <Text className="text-xs font-bold text-muted-foreground">
                      {topicTitle}
                    </Text>
                  </View>
                  <View className="flex-row items-center space-x-1 gap-1">
                    {isRight ? (
                      <View className="flex-row items-center bg-success/10 px-2 py-0.5 rounded-full border border-success/30">
                        <CheckCircle2 size={12} color="#10B981" />
                        <Text className="text-[10px] text-success font-bold ml-1">Đúng</Text>
                      </View>
                    ) : (
                      <View className="flex-row items-center bg-destructive/10 px-2 py-0.5 rounded-full border border-destructive/30">
                        <XCircle size={12} color="#F43F5E" />
                        <Text className="text-[10px] text-destructive font-bold ml-1">
                          {userChoice ? `Chọn ${userChoice}` : 'Chưa làm'}
                        </Text>
                      </View>
                    )}
                  </View>
                </View>

                <MathRenderer content={q.content} className="text-sm text-foreground mb-3" />

                {/* Option indicators */}
                <View className="space-y-1.5 gap-1.5 mb-3">
                  {q.options.map((opt) => {
                    const letter = opt.charAt(0).toUpperCase();
                    const isTargetCorrect = letter === q.correctAnswer;
                    const isUserChosen = letter === userChoice;

                    let rowStyle = 'bg-muted border-border';
                    let textClass = 'text-muted-foreground';

                    if (isTargetCorrect) {
                      rowStyle = 'bg-success/10 border-success/30';
                      textClass = 'text-success font-bold';
                    } else if (isUserChosen && !isTargetCorrect) {
                      rowStyle = 'bg-destructive/10 border-destructive/30';
                      textClass = 'text-destructive';
                    }

                    return (
                      <View
                        key={letter}
                        className={`p-2 rounded-xl border flex-row items-center ${rowStyle}`}
                      >
                        <Text className={`text-xs mr-2 font-bold ${textClass}`}>{letter}.</Text>
                        <View className="flex-1">
                          <MathRenderer
                            content={opt.replace(/^[A-D]\.\s*/, '')}
                            className={`text-xs ${textClass}`}
                          />
                        </View>
                      </View>
                    );
                  })}
                </View>

                {/* Explanation */}
                <View className="bg-background p-3 rounded-xl border border-border">
                  <Text className="text-[11px] font-bold text-muted-foreground mb-1">Lời giải:</Text>
                  <MathRenderer content={q.explanation} className="text-xs text-muted-foreground leading-relaxed" />
                </View>

                {/* AI Assistant helper */}
                <TouchableOpacity
                  onPress={() =>
                    router.push({
                      pathname: '/ai-chat',
                      params: {
                        questionId: q.id,
                        questionText: q.content,
                        options: JSON.stringify(q.options),
                        explanation: q.explanation,
                        subjectId: q.subjectId,
                        subjectName: subjectTitle,
                        topicName: topicTitle,
                        topicId: q.topicId,
                        gradeId: exam.gradeId || scope?.gradeId,
                      }
                    })
                  }
                  className="mt-2.5 flex-row items-center justify-center p-2 rounded-xl bg-primary/10 border border-primary/30"
                >
                  <Bot size={14} color="#0b5cc4" />
                  <Text className="text-xs font-bold text-primary ml-1.5">
                    Hỏi Thầy EZ phương pháp câu này
                  </Text>
                </TouchableOpacity>
              </View>
            );
          })}
        </ScrollView>
      ) : (
        /* LIVE EXAM VIEW */
        <View className="flex-1">
          {/* Question Number Tabs */}
          <View className="py-2.5 px-3 bg-card border-b border-border">
            <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row">
              {exam.questions.map((q, idx) => {
                const isSelected = currentIndex === idx;
                const hasAnswer = !!answers[q.id];

                let tabBg = 'bg-muted border-border';
                let textColor = 'text-muted-foreground';

                if (isSelected) {
                  tabBg = 'bg-primary border-primary/30';
                  textColor = 'text-white font-bold';
                } else if (hasAnswer) {
                  tabBg = 'bg-success/10 border-success/30';
                  textColor = 'text-success font-bold';
                }

                return (
                  <TouchableOpacity
                    key={q.id}
                    onPress={() => setCurrentIndex(idx)}
                    className={`w-9 h-9 rounded-xl items-center justify-center mr-2 border ${tabBg}`}
                  >
                    <Text className={`text-xs ${textColor}`}>{idx + 1}</Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>

          {/* Main Question Card Area */}
          <ScrollView className="flex-1 px-4 py-4" showsVerticalScrollIndicator={false}>
            {currentQ && (
              <View className="bg-card rounded-3xl p-5 border border-border shadow-xl mb-4">
                {/* Topic & Tag */}
                <View className="flex-row items-center justify-between mb-3 pb-3 border-b border-border">
                  <View className="bg-primary/10 px-2.5 py-1 rounded-full border border-primary/30">
                    <Text className="text-[11px] font-bold text-primary">
                      Câu {currentIndex + 1}
                    </Text>
                  </View>
                  <Text className="text-xs text-muted-foreground">
                    {DataService.getTopic(currentQ.topicId)?.title || exam.subjectName}
                  </Text>
                </View>

                {/* Question Body */}
                <View className="mb-5">
                  <MathRenderer
                    content={currentQ.content}
                    className="text-base text-foreground font-medium leading-relaxed"
                  />
                </View>

                {/* Option Choices */}
                <View className="space-y-3 gap-3">
                  {currentQ.options.map((option) => {
                    const letter = option.charAt(0).toUpperCase();
                    const isChosen = answers[currentQ.id] === letter;

                    const cardBorder = isChosen
                      ? 'border-primary/30 bg-primary/10'
                      : 'border-border bg-card';
                    const badgeBg = isChosen
                      ? 'bg-primary border-primary/30'
                      : 'bg-muted border-border';

                    return (
                      <TouchableOpacity
                        key={letter}
                        onPress={() => handleSelectAnswer(letter)}
                        activeOpacity={0.7}
                        className={`flex-row items-center p-3.5 rounded-2xl border ${cardBorder}`}
                      >
                        <View
                          className={`w-8 h-8 rounded-xl items-center justify-center border font-bold text-sm mr-3 ${badgeBg}`}
                        >
                          <Text
                            className={`font-bold text-sm ${isChosen ? 'text-foreground' : 'text-muted-foreground'
                              }`}
                          >
                            {letter}
                          </Text>
                        </View>
                        <View className="flex-1">
                          <MathRenderer
                            content={option.replace(/^[A-D]\.\s*/, '')}
                            className={`text-sm ${isChosen ? 'text-primary font-semibold' : 'text-foreground'}`}
                          />
                        </View>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            )}
          </ScrollView>

          {/* Bottom Bar: Prev / Next / Submit */}
          <View className="bg-card border-t border-border px-4 py-3 flex-row items-center justify-between">
            <TouchableOpacity
              onPress={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
              disabled={currentIndex === 0}
              className={`p-3 rounded-xl flex-row items-center ${currentIndex === 0 ? 'opacity-30' : 'bg-muted'
                }`}
            >
              <ChevronLeft size={18} color="#CBD5E1" />
              <Text className="text-foreground text-xs font-bold ml-1">Câu trước</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => handleSubmitExam()}
              className="bg-success active:bg-emerald-500 px-5 py-3 rounded-xl flex-row items-center shadow-md shadow-emerald-600/30"
            >
              <Send size={16} color="#FFFFFF" />
              <Text className="text-foreground text-xs font-bold ml-1.5">Nộp bài thi</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setCurrentIndex((prev) => Math.min(exam.questions.length - 1, prev + 1))}
              disabled={currentIndex === exam.questions.length - 1}
              className={`p-3 rounded-xl flex-row items-center ${currentIndex === exam.questions.length - 1 ? 'opacity-30' : 'bg-muted'
                }`}
            >
              <Text className="text-foreground text-xs font-bold mr-1">Câu sau</Text>
              <ChevronRight size={18} color="#CBD5E1" />
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* QUESTION PALETTE MODAL */}
      <Modal visible={showPalette} transparent animationType="slide">
        <View className="flex-1 bg-black/70 justify-end">
          <View className="bg-card rounded-t-3xl p-5 max-h-[70%] border-t border-border">
            <View className="flex-row items-center justify-between mb-4">
              <Text className="text-base font-bold text-foreground">Danh sách câu hỏi</Text>
              <TouchableOpacity onPress={() => setShowPalette(false)}>
                <Text className="text-sm font-bold text-primary">Đóng</Text>
              </TouchableOpacity>
            </View>

            <View className="flex-row flex-wrap gap-2.5 mb-6">
              {exam.questions.map((q, idx) => {
                const isSelected = currentIndex === idx;
                const hasAnswer = !!answers[q.id];

                let itemBg = 'bg-muted border-border';
                let textColor = 'text-muted-foreground';

                if (isSelected) {
                  itemBg = 'bg-primary border-primary/30';
                  textColor = 'text-white font-bold';
                } else if (hasAnswer) {
                  itemBg = 'bg-success/10 border-success/30';
                  textColor = 'text-success font-bold';
                }

                return (
                  <TouchableOpacity
                    key={q.id}
                    onPress={() => {
                      setCurrentIndex(idx);
                      setShowPalette(false);
                    }}
                    className={`w-11 h-11 rounded-2xl items-center justify-center border ${itemBg}`}
                  >
                    <Text className={`text-sm ${textColor}`}>{idx + 1}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <View className="flex-row justify-around py-3 border-t border-border">
              <View className="flex-row items-center">
                <View className="w-3.5 h-3.5 rounded-full bg-emerald-500 mr-2" />
                <Text className="text-xs text-muted-foreground">Đã làm ({Object.keys(answers).length})</Text>
              </View>
              <View className="flex-row items-center">
                <View className="w-3.5 h-3.5 rounded-full bg-muted mr-2" />
                <Text className="text-xs text-muted-foreground">
                  Chưa làm ({exam.questions.length - Object.keys(answers).length})
                </Text>
              </View>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
