import type { CurriculumBundle } from '@/data/schema';
import { g12EnglishCurriculumSources } from './sources';
import { g12EnglishTextbookLessons } from './textbookMap';
import { g12EnglishOfficialRequirements } from './officialRequirements';
import { g12EnglishOutcomeManifest } from './outcomeManifest';

export { g12EnglishTextbookLessons };

export const g12EnglishCurriculum: CurriculumBundle = {
  sources: g12EnglishCurriculumSources,
  lessons: g12EnglishTextbookLessons,
  officialRequirements: g12EnglishOfficialRequirements,
  outcomeManifest: g12EnglishOutcomeManifest
};
