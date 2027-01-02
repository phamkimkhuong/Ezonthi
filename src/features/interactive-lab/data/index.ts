import type { GradeCode, SubjectCode } from '../../../types';
import type { InteractiveActivity } from '../types';
import { PHYSICS_10_KINEMATICS_ACTIVITIES } from './physics10Kinematics';
import { PHYSICS_10_DYNAMICS_ACTIVITIES } from './physics10Dynamics';
import { PHYSICS_10_ENERGY_ACTIVITIES } from './physics10Energy';
import { PHYSICS_10_MOMENTUM_ACTIVITIES } from './physics10Momentum';
import { CHEMISTRY_10_ATOM_ACTIVITIES } from './chemistry10Atom';
import { CHEMISTRY_10_PERIODIC_BONDING_ACTIVITIES } from './chemistry10PeriodicBonding';
import { CHEMISTRY_10_REDOX_ACTIVITIES } from './chemistry10Redox';
import { CHEMISTRY_10_ENERGY_ACTIVITIES } from './chemistry10Energy';
import { BIOLOGY_10_INTERACTIVE_ACTIVITIES } from './biology10Interactive';
import { HISTORY_10_INTERACTIVE_ACTIVITIES } from './history10Interactive';
import { ENGLISH_10_INTERACTIVE_ACTIVITIES } from './english10Interactive';
import { MATH_10_INTERACTIVE_ACTIVITIES } from './math10Interactive';

const ALL_PILOT_ACTIVITIES: InteractiveActivity[] = [
  // Vật lí 10 — Chương 1–4
  ...PHYSICS_10_KINEMATICS_ACTIVITIES,
  ...PHYSICS_10_DYNAMICS_ACTIVITIES,
  ...PHYSICS_10_ENERGY_ACTIVITIES,
  ...PHYSICS_10_MOMENTUM_ACTIVITIES,
  // Hóa học 10 — Chương 1–5
  ...CHEMISTRY_10_ATOM_ACTIVITIES,
  ...CHEMISTRY_10_PERIODIC_BONDING_ACTIVITIES,
  ...CHEMISTRY_10_REDOX_ACTIVITIES,
  ...CHEMISTRY_10_ENERGY_ACTIVITIES,
  // Sinh học 10 — Chuyên đề 1–3
  ...BIOLOGY_10_INTERACTIVE_ACTIVITIES,
  // Lịch sử 10 — Chủ đề 3, 4, 6
  ...HISTORY_10_INTERACTIVE_ACTIVITIES,
  // Tiếng Anh 10 — Unit 1–3
  ...ENGLISH_10_INTERACTIVE_ACTIVITIES,
  // Toán 10 — Chương 1, 3, 5
  ...MATH_10_INTERACTIVE_ACTIVITIES,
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
