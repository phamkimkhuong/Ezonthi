import type { OutcomeManifestEntry } from '@/data/schema';

const entry = (
  outcomeId: string,
  officialRequirementId: string,
  lessonId: string,
  moduleId: string
): OutcomeManifestEntry => ({
  outcomeId,
  courseId: 'grade12:biology',
  moduleId,
  scope: 'core',
  scopeBasis: 'official_required',
  officialRequirementIds: [officialRequirementId],
  lessonIds: [lessonId],
  reviewStatus: 'source_checked',
  contentVersion: '0.1.0',
  lastVerifiedAt: '2026-12-22'
});

const ITEMS: Array<[number, number, number]> = [
  [1, 1, 1], [1, 2, 2], [1, 3, 3], [1, 4, 4], [1, 5, 5],
  [2, 1, 6], [2, 2, 7], [2, 3, 8], [2, 4, 9], [2, 5, 10], [2, 6, 11],
  [3, 1, 12], [3, 2, 13],
  [4, 1, 14],
  [5, 1, 15], [5, 2, 16], [5, 3, 17],
  [6, 1, 18], [6, 2, 19],
  [7, 1, 20], [7, 2, 21], [7, 3, 22],
  [8, 1, 23], [8, 2, 24]
];

export const g12BiologyOutcomeManifest: OutcomeManifestEntry[] = ITEMS.map(([m, idx, l]) =>
  entry(
    `out-bio12-m${m}-${String(idx).padStart(2, '0')}`,
    `bio12-off-m${m}-${String(idx).padStart(2, '0')}`,
    `bio12-kntt-l${l}`,
    `bio12-m${m}`
  )
);
