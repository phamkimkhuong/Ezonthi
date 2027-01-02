import { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import {
  Play,
  BookOpen,
  ArrowRight,
  Bell,
  Bot,
  Clock,
  Award,
  ChevronRight,
  Gamepad2,
  Trophy,
  Layers,
} from 'lucide-react-native';
import { StreakBanner } from '../../components/StreakBanner';
import { ReminderModal } from '../../components/ReminderModal';
import { CompetencyChart } from '../../components/CompetencyChart';
import { GradeSelector } from '../../components/GradeSelector';
import { getSubjectsByGrade } from '../../services/dataService';
import { getExamsByGrade } from '../../services/examService';
import { useUserStore, GRADE_OPTIONS } from '../../stores';
import { THEME_COLORS, getSubjectColor } from '../../constants/theme';

export default function HomeScreen() {
  const router = useRouter();
  const [reminderModalVisible, setReminderModalVisible] = useState(false);
  const { user, selectedGrade } = useUserStore();

  const currentGradeSubjects = getSubjectsByGrade(selectedGrade);
  const activeExams = getExamsByGrade(selectedGrade);
  const quickSubject = currentGradeSubjects.find((s) => s.totalQuestions > 0);
  const quickTopic = quickSubject?.topics.find((t) => t.questionCount > 0);
  const activeGradeOption = GRADE_OPTIONS.find((g) => g.id === selectedGrade) || GRADE_OPTIONS[0];

  const greetingName = user?.displayName
    ? user.displayName
    : user?.email
    ? user.email.split('@')[0]
    : 'bạn';

  return (
    <ScrollView className="flex-1 bg-background px-4 py-3" showsVerticalScrollIndicator={false}>
      {/* Greeting */}
      <View className="flex-row items-center justify-between mb-2">
        <TouchableOpacity
          onPress={() => !user && router.push('/auth')}
          activeOpacity={0.8}
          className="flex-1 mr-3"
        >
          <Text className="text-2xl font-bold text-foreground font-reading-bold" numberOfLines={1}>
            Chào {greetingName}
          </Text>
          <Text className="text-xs text-muted-foreground mt-0.5">
            {user
              ? 'Sẵn sàng hoàn thành mục tiêu học tập hôm nay?'
              : 'Nhấn để đăng nhập và đồng bộ tiến độ với web'}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setReminderModalVisible(true)}
          accessibilityLabel="Cài đặt giờ nhắc học"
          activeOpacity={0.75}
          className="w-10 h-10 bg-card rounded-xl border border-border items-center justify-center"
        >
          <Bell size={18} color={THEME_COLORS.primary} />
        </TouchableOpacity>
      </View>

      <StreakBanner onPressReminder={() => setReminderModalVisible(true)} />

      <View className="my-1.5">
        <GradeSelector />
      </View>

      {/* Primary Action Card */}
      <View className="bg-card border border-border rounded-2xl p-4 my-2.5">
        <Text className="text-[11px] uppercase tracking-wider font-semibold text-primary mb-1">
          {quickTopic ? 'Nhiệm vụ gợi ý' : 'Khám phá lộ trình R2'}
        </Text>
        <Text className="text-lg font-bold text-foreground mb-1 font-reading-bold">
          {quickTopic ? quickTopic.title : `Mở lộ trình ${activeGradeOption.shortLabel}`}
        </Text>
        <Text className="text-xs text-muted-foreground mb-3.5 leading-relaxed">
          {quickTopic
            ? `${quickSubject?.name} · ${quickTopic.questionCount} câu luyện nhanh.`
            : 'Xem lý thuyết, công thức trọng tâm và đề thi thật các trường trên tab Môn học.'}
        </Text>
        <TouchableOpacity
          onPress={() =>
            quickTopic
              ? router.push(`/practice/${quickTopic.id}` as any)
              : router.push('/(tabs)/subjects')
          }
          activeOpacity={0.85}
          className="bg-primary py-3 px-4 rounded-xl flex-row items-center justify-center gap-2"
        >
          <Play size={16} color={THEME_COLORS.primaryForeground} fill={THEME_COLORS.primaryForeground} />
          <Text className="text-primary-foreground font-semibold text-sm">
            {quickTopic ? 'Bắt đầu luyện ngay' : 'Mở Lộ trình & Đề thi'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Quick Shortcuts Row: Chơi mà học + AI Tutor */}
      <View className="flex-row gap-2.5 my-1">
        <TouchableOpacity
          onPress={() => router.push('/(tabs)/play' as any)}
          activeOpacity={0.8}
          className="flex-1 bg-card border border-border rounded-2xl p-3.5"
        >
          <View className="w-9 h-9 rounded-xl bg-success/10 items-center justify-center mb-2">
            <Gamepad2 size={19} color={THEME_COLORS.success} />
          </View>
          <Text className="text-sm font-bold text-foreground">Chơi mà học</Text>
          <Text className="text-[11px] text-muted-foreground mt-0.5">
            Ghép cặp, Đúng/Sai, Phân loại
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.push('/ai-chat')}
          activeOpacity={0.8}
          className="flex-1 bg-card border border-border rounded-2xl p-3.5"
        >
          <View className="w-9 h-9 rounded-xl bg-primary/10 items-center justify-center mb-2">
            <Bot size={19} color={THEME_COLORS.primary} />
          </View>
          <Text className="text-sm font-bold text-foreground">Thầy EZ</Text>
          <Text className="text-[11px] text-muted-foreground mt-0.5">
            Hỏi phương pháp Socratic
          </Text>
        </TouchableOpacity>
      </View>

      {/* English 10 Vocabulary Card */}
      {selectedGrade === 'grade10' && (
        <TouchableOpacity
          onPress={() => router.push('/vocabulary' as any)}
          activeOpacity={0.8}
          className="bg-card border border-border rounded-2xl p-3.5 mt-2.5 flex-row items-center gap-3"
        >
          <View className="w-10 h-10 rounded-xl bg-accent items-center justify-center border border-accent-foreground/20">
            <Layers size={18} color={THEME_COLORS.brandAction} />
          </View>
          <View className="flex-1">
            <Text className="text-sm font-bold text-foreground">Từ vựng Tiếng Anh 10</Text>
            <Text className="text-xs text-muted-foreground">10 Units · Flashcard · Quiz · Chính tả</Text>
          </View>
          <ChevronRight size={18} color={THEME_COLORS.textMuted} />
        </TouchableOpacity>
      )}

      {/* Mock Exams Horizontal List */}
      <View className="mt-5 mb-2 flex-row items-center justify-between">
        <View className="flex-row items-center gap-1.5">
          <Award size={17} color={THEME_COLORS.warning} />
          <Text className="text-base font-bold text-foreground font-reading-bold">
            Đề luyện nhanh
          </Text>
        </View>
        <TouchableOpacity onPress={() => router.push('/(tabs)/subjects')}>
          <Text className="text-xs font-semibold text-primary">Kho 233 đề R2 →</Text>
        </TouchableOpacity>
      </View>

      {activeExams.length === 0 ? (
        <View className="bg-card border border-border rounded-2xl p-4 my-1">
          <Text className="text-xs text-muted-foreground leading-relaxed">
            Chưa có đề luyện nhanh offline cho {activeGradeOption.shortLabel}. Bạn có thể mở mục Đề thi R2 trong tab Môn học.
          </Text>
        </View>
      ) : (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row -mx-1 mb-2">
          {activeExams.map((exam) => (
            <TouchableOpacity
              key={exam.id}
              onPress={() => router.push(`/exam/${exam.id}` as any)}
              activeOpacity={0.8}
              className="w-60 bg-card border border-border p-4 rounded-2xl mx-1"
            >
              <View className="flex-row items-center justify-between mb-2">
                <View className="bg-muted px-2 py-0.5 rounded-full">
                  <Text className="text-[11px] font-semibold text-foreground">
                    {exam.subjectName}
                  </Text>
                </View>
                <View className="flex-row items-center gap-1">
                  <Clock size={12} color={THEME_COLORS.textMuted} />
                  <Text className="text-[11px] text-muted-foreground font-medium">
                    {exam.durationMinutes}p
                  </Text>
                </View>
              </View>
              <Text className="text-sm font-bold text-foreground mb-1" numberOfLines={2}>
                {exam.title}
              </Text>
              <Text className="text-xs text-muted-foreground">
                {exam.questions.length} câu hỏi
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}

      {/* Competency Chart */}
      <CompetencyChart />

      {/* Rank Shortcut */}
      <TouchableOpacity
        onPress={() => router.push('/(tabs)/rank' as any)}
        activeOpacity={0.8}
        className="bg-card border border-border rounded-2xl p-3.5 mb-4 flex-row items-center gap-3"
      >
        <View className="w-10 h-10 rounded-xl bg-warning/10 items-center justify-center">
          <Trophy size={18} color={THEME_COLORS.warning} />
        </View>
        <View className="flex-1">
          <Text className="text-sm font-bold text-foreground">Bảng xếp hạng thi đua</Text>
          <Text className="text-xs text-muted-foreground">Xem Top 20 toàn hệ thống</Text>
        </View>
        <ChevronRight size={18} color={THEME_COLORS.textMuted} />
      </TouchableOpacity>

      {/* Local Subjects Summary */}
      {currentGradeSubjects.length > 0 && (
        <>
          <View className="mt-1 mb-2 flex-row items-center justify-between">
            <Text className="text-base font-bold text-foreground font-reading-bold">
              Môn luyện nhanh
            </Text>
            <TouchableOpacity onPress={() => router.push('/(tabs)/subjects')}>
              <Text className="text-xs font-semibold text-primary">Xem tất cả →</Text>
            </TouchableOpacity>
          </View>
          <View className="gap-2.5 mb-8">
            {currentGradeSubjects.map((subject) => {
              const color = getSubjectColor(subject.id);
              return (
                <TouchableOpacity
                  key={subject.id}
                  onPress={() => router.push('/(tabs)/subjects')}
                  activeOpacity={0.75}
                  className="bg-card border border-border p-3.5 rounded-2xl flex-row items-center justify-between"
                >
                  <View className="flex-row items-center gap-3 flex-1">
                    <View
                      style={{ backgroundColor: `${color}15` }}
                      className="w-10 h-10 rounded-xl items-center justify-center"
                    >
                      <BookOpen size={19} color={color} />
                    </View>
                    <View className="flex-1">
                      <Text className="font-bold text-sm text-foreground">{subject.name}</Text>
                      <Text className="text-xs text-muted-foreground mt-0.5">
                        {subject.totalQuestions > 0
                          ? `${subject.totalQuestions} câu · ${subject.topics.length} chuyên đề`
                          : 'Đang bổ sung câu hỏi nhanh'}
                      </Text>
                    </View>
                  </View>
                  <ArrowRight size={17} color={THEME_COLORS.textMuted} />
                </TouchableOpacity>
              );
            })}
          </View>
        </>
      )}

      <ReminderModal
        visible={reminderModalVisible}
        onClose={() => setReminderModalVisible(false)}
      />
    </ScrollView>
  );
}
