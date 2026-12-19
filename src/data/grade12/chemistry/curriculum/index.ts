import type { CurriculumBundle } from '@/data/schema';
import { g12ChemistryCurriculumSources } from './sources';
import { g12ChemistryTextbookLessons } from './textbookMap';
import { g12ChemistryOfficialRequirements } from './officialRequirements';
import { g12ChemistryOutcomeManifest } from './outcomeManifest';

export { g12ChemistryTextbookLessons };

export const g12ChemistryCurriculum: CurriculumBundle = {
  sources: g12ChemistryCurriculumSources,
  lessons: g12ChemistryTextbookLessons,
  officialRequirements: g12ChemistryOfficialRequirements,
  outcomeManifest: g12ChemistryOutcomeManifest
};
