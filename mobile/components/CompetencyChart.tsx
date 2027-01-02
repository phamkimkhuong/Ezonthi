import { View, Text } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { Award, TrendingUp } from 'lucide-react-native';
import { useUserStore } from '../stores';
import { getSubjectsByGrade } from '../services/dataService';

export const CompetencyChart: React.FC = () => {
  const { topicMastery, selectedGrade } = useUserStore();
  const currentSubjects = getSubjectsByGrade(selectedGrade);

  // Tính toán % năng lực cho từng môn học dựa trên topicMastery của khối lớp hiện tại
  const subjectStats = currentSubjects.map((subject) => {
    let totalScore = 0;
    const topicCount = subject.topics.length;

    subject.topics.forEach((topic) => {
      const mastery = topicMastery[topic.id];
      if (mastery) {
        totalScore += mastery.score;
      }
    });

    const averageScore = topicCount > 0 ? Math.round(totalScore / topicCount) : 0;
    return {
      id: subject.id,
      name: subject.name,
      color: subject.color,
      score: Math.min(100, averageScore),
    };
  });

  // Điểm năng lực tổng thể trung bình
  const overallCompetency =
    subjectStats.length > 0
      ? Math.round(subjectStats.reduce((acc, curr) => acc + curr.score, 0) / subjectStats.length)
      : 0;

  // Tính toán vòng tròn SVG Circular Progress
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (circumference * overallCompetency) / 100;

  const gradeBadgeText =
    selectedGrade === 'grade9'
      ? 'Tuyển sinh Vào 10'
      : selectedGrade === 'grade11'
      ? 'Khối 11 Phân Hóa'
      : selectedGrade === 'grade12'
      ? 'Tốt nghiệp THPT'
      : 'Chuẩn GDPT 2018';

  const gradeSubText =
    selectedGrade === 'grade9'
      ? 'Độ sẵn sàng thi tuyển sinh vào 10'
      : selectedGrade === 'grade11'
      ? 'Mức độ nắm vững kiến thức lớp 11'
      : selectedGrade === 'grade12'
      ? 'Ôn luyện tốt nghiệp THPT lớp 12'
      : 'Độ vững vàng kiến thức lớp 10';

  return (
    <View className="bg-card border border-border rounded-2xl p-4 my-3">
      <View className="flex-row items-center justify-between mb-3.5">
        <View className="flex-row items-center gap-2.5 flex-1 mr-2">
          <View className="w-8 h-8 rounded-xl bg-primary/10 items-center justify-center">
            <TrendingUp size={16} color="#0b5cc4" />
          </View>
          <View className="flex-1">
            <Text className="text-foreground font-bold text-sm">Đánh giá năng lực</Text>
            <Text className="text-xs text-muted-foreground" numberOfLines={1}>{gradeSubText}</Text>
          </View>
        </View>

        <View className="bg-primary/10 px-2.5 py-1 rounded-full">
          <Text className="text-[11px] font-semibold text-primary">{gradeBadgeText}</Text>
        </View>
      </View>

      <View className="flex-row items-center justify-between bg-background p-3.5 rounded-xl border border-border mb-4">
        <View className="flex-1 pr-3">
          <Text className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
            Trung bình các môn đã học
          </Text>
          <View className="flex-row items-baseline mt-1 mb-1">
            <Text className="text-2xl font-bold text-foreground">{overallCompetency}%</Text>
            <Text className="text-xs text-muted-foreground font-medium ml-2">
              {overallCompetency >= 80 ? 'Khá vững' : overallCompetency >= 50 ? 'Đang tiến bộ' : 'Chưa đủ dữ liệu'}
            </Text>
          </View>
          <Text className="text-[11px] text-muted-foreground leading-relaxed">
            Dựa trên độ chính xác các câu hỏi luyện tập nhanh trên máy.
          </Text>
        </View>

        <View className="w-20 h-20 items-center justify-center">
          <Svg width="80" height="80" viewBox="0 0 90 90">
            <Circle
              cx="45"
              cy="45"
              r={radius}
              stroke="#dce5f0"
              strokeWidth="7"
              fill="transparent"
            />
            <Circle
              cx="45"
              cy="45"
              r={radius}
              stroke="#0b5cc4"
              strokeWidth="7"
              strokeDasharray={`${circumference} ${circumference}`}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              fill="transparent"
              rotation="-90"
              origin="45, 45"
            />
          </Svg>
          <View className="absolute items-center justify-center">
            <Award size={18} color="#0b5cc4" />
          </View>
        </View>
      </View>

      {subjectStats.length > 0 && (
        <>
          <Text className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-2.5">
            Phân bố {subjectStats.length} môn luyện nhanh
          </Text>
          <View className="gap-2.5">
            {subjectStats.map((sub) => (
              <View key={sub.id}>
                <View className="flex-row items-center justify-between mb-1">
                  <View className="flex-row items-center gap-1.5">
                    <View
                      style={{ backgroundColor: sub.color }}
                      className="w-2 h-2 rounded-full"
                    />
                    <Text className="text-xs font-semibold text-foreground">{sub.name}</Text>
                  </View>
                  <Text className="text-xs font-bold text-muted-foreground">{sub.score}%</Text>
                </View>

                <View className="h-2 bg-muted rounded-full overflow-hidden">
                  <View
                    style={{
                      width: `${Math.max(0, Math.min(100, sub.score))}%`,
                      backgroundColor: sub.color,
                    }}
                    className="h-full rounded-full"
                  />
                </View>
              </View>
            ))}
          </View>
        </>
      )}
    </View>
  );
};
