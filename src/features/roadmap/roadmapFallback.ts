import { getQuestionTypes, getTopics } from '@/data';
import type { GradeCode, SubjectCode } from '@/types';
import type {
  RoadmapQuestionType,
  RoadmapSubType,
  RoadmapTopic,
} from '@/types/roadmapContract';

/**
 * Chuyển đổi dữ liệu lộ trình đã nạp cục bộ từ Course Registry sang định dạng
 * RoadmapContract để UI hoạt động bình thường cả khi gói JSON trên R2 chưa được đồng bộ.
 */
export function getFallbackRoadmapQuestionTypes(
  grade: GradeCode,
  subject: SubjectCode
): RoadmapQuestionType[] {
  return getQuestionTypes(grade, subject).map((qt) => {
    const subTypes: RoadmapSubType[] | undefined = qt.subTypes?.map((st) => ({
      ...(st.id ? { id: st.id } : {}),
      name: st.name,
      example: st.example,
      ...(st.note ? { note: st.note } : {}),
      ...(st.recognitionSigns ? { recognitionSigns: st.recognitionSigns } : {}),
    }));

    return {
      id: qt.id,
      topicId: qt.topicId,
      name: qt.name,
      slug: qt.slug,
      difficulty: qt.difficulty,
      examFrequency: qt.examFrequency,
      description: qt.description,
      recognitionSigns: qt.recognitionSigns,
      solvingSteps: qt.solvingSteps,
      commonMistakes: qt.commonMistakes,
      ...(qt.theory ? { theory: qt.theory } : {}),
      ...(subTypes ? { subTypes } : {}),
      ...(qt.theoryCheckpoints ? { theoryCheckpoints: qt.theoryCheckpoints } : {}),
      ...(qt.exampleQuestionId ? { exampleQuestionId: qt.exampleQuestionId } : {}),
    };
  });
}

export function getFallbackRoadmapTopics(
  grade: GradeCode,
  subject: SubjectCode
): RoadmapTopic[] {
  const questionTypes = getQuestionTypes(grade, subject);

  return getTopics(grade, subject).map((topic) => {
    const childTypeIds = questionTypes
      .filter((qt) => qt.topicId === topic.id)
      .map((qt) => qt.id);
    const difficulty =
      topic.tier === 3 ? 'hard' : topic.tier === 2 ? 'medium' : 'easy';

    return {
      id: topic.id,
      name: topic.name,
      slug: topic.slug,
      orderIndex: topic.orderIndex,
      tier: topic.tier,
      description: `Kiến thức trọng tâm và phương pháp giải ${topic.name}`,
      estimatedMinutes: childTypeIds.length > 0 ? childTypeIds.length * 30 : 60,
      difficulty,
      questionTypeIds: childTypeIds,
    };
  });
}
