import { SubjectCode, UserAttempt } from '../types';

export interface SubjectTheme {
  badge: string;
  text: string;
  bg: string;
  border: string;
  iconBg: string;
  iconColor: string;
  solid: string;
  dot: string;
}

export const getSubjectTheme = (subject: SubjectCode): SubjectTheme => {
  switch (subject) {
    case 'math':
      return {
        badge: 'bg-subject-math/10 text-subject-math border border-subject-math/25',
        text: 'text-subject-math font-semibold',
        bg: 'bg-subject-math/[0.06]',
        border: 'border-subject-math/20 shadow-xs',
        iconBg: 'bg-subject-math/10',
        iconColor: 'text-subject-math',
        solid: 'bg-subject-math hover:bg-subject-math/90 border-subject-math text-white dark:text-slate-950',
        dot: 'bg-subject-math'
      };
    case 'chemistry':
      return {
        badge: 'bg-subject-chemistry/10 text-subject-chemistry border border-subject-chemistry/25',
        text: 'text-subject-chemistry font-semibold',
        bg: 'bg-subject-chemistry/[0.06]',
        border: 'border-subject-chemistry/20 shadow-xs',
        iconBg: 'bg-subject-chemistry/10',
        iconColor: 'text-subject-chemistry',
        solid: 'bg-subject-chemistry hover:bg-subject-chemistry/90 border-subject-chemistry text-white dark:text-slate-950',
        dot: 'bg-subject-chemistry'
      };
    case 'physics':
      return {
        badge: 'bg-subject-physics/10 text-subject-physics border border-subject-physics/25',
        text: 'text-subject-physics font-semibold',
        bg: 'bg-subject-physics/[0.06]',
        border: 'border-subject-physics/20 shadow-xs',
        iconBg: 'bg-subject-physics/10',
        iconColor: 'text-subject-physics',
        solid: 'bg-subject-physics hover:bg-subject-physics/90 border-subject-physics text-white dark:text-slate-950',
        dot: 'bg-subject-physics'
      };
    case 'biology':
      return {
        badge: 'bg-subject-biology/10 text-subject-biology border border-subject-biology/25',
        text: 'text-subject-biology font-semibold',
        bg: 'bg-subject-biology/[0.06]',
        border: 'border-subject-biology/20 shadow-xs',
        iconBg: 'bg-subject-biology/10',
        iconColor: 'text-subject-biology',
        solid: 'bg-subject-biology hover:bg-subject-biology/90 border-subject-biology text-white dark:text-slate-950',
        dot: 'bg-subject-biology'
      };
    case 'history':
      return {
        badge: 'bg-subject-history/10 text-subject-history border border-subject-history/25',
        text: 'text-subject-history font-semibold',
        bg: 'bg-subject-history/[0.06]',
        border: 'border-subject-history/20 shadow-xs',
        iconBg: 'bg-subject-history/10',
        iconColor: 'text-subject-history',
        solid: 'bg-subject-history hover:bg-subject-history/90 border-subject-history text-white dark:text-slate-950',
        dot: 'bg-subject-history'
      };
    case 'english':
    default:
      return {
        badge: 'bg-subject-english/10 text-subject-english border border-subject-english/25',
        text: 'text-subject-english font-semibold',
        bg: 'bg-subject-english/[0.06]',
        border: 'border-subject-english/20 shadow-xs',
        iconBg: 'bg-subject-english/10',
        iconColor: 'text-subject-english',
        solid: 'bg-subject-english hover:bg-subject-english/90 border-subject-english text-white dark:text-slate-950',
        dot: 'bg-subject-english'
      };
  }
};

export interface DifficultyTheme {
  text: string;
  dotClass: string;
}

export const getDifficultyTheme = (difficulty: 'easy' | 'medium' | 'hard'): DifficultyTheme => {
  switch (difficulty) {
    case 'easy':
      return {
        text: 'Cơ bản',
        dotClass: 'bg-success'
      };
    case 'medium':
      return {
        text: 'Trung bình',
        dotClass: 'bg-warning'
      };
    case 'hard':
      return {
        text: 'Nâng cao',
        dotClass: 'bg-destructive'
      };
  }
};

export interface TierTheme {
  badgeStyle: string;
  lineStyle: string;
}

export const getTierTheme = (tierId: number): TierTheme => {
  switch (tierId) {
    case 1:
      return {
        badgeStyle: 'bg-brand-learning/10 border-brand-learning/25 text-brand-learning',
        lineStyle: 'border-brand-learning/25'
      };
    case 2:
      return {
        badgeStyle: 'bg-brand-ink/10 border-brand-ink/25 text-brand-ink',
        lineStyle: 'border-brand-ink/25'
      };
    case 3:
    default:
      return {
        badgeStyle: 'bg-brand-action/10 border-brand-action/25 text-brand-action',
        lineStyle: 'border-brand-action/25'
      };
  }
};
export const getStarsFromScore = (score: number): number => {
  if (score <= 3) {
    // Backwards compatibility migration: old format levels (0, 1, 2, 3)
    return score;
  }
  if (score < 40) return 0;
  if (score < 60) return 1;
  if (score < 80) return 2;
  return 3;
};

export const MIN_MASTERY_EVIDENCE = 5;

export interface MasteryEvidence {
  score: number;
  accuracy: number;
  evidenceCount: number;
  requiredEvidence: number;
  hasEnoughEvidence: boolean;
}

/**
 * Mastery is based only on the latest graded result for each distinct question.
 * Rewards and streaks are intentionally excluded from this measure.
 */
export const calculateMasteryEvidence = (
  attempts: UserAttempt[],
  availableQuestionCount?: number
): MasteryEvidence => {
  const latestByQuestion = new Map<string, UserAttempt>();
  for (const attempt of attempts) {
    const gradingStatus = (attempt as UserAttempt & { gradingStatus?: string }).gradingStatus;
    if (!attempt?.questionId || gradingStatus === 'pending' || (attempt.gradingMode === 'manual' && gradingStatus !== 'graded')) continue;
    const current = latestByQuestion.get(attempt.questionId);
    const currentTime = current ? Date.parse(current.createdAt) : Number.NEGATIVE_INFINITY;
    const nextTime = Date.parse(attempt.createdAt);
    if (!current || nextTime > currentTime || (nextTime === currentTime && attempt.id.localeCompare(current.id) > 0)) {
      latestByQuestion.set(attempt.questionId, attempt);
    }
  }

  const evidence = [...latestByQuestion.values()];
  const correctCount = evidence.filter(attempt => attempt.isCorrect).length;
  const accuracy = evidence.length ? correctCount / evidence.length : 0;
  const capacity = Number.isFinite(availableQuestionCount) && (availableQuestionCount ?? 0) > 0
    ? Math.floor(availableQuestionCount!)
    : MIN_MASTERY_EVIDENCE;
  const requiredEvidence = Math.max(1, Math.min(MIN_MASTERY_EVIDENCE, capacity));

  return {
    score: Math.round(accuracy * 100),
    accuracy,
    evidenceCount: evidence.length,
    requiredEvidence,
    hasEnoughEvidence: evidence.length >= requiredEvidence,
  };
};

export const calculateMasteryScore = (attempts: UserAttempt[]): number => {
  return calculateMasteryEvidence(attempts).score;
};
