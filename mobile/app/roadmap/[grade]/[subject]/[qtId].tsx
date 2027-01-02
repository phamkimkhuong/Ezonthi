import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import {
  AlertTriangle,
  BookOpen,
  Bot,
  CheckCircle2,
  Compass,
  ListChecks,
  Sigma,
  XCircle,
} from 'lucide-react-native';
import {
  MobileRoadmapService,
  type RoadmapQuestionType,
  type RoadmapSubjectBundle,
} from '../../../../services/roadmapService';
import { MathRenderer } from '../../../../components/MathRenderer';
import { THEME_COLORS } from '../../../../constants/theme';
import type { GradeCode, SubjectCode } from '../../../../../src/types';

const DIFFICULTY_LABEL: Record<string, string> = {
  easy: 'Cơ bản',
  medium: 'Thông hiểu – VD',
  hard: 'Vận dụng cao',
};

export default function RoadmapQuestionTypeScreen() {
  const router = useRouter();
  const { grade, subject, qtId } = useLocalSearchParams<{
    grade: string;
    subject: string;
    qtId: string;
  }>();

  const [bundle, setBundle] = useState<RoadmapSubjectBundle | null>(null);
  const [qt, setQt] = useState<RoadmapQuestionType | null>(null);
  const [loading, setLoading] = useState(true);
  const [checkpointAnswers, setCheckpointAnswers] = useState<Record<string, string>>({});

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setCheckpointAnswers({});
    MobileRoadmapService.getBundle(grade as GradeCode, subject as SubjectCode)
      .then((data) => {
        if (!alive) return;
        setBundle(data);
        setQt(data?.questionTypes.find((item) => item.id === qtId) || null);
        setLoading(false);
      })
      .catch(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [grade, subject, qtId]);

  const topicName = bundle?.topics.find((t) => t.id === qt?.topicId)?.name || '';

  return (
    <View className="flex-1 bg-background">
      <Stack.Screen options={{ title: qt?.name || 'Lý thuyết & Dạng bài' }} />

      {loading ? (
        <View className="flex-1 items-center justify-center px-6">
          <ActivityIndicator color={THEME_COLORS.primary} size="large" />
          <Text className="text-sm text-muted-foreground mt-3">Đang tải lý thuyết từ lộ trình...</Text>
        </View>
      ) : !qt ? (
        <View className="flex-1 items-center justify-center px-6">
          <AlertTriangle size={34} color={THEME_COLORS.warning} />
          <Text className="text-base font-bold text-foreground mt-3 text-center">
            Chưa tải được nội dung dạng bài này
          </Text>
          <Text className="text-xs text-muted-foreground mt-1 text-center">
            Kiểm tra kết nối mạng rồi thử mở lại.
          </Text>
        </View>
      ) : (
        <ScrollView className="flex-1 px-4 py-4" showsVerticalScrollIndicator={false}>
          <View className="bg-card border border-border rounded-2xl p-4 mb-4">
            <View className="flex-row flex-wrap items-center gap-2 mb-2">
              {topicName ? (
                <Text className="text-xs font-semibold text-primary">{topicName}</Text>
              ) : null}
              <View className="bg-muted px-2 py-0.5 rounded-full">
                <Text className="text-[11px] font-semibold text-muted-foreground">
                  {DIFFICULTY_LABEL[qt.difficulty] || qt.difficulty}
                </Text>
              </View>
            </View>
            <Text className="text-xl font-bold text-foreground leading-snug font-reading-bold">
              {qt.name}
            </Text>
            {qt.description ? (
              <View className="mt-2">
                <MathRenderer
                  content={qt.description}
                  className="text-sm text-muted-foreground leading-relaxed"
                />
              </View>
            ) : null}

            <TouchableOpacity
              onPress={() =>
                router.push({
                  pathname: '/ai-chat',
                  params: {
                    subjectId: subject,
                    subjectName: bundle?.subjectName || subject,
                    topicName: qt.name,
                    gradeId: grade,
                  },
                })
              }
              className="mt-3.5 flex-row items-center justify-center bg-primary/10 border border-primary/25 py-2.5 rounded-xl gap-2"
            >
              <Bot size={16} color={THEME_COLORS.primary} />
              <Text className="text-xs font-semibold text-primary">Hỏi Thầy EZ về dạng bài này</Text>
            </TouchableOpacity>
          </View>

          {qt.keyFormulas && qt.keyFormulas.length > 0 && (
            <SectionCard icon={<Sigma size={16} color={THEME_COLORS.success} />} title="Công thức trọng tâm">
              <View className="gap-2">
                {qt.keyFormulas.map((formula, idx) => (
                  <View
                    key={idx}
                    className="bg-success/5 border border-success/25 rounded-xl px-3 py-2.5"
                  >
                    <MathRenderer content={formula} className="text-sm text-foreground" />
                  </View>
                ))}
              </View>
            </SectionCard>
          )}

          {qt.theory && qt.theory.length > 0 && (
            <SectionCard icon={<BookOpen size={16} color={THEME_COLORS.primary} />} title="Lý thuyết cốt lõi">
              <View className="gap-3">
                {qt.theory.map((block, idx) => (
                  <View key={idx} className="pb-2.5 border-b border-border last:border-b-0">
                    <MathRenderer content={block} className="text-sm text-foreground leading-relaxed" />
                  </View>
                ))}
              </View>
            </SectionCard>
          )}

          {qt.recognitionSigns && qt.recognitionSigns.length > 0 && (
            <SectionCard icon={<Compass size={16} color={THEME_COLORS.info} />} title="Dấu hiệu nhận biết">
              <View className="gap-2">
                {qt.recognitionSigns.map((sign, idx) => (
                  <View key={idx} className="flex-row gap-2">
                    <Text className="text-primary font-bold">•</Text>
                    <View className="flex-1">
                      <MathRenderer content={sign} className="text-sm text-foreground leading-relaxed" />
                    </View>
                  </View>
                ))}
              </View>
            </SectionCard>
          )}

          {qt.solvingSteps && qt.solvingSteps.length > 0 && (
            <SectionCard icon={<ListChecks size={16} color={THEME_COLORS.warning} />} title="Các bước giải chuẩn">
              <View className="gap-2.5">
                {qt.solvingSteps.map((step, idx) => (
                  <View key={idx} className="flex-row gap-2.5 items-start">
                    <View className="w-6 h-6 rounded-lg bg-warning/15 items-center justify-center mt-0.5">
                      <Text className="text-xs font-bold text-warning">{idx + 1}</Text>
                    </View>
                    <View className="flex-1">
                      <MathRenderer content={step} className="text-sm text-foreground leading-relaxed" />
                    </View>
                  </View>
                ))}
              </View>
            </SectionCard>
          )}

          {qt.commonMistakes && qt.commonMistakes.length > 0 && (
            <SectionCard icon={<AlertTriangle size={16} color={THEME_COLORS.danger} />} title="Sai lầm hay gặp">
              <View className="gap-2">
                {qt.commonMistakes.map((mistake, idx) => (
                  <View key={idx} className="flex-row gap-2">
                    <Text className="text-destructive font-bold">!</Text>
                    <View className="flex-1">
                      <MathRenderer
                        content={mistake}
                        className="text-sm text-foreground leading-relaxed"
                      />
                    </View>
                  </View>
                ))}
              </View>
            </SectionCard>
          )}

          {qt.subTypes && qt.subTypes.length > 0 && (
            <SectionCard icon={<BookOpen size={16} color={THEME_COLORS.brandInk} />} title="Phân dạng chi tiết">
              <View className="gap-3">
                {qt.subTypes.map((st, idx) => (
                  <View
                    key={st.id || idx}
                    className="bg-background border border-border rounded-xl p-3"
                  >
                    <Text className="text-sm font-bold text-foreground mb-1">{st.name}</Text>
                    {st.example ? (
                      <MathRenderer
                        content={st.example}
                        className="text-xs text-muted-foreground leading-relaxed"
                      />
                    ) : null}
                    {st.note ? (
                      <View className="mt-1.5 pt-1.5 border-t border-border">
                        <MathRenderer
                          content={st.note}
                          className="text-xs text-warning leading-relaxed"
                        />
                      </View>
                    ) : null}
                  </View>
                ))}
              </View>
            </SectionCard>
          )}

          {qt.theoryCheckpoints && qt.theoryCheckpoints.length > 0 && (
            <SectionCard icon={<CheckCircle2 size={16} color={THEME_COLORS.success} />} title="Tự kiểm tra nhanh">
              <View className="gap-4">
                {qt.theoryCheckpoints.map((cp, idx) => {
                  const chosen = checkpointAnswers[cp.id];
                  const isAnswered = Boolean(chosen);
                  const isCorrect = chosen === cp.correctAnswer;
                  return (
                    <View
                      key={cp.id}
                      className="bg-background border border-border rounded-xl p-3"
                    >
                      <Text className="text-xs font-bold text-primary mb-1">Câu {idx + 1}</Text>
                      <MathRenderer
                        content={cp.question}
                        className="text-sm text-foreground leading-relaxed mb-2.5"
                      />
                      <View className="gap-2">
                        {cp.options.map((opt, optIdx) => {
                          const letter = String.fromCharCode(65 + optIdx);
                          const selected = chosen === letter;
                          const rightOpt = letter === cp.correctAnswer;
                          let cls = 'bg-card border-border';
                          if (isAnswered && rightOpt) cls = 'bg-success/10 border-success';
                          else if (isAnswered && selected && !rightOpt) cls = 'bg-destructive/10 border-destructive';
                          return (
                            <TouchableOpacity
                              key={letter}
                              disabled={isAnswered}
                              onPress={() =>
                                setCheckpointAnswers((prev) => ({ ...prev, [cp.id]: letter }))
                              }
                              className={`border rounded-xl px-3 py-2.5 flex-row items-center gap-2 ${cls}`}
                            >
                              <Text className="text-xs font-bold text-muted-foreground w-5">{letter}.</Text>
                              <View className="flex-1">
                                <MathRenderer
                                  content={opt.replace(/^[A-D][.)]\s*/i, '')}
                                  className="text-xs text-foreground"
                                />
                              </View>
                              {isAnswered && rightOpt && (
                                <CheckCircle2 size={15} color={THEME_COLORS.success} />
                              )}
                              {isAnswered && selected && !rightOpt && (
                                <XCircle size={15} color={THEME_COLORS.danger} />
                              )}
                            </TouchableOpacity>
                          );
                        })}
                      </View>
                      {isAnswered && (
                        <View className="mt-2.5 p-2.5 rounded-lg bg-card border border-border">
                          <Text
                            className={`text-xs font-bold mb-1 ${
                              isCorrect ? 'text-success' : 'text-destructive'
                            }`}
                          >
                            {isCorrect ? 'Chính xác' : `Chưa đúng — Đáp án đúng là ${cp.correctAnswer}`}
                          </Text>
                          <MathRenderer
                            content={cp.explanation}
                            className="text-xs text-muted-foreground leading-relaxed"
                          />
                        </View>
                      )}
                    </View>
                  );
                })}
              </View>
            </SectionCard>
          )}

          <View className="h-8" />
        </ScrollView>
      )}
    </View>
  );
}

function SectionCard({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <View className="bg-card border border-border rounded-2xl p-4 mb-3.5">
      <View className="flex-row items-center gap-2 mb-3">
        {icon}
        <Text className="text-sm font-bold text-foreground font-reading-bold">{title}</Text>
      </View>
      {children}
    </View>
  );
}
