import type { OutcomeManifestEntry } from '@/data/schema';

const entry = (
  outcomeId: string,
  officialRequirementId: string,
  lessonId: string,
  moduleId: string
): OutcomeManifestEntry => ({
  outcomeId,
  courseId: 'grade12:physics',
  moduleId,
  scope: 'core',
  scopeBasis: 'official_required',
  officialRequirementIds: [officialRequirementId],
  lessonIds: [lessonId],
  reviewStatus: 'source_checked',
  contentVersion: '0.1.0',
  lastVerifiedAt: '2026-12-19'
});

export const g12PhysicsOutcomeManifest: OutcomeManifestEntry[] = [
  entry('out-phy12-m1-01', 'phy12-official-ch1-matter-phase', 'phy12-kntt-l1', 'phy12-m1'),
  entry('out-phy12-m1-02', 'phy12-official-ch1-internal-energy', 'phy12-kntt-l2', 'phy12-m1'),
  entry('out-phy12-m1-03', 'phy12-official-ch1-temperature-scales', 'phy12-kntt-l3', 'phy12-m1'),
  entry('out-phy12-m1-04', 'phy12-official-ch1-specific-heat', 'phy12-kntt-l4', 'phy12-m1'),
  entry('out-phy12-m1-05', 'phy12-official-ch1-latent-fusion', 'phy12-kntt-l5', 'phy12-m1'),
  entry('out-phy12-m1-06', 'phy12-official-ch1-latent-vapor', 'phy12-kntt-l6', 'phy12-m1'),

  entry('out-phy12-m2-01', 'phy12-official-ch2-kinetic-model', 'phy12-kntt-l7', 'phy12-m2'),
  entry('out-phy12-m2-02', 'phy12-official-ch2-boyle', 'phy12-kntt-l8', 'phy12-m2'),
  entry('out-phy12-m2-03', 'phy12-official-ch2-charles', 'phy12-kntt-l9', 'phy12-m2'),
  entry('out-phy12-m2-04', 'phy12-official-ch2-ideal-gas-eq', 'phy12-kntt-l10', 'phy12-m2'),
  entry('out-phy12-m2-05', 'phy12-official-ch2-pressure-ke', 'phy12-kntt-l11', 'phy12-m2'),

  entry('out-phy12-m3-01', 'phy12-official-ch3-magnetic-field', 'phy12-kntt-l12', 'phy12-m3'),
  entry('out-phy12-m3-02', 'phy12-official-ch3-magnetic-force', 'phy12-kntt-l13', 'phy12-m3'),
  entry('out-phy12-m3-03', 'phy12-official-ch3-flux-induction', 'phy12-kntt-l14', 'phy12-m3'),
  entry('out-phy12-m3-04', 'phy12-official-ch3-ac-generator', 'phy12-kntt-l15', 'phy12-m3'),
  entry('out-phy12-m3-05', 'phy12-official-ch3-induction-apps', 'phy12-kntt-l16', 'phy12-m3'),
  entry('out-phy12-m3-06', 'phy12-official-ch3-em-wave', 'phy12-kntt-l17', 'phy12-m3'),

  entry('out-phy12-m4-01', 'phy12-official-ch4-nucleus-structure', 'phy12-kntt-l18', 'phy12-m4'),
  entry('out-phy12-m4-02', 'phy12-official-ch4-binding-reaction', 'phy12-kntt-l19', 'phy12-m4'),
  entry('out-phy12-m4-03', 'phy12-official-ch4-radioactivity', 'phy12-kntt-l20', 'phy12-m4'),
  entry('out-phy12-m4-04', 'phy12-official-ch4-nuclear-industry', 'phy12-kntt-l21', 'phy12-m4')
];
