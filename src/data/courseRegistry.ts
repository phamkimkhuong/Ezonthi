import type { GradeCode, SubjectCode } from '@/types';
import type { CourseDataBundle, CourseId } from './schema';

type CourseBundleLoader = () => Promise<CourseDataBundle>;

const courseBundleLoaders: Partial<Record<CourseId, CourseBundleLoader>> = {
  'grade12:math': () =>
    import('./grade12/math/course').then(module => module.g12MathCourse),
  'grade12:physics': () =>
    import('./grade12/physics/course').then(module => module.g12PhysicsCourse),
  'grade12:chemistry': () =>
    import('./grade12/chemistry/course').then(module => module.g12ChemistryCourse),
  'grade12:english': () =>
    import('./grade12/english/course').then(module => module.g12EnglishCourse),
  'grade12:biology': () =>
    import('./grade12/biology/course').then(module => module.g12BiologyCourse),
  'grade11:physics': () =>
    import('./grade11/physics/course').then(module => module.g11PhysicsCourse),
  'grade11:math': () =>
    import('./grade11/math/course').then(module => module.g11MathCourse),
  'grade11:english': () =>
    import('./grade11/english/course').then(module => module.g11EnglishCourse),
  'grade11:biology': () =>
    import('./grade11/biology/course').then(module => module.g11BiologyCourse)
};

export const getCourseId = (
  grade: GradeCode,
  subject: SubjectCode
): CourseId => `${grade}:${subject}`;

export const loadRegisteredCourseBundle = async (
  grade: GradeCode,
  subject: SubjectCode
): Promise<CourseDataBundle | undefined> => {
  const loader = courseBundleLoaders[getCourseId(grade, subject)];
  return loader?.();
};

export const hasRegisteredCourseBundle = (
  grade: GradeCode,
  subject: SubjectCode
): boolean => Boolean(courseBundleLoaders[getCourseId(grade, subject)]);
