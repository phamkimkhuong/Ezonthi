import React from 'react';
import { View, Text, Pressable } from 'react-native';
import * as Haptics from 'expo-haptics';
import { GraduationCap } from 'lucide-react-native';
import { useUserStore, GradeId, GRADE_OPTIONS } from '../stores';
import { THEME_COLORS } from '../constants/theme';

export interface GradeSelectorProps {
  compact?: boolean;
  onGradeChange?: (grade: GradeId) => void;
  containerClassName?: string;
}

export const GradeSelector: React.FC<GradeSelectorProps> = ({
  compact = false,
  onGradeChange,
  containerClassName = '',
}) => {
  const selectedGrade = useUserStore((s) => s.selectedGrade) || 'grade9';
  const setGrade = useUserStore((s) => s.setGrade);

  const handleSelectGrade = async (gradeId: GradeId) => {
    if (gradeId === selectedGrade) return;
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch {
      // Thiết bị không hỗ trợ haptic
    }
    setGrade(gradeId);
    onGradeChange?.(gradeId);
  };

  const activeOption = GRADE_OPTIONS.find((g) => g.id === selectedGrade) || GRADE_OPTIONS[0];

  return (
    <View className={`w-full ${containerClassName}`}>
      <View className="flex-row items-center p-1 rounded-xl bg-muted border border-border">
        {GRADE_OPTIONS.map((option) => {
          const isSelected = option.id === selectedGrade;
          return (
            <Pressable
              key={option.id}
              onPress={() => handleSelectGrade(option.id)}
              style={({ pressed }) => ({ opacity: pressed ? 0.85 : 1 })}
              className={`flex-1 py-2 px-1.5 rounded-lg items-center justify-center ${
                isSelected ? 'bg-card border border-border' : 'bg-transparent'
              }`}
            >
              <Text
                className={`text-xs ${
                  isSelected ? 'text-primary font-bold' : 'text-muted-foreground font-medium'
                }`}
                numberOfLines={1}
              >
                {option.id === 'grade9' ? 'Lớp 9' : option.shortLabel}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {!compact && (
        <View className="flex-row items-center justify-between mt-2 px-1">
          <View className="flex-row items-center gap-1.5">
            <GraduationCap size={14} color={THEME_COLORS.primary} />
            <Text className="text-xs text-muted-foreground font-medium">
              {activeOption.label}
            </Text>
          </View>
          <View className="px-2 py-0.5 rounded-full bg-primary/10 border border-primary/20">
            <Text className="text-[11px] font-semibold text-primary">
              {activeOption.badge}
            </Text>
          </View>
        </View>
      )}
    </View>
  );
};
