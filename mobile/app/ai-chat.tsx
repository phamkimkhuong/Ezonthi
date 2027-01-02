import { useState, useRef, useEffect, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  Bot,
  User,
  Send,
  ArrowLeft,
  Trash2,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  RefreshCw,
  LogIn,
  WifiOff,
  BookOpen,
} from 'lucide-react-native';
import {
  askAiTutor,
  generateLocalHint,
  ChatMessage,
  QuestionContext,
  normalizeSubjectCode,
  stripOptionPrefix,
} from '../services/aiTutorService';
import { SUBJECT_SUGGESTIONS_MAP, GRADE_LABEL_MAP } from '../services/aiTutorPrompts';
import { DataService } from '../services/dataService';
import { useUserStore } from '../stores';
import { useNetworkStatus } from '../hooks';
import { auth } from '../services/firebase';
import MathRenderer from '../components/MathRenderer';

export default function AiChatScreen() {
  const router = useRouter();
  const { selectedGrade, user } = useUserStore();
  const { isConnected, isInternetReachable } = useNetworkStatus();
  const isOffline = isConnected === false || isInternetReachable === false;
  const isSignedIn = Boolean(user?.uid && !user.isAnonymous && auth.currentUser?.uid === user.uid);

  const params = useLocalSearchParams<{
    questionId?: string;
    questionText?: string;
    options?: string;
    correctAnswer?: string;
    explanation?: string;
    subjectId?: string;
    subjectName?: string;
    topicName?: string;
    topicId?: string;
    gradeId?: string;
  }>();

  const resolvedGradeId = useMemo(() => {
    if (params.gradeId && GRADE_LABEL_MAP[params.gradeId]) return params.gradeId;
    if (params.topicId) {
      const scope = DataService.getTopicScope(params.topicId);
      if (scope?.gradeId) return scope.gradeId;
    }
    if (params.questionId) {
      const localQ = DataService.getAllQuestions().find((q) => q.id === params.questionId);
      if (localQ) {
        const scope = DataService.getTopicScope(localQ.topicId);
        if (scope?.gradeId) return scope.gradeId;
      }
    }
    return selectedGrade || 'grade9';
  }, [params.gradeId, params.topicId, params.questionId, selectedGrade]);

  const [context, setContext] = useState<QuestionContext>({});
  const [showContext, setShowContext] = useState<boolean>(true);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [quotaRemaining, setQuotaRemaining] = useState<number | null>(null);
  const flatListRef = useRef<FlatList<ChatMessage>>(null);
  const requestGenRef = useRef(0);

  useEffect(() => {
    requestGenRef.current += 1;
    setIsLoading(false);

    let parsedOptions: string[] | undefined;
    if (params.options) {
      try {
        const parsed = JSON.parse(params.options);
        parsedOptions = Array.isArray(parsed) ? parsed : undefined;
      } catch {
        parsedOptions = undefined;
      }
    }

    const questionContext: QuestionContext = {
      questionId: params.questionId,
      questionText: params.questionText,
      options: parsedOptions,
      correctAnswer: params.correctAnswer,
      explanation: params.explanation,
      subjectId: params.subjectId,
      subjectName: params.subjectName,
      topicName: params.topicName,
      gradeId: resolvedGradeId,
    };

    setContext(questionContext);

    const gradeLabel = GRADE_LABEL_MAP[resolvedGradeId] || 'phổ thông';
    const initialGreeting = questionContext.questionText
      ? `Chào em! Thầy EZ đã nhận câu hỏi môn **${questionContext.subjectName || 'Học tập'}** (${gradeLabel}${questionContext.topicName ? ` · ${questionContext.topicName}` : ''}).\n\nEm đang vướng ở bước nào? Chọn gợi ý nhanh hoặc nhắn câu hỏi cho thầy nhé.`
      : `Chào em! Thầy EZ hỗ trợ chương trình **${gradeLabel}**. Em cần giải đáp bài tập hay phương pháp nào?`;

    setMessages([
      {
        id: 'msg-0',
        sender: 'tutor',
        text: initialGreeting,
        timestamp: Date.now(),
        source: 'ai',
      },
    ]);
  }, [
    params.questionId,
    params.questionText,
    params.options,
    params.correctAnswer,
    params.explanation,
    params.subjectId,
    params.subjectName,
    params.topicName,
    resolvedGradeId,
  ]);

  const handleSend = async (customPrompt?: string) => {
    const textToSend = (customPrompt || inputText).trim();
    if (!textToSend || isLoading) return;

    const currentGen = ++requestGenRef.current;
    const historySnapshot = messages;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: Date.now(),
    };

    const nextMessages = [...historySnapshot, userMessage];
    setMessages(nextMessages);
    setInputText('');
    setIsLoading(true);

    setTimeout(() => {
      flatListRef.current?.scrollToEnd({ animated: true });
    }, 100);

    try {
      const response = await askAiTutor(textToSend, context, historySnapshot, resolvedGradeId);
      if (currentGen !== requestGenRef.current) return;

      if (typeof response.quotaRemaining === 'number') {
        setQuotaRemaining(response.quotaRemaining);
      }

      const tutorMessage: ChatMessage = response.ok
        ? {
            id: `tutor-${Date.now()}`,
            sender: 'tutor',
            text: response.text,
            timestamp: Date.now(),
            source: 'ai',
          }
        : {
            id: `err-${Date.now()}`,
            sender: 'tutor',
            text: response.text,
            timestamp: Date.now(),
            source: 'error',
            errorCode: response.errorCode,
            retryPrompt: textToSend,
          };

      setMessages((prev) => [...prev, tutorMessage]);
    } catch {
      if (currentGen !== requestGenRef.current) return;
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: 'tutor',
          text: 'Không kết nối được máy chủ AI. Kiểm tra mạng và thử lại.',
          timestamp: Date.now(),
          source: 'error',
          errorCode: 'network',
          retryPrompt: textToSend,
        },
      ]);
    } finally {
      if (currentGen === requestGenRef.current) {
        setIsLoading(false);
        setTimeout(() => {
          flatListRef.current?.scrollToEnd({ animated: true });
        }, 100);
      }
    }
  };

  const handleShowLocalHint = (promptForHint: string) => {
    const subjectCode = normalizeSubjectCode(context.subjectId);
    const hintText = generateLocalHint(promptForHint, context, subjectCode);
    setMessages((prev) => [
      ...prev,
      {
        id: `hint-${Date.now()}`,
        sender: 'tutor',
        text: hintText,
        timestamp: Date.now(),
        source: 'local_hint',
      },
    ]);
    setTimeout(() => {
      flatListRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  const handleClearChat = () => {
    requestGenRef.current += 1;
    setIsLoading(false);
    setMessages([
      {
        id: `msg-${Date.now()}`,
        sender: 'tutor',
        text: 'Đã làm mới cuộc trò chuyện. Em đặt câu hỏi mới nhé.',
        timestamp: Date.now(),
        source: 'ai',
      },
    ]);
  };

  const subjectCode = normalizeSubjectCode(context.subjectId);
  const subjectSuggestions = SUBJECT_SUGGESTIONS_MAP[subjectCode] || SUBJECT_SUGGESTIONS_MAP.math;

  const quickPrompts = context.questionText
    ? [
        { label: 'Gợi ý bước 1', prompt: 'Thầy gợi ý cho em bước đầu tiên để tiếp cận bài này với ạ.' },
        { label: 'Vì sao dễ sai?', prompt: 'Thầy giải thích giúp em vì sao câu này học sinh hay nhầm lẫn?' },
        { label: 'Nhắc lại lý thuyết', prompt: 'Thầy tóm tắt giúp em công thức và lý thuyết trọng tâm của câu này.' },
        { label: 'Ví dụ tương tự', prompt: 'Thầy cho em một ví dụ tương tự đơn giản hơn để em dễ hình dung nhé.' },
      ]
    : subjectSuggestions.map((s) => ({
        label: s.length > 28 ? `${s.substring(0, 28)}...` : s,
        prompt: s,
      }));

  const statusMeta = !isSignedIn
    ? { label: 'Cần đăng nhập', bg: 'bg-accent', text: 'text-accent-foreground' }
    : isOffline
    ? { label: 'Ngoại tuyến', bg: 'bg-destructive/10', text: 'text-destructive' }
    : { label: 'Sẵn sàng', bg: 'bg-success/10', text: 'text-success' };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View className="bg-card px-4 py-3 border-b border-border flex-row items-center justify-between">
        <View className="flex-row items-center flex-1 mr-2">
          <TouchableOpacity
            onPress={() => router.back()}
            accessibilityLabel="Quay lại"
            className="w-10 h-10 rounded-full bg-muted items-center justify-center mr-3"
          >
            <ArrowLeft size={20} color="#334155" />
          </TouchableOpacity>
          <View className="w-10 h-10 rounded-full bg-primary/10 items-center justify-center mr-2 border border-primary/20">
            <Bot size={22} color="#0b5cc4" />
          </View>
          <View className="flex-1">
            <View className="flex-row items-center flex-wrap gap-1.5">
              <Text className="text-base font-bold text-foreground">Thầy EZ</Text>
              <View className={`${statusMeta.bg} px-2 py-0.5 rounded-full`}>
                <Text className={`text-[10px] font-bold ${statusMeta.text}`}>{statusMeta.label}</Text>
              </View>
            </View>
            <Text className="text-xs text-muted-foreground" numberOfLines={1}>
              {GRADE_LABEL_MAP[resolvedGradeId] || resolvedGradeId}
              {quotaRemaining !== null ? ` · Còn ${quotaRemaining} lượt hôm nay` : ''}
            </Text>
          </View>
        </View>

        <TouchableOpacity
          onPress={handleClearChat}
          accessibilityLabel="Xóa lịch sử trò chuyện"
          className="w-10 h-10 rounded-full bg-slate-100 items-center justify-center"
        >
          <Trash2 size={16} color="#64748B" />
        </TouchableOpacity>
      </View>

      {/* Sign-in / Offline Banner */}
      {!isSignedIn ? (
        <View className="bg-amber-50 border-b border-amber-200 px-4 py-2.5 flex-row items-center justify-between gap-2">
          <View className="flex-row items-center flex-1 gap-2">
            <LogIn size={16} color="#b45309" />
            <Text className="text-xs text-amber-900 flex-1">
              Đăng nhập để hỏi Gia sư AI và theo dõi hạn mức lượt hỏi.
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => router.push('/auth')}
            className="bg-amber-600 px-3 py-1.5 rounded-lg"
          >
            <Text className="text-xs font-bold text-white">Đăng nhập</Text>
          </TouchableOpacity>
        </View>
      ) : isOffline ? (
        <View className="bg-rose-50 border-b border-rose-200 px-4 py-2 flex-row items-center gap-2">
          <WifiOff size={15} color="#be123c" />
          <Text className="text-xs text-rose-800 flex-1">
            Đang ngoại tuyến. Bạn vẫn có thể bấm xem gợi ý có sẵn trên máy.
          </Text>
        </View>
      ) : null}

      {/* Context Drawer */}
      {context.questionText && (
        <View className="bg-primary/5 border-b border-border px-4 py-2.5">
          <TouchableOpacity
            onPress={() => setShowContext(!showContext)}
            className="flex-row items-center justify-between"
          >
            <View className="flex-row items-center flex-1 pr-2">
              <HelpCircle size={15} color="#0b5cc4" className="mr-1.5" />
              <Text className="text-xs font-bold text-primary" numberOfLines={1}>
                Đang hỏi về: {context.topicName || context.subjectName || 'Câu hỏi bài tập'}
              </Text>
            </View>
            {showContext ? <ChevronUp size={16} color="#0b5cc4" /> : <ChevronDown size={16} color="#0b5cc4" />}
          </TouchableOpacity>

          {showContext && (
            <View className="mt-2 bg-card p-2.5 rounded-xl border border-border">
              <MathRenderer
                content={context.questionText}
                variant="light"
                className="text-xs text-foreground leading-relaxed font-medium"
              />
              {context.options && context.options.length > 0 && (
                <View className="mt-2 pt-2 border-t border-border flex-row flex-wrap gap-1">
                  {context.options.map((opt, idx) => (
                    <View key={idx} className="bg-background px-2 py-1 rounded border border-border mr-1 mb-1">
                      <Text className="text-[11px] text-muted-foreground">
                        <Text className="font-bold text-primary">{String.fromCharCode(65 + idx)}. </Text>
                        {stripOptionPrefix(opt)}
                      </Text>
                    </View>
                  ))}
                </View>
              )}
            </View>
          )}
        </View>
      )}

      {/* Chat Messages */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
        className="flex-1"
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 16, paddingBottom: 24 }}
          renderItem={({ item }) => {
            const isUser = item.sender === 'user';
            const isError = item.source === 'error';
            const isLocalHint = item.source === 'local_hint';

            return (
              <View className={`flex-row mb-4 ${isUser ? 'justify-end' : 'justify-start'}`}>
                {!isUser && (
                  <View
                    className={`w-8 h-8 rounded-full items-center justify-center mr-2 self-start mt-0.5 ${
                      isError ? 'bg-destructive' : isLocalHint ? 'bg-warning' : 'bg-primary'
                    }`}
                  >
                    {isError ? (
                      <AlertCircle size={16} color="#FFFFFF" />
                    ) : isLocalHint ? (
                      <BookOpen size={15} color="#FFFFFF" />
                    ) : (
                      <Bot size={16} color="#FFFFFF" />
                    )}
                  </View>
                )}
                <View
                  className={`max-w-[82%] px-4 py-3 rounded-2xl ${
                    isUser
                      ? 'bg-primary rounded-tr-none'
                      : isError
                      ? 'bg-destructive/10 rounded-tl-none border border-destructive/25'
                      : isLocalHint
                      ? 'bg-accent rounded-tl-none border border-accent-foreground/20'
                      : 'bg-card rounded-tl-none border border-border'
                  }`}
                >
                  {isLocalHint && (
                    <Text className="text-[10px] font-bold text-accent-foreground uppercase mb-1">
                      Gợi ý có sẵn trên máy (không phải AI)
                    </Text>
                  )}
                  {isUser ? (
                    <Text className="text-sm text-primary-foreground font-medium leading-relaxed">{item.text}</Text>
                  ) : isError ? (
                    <View>
                      <Text className="text-sm text-destructive leading-relaxed">{item.text}</Text>
                      <View className="flex-row flex-wrap gap-2 mt-2.5">
                        {item.errorCode === 'unauthenticated' ? (
                          <TouchableOpacity
                            onPress={() => router.push('/auth')}
                            className="bg-primary px-3 py-1.5 rounded-lg flex-row items-center gap-1"
                          >
                            <LogIn size={13} color="#FFFFFF" />
                            <Text className="text-xs font-bold text-primary-foreground">Đăng nhập</Text>
                          </TouchableOpacity>
                        ) : item.retryPrompt ? (
                          <TouchableOpacity
                            onPress={() => handleSend(item.retryPrompt)}
                            className="bg-destructive px-3 py-1.5 rounded-lg flex-row items-center gap-1"
                          >
                            <RefreshCw size={13} color="#FFFFFF" />
                            <Text className="text-xs font-bold text-white">Thử lại</Text>
                          </TouchableOpacity>
                        ) : null}
                        {item.retryPrompt && context.questionText && (
                          <TouchableOpacity
                            onPress={() => handleShowLocalHint(item.retryPrompt!)}
                            className="bg-card border border-input px-3 py-1.5 rounded-lg"
                          >
                            <Text className="text-xs font-semibold text-foreground">Xem gợi ý trên máy</Text>
                          </TouchableOpacity>
                        )}
                      </View>
                    </View>
                  ) : (
                    <MathRenderer
                      content={item.text}
                      variant="light"
                      className="text-sm text-foreground leading-relaxed"
                    />
                  )}
                </View>
                {isUser && (
                  <View className="w-8 h-8 rounded-full bg-slate-700 items-center justify-center ml-2 self-start mt-0.5">
                    <User size={16} color="#FFFFFF" />
                  </View>
                )}
              </View>
            );
          }}
          ListFooterComponent={
            isLoading ? (
              <View className="flex-row items-center mb-4 pl-1">
                <View className="w-8 h-8 rounded-full bg-primary items-center justify-center mr-2">
                  <Bot size={16} color="#FFFFFF" />
                </View>
                <View className="bg-card px-4 py-3 rounded-2xl rounded-tl-none border border-border flex-row items-center">
                  <ActivityIndicator size="small" color="#0b5cc4" className="mr-2" />
                  <Text className="text-xs text-muted-foreground font-medium">Thầy EZ đang soạn hướng dẫn...</Text>
                </View>
              </View>
            ) : null
          }
        />

        {/* Quick Prompts */}
        <View className="bg-card border-t border-border pt-2 pb-1 px-3">
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={quickPrompts}
            keyExtractor={(_, index) => `quick-${index}`}
            renderItem={({ item }) => (
              <TouchableOpacity
                disabled={isLoading}
                onPress={() => handleSend(item.prompt)}
                className="bg-primary/10 border border-primary/20 px-3 py-1.5 rounded-full mr-2 mb-1 flex-row items-center"
              >
                <Text className="text-xs font-semibold text-primary">{item.label}</Text>
              </TouchableOpacity>
            )}
          />
        </View>

        {/* Input Bar */}
        <View className="bg-card px-4 py-2.5 border-t border-border flex-row items-center">
          <TextInput
            value={inputText}
            onChangeText={setInputText}
            placeholder="Hỏi thầy cách làm, lý thuyết..."
            placeholderTextColor="#64748b"
            multiline
            maxLength={1000}
            className="flex-1 bg-background border border-input rounded-2xl px-4 py-2.5 text-sm text-foreground max-h-24 mr-2"
          />
          <TouchableOpacity
            disabled={!inputText.trim() || isLoading}
            onPress={() => handleSend()}
            accessibilityLabel="Gửi câu hỏi"
            className={`w-11 h-11 rounded-2xl items-center justify-center ${
              inputText.trim() && !isLoading ? 'bg-primary' : 'bg-muted'
            }`}
          >
            <Send size={18} color={inputText.trim() && !isLoading ? '#FFFFFF' : '#64748b'} />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
