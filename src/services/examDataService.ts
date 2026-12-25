/**
 * EXTERNAL EXAM DATA SERVICE (Cloudflare R2 Lazy Loader)
 *
 * Quản lý mục lục và tải lười từng gói đề thi (`exam.json`) từ Cloudflare R2 CDN.
 * - Mục lục môn học (`exams/<grade>/<subject>/index.json`): Cache-First SWR nhẹ (~vài KB).
 * - Chi tiết đề (`exams/<grade>/<subject>/<examId>/exam.json`): chỉ fetch khi học sinh
 *   bắt đầu làm bài, khôi phục bài dở, xem lại kết quả hoặc mở câu sai trong Sổ lỗi sai.
 */

import type {
  AssessmentBlueprint,
  ExternalExamCourseIndex,
  ExternalExamGlobalIndex,
  ExternalExamPackage,
  GradeCode,
  MockExam,
  Question,
  Solution,
  SubjectCode,
} from '@/types';
import { resolveR2AssetUrl } from '@/utils/r2Assets';
import { normalizeChoiceOptions, type RawChoiceOption } from '@/features/exam-engine/utils/examFormatters';

const GLOBAL_INDEX_STORAGE_KEY = 'ez_exams_global_index_v1';
const COURSE_INDEX_STORAGE_PREFIX = 'ez_exams_course_index_v1_';
const PACKAGE_STORAGE_PREFIX = 'ez_exams_pkg_v1_';
const PACKAGE_LRU_KEY = 'ez_exams_pkg_lru_v1';
const MAX_CACHED_PACKAGES = 12;

type CourseKey = `${GradeCode}:${SubjectCode}`;

class ExamDataServiceClass {
  private memoryGlobalIndex: ExternalExamGlobalIndex | null = null;
  private memoryCourseIndices = new Map<CourseKey, ExternalExamCourseIndex>();
  private memoryPackages = new Map<string, ExternalExamPackage>();
  private memoryQuestionsByCourse = new Map<CourseKey, Map<string, Question>>();
  private memorySolutionsByCourse = new Map<CourseKey, Map<string, Solution>>();

  private inFlightGlobalIndex: Promise<ExternalExamGlobalIndex | null> | null = null;
  private inFlightCourseIndices = new Map<CourseKey, Promise<ExternalExamCourseIndex | null>>();
  private inFlightPackages = new Map<string, Promise<ExternalExamPackage>>();
  private listeners = new Set<() => void>();
  private revision = 0;

  public getRevision(): number {
    return this.revision;
  }

  public subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify(): void {
    this.revision += 1;
    this.listeners.forEach(fn => {
      try {
        fn();
      } catch (err) {
        console.error('Lỗi listener ExamDataService:', err);
      }
    });
  }

  private isBrowser(): boolean {
    return typeof window !== 'undefined' && typeof fetch === 'function';
  }

  private isDev(): boolean {
    return typeof import.meta !== 'undefined' && Boolean(import.meta.env?.DEV);
  }

  private async fetchJson<T>(relativePath: string): Promise<T | null> {
    if (!this.isBrowser()) return null;
    const cleanPath = relativePath.replace(/^\/+/, '');
    const candidates = this.isDev()
      ? [`/__local-r2/${cleanPath}`, resolveR2AssetUrl(cleanPath)]
      : [resolveR2AssetUrl(cleanPath)];

    for (const url of candidates) {
      try {
        const res = await fetch(url, { cache: 'no-cache' });
        if (!res.ok) continue;
        return (await res.json()) as T;
      } catch {
        // Thử URL dự phòng tiếp theo nếu lỗi mạng hoặc CORS cục bộ
      }
    }
    return null;
  }

  private readStorageJson<T>(key: string): T | null {
    if (typeof localStorage === 'undefined') return null;
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : null;
    } catch {
      return null;
    }
  }

  private writeStorageJson(key: string, value: unknown): void {
    if (typeof localStorage === 'undefined') return;
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Bỏ qua nếu trình duyệt đầy bộ nhớ cục bộ
    }
  }

  private async getGlobalIndex(): Promise<ExternalExamGlobalIndex | null> {
    if (!this.isBrowser()) return null;
    if (this.memoryGlobalIndex) {
      return this.memoryGlobalIndex;
    }

    const cached = this.readStorageJson<ExternalExamGlobalIndex>(GLOBAL_INDEX_STORAGE_KEY);
    if (cached && cached.schemaVersion === '1.0.0' && cached.courses) {
      this.memoryGlobalIndex = cached;
      void this.revalidateGlobalIndex();
      return cached;
    }

    return this.revalidateGlobalIndex();
  }

  private async revalidateGlobalIndex(): Promise<ExternalExamGlobalIndex | null> {
    if (!this.isBrowser()) return null;
    if (this.inFlightGlobalIndex) return this.inFlightGlobalIndex;

    this.inFlightGlobalIndex = (async () => {
      const fresh = await this.fetchJson<ExternalExamGlobalIndex>('exams/index.json');
      if (fresh && fresh.schemaVersion === '1.0.0' && fresh.courses) {
        const prevUpdated = this.memoryGlobalIndex?.updatedAt;
        this.memoryGlobalIndex = fresh;
        this.writeStorageJson(GLOBAL_INDEX_STORAGE_KEY, fresh);
        if (prevUpdated && prevUpdated !== fresh.updatedAt) {
          this.notify();
        }
        return fresh;
      }
      return this.memoryGlobalIndex;
    })();

    try {
      return await this.inFlightGlobalIndex;
    } finally {
      this.inFlightGlobalIndex = null;
    }
  }

  private courseKey(grade: GradeCode, subject: SubjectCode): CourseKey {
    return `${grade}:${subject}`;
  }

  private getCourseQuestionMap(courseKey: CourseKey): Map<string, Question> {
    let map = this.memoryQuestionsByCourse.get(courseKey);
    if (!map) {
      map = new Map();
      this.memoryQuestionsByCourse.set(courseKey, map);
    }
    return map;
  }

  private getCourseSolutionMap(courseKey: CourseKey): Map<string, Solution> {
    let map = this.memorySolutionsByCourse.get(courseKey);
    if (!map) {
      map = new Map();
      this.memorySolutionsByCourse.set(courseKey, map);
    }
    return map;
  }

  private indexPackageEntities(courseKey: CourseKey, pkg: ExternalExamPackage): void {
    this.memoryPackages.set(pkg.exam.id, pkg);
    const qMap = this.getCourseQuestionMap(courseKey);
    for (const q of pkg.questions) {
      const normalizedOptions = normalizeChoiceOptions(q.options as unknown as RawChoiceOption[] | undefined);
      const normalizedQuestion = normalizedOptions && normalizedOptions !== q.options
        ? { ...q, options: normalizedOptions }
        : q;
      qMap.set(q.id, normalizedQuestion);
    }
    const sMap = this.getCourseSolutionMap(courseKey);
    for (const s of pkg.solutions) {
      sMap.set(s.questionId, s);
    }
  }

  private savePackageToBoundedCache(pkg: ExternalExamPackage): void {
    if (typeof localStorage === 'undefined') return;
    try {
      const examId = pkg.exam.id;
      const currentLru = this.readStorageJson<string[]>(PACKAGE_LRU_KEY) ?? [];
      const nextLru = [examId, ...currentLru.filter(id => id !== examId)];
      while (nextLru.length > MAX_CACHED_PACKAGES) {
        const evictedId = nextLru.pop();
        if (evictedId) {
          localStorage.removeItem(`${PACKAGE_STORAGE_PREFIX}${evictedId}`);
        }
      }
      this.writeStorageJson(`${PACKAGE_STORAGE_PREFIX}${examId}`, pkg);
      this.writeStorageJson(PACKAGE_LRU_KEY, nextLru);
    } catch {
      // Bỏ qua khi quota trình duyệt đầy
    }
  }

  /**
   * Đảm bảo mục lục đề R2 của khóa học đã sẵn sàng trong bộ nhớ đệm.
   * Không ném lỗi ra UI nếu người dùng đang ngoại tuyến hoặc môn chưa có đề R2.
   */
  public async ensureCourseManifestLoaded(grade: GradeCode, subject: SubjectCode): Promise<void> {
    if (!this.isBrowser()) return;
    const key = this.courseKey(grade, subject);

    if (this.memoryCourseIndices.has(key)) {
      return;
    }

    const storageKey = `${COURSE_INDEX_STORAGE_PREFIX}${grade}_${subject}`;
    const cached = this.readStorageJson<ExternalExamCourseIndex>(storageKey);
    if (cached && cached.schemaVersion === '1.0.0' && Array.isArray(cached.exams)) {
      this.memoryCourseIndices.set(key, cached);
      this.notify();
      void this.revalidateCourseManifest(grade, subject);
      return;
    }

    const globalIndex = await this.getGlobalIndex();
    if (globalIndex && !globalIndex.courses[key]) {
      return;
    }

    await this.revalidateCourseManifest(grade, subject);
  }

  private async revalidateCourseManifest(
    grade: GradeCode,
    subject: SubjectCode
  ): Promise<ExternalExamCourseIndex | null> {
    if (!this.isBrowser()) return null;
    const key = this.courseKey(grade, subject);
    const inFlight = this.inFlightCourseIndices.get(key);
    if (inFlight) return inFlight;

    const promise = (async () => {
      const globalIndex = await this.getGlobalIndex();
      const manifestPath = globalIndex?.courses[key]?.path || `exams/${grade}/${subject}/index.json`;
      if (globalIndex && !globalIndex.courses[key]) {
        return null;
      }

      const fresh = await this.fetchJson<ExternalExamCourseIndex>(manifestPath);
      if (fresh && fresh.schemaVersion === '1.0.0' && Array.isArray(fresh.exams)) {
        const prev = this.memoryCourseIndices.get(key);
        const changed = !prev || prev.updatedAt !== fresh.updatedAt || prev.exams.length !== fresh.exams.length;
        this.memoryCourseIndices.set(key, fresh);
        this.writeStorageJson(`${COURSE_INDEX_STORAGE_PREFIX}${grade}_${subject}`, fresh);
        if (changed) {
          this.notify();
        }
        return fresh;
      }
      return this.memoryCourseIndices.get(key) ?? null;
    })();

    this.inFlightCourseIndices.set(key, promise);
    try {
      return await promise;
    } finally {
      this.inFlightCourseIndices.delete(key);
    }
  }

  public getExternalExams(grade: GradeCode, subject: SubjectCode): MockExam[] {
    const manifest = this.memoryCourseIndices.get(this.courseKey(grade, subject));
    if (!manifest) return [];
    return manifest.exams.map(entry => entry.exam);
  }

  public getExternalBlueprints(grade: GradeCode, subject: SubjectCode): AssessmentBlueprint[] {
    const manifest = this.memoryCourseIndices.get(this.courseKey(grade, subject));
    if (!manifest) return [];
    return manifest.exams
      .map(entry => entry.blueprint)
      .filter((bp): bp is AssessmentBlueprint => Boolean(bp));
  }

  public getCachedQuestions(grade: GradeCode, subject: SubjectCode): Question[] {
    const map = this.memoryQuestionsByCourse.get(this.courseKey(grade, subject));
    return map ? [...map.values()] : [];
  }

  public getCachedQuestionById(grade: GradeCode, subject: SubjectCode, questionId: string): Question | undefined {
    return this.memoryQuestionsByCourse.get(this.courseKey(grade, subject))?.get(questionId);
  }

  public getCachedSolutions(grade: GradeCode, subject: SubjectCode): Solution[] {
    const map = this.memorySolutionsByCourse.get(this.courseKey(grade, subject));
    return map ? [...map.values()] : [];
  }

  public getCachedSolutionByQuestionId(
    grade: GradeCode,
    subject: SubjectCode,
    questionId: string
  ): Solution | undefined {
    return this.memorySolutionsByCourse.get(this.courseKey(grade, subject))?.get(questionId);
  }

  public findExamManifestEntry(
    grade: GradeCode,
    subject: SubjectCode,
    examId: string
  ): MockExam | undefined {
    const manifest = this.memoryCourseIndices.get(this.courseKey(grade, subject));
    return manifest?.exams.find(entry => entry.exam.id === examId)?.exam;
  }

  /**
   * Tải lười gói đề hoàn chỉnh (`exam.json`) theo `examId` hoặc `MockExam`.
   */
  public async loadExamPackage(
    grade: GradeCode,
    subject: SubjectCode,
    examOrId: MockExam | string
  ): Promise<ExternalExamPackage> {
    const examId = typeof examOrId === 'string' ? examOrId : examOrId.id;
    const courseKey = this.courseKey(grade, subject);

    const existingMem = this.memoryPackages.get(examId);
    if (existingMem) {
      this.indexPackageEntities(courseKey, existingMem);
      return existingMem;
    }

    const existingStorage = this.readStorageJson<ExternalExamPackage>(`${PACKAGE_STORAGE_PREFIX}${examId}`);
    const manifestExam = typeof examOrId === 'string'
      ? this.findExamManifestEntry(grade, subject, examId)
      : examOrId;
    const expectedVersion = manifestExam?.assessmentVersion;
    if (
      existingStorage &&
      existingStorage.schemaVersion === '1.0.0' &&
      Array.isArray(existingStorage.questions) &&
      (!expectedVersion || existingStorage.exam?.assessmentVersion === expectedVersion)
    ) {
      this.indexPackageEntities(courseKey, existingStorage);
      this.notify();
      return existingStorage;
    }

    const inFlight = this.inFlightPackages.get(examId);
    if (inFlight) return inFlight;

    const packagePath = manifestExam?.externalDataPath || `exams/${grade}/${subject}/${examId}/exam.json`;

    const promise = (async () => {
      const pkg = await this.fetchJson<ExternalExamPackage>(packagePath);
      if (!pkg || pkg.schemaVersion !== '1.0.0' || !Array.isArray(pkg.questions)) {
        throw new Error('Không thể tải gói đề thi từ máy chủ CDN. Vui lòng kiểm tra kết nối mạng và thử lại.');
      }
      this.indexPackageEntities(courseKey, pkg);
      this.savePackageToBoundedCache(pkg);
      this.notify();
      return pkg;
    })();

    this.inFlightPackages.set(examId, promise);
    try {
      return await promise;
    } finally {
      this.inFlightPackages.delete(examId);
    }
  }

  /**
   * Đảm bảo các câu hỏi nằm trong danh sách ID đã có mặt trong bộ nhớ đệm
   * (dùng cho Sổ lỗi sai hoặc xem lại bài thi cũ mà không phải tải toàn bộ kho đề).
   */
  public async ensurePackagesForQuestionIds(
    grade: GradeCode,
    subject: SubjectCode,
    questionIds: readonly string[]
  ): Promise<void> {
    if (!this.isBrowser() || questionIds.length === 0) return;

    await this.ensureCourseManifestLoaded(grade, subject);
    const courseKey = this.courseKey(grade, subject);
    const qMap = this.getCourseQuestionMap(courseKey);
    const missingIds = questionIds.filter(id => !qMap.has(id));
    if (missingIds.length === 0) return;

    const missingSet = new Set(missingIds);
    const externalExams = this.getExternalExams(grade, subject);
    const examsToFetch = externalExams.filter(exam =>
      exam.questionIds.some(qId => missingSet.has(qId))
    );

    if (examsToFetch.length === 0) return;

    await Promise.allSettled(
      examsToFetch.map(exam => this.loadExamPackage(grade, subject, exam))
    );
  }
}

export const examDataService = new ExamDataServiceClass();
