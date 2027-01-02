import { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Clock,
  FileText,
  HelpCircle,
  Layers,
  RefreshCw,
  Star,
} from 'lucide-react-native';
import { getSubjectsByGrade } from '../../services/dataService';
import { getExamsByGrade } from '../../services/examService';
import {
  useMobileRoadmap,
  useMobileRoadmapCatalog,
} from '../../services/roadmapService';
import {
  MobileExamR2Service,
  SUBJECT_LABEL_MAP,
  useR2ExamCourseIndex,
  useR2ExamGlobalIndex,
} from '../../services/examR2Service';
import { useUserStore } from '../../stores';
import { GradeSelector } from '../../components/GradeSelector';
import { THEME_COLORS, getSubjectColor } from '../../constants/theme';
import type { GradeCode, SubjectCode } from '../../../src/types';

type SubjectsMode = 'roadmap' | 'exams' | 'practice';
type ExamFilter = 'all' | 'gk1' | 'ck1' | 'gk2' | 'ck2';

const EXAM_FILTER_OPTIONS: { id: ExamFilter; label: string }[] = [
  { id: 'all', label: 'Tất cả' },
  { id: 'gk1', label: 'Giữa kỳ I' },
  { id: 'ck1', label: 'Cuối kỳ I' },
  { id: 'gk2', label: 'Giữa kỳ II' },
  { id: 'ck2', label: 'Cuối kỳ II' },
];

function getExamTermBadge(kind?: string, semester?: number): string {
  if (kind === 'midterm' && semester === 1) return 'Giữa kỳ I';
  if (kind === 'midterm' && semester === 2) return 'Giữa kỳ II';
  if (kind === 'final' && semester === 1) return 'Cuối kỳ I';
  if (kind === 'final' && semester === 2) return 'Cuối kỳ II';
  if (kind === 'mock') return 'Thi thử';
  return 'Tham khảo';
}

function matchesExamFilter(filter: ExamFilter, kind?: string, semester?: number): boolean {
  if (filter === 'all') return true;
  if (filter === 'gk1') return kind === 'midterm' && semester === 1;
  if (filter === 'ck1') return kind === 'final' && semester === 1;
  if (filter === 'gk2') return kind === 'midterm' && semester === 2;
  if (filter === 'ck2') return kind === 'final' && semester === 2;
  return true;
}

export default function SubjectsScreen() {
  const router = useRouter();
  const { topicMastery, selectedGrade } = useUserStore();
  const gradeCode = selectedGrade as GradeCode;

  const [mode, setMode] = useState<SubjectsMode>('roadmap');
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('math');
  const [expandedTopicId, setExpandedTopicId] = useState<string | null>(null);
  const [examFilter, setExamFilter] = useState<ExamFilter>('all');

  const { catalog, loading: catalogLoading, refresh: refreshCatalog } = useMobileRoadmapCatalog();
  const roadmapSubjects = useMemo(
    () => catalog?.grades.find((g) => g.id === gradeCode)?.subjects || [],
    [catalog, gradeCode]
  );

  const {
    index: examGlobalIndex,
    loading: examGlobalLoading,
    refresh: refreshExamGlobal,
  } = useR2ExamGlobalIndex();
  const totalR2Exams = useMemo(
    () => MobileExamR2Service.countTotalExams(examGlobalIndex),
    [examGlobalIndex]
  );
  const r2Courses = useMemo(
    () => MobileExamR2Service.listCoursesForGrade(examGlobalIndex, gradeCode),
    [examGlobalIndex, gradeCode]
  );

  const localSubjects = useMemo(() => getSubjectsByGrade(selectedGrade), [selectedGrade]);
  const localExams = useMemo(() => getExamsByGrade(selectedGrade), [selectedGrade]);

  useEffect(() => {
    setExpandedTopicId(null);
    if (mode === 'roadmap' && roadmapSubjects.length > 0) {
      if (!roadmapSubjects.some((s) => s.id === selectedSubjectId)) {
        setSelectedSubjectId(roadmapSubjects[0].id);
      }
    } else if (mode === 'exams' && r2Courses.length > 0) {
      if (!r2Courses.some((c) => c.subject === selectedSubjectId)) {
        setSelectedSubjectId(r2Courses[0].subject);
      }
    } else if (mode === 'practice' && localSubjects.length > 0) {
      if (!localSubjects.some((s) => s.id === selectedSubjectId)) {
        setSelectedSubjectId(localSubjects[0].id);
      }
    }
  }, [mode, roadmapSubjects, r2Courses, localSubjects, selectedSubjectId]);

  const activeRoadmapSubject =
    roadmapSubjects.find((s) => s.id === selectedSubjectId) || roadmapSubjects[0] || null;
  const activeR2Course =
    r2Courses.find((c) => c.subject === selectedSubjectId) || r2Courses[0] || null;
  const activeLocalSubject =
    localSubjects.find((s) => s.id === selectedSubjectId) || localSubjects[0] || null;

  const {
    bundle,
    loading: bundleLoading,
    refresh: refreshBundle,
  } = useMobileRoadmap(
    gradeCode,
    ((mode === 'roadmap' ? activeRoadmapSubject?.id : undefined) || 'math') as SubjectCode
  );

  const {
    courseIndex,
    loading: courseIndexLoading,
    refresh: refreshCourseIndex,
  } = useR2ExamCourseIndex(gradeCode, mode === 'exams' ? activeR2Course?.subject || null : null);

  const filteredR2Exams = useMemo(
    () =>
      (courseIndex?.exams || []).filter((entry) =>
        matchesExamFilter(examFilter, entry.exam.kind, entry.exam.semester)
      ),
    [courseIndex, examFilter]
  );

  const questionTypesById = useMemo(() => {
    const map = new Map<string, NonNullable<typeof bundle>['questionTypes'][number]>();
    for (const qt of bundle?.questionTypes || []) {
      map.set(qt.id, qt);
    }
    return map;
  }, [bundle]);

  const modeTabs: { id: SubjectsMode; label: string }[] = [
    { id: 'roadmap', label: 'Lộ trình (18)' },
    { id: 'exams', label: totalR2Exams > 0 ? `Đề thi (${totalR2Exams})` : 'Đề thi R2' },
    { id: 'practice', label: 'Luyện nhanh' },
  ];

  const subjectPills =
    mode === 'roadmap'
      ? roadmapSubjects.map((s) => ({
          id: s.id,
          name: s.name,
          color: getSubjectColor(s.id),
        }))
      : mode === 'exams'
      ? r2Courses.map((c) => ({
          id: c.subject,
          name: `${SUBJECT_LABEL_MAP[c.subject]?.name || c.subject} (${c.examCount})`,
          color: getSubjectColor(c.subject),
        }))
      : localSubjects.map((s) => ({
          id: s.id,
          name: s.name,
          color: getSubjectColor(s.id),
        }));

  return (
    <View className="flex-1 bg-background">
      <View className="px-4 pt-3 pb-2 bg-background">
        <GradeSelector compact />
      </View>

      <View className="px-4 pb-2.5">
        <View className="flex-row bg-muted border border-border rounded-xl p-1 gap-1">
          {modeTabs.map((tab) => {
            const active = mode === tab.id;
            return (
              <TouchableOpacity
                key={tab.id}
                onPress={() => setMode(tab.id)}
                className={`flex-1 py-2 rounded-lg items-center ${
                  active ? 'bg-card border border-border' : 'bg-transparent'
                }`}
              >
                <Text
                  className={`text-xs ${
                    active ? 'text-primary font-bold' : 'text-muted-foreground font-medium'
                  }`}
                  numberOfLines={1}
                >
                  {tab.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {subjectPills.length > 0 && (
        <View className="bg-card border-y border-border py-2.5 px-4">
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row">
            {subjectPills.map((subject) => {
              const isSelected =
                (mode === 'roadmap' && subject.id === activeRoadmapSubject?.id) ||
                (mode === 'exams' && subject.id === activeR2Course?.subject) ||
                (mode === 'practice' && subject.id === activeLocalSubject?.id);
              return (
                <TouchableOpacity
                  key={subject.id}
                  onPress={() => setSelectedSubjectId(subject.id)}
                  activeOpacity={0.75}
                  style={{
                    borderColor: isSelected ? subject.color : THEME_COLORS.border,
                    backgroundColor: isSelected ? `${subject.color}12` : THEME_COLORS.background,
                  }}
                  className="px-3.5 py-2 rounded-xl border flex-row items-center gap-1.5 mr-2"
                >
                  <View
                    style={{ backgroundColor: subject.color }}
                    className="w-2 h-2 rounded-full"
                  />
                  <Text
                    style={{ color: isSelected ? subject.color : THEME_COLORS.textSecondary }}
                    className={`text-xs ${isSelected ? 'font-bold' : 'font-medium'}`}
                  >
                    {subject.name}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>
      )}

      <ScrollView className="flex-1 px-4 py-4" showsVerticalScrollIndicator={false}>
        {mode === 'roadmap' && (
          <View className="pb-10">
            {catalogLoading && roadmapSubjects.length === 0 ? (
              <LoadingState label="Đang tải danh mục 18 môn học từ R2..." />
            ) : !activeRoadmapSubject ? (
              <EmptyRetryState
                title="Chưa tải được danh mục lộ trình"
                subtitle="Kiểm tra kết nối mạng để tải dữ liệu 4 khối / 18 môn."
                onRetry={refreshCatalog}
              />
            ) : bundleLoading && !bundle ? (
              <LoadingState label={`Đang tải lộ trình ${activeRoadmapSubject.name}...`} />
            ) : !bundle ? (
              <EmptyRetryState
                title={`Chưa tải được ${activeRoadmapSubject.name}`}
                subtitle="Thử tải lại khi có kết nối mạng."
                onRetry={refreshBundle}
              />
            ) : (
              <View className="gap-3">
                <View className="flex-row items-center justify-between px-1 mb-1">
                  <Text className="text-xs text-muted-foreground font-medium">
                    {bundle.stats.totalTopics} chương · {bundle.stats.totalQuestionTypes} dạng bài
                  </Text>
                  <TouchableOpacity
                    onPress={refreshBundle}
                    className="flex-row items-center gap-1"
                  >
                    <RefreshCw size={12} color={THEME_COLORS.primary} />
                    <Text className="text-xs font-semibold text-primary">Làm mới</Text>
                  </TouchableOpacity>
                </View>

                {bundle.topics.map((topic, idx) => {
                  const expanded = expandedTopicId === topic.id;
                  const qts = topic.questionTypeIds
                    .map((id) => questionTypesById.get(id))
                    .filter((item): item is NonNullable<typeof item> => Boolean(item));

                  return (
                    <View
                      key={topic.id}
                      className="bg-card border border-border rounded-2xl overflow-hidden"
                    >
                      <TouchableOpacity
                        onPress={() => setExpandedTopicId(expanded ? null : topic.id)}
                        className="p-4 flex-row items-center justify-between gap-2"
                      >
                        <View className="flex-row items-center gap-3 flex-1">
                          <View className="w-7 h-7 rounded-lg bg-primary/10 items-center justify-center">
                            <Text className="text-xs font-bold text-primary">{idx + 1}</Text>
                          </View>
                          <View className="flex-1">
                            <Text className="text-sm font-bold text-foreground" numberOfLines={2}>
                              {topic.name}
                            </Text>
                            <Text className="text-xs text-muted-foreground mt-0.5">
                              {qts.length} dạng bài
                            </Text>
                          </View>
                        </View>
                        {expanded ? (
                          <ChevronUp size={18} color={THEME_COLORS.textSecondary} />
                        ) : (
                          <ChevronDown size={18} color={THEME_COLORS.textSecondary} />
                        )}
                      </TouchableOpacity>

                      {expanded && qts.length > 0 && (
                        <View className="border-t border-border bg-background px-3 py-2 gap-1.5">
                          {qts.map((qt) => (
                            <TouchableOpacity
                              key={qt.id}
                              onPress={() =>
                                router.push(
                                  `/roadmap/${gradeCode}/${activeRoadmapSubject.id}/${qt.id}` as any
                                )
                              }
                              className="flex-row items-center justify-between py-2.5 px-3 rounded-xl bg-card border border-border"
                            >
                              <View className="flex-row items-center gap-2 flex-1 mr-2">
                                <BookOpen size={14} color={THEME_COLORS.primary} />
                                <Text
                                  className="text-xs font-semibold text-foreground flex-1"
                                  numberOfLines={2}
                                >
                                  {qt.name}
                                </Text>
                              </View>
                              <ChevronRight size={15} color={THEME_COLORS.textMuted} />
                            </TouchableOpacity>
                          ))}
                        </View>
                      )}
                    </View>
                  );
                })}
              </View>
            )}
          </View>
        )}

        {mode === 'exams' && (
          <View className="pb-10">
            {examGlobalLoading && !examGlobalIndex ? (
              <LoadingState label="Đang tải mục lục đề thi R2..." />
            ) : r2Courses.length === 0 ? (
              <View className="gap-3">
                {!examGlobalIndex ? (
                  <EmptyRetryState
                    title="Chưa kết nối được kho đề R2"
                    subtitle="Kiểm tra mạng rồi bấm thử lại."
                    onRetry={refreshExamGlobal}
                  />
                ) : (
                  <View className="bg-card border border-border rounded-2xl p-4">
                    <Text className="text-sm font-bold text-foreground mb-1">
                      Kho đề R2 hiện phủ Lớp 10–12
                    </Text>
                    <Text className="text-xs text-muted-foreground">
                      Với khối này, bạn có thể làm các đề luyện sẵn trên máy bên dưới.
                    </Text>
                  </View>
                )}

                {localExams.map((exam) => (
                  <TouchableOpacity
                    key={exam.id}
                    onPress={() => router.push(`/exam/${exam.id}` as any)}
                    className="bg-card border border-border rounded-2xl p-4"
                  >
                    <Text className="text-sm font-bold text-foreground">{exam.title}</Text>
                    <Text className="text-xs text-muted-foreground mt-1">
                      {exam.durationMinutes} phút · {exam.questions.length} câu
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            ) : (
              <View className="gap-3">
                <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row mb-1">
                  {EXAM_FILTER_OPTIONS.map((opt) => {
                    const active = examFilter === opt.id;
                    return (
                      <TouchableOpacity
                        key={opt.id}
                        onPress={() => setExamFilter(opt.id)}
                        className={`px-3 py-1.5 rounded-full border mr-2 ${
                          active
                            ? 'bg-primary border-primary'
                            : 'bg-card border-border'
                        }`}
                      >
                        <Text
                          className={`text-xs font-semibold ${
                            active ? 'text-primary-foreground' : 'text-muted-foreground'
                          }`}
                        >
                          {opt.label}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </ScrollView>

                {courseIndexLoading && !courseIndex ? (
                  <LoadingState label="Đang tải danh sách đề thi..." />
                ) : filteredR2Exams.length === 0 ? (
                  <EmptyRetryState
                    title="Chưa có đề phù hợp bộ lọc này"
                    subtitle="Chọn Tất cả hoặc làm mới dữ liệu môn học."
                    onRetry={refreshCourseIndex}
                  />
                ) : (
                  filteredR2Exams.map((entry) => {
                    const ex = entry.exam;
                    const primaryTitle = ex.sourceOrganization || ex.title;
                    const meta = [
                      ex.province,
                      ex.academicYear,
                      `${ex.duration} phút`,
                      `${ex.questionIds.length} câu`,
                    ]
                      .filter(Boolean)
                      .join(' · ');

                    return (
                      <TouchableOpacity
                        key={ex.id}
                        onPress={() =>
                          router.push(
                            `/r2-exam/${gradeCode}/${activeR2Course?.subject}/${ex.id}` as any
                          )
                        }
                        className="bg-card border border-border rounded-2xl p-4"
                      >
                        <View className="flex-row items-center justify-between gap-2 mb-1.5">
                          <View className="bg-primary/10 px-2 py-0.5 rounded-full">
                            <Text className="text-[11px] font-semibold text-primary">
                              {getExamTermBadge(ex.kind, ex.semester)}
                            </Text>
                          </View>
                          <FileText size={14} color={THEME_COLORS.textMuted} />
                        </View>
                        <Text className="text-sm font-bold text-foreground" numberOfLines={2}>
                          {primaryTitle}
                        </Text>
                        <Text className="text-xs text-muted-foreground mt-1" numberOfLines={1}>
                          {meta}
                        </Text>
                      </TouchableOpacity>
                    );
                  })
                )}
              </View>
            )}
          </View>
        )}

        {mode === 'practice' && (
          <View className="pb-10">
            {!activeLocalSubject ? (
              <View className="bg-card border border-border rounded-2xl p-4">
                <Text className="text-sm font-bold text-foreground mb-1">
                  Chưa có ngân hàng câu hỏi nhanh offline cho khối này
                </Text>
                <Text className="text-xs text-muted-foreground">
                  Hãy chuyển sang mục Lộ trình hoặc Đề thi R2 ở phía trên.
                </Text>
              </View>
            ) : (
              <>
                {selectedGrade === 'grade10' && activeLocalSubject.id === 'english' && (
                  <TouchableOpacity
                    onPress={() => router.push('/vocabulary' as any)}
                    activeOpacity={0.8}
                    className="mb-4 p-4 rounded-2xl bg-accent border border-accent-foreground/20 flex-row items-center gap-3"
                  >
                    <View className="w-10 h-10 rounded-xl bg-card items-center justify-center border border-accent-foreground/20">
                      <Layers size={18} color={THEME_COLORS.brandAction} />
                    </View>
                    <View className="flex-1">
                      <Text className="text-sm font-bold text-foreground">
                        Từ vựng Tiếng Anh 10
                      </Text>
                      <Text className="text-xs text-muted-foreground mt-0.5">
                        10 Units · Flashcard · Quiz · Chính tả
                      </Text>
                    </View>
                    <ChevronRight size={17} color={THEME_COLORS.brandAction} />
                  </TouchableOpacity>
                )}

                <View className="gap-3">
                  {activeLocalSubject.topics.map((topic, index) => {
                    const isAvailable = topic.questionCount > 0;
                    const mastery = isAvailable ? topicMastery[topic.id] : undefined;
                    const score = mastery?.score ?? 0;
                    const stars = mastery?.stars ?? 0;
                    const isMastered = !!mastery?.hasEnoughEvidence && score >= 80;

                    return (
                      <TouchableOpacity
                        key={topic.id}
                        disabled={!isAvailable}
                        accessibilityState={{ disabled: !isAvailable }}
                        onPress={() => router.push(`/practice/${topic.id}` as any)}
                        activeOpacity={0.75}
                        className={`bg-card border border-border p-4 rounded-2xl ${
                          isAvailable ? '' : 'opacity-60'
                        }`}
                      >
                        <View className="flex-row items-center justify-between mb-1.5">
                          <View className="flex-row items-center gap-2 flex-1 mr-2">
                            <View className="w-6 h-6 rounded-lg bg-primary/10 items-center justify-center">
                              <Text className="text-xs font-bold text-primary">{index + 1}</Text>
                            </View>
                            <Text
                              className="font-bold text-sm text-foreground flex-1"
                              numberOfLines={1}
                            >
                              {topic.title}
                            </Text>
                          </View>

                          <View className="flex-row items-center gap-0.5">
                            {[1, 2, 3].map((s) => (
                              <Star
                                key={s}
                                size={13}
                                color={s <= stars ? '#d97706' : '#cbd5e1'}
                                fill={s <= stars ? '#d97706' : 'transparent'}
                              />
                            ))}
                          </View>
                        </View>

                        <Text
                          className="text-xs text-muted-foreground mb-2.5 leading-relaxed"
                          numberOfLines={2}
                        >
                          {topic.description}
                        </Text>

                        <View className="w-full h-1.5 bg-muted rounded-full mb-3 overflow-hidden">
                          <View
                            style={{ width: `${Math.min(100, Math.max(0, score))}%` }}
                            className={`h-full rounded-full ${
                              isMastered ? 'bg-success' : score > 0 ? 'bg-primary' : 'bg-transparent'
                            }`}
                          />
                        </View>

                        <View className="flex-row items-center justify-between pt-2 border-t border-border">
                          <View className="flex-row items-center gap-3">
                            <View className="flex-row items-center gap-1">
                              <HelpCircle size={13} color={THEME_COLORS.primary} />
                              <Text className="text-xs text-muted-foreground font-medium">
                                {topic.questionCount} câu
                              </Text>
                            </View>
                            {isAvailable && (
                              <View className="flex-row items-center gap-1">
                                <Clock size={13} color={THEME_COLORS.warning} />
                                <Text className="text-xs text-muted-foreground font-medium">
                                  ~{topic.estimatedMinutes}p
                                </Text>
                              </View>
                            )}
                          </View>

                          <View className="flex-row items-center gap-1.5">
                            {score > 0 && (
                              <Text className="text-xs font-bold text-primary">{score}%</Text>
                            )}
                            <Text
                              className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                                isMastered
                                  ? 'bg-success/10 text-success'
                                  : score > 0
                                  ? 'bg-primary/10 text-primary'
                                  : 'bg-muted text-muted-foreground'
                              }`}
                            >
                              {!isAvailable
                                ? 'Đang bổ sung'
                                : isMastered
                                ? 'Đã làm chủ'
                                : score > 0
                                ? 'Đang học'
                                : 'Chưa học'}
                            </Text>
                          </View>
                        </View>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </>
            )}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

function LoadingState({ label }: { label: string }) {
  return (
    <View className="py-12 items-center justify-center">
      <ActivityIndicator color={THEME_COLORS.primary} size="large" />
      <Text className="text-xs text-muted-foreground mt-3">{label}</Text>
    </View>
  );
}

function EmptyRetryState({
  title,
  subtitle,
  onRetry,
}: {
  title: string;
  subtitle: string;
  onRetry: () => void;
}) {
  return (
    <View className="bg-card border border-border rounded-2xl p-5 items-center">
      <Text className="text-sm font-bold text-foreground text-center">{title}</Text>
      <Text className="text-xs text-muted-foreground text-center mt-1 mb-3">{subtitle}</Text>
      <TouchableOpacity
        onPress={onRetry}
        className="flex-row items-center gap-1.5 bg-primary px-4 py-2 rounded-xl"
      >
        <RefreshCw size={14} color={THEME_COLORS.primaryForeground} />
        <Text className="text-xs font-semibold text-primary-foreground">Thử lại</Text>
      </TouchableOpacity>
    </View>
  );
}
