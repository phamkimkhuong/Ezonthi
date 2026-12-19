import type { OutcomeManifestEntry } from '@/data/schema';

const entry = (
  outcomeId: string,
  officialRequirementId: string,
  lessonId: string,
  moduleId: string
): OutcomeManifestEntry => ({
  outcomeId,
  courseId: 'grade12:chemistry',
  moduleId,
  scope: 'core',
  scopeBasis: 'official_required',
  officialRequirementIds: [officialRequirementId],
  lessonIds: [lessonId],
  reviewStatus: 'source_checked',
  contentVersion: '0.1.0',
  lastVerifiedAt: '2026-12-19'
});

export const g12ChemistryOutcomeManifest: OutcomeManifestEntry[] = [
  entry('out-chem12-m1-01', 'chem12-official-ch1-ester-lipid', 'chem12-kntt-l1', 'chem12-m1'),
  entry('out-chem12-m1-02', 'chem12-official-ch1-soap-detergent', 'chem12-kntt-l2', 'chem12-m1'),

  entry('out-chem12-m2-01', 'chem12-official-ch2-glucose-fructose', 'chem12-kntt-l3', 'chem12-m2'),
  entry('out-chem12-m2-02', 'chem12-official-ch2-saccharose-maltose', 'chem12-kntt-l4', 'chem12-m2'),
  entry('out-chem12-m2-03', 'chem12-official-ch2-starch-cellulose', 'chem12-kntt-l5', 'chem12-m2'),

  entry('out-chem12-m3-01', 'chem12-official-ch3-amine', 'chem12-kntt-l6', 'chem12-m3'),
  entry('out-chem12-m3-02', 'chem12-official-ch3-amino-acid-peptide', 'chem12-kntt-l7', 'chem12-m3'),
  entry('out-chem12-m3-03', 'chem12-official-ch3-protein-enzyme', 'chem12-kntt-l8', 'chem12-m3'),

  entry('out-chem12-m4-01', 'chem12-official-ch4-polymer-general', 'chem12-kntt-l9', 'chem12-m4'),
  entry('out-chem12-m4-02', 'chem12-official-ch4-polymer-materials', 'chem12-kntt-l10', 'chem12-m4'),

  entry('out-chem12-m5-01', 'chem12-official-ch5-electrode-cell', 'chem12-kntt-l11', 'chem12-m5'),
  entry('out-chem12-m5-02', 'chem12-official-ch5-electrolysis', 'chem12-kntt-l12', 'chem12-m5'),

  entry('out-chem12-m6-01', 'chem12-official-ch6-metal-bond', 'chem12-kntt-l13', 'chem12-m6'),
  entry('out-chem12-m6-02', 'chem12-official-ch6-metal-properties', 'chem12-kntt-l14', 'chem12-m6'),
  entry('out-chem12-m6-03', 'chem12-official-ch6-metal-extraction', 'chem12-kntt-l15', 'chem12-m6'),
  entry('out-chem12-m6-04', 'chem12-official-ch6-alloy', 'chem12-kntt-l16', 'chem12-m6'),
  entry('out-chem12-m6-05', 'chem12-official-ch6-corrosion', 'chem12-kntt-l17', 'chem12-m6'),

  entry('out-chem12-m7-01', 'chem12-official-ch7-group-ia', 'chem12-kntt-l18', 'chem12-m7'),
  entry('out-chem12-m7-02', 'chem12-official-ch7-group-iia', 'chem12-kntt-l19', 'chem12-m7'),

  entry('out-chem12-m8-01', 'chem12-official-ch8-transition-metals', 'chem12-kntt-l20', 'chem12-m8'),
  entry('out-chem12-m8-02', 'chem12-official-ch8-complex-intro', 'chem12-kntt-l21', 'chem12-m8'),
  entry('out-chem12-m8-03', 'chem12-official-ch8-complex-apps', 'chem12-kntt-l22', 'chem12-m8')
];
