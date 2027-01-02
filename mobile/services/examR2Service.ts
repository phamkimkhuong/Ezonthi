/**
 * EXTERNAL EXAM R2 SERVICE (MOBILE)
 *
 * Nạp mục lục và từng gói đề thi thật (`exam.json`) từ Cloudflare R2 CDN.
 * - Mục lục tổng (`exams/index.json`): Cache-First SWR (~2 KB).
 * - Mục lục môn học (`exams/<grade>/<subject>/index.json`): Cache-First SWR (~vài KB).
 * - Chi tiết đề (`exams/<grade>/<subject>/<examId>/exam.json`): chỉ tải khi mở đề,
 *   lưu LRU tối đa 10 đề trong AsyncStorage để tránh phình bộ nhớ máy.
 */

import { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type {
  ExternalExamCourseIndex,
  ExternalExamGlobalIndex,
  ExternalExamManifestEntry,
  ExternalExamPackage,
} from '../../src/types/examContract';
import type { GradeCode, SubjectCode } from '../../src/types';

const R2_PUBLIC_BASE = (process.env.EXPO_PUBLIC_R2_PUBLIC_URL || '').replace(/\/$/, '');
const GLOBAL_INDEX_KEY = 'mobile_r2_exams_global_index_v1';
const COURSE_INDEX_PREFIX = 'mobile_r2_exams_course_index_v1_';
const PACKAGE_PREFIX = 'mobile_r2_exams_pkg_v1_';
const PACKAGE_LRU_KEY = 'mobile_r2_exams_pkg_lru_v1';
const MAX_CACHED_PACKAGES = 10;

export const SUBJECT_LABEL_MAP: Record<string, { name: string; color: string }> = {
  math: { name: 'Toán học', color: '#1d4ed8' },
  physics: { name: 'Vật lí', color: '#0e7490' },
  chemistry: { name: 'Hóa học', color: '#0f766e' },
  biology: { name: 'Sinh học', color: '#15803d' },
  english: { name: 'Tiếng Anh', color: '#c2410c' },
  history: { name: 'Lịch sử', color: '#a16207' },
};

export function resolveR2Url(relativePath: string): string {
  if (!relativePath) return '';
  if (/^https?:\/\//i.test(relativePath)) return relativePath;
  if (!R2_PUBLIC_BASE) return '';
  return `${R2_PUBLIC_BASE}/${relativePath.replace(/^\/+/, '')}`;
}

export interface R2CourseSummaryItem {
  grade: GradeCode;
  subject: SubjectCode;
  path: string;
  examCount: number;
  updatedAt: string;
}

class MobileExamR2ServiceClass {
  private memoryGlobalIndex: ExternalExamGlobalIndex | null = null;
  private memoryCourseIndices = new Map<string, ExternalExamCourseIndex>();
  private memoryPackages = new Map<string, ExternalExamPackage>();
  private inFlightGlobal: Promise<ExternalExamGlobalIndex | null> | null = null;
  private inFlightCourses = new Map<string, Promise<ExternalExamCourseIndex | null>>();
  private inFlightPackages = new Map<string, Promise<ExternalExamPackage | null>>();
  private listeners = new Set<() => void>();

  public subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify(): void {
    this.listeners.forEach((fn) => {
      try {
        fn();
      } catch (err) {
        console.warn('MobileExamR2Service listener error:', err);
      }
    });
  }

  private async fetchJson<T>(relativePath: string, timeoutMs = 10_000): Promise<T | null> {
    const url = resolveR2Url(relativePath);
    if (!url) return null;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(url, {
        signal: controller.signal,
        headers: { 'Cache-Control': 'no-cache' },
      });
      if (!res.ok) return null;
      return (await res.json()) as T;
    } catch {
      return null;
    } finally {
      clearTimeout(timer);
    }
  }

  private async readJson<T>(key: string): Promise<T | null> {
    try {
      const raw = await AsyncStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : null;
    } catch {
      return null;
    }
  }

  private async writeJson(key: string, value: unknown): Promise<void> {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Bỏ qua khi thiết bị hết dung lượng tạm
    }
  }

  public async getGlobalIndex(forceRefresh = false): Promise<ExternalExamGlobalIndex | null> {
    if (!forceRefresh && this.memoryGlobalIndex) {
      return this.memoryGlobalIndex;
    }

    if (!forceRefresh) {
      const cached = await this.readJson<ExternalExamGlobalIndex>(GLOBAL_INDEX_KEY);
      if (cached?.schemaVersion === '1.0.0' && cached.courses) {
        this.memoryGlobalIndex = cached;
        void this.revalidateGlobalIndex();
        return cached;
      }
    }

    return this.revalidateGlobalIndex();
  }

  private async revalidateGlobalIndex(): Promise<ExternalExamGlobalIndex | null> {
    if (this.inFlightGlobal) return this.inFlightGlobal;
    this.inFlightGlobal = (async () => {
      try {
        const fresh = await this.fetchJson<ExternalExamGlobalIndex>('exams/index.json', 8_000);
        if (fresh?.schemaVersion === '1.0.0' && fresh.courses) {
          const changed = !this.memoryGlobalIndex || fresh.updatedAt !== this.memoryGlobalIndex.updatedAt;
          this.memoryGlobalIndex = fresh;
          await this.writeJson(GLOBAL_INDEX_KEY, fresh);
          if (changed) this.notify();
          return fresh;
        }
        return this.memoryGlobalIndex;
      } finally {
        this.inFlightGlobal = null;
      }
    })();
    return this.inFlightGlobal;
  }

  public listCoursesForGrade(
    index: ExternalExamGlobalIndex | null,
    grade: GradeCode
  ): R2CourseSummaryItem[] {
    if (!index?.courses) return [];
    const prefix = `${grade}:`;
    return Object.entries(index.courses)
      .filter(([key]) => key.startsWith(prefix))
      .map(([key, meta]) => ({
        grade,
        subject: key.slice(prefix.length) as SubjectCode,
        path: meta.path,
        examCount: meta.examCount,
        updatedAt: meta.updatedAt,
      }))
      .sort((a, b) => a.subject.localeCompare(b.subject));
  }

  public countTotalExams(index: ExternalExamGlobalIndex | null): number {
    if (!index?.courses) return 0;
    return Object.values(index.courses).reduce((sum, c) => sum + (c.examCount || 0), 0);
  }

  public async getCourseIndex(
    grade: GradeCode,
    subject: SubjectCode,
    forceRefresh = false
  ): Promise<ExternalExamCourseIndex | null> {
    const key = `${grade}:${subject}`;
    if (!forceRefresh && this.memoryCourseIndices.has(key)) {
      return this.memoryCourseIndices.get(key)!;
    }

    const storageKey = `${COURSE_INDEX_PREFIX}${key}`;
    if (!forceRefresh) {
      const cached = await this.readJson<ExternalExamCourseIndex>(storageKey);
      if (cached?.schemaVersion === '1.0.0' && Array.isArray(cached.exams)) {
        this.memoryCourseIndices.set(key, cached);
        void this.revalidateCourseIndex(grade, subject);
        return cached;
      }
    }

    return this.revalidateCourseIndex(grade, subject);
  }

  private async revalidateCourseIndex(
    grade: GradeCode,
    subject: SubjectCode
  ): Promise<ExternalExamCourseIndex | null> {
    const key = `${grade}:${subject}`;
    if (this.inFlightCourses.has(key)) return this.inFlightCourses.get(key)!;

    const task = (async () => {
      try {
        const fresh = await this.fetchJson<ExternalExamCourseIndex>(
          `exams/${grade}/${subject}/index.json`,
          10_000
        );
        if (fresh?.schemaVersion === '1.0.0' && Array.isArray(fresh.exams)) {
          const prev = this.memoryCourseIndices.get(key);
          this.memoryCourseIndices.set(key, fresh);
          await this.writeJson(`${COURSE_INDEX_PREFIX}${key}`, fresh);
          if (!prev || prev.updatedAt !== fresh.updatedAt) this.notify();
          return fresh;
        }
        return this.memoryCourseIndices.get(key) || null;
      } finally {
        this.inFlightCourses.delete(key);
      }
    })();

    this.inFlightCourses.set(key, task);
    return task;
  }

  private async touchLru(pkgKey: string): Promise<void> {
    const current = (await this.readJson<string[]>(PACKAGE_LRU_KEY)) || [];
    const next = [pkgKey, ...current.filter((k) => k !== pkgKey)];
    const evicted = next.slice(MAX_CACHED_PACKAGES);
    const kept = next.slice(0, MAX_CACHED_PACKAGES);
    await this.writeJson(PACKAGE_LRU_KEY, kept);
    if (evicted.length > 0) {
      await Promise.all(
        evicted.map((k) => AsyncStorage.removeItem(`${PACKAGE_PREFIX}${k}`).catch(() => {}))
      );
    }
  }

  public async getExamPackage(
    grade: GradeCode,
    subject: SubjectCode,
    examId: string,
    forceRefresh = false
  ): Promise<ExternalExamPackage | null> {
    const pkgKey = `${grade}:${subject}:${examId}`;
    if (!forceRefresh && this.memoryPackages.has(pkgKey)) {
      return this.memoryPackages.get(pkgKey)!;
    }

    const storageKey = `${PACKAGE_PREFIX}${pkgKey}`;
    if (!forceRefresh) {
      const cached = await this.readJson<ExternalExamPackage>(storageKey);
      if (cached?.schemaVersion === '1.0.0' && cached.exam?.id === examId) {
        this.memoryPackages.set(pkgKey, cached);
        return cached;
      }
    }

    if (this.inFlightPackages.has(pkgKey)) {
      return this.inFlightPackages.get(pkgKey)!;
    }

    const task = (async () => {
      try {
        const fresh = await this.fetchJson<ExternalExamPackage>(
          `exams/${grade}/${subject}/${examId}/exam.json`,
          15_000
        );
        if (fresh?.schemaVersion === '1.0.0' && fresh.exam?.id === examId) {
          this.memoryPackages.set(pkgKey, fresh);
          await this.writeJson(storageKey, fresh);
          await this.touchLru(pkgKey);
          return fresh;
        }
        return this.memoryPackages.get(pkgKey) || null;
      } finally {
        this.inFlightPackages.delete(pkgKey);
      }
    })();

    this.inFlightPackages.set(pkgKey, task);
    return task;
  }

  public async isPackageCached(grade: GradeCode, subject: SubjectCode, examId: string): Promise<boolean> {
    const pkgKey = `${grade}:${subject}:${examId}`;
    if (this.memoryPackages.has(pkgKey)) return true;
    const raw = await AsyncStorage.getItem(`${PACKAGE_PREFIX}${pkgKey}`).catch(() => null);
    return Boolean(raw);
  }
}

export const MobileExamR2Service = new MobileExamR2ServiceClass();

export function useR2ExamGlobalIndex() {
  const [index, setIndex] = useState<ExternalExamGlobalIndex | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    setLoading(true);
    const data = await MobileExamR2Service.getGlobalIndex(true);
    setIndex(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    let alive = true;
    void MobileExamR2Service.getGlobalIndex().then((data) => {
      if (alive) {
        setIndex(data);
        setLoading(false);
      }
    });
    const unsubscribe = MobileExamR2Service.subscribe(() => {
      void MobileExamR2Service.getGlobalIndex().then((data) => {
        if (alive) setIndex(data);
      });
    });
    return () => {
      alive = false;
      unsubscribe();
    };
  }, []);

  return { index, loading, refresh };
}

export function useR2ExamCourseIndex(grade: GradeCode, subject: SubjectCode | null) {
  const [courseIndex, setCourseIndex] = useState<ExternalExamCourseIndex | null>(null);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    if (!subject) return;
    setLoading(true);
    const data = await MobileExamR2Service.getCourseIndex(grade, subject, true);
    setCourseIndex(data);
    setLoading(false);
  }, [grade, subject]);

  useEffect(() => {
    let alive = true;
    if (!subject) {
      setCourseIndex(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    void MobileExamR2Service.getCourseIndex(grade, subject).then((data) => {
      if (alive) {
        setCourseIndex(data);
        setLoading(false);
      }
    });
    const unsubscribe = MobileExamR2Service.subscribe(() => {
      if (alive && subject) {
        void MobileExamR2Service.getCourseIndex(grade, subject).then((data) => {
          if (alive) setCourseIndex(data);
        });
      }
    });
    return () => {
      alive = false;
      unsubscribe();
    };
  }, [grade, subject]);

  return { courseIndex, loading, refresh };
}

export type {
  ExternalExamCourseIndex,
  ExternalExamGlobalIndex,
  ExternalExamManifestEntry,
  ExternalExamPackage,
};
