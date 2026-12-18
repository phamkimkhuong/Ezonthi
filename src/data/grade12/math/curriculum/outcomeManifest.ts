import type { OutcomeManifestEntry } from '@/data/schema';

const entry = (
  outcomeId: string,
  officialRequirementId: string,
  lessonId: string,
  moduleId: string
): OutcomeManifestEntry => ({
  outcomeId,
  courseId: 'grade12:math',
  moduleId,
  scope: 'core',
  scopeBasis: 'official_required',
  officialRequirementIds: [officialRequirementId],
  lessonIds: [lessonId],
  reviewStatus: 'source_checked',
  contentVersion: '0.1.0',
  lastVerifiedAt: '2026-12-18'
});

export const g12MathOutcomeManifest: OutcomeManifestEntry[] = [
  entry('out-math12-m1-01', 'math12-official-ch1-monotonic-extrema', 'math12-kntt-l1', 'math12-m1'),
  entry('out-math12-m1-02', 'math12-official-ch1-min-max', 'math12-kntt-l2', 'math12-m1'),
  entry('out-math12-m1-03', 'math12-official-ch1-asymptotes', 'math12-kntt-l3', 'math12-m1'),
  entry('out-math12-m1-04', 'math12-official-ch1-graph-survey', 'math12-kntt-l4', 'math12-m1'),
  entry('out-math12-m1-05', 'math12-official-ch1-applications', 'math12-kntt-l5', 'math12-m1'),
  entry('out-math12-m2-01', 'math12-official-ch2-vectors', 'math12-kntt-l6', 'math12-m2'),
  entry('out-math12-m2-02', 'math12-official-ch2-coordinates', 'math12-kntt-l7', 'math12-m2'),
  entry('out-math12-m2-03', 'math12-official-ch2-coord-ops', 'math12-kntt-l8', 'math12-m2'),
  entry('out-math12-m3-01', 'math12-official-ch3-range-iqr', 'math12-kntt-l9', 'math12-m3'),
  entry('out-math12-m3-02', 'math12-official-ch3-variance', 'math12-kntt-l10', 'math12-m3')
];
