import type { OutcomeManifestEntry } from '@/data/schema';

const entry = (
  outcomeId: string,
  officialRequirementId: string,
  lessonId: string,
  moduleId: string
): OutcomeManifestEntry => ({
  outcomeId,
  courseId: 'grade12:english',
  moduleId,
  scope: 'core',
  scopeBasis: 'official_required',
  officialRequirementIds: [officialRequirementId],
  lessonIds: [lessonId],
  reviewStatus: 'source_checked',
  contentVersion: '0.1.0',
  lastVerifiedAt: '2026-12-20'
});

const UNITS = [
  [1, 1], [2, 4], [3, 7], [4, 10], [5, 13],
  [6, 16], [7, 19], [8, 22], [9, 25], [10, 28]
];

export const g12EnglishOutcomeManifest: OutcomeManifestEntry[] = UNITS.flatMap(([u, startL]) => [
  entry(`out-eng12-m${u}-01`, `eng12-off-u${u}-pron-vocab`, `eng12-gs-l${startL}`, `eng12-m${u}`),
  entry(`out-eng12-m${u}-02`, `eng12-off-u${u}-grammar`, `eng12-gs-l${startL + 1}`, `eng12-m${u}`),
  entry(`out-eng12-m${u}-03`, `eng12-off-u${u}-read-write`, `eng12-gs-l${startL + 2}`, `eng12-m${u}`)
]);
