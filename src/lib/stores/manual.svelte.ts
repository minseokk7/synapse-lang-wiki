import { STORAGE_KEYS } from '../config/site';
import type { ManualProgressSnapshot } from '../types/manual';

const DEFAULT_PROGRESS: ManualProgressSnapshot = {
  completedSlugs: [],
  passedLabIds: [],
  lastVisitedSlug: null
};

function loadProgress(): ManualProgressSnapshot {
  if (typeof window === 'undefined') {
    return DEFAULT_PROGRESS;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.manualProgress);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<ManualProgressSnapshot>;
    return {
      completedSlugs: Array.isArray(parsed.completedSlugs)
        ? parsed.completedSlugs.filter((x): x is string => typeof x === 'string')
        : [],
      passedLabIds: Array.isArray(parsed.passedLabIds)
        ? parsed.passedLabIds.filter((x): x is string => typeof x === 'string')
        : [],
      lastVisitedSlug: typeof parsed.lastVisitedSlug === 'string' ? parsed.lastVisitedSlug : null
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

class ManualProgressStore {
  completedSlugs = $state<readonly string[]>([]);
  passedLabIds = $state<readonly string[]>([]);
  lastVisitedSlug = $state<string | null>(null);
  initialized = $state<boolean>(false);

  private persist(): void {
    if (typeof window === 'undefined') return;
    try {
      const payload: ManualProgressSnapshot = {
        completedSlugs: this.completedSlugs,
        passedLabIds: this.passedLabIds,
        lastVisitedSlug: this.lastVisitedSlug
      };
      window.localStorage.setItem(STORAGE_KEYS.manualProgress, JSON.stringify(payload));
    } catch {
      // 스토리지 접근이 제한된 환경에서는 메모리 상태만 유지
    }
  }

  ensureLoaded(): void {
    if (this.initialized) return;
    const snap = loadProgress();
    this.completedSlugs = snap.completedSlugs;
    this.passedLabIds = snap.passedLabIds;
    this.lastVisitedSlug = snap.lastVisitedSlug;
    this.initialized = true;
  }

  isCompleted(slug: string): boolean {
    return this.completedSlugs.includes(slug);
  }

  isLabPassed(labId: string): boolean {
    return this.passedLabIds.includes(labId);
  }

  markVisited(slug: string): void {
    this.ensureLoaded();
    if (this.lastVisitedSlug === slug) return;
    this.lastVisitedSlug = slug;
    this.persist();
  }

  toggleCompleted(slug: string): void {
    this.ensureLoaded();
    if (this.completedSlugs.includes(slug)) {
      this.completedSlugs = this.completedSlugs.filter((s) => s !== slug);
    } else {
      this.completedSlugs = [...this.completedSlugs, slug];
    }
    this.persist();
  }

  markCompleted(slug: string): void {
    this.ensureLoaded();
    if (!this.completedSlugs.includes(slug)) {
      this.completedSlugs = [...this.completedSlugs, slug];
      this.persist();
    }
  }

  markLabPassed(labId: string): void {
    this.ensureLoaded();
    if (!this.passedLabIds.includes(labId)) {
      this.passedLabIds = [...this.passedLabIds, labId];
      this.persist();
    }
  }

  resetAll(): void {
    this.completedSlugs = [];
    this.passedLabIds = [];
    this.lastVisitedSlug = null;
    this.persist();
  }
}

export const manualStore = new ManualProgressStore();
