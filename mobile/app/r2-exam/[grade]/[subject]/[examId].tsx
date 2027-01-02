import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  AlertTriangle,
  ArrowLeft,
  Bot,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  FileImage,
  XCircle,
} from 'lucide-react-native';
import {
  MobileExamR2Service,
  resolveR2Url,
  SUBJECT_LABEL_MAP,
  type ExternalExamPackage,
} from '../../../../services/examR2Service';
import { MathRenderer } from '../../../../components/MathRenderer';
import { formatSecondsToTimer } from '../../../../utils/timeFormatter';
import { THEME_COLORS } from '../../../../constants/theme';
import type { GradeCode, Question, Solution, SubjectCode } from '../../../../../src/types';

function normalizeTf(val?: string): string {
  const s = (val || '').trim().toUpperCase();
  if (s === 'Đ' || s === 'D' || s === 'TRUE' || s === 'T') return 'Đ';
  if (s === 'S' || s === 'FALSE' || s === 'F') return 'S';
  return '';
}

function normalizeShort(val?: string): string {
  return (val || '').trim().toLowerCase().replace(/\s+/g, '').replace(/,/g, '.');
}

function parseTfExpected(q: Question): Record<string, string> {
  if (q.correctFinalAnswer && typeof q.correctFinalAnswer === 'object' && !Array.isArray(q.correctFinalAnswer)) {
    const out: Record<string, string> = {};
    for (const [k, v] of Object.entries(q.correctFinalAnswer)) {
      out[k] = normalizeTf(String(v));
    }
    return out;
  }
  const out: Record<string, string> = {};
  const raw = String(q.correctAnswer || '');
  raw.split('|').forEach((part) => {
    const [k, v] = part.split(':');
    if (k && v) out[k.trim().toLowerCase()] = normalizeTf(v);
  });
  return out;
}

export default function R2ExamScreen() {
  const router = useRouter();
  const { grade, subject, examId } = useLocalSearchParams<{
    grade: string;
    subject: string;
    examId: string;
  }>();

  const [pkg, setPkg] = useState<ExternalExamPackage | null>(null);
  const [loading, setLoading] = useState(true);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [tfAnswers, setTfAnswers] = useState<Record<string, Record<string, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [showSourcePages, setShowSourcePages] = useState(false);
  const [deadlineAt, setDeadlineAt] = useState<number | null>(null);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(0);
  const submittedRef = useRef(false);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    submittedRef.current = false;
    setSubmitted(false);
    setAnswers({});
    setTfAnswers({});

    MobileExamR2Service.getExamPackage(grade as GradeCode, subject as SubjectCode, examId)
      .then((data) => {
        if (!alive) return;
        setPkg(data);
        if (data?.exam?.duration) {
          const dl = Date.now() + data.exam.duration * 60_000;
          setDeadlineAt(dl);
          setRemainingSeconds(data.exam.duration * 60);
        }
        setLoading(false);
      })
      .catch(() => {
        if (alive) setLoading(false);
      });

    return () => {
      alive = false;
    };
  }, [grade, subject, examId]);

  useEffect(() => {
    if (!deadlineAt || submitted) return;
    const tick = () => {
      const rem = Math.max(0, Math.ceil((deadlineAt - Date.now()) / 1000));
      setRemainingSeconds(rem);
      if (rem === 0 && !submittedRef.current) {
        submittedRef.current = true;
        setSubmitted(true);
      }
    };
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [deadlineAt, submitted]);

  const solutionMap = useMemo(() => {
    const map = new Map<string, Solution>();
    for (const sol of pkg?.solutions || []) {
      map.set(sol.questionId, sol);
    }
    return map;
  }, [pkg]);

  const scoring = useMemo(() => {
    if (!pkg) return { earned: 0, gradedMax: 0, manualMax: 0 };
    let earned = 0;
    let gradedMax = 0;
    let manualMax = 0;

    for (const q of pkg.questions) {
      const pts = typeof q.points === 'number' ? q.points : 0.25;
      if (q.responseType === 'constructed_response' || q.validatorType === 'manual') {
        manualMax += pts;
        continue;
      }
      gradedMax += pts;

      if (q.responseType === 'true_false_cluster') {
        const expected = parseTfExpected(q);
        const keys = Object.keys(expected);
        const userMap = tfAnswers[q.id] || {};
        if (keys.length > 0) {
          const hit = keys.filter((k) => normalizeTf(userMap[k]) === expected[k]).length;
          earned += (pts * hit) / keys.length;
        }
        continue;
      }

      if (q.responseType === 'short_answer') {
        const userNorm = normalizeShort(answers[q.id]);
        const candidates = [q.correctAnswer, ...(q.acceptedAnswers || [])]
          .filter(Boolean)
          .map((c) => normalizeShort(String(c)));
        if (userNorm && candidates.includes(userNorm)) earned += pts;
        continue;
      }

      const userChoice = (answers[q.id] || '').trim().toUpperCase();
      const expectedChoice = String(q.correctAnswer || '').trim().toUpperCase();
      if (userChoice && userChoice === expectedChoice) earned += pts;
    }

    return {
      earned: Math.round(earned * 100) / 100,
      gradedMax: Math.round(gradedMax * 100) / 100,
      manualMax: Math.round(manualMax * 100) / 100,
    };
  }, [pkg, answers, tfAnswers]);

  const handleConfirmSubmit = () => {
    if (submittedRef.current) return;
    Alert.alert(
      'Nộp bài tự luyện?',
      'Sau khi nộp, bạn có thể xem đáp án và lời giải chi tiết từng câu.',
      [
        { text: 'Làm tiếp', style: 'cancel' },
        {
          text: 'Nộp bài',
          onPress: () => {
            if (!submittedRef.current) {
              submittedRef.current = true;
              setSubmitted(true);
            }
          },
        },
      ]
    );
  };

  if (loading) {
    return (
      <SafeAreaView className="flex-1 bg-background items-center justify-center px-6">
        <ActivityIndicator size="large" color={THEME_COLORS.primary} />
        <Text className="text-sm text-muted-foreground mt-3">Đang tải gói đề từ kho R2...</Text>
      </SafeAreaView>
    );
  }

  if (!pkg) {
    return (
      <SafeAreaView className="flex-1 bg-background items-center justify-center px-6">
        <AlertTriangle size={34} color={THEME_COLORS.warning} />
        <Text className="text-base font-bold text-foreground mt-3 text-center">
          Không tải được đề thi này
        </Text>
        <Text className="text-xs text-muted-foreground mt-1 text-center mb-4">
          Kiểm tra kết nối mạng hoặc thử lại sau.
        </Text>
        <TouchableOpacity
          onPress={() => router.back()}
          className="bg-primary px-5 py-2.5 rounded-xl"
        >
          <Text className="text-sm font-semibold text-primary-foreground">Quay lại</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const { exam, questions } = pkg;
  const sourceDocs = exam.sourceDocuments || [];
  const metaParts = [
    exam.province,
    exam.academicYear,
    exam.duration ? `${exam.duration} phút` : null,
    `${questions.length} câu`,
    exam.formCode ? `Mã ${exam.formCode}` : null,
  ].filter(Boolean);

  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="bg-card border-b border-border px-4 py-3 flex-row items-center justify-between gap-2">
        <TouchableOpacity
          onPress={() => router.back()}
          accessibilityLabel="Quay lại"
          className="w-9 h-9 rounded-xl bg-muted items-center justify-center"
        >
          <ArrowLeft size={18} color={THEME_COLORS.textPrimary} />
        </TouchableOpacity>

        <View className="flex-1 mx-1">
          <Text className="text-sm font-bold text-foreground" numberOfLines={1}>
            {exam.sourceOrganization || exam.title}
          </Text>
          <Text className="text-[11px] text-muted-foreground" numberOfLines={1}>
            {metaParts.join(' · ')}
          </Text>
        </View>

        {!submitted ? (
          <View className="bg-muted border border-border px-2.5 py-1.5 rounded-xl flex-row items-center gap-1">
            <Clock
              size={13}
              color={remainingSeconds < 120 ? THEME_COLORS.danger : THEME_COLORS.warning}
            />
            <Text
              className={`text-xs font-bold ${
                remainingSeconds < 120 ? 'text-destructive' : 'text-warning'
              }`}
            >
              {formatSecondsToTimer(remainingSeconds)}
            </Text>
          </View>
        ) : null}
      </View>

      <ScrollView className="flex-1 px-4 py-3" showsVerticalScrollIndicator={false}>
        {submitted && (
          <View className="bg-primary/10 border border-primary/25 rounded-2xl p-4 mb-4">
            <Text className="text-xs font-semibold text-primary uppercase mb-1">
              Kết quả tự chấm phần trắc nghiệm
            </Text>
            <Text className="text-2xl font-bold text-foreground">
              {scoring.earned} / {scoring.gradedMax}đ
            </Text>
            {scoring.manualMax > 0 && (
              <Text className="text-xs text-muted-foreground mt-1">
                Chưa gồm {scoring.manualMax}đ tự luận — đối chiếu lời giải bên dưới.
              </Text>
            )}
            <Text className="text-[11px] text-muted-foreground mt-1.5">
              Phiên luyện đề R2 trực tiếp, không ghi đè XP tài khoản.
            </Text>
          </View>
        )}

        {sourceDocs.length > 0 && (
          <View className="bg-card border border-border rounded-2xl mb-3.5 overflow-hidden">
            <TouchableOpacity
              onPress={() => setShowSourcePages((v) => !v)}
              className="px-4 py-3 flex-row items-center justify-between"
            >
              <View className="flex-row items-center gap-2">
                <FileImage size={16} color={THEME_COLORS.info} />
                <Text className="text-xs font-semibold text-foreground">
                  Xem ảnh đề gốc ({sourceDocs.length} trang)
                </Text>
              </View>
              {showSourcePages ? (
                <ChevronUp size={16} color={THEME_COLORS.textSecondary} />
              ) : (
                <ChevronDown size={16} color={THEME_COLORS.textSecondary} />
              )}
            </TouchableOpacity>
            {showSourcePages && (
              <View className="px-3 pb-3 gap-3 border-t border-border pt-3">
                {sourceDocs.map((doc) => {
                  const uri = resolveR2Url(doc.path);
                  if (!uri) return null;
                  return (
                    <View key={doc.id} className="bg-background rounded-xl border border-border overflow-hidden">
                      <Image
                        source={{ uri }}
                        style={{ width: '100%', height: 420 }}
                        resizeMode="contain"
                      />
                    </View>
                  );
                })}
              </View>
            )}
          </View>
        )}

        <View className="gap-3.5 mb-6">
          {questions.map((q, idx) => {
            const sol = solutionMap.get(q.id);
            const isTf = q.responseType === 'true_false_cluster';
            const isShort = q.responseType === 'short_answer';
            const isEssay = q.responseType === 'constructed_response' || q.validatorType === 'manual';
            const expectedTf = isTf ? parseTfExpected(q) : {};
            const expectedShort = String(q.correctAnswer || '');
            const userShortNorm = normalizeShort(answers[q.id]);
            const shortOk =
              isShort &&
              [q.correctAnswer, ...(q.acceptedAnswers || [])]
                .filter(Boolean)
                .map((c) => normalizeShort(String(c)))
                .includes(userShortNorm);

            return (
              <View key={q.id} className="bg-card border border-border rounded-2xl p-4">
                <View className="flex-row items-center justify-between mb-2">
                  <Text className="text-xs font-bold text-primary">
                    Câu {idx + 1}
                    {typeof q.points === 'number' ? ` · ${q.points}đ` : ''}
                  </Text>
                  <Text className="text-[11px] font-semibold text-muted-foreground">
                    {isTf ? 'Đúng/Sai' : isShort ? 'Trả lời ngắn' : isEssay ? 'Tự luận' : 'Trắc nghiệm'}
                  </Text>
                </View>

                <MathRenderer
                  content={q.content}
                  className="text-sm text-foreground leading-relaxed mb-3"
                />

                {!isTf && !isShort && !isEssay && q.options && q.options.length > 0 && (
                  <View className="gap-2">
                    {q.options.map((opt, optIdx) => {
                      const letter = String.fromCharCode(65 + optIdx);
                      const chosen = answers[q.id] === letter;
                      const isRight = String(q.correctAnswer || '').trim().toUpperCase() === letter;
                      let cls = 'bg-background border-border';
                      if (!submitted && chosen) cls = 'bg-primary/10 border-primary';
                      else if (submitted && isRight) cls = 'bg-success/10 border-success';
                      else if (submitted && chosen && !isRight) cls = 'bg-destructive/10 border-destructive';

                      return (
                        <TouchableOpacity
                          key={letter}
                          disabled={submitted}
                          onPress={() => setAnswers((prev) => ({ ...prev, [q.id]: letter }))}
                          className={`border rounded-xl px-3 py-2.5 flex-row items-center gap-2 ${cls}`}
                        >
                          <Text className="text-xs font-bold text-muted-foreground w-5">{letter}.</Text>
                          <View className="flex-1">
                            <MathRenderer
                              content={opt.replace(/^[A-D][.)]\s*/i, '')}
                              className="text-xs text-foreground"
                            />
                          </View>
                          {submitted && isRight && (
                            <CheckCircle2 size={15} color={THEME_COLORS.success} />
                          )}
                          {submitted && chosen && !isRight && (
                            <XCircle size={15} color={THEME_COLORS.danger} />
                          )}
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                )}

                {isTf && q.answerSchema?.fields && (
                  <View className="gap-2">
                    {q.answerSchema.fields.map((field) => {
                      const current = normalizeTf(tfAnswers[q.id]?.[field.key]);
                      const expected = expectedTf[field.key];
                      const right = submitted && current === expected;
                      const wrong = submitted && current !== expected;
                      return (
                        <View
                          key={field.key}
                          className={`border rounded-xl p-2.5 ${
                            wrong
                              ? 'bg-destructive/10 border-destructive/40'
                              : right
                              ? 'bg-success/10 border-success/40'
                              : 'bg-background border-border'
                          }`}
                        >
                          <MathRenderer
                            content={field.label}
                            className="text-xs text-foreground leading-relaxed mb-2"
                          />
                          <View className="flex-row items-center gap-2">
                            {(['Đ', 'S'] as const).map((choice) => {
                              const active = current === choice;
                              return (
                                <TouchableOpacity
                                  key={choice}
                                  disabled={submitted}
                                  onPress={() =>
                                    setTfAnswers((prev) => ({
                                      ...prev,
                                      [q.id]: { ...(prev[q.id] || {}), [field.key]: choice },
                                    }))
                                  }
                                  className={`px-3.5 py-1.5 rounded-lg border ${
                                    active
                                      ? 'bg-primary border-primary'
                                      : 'bg-card border-border'
                                  }`}
                                >
                                  <Text
                                    className={`text-xs font-semibold ${
                                      active ? 'text-primary-foreground' : 'text-foreground'
                                    }`}
                                  >
                                    {choice === 'Đ' ? 'Đúng' : 'Sai'}
                                  </Text>
                                </TouchableOpacity>
                              );
                            })}
                            {submitted && expected && (
                              <Text
                                className={`text-[11px] font-bold ml-auto ${
                                  right ? 'text-success' : 'text-destructive'
                                }`}
                              >
                                ĐA: {expected === 'Đ' ? 'Đúng' : 'Sai'}
                              </Text>
                            )}
                          </View>
                        </View>
                      );
                    })}
                  </View>
                )}

                {isShort && (
                  <View>
                    <TextInput
                      editable={!submitted}
                      value={answers[q.id] || ''}
                      onChangeText={(val) => setAnswers((prev) => ({ ...prev, [q.id]: val }))}
                      placeholder="Nhập kết quả ngắn..."
                      placeholderTextColor={THEME_COLORS.textMuted}
                      className="bg-background border border-input rounded-xl px-3.5 py-2.5 text-sm text-foreground"
                    />
                    {submitted && (
                      <Text
                        className={`text-xs font-bold mt-2 ${
                          shortOk ? 'text-success' : 'text-destructive'
                        }`}
                      >
                        {shortOk ? 'Chính xác' : `Đáp án đúng: ${expectedShort}`}
                      </Text>
                    )}
                  </View>
                )}

                {isEssay && (
                  <TextInput
                    editable={!submitted}
                    multiline
                    numberOfLines={3}
                    value={answers[q.id] || ''}
                    onChangeText={(val) => setAnswers((prev) => ({ ...prev, [q.id]: val }))}
                    placeholder="Ghi nháp các bước giải rồi nộp để đối chiếu lời giải..."
                    placeholderTextColor={THEME_COLORS.textMuted}
                    className="bg-background border border-input rounded-xl px-3.5 py-2.5 text-sm text-foreground min-h-[84px]"
                  />
                )}

                {submitted && (
                  <View className="mt-3 pt-3 border-t border-border gap-2">
                    {sol?.detailedSteps && sol.detailedSteps.length > 0 ? (
                      <View className="bg-background rounded-xl p-3 border border-border gap-2">
                        <Text className="text-[11px] font-bold text-muted-foreground uppercase">
                          Lời giải chi tiết
                        </Text>
                        {sol.detailedSteps.map((st, sIdx) => (
                          <View key={sIdx}>
                            {st.title ? (
                              <Text className="text-xs font-bold text-primary mb-0.5">
                                {st.order}. {st.title}
                              </Text>
                            ) : null}
                            <MathRenderer
                              content={st.explanation}
                              className="text-xs text-foreground leading-relaxed"
                            />
                          </View>
                        ))}
                      </View>
                    ) : sol?.finalAnswer || q.correctAnswer ? (
                      <View className="bg-background rounded-xl p-3 border border-border">
                        <Text className="text-[11px] font-bold text-muted-foreground mb-1">
                          Đáp án
                        </Text>
                        <MathRenderer
                          content={String(sol?.finalAnswer || q.correctAnswer)}
                          className="text-xs text-success"
                        />
                      </View>
                    ) : null}

                    <TouchableOpacity
                      onPress={() =>
                        router.push({
                          pathname: '/ai-chat',
                          params: {
                            questionId: q.id,
                            questionText: q.content,
                            options: q.options ? JSON.stringify(q.options) : undefined,
                            explanation:
                              sol?.detailedSteps?.map((s) => s.explanation).join('\n') || '',
                            subjectId: subject,
                            subjectName: SUBJECT_LABEL_MAP[subject]?.name || subject,
                            topicName: exam.sourceOrganization || exam.title,
                            gradeId: grade,
                          },
                        })
                      }
                      className="flex-row items-center justify-center py-2 rounded-xl bg-primary/10 border border-primary/25 gap-1.5"
                    >
                      <Bot size={14} color={THEME_COLORS.primary} />
                      <Text className="text-xs font-semibold text-primary">
                        Hỏi Thầy EZ câu này
                      </Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            );
          })}
        </View>
      </ScrollView>

      {!submitted && (
        <View className="bg-card border-t border-border px-4 py-3">
          <TouchableOpacity
            onPress={handleConfirmSubmit}
            className="bg-primary py-3.5 rounded-xl items-center"
          >
            <Text className="text-sm font-semibold text-primary-foreground">
              Nộp bài & Xem lời giải
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}
