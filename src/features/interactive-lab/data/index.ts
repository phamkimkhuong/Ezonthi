import type { GradeCode, SubjectCode } from '@/types';
import type { InteractiveActivity } from '../types';
import { PHYSICS_10_KINEMATICS_ACTIVITIES } from './physics10Kinematics';
import { CHEMISTRY_10_PERIODIC_BONDING_ACTIVITIES } from './chemistry10PeriodicBonding';

const ALL_PILOT_ACTIVITIES: InteractiveActivity[] = [
  ...PHYSICS_10_KINEMATICS_ACTIVITIES,
  ...CHEMISTRY_10_PERIODIC_BONDING_ACTIVITIES,
];

export function getInteractiveActivitiesForCourse(
  grade: GradeCode,
  subject: SubjectCode
): InteractiveActivity[] {
  return ALL_PILOT_ACTIVITIES.filter(
    (activity) => activity.grade === grade && activity.subject === subject
  );
}

export function getInteractiveActivitiesForQuestionType(
  questionTypeId: string
): InteractiveActivity[] {
  return ALL_PILOT_ACTIVITIES.filter((activity) =>
    activity.questionTypeIds.includes(questionTypeId)
  );
}
