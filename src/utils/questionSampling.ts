import { GCP_UNITS } from '../data/gcpUnits';
import { Question, UnitId } from '../types/study';

const RECENT_SAMPLE_STORAGE_KEY = 'black_rooster_recent_exam_ids_v1';

export type ExamScope = 'all' | UnitId;

export interface SampledExamResult {
  questions: Question[];
  poolSize: number;
  freshCount: number;
}

/**
 * Unbiased Fisher-Yates shuffle returning a new array.
 */
export function fisherYatesShuffle<T>(items: readonly T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

function loadRecentMap(): Record<string, string[]> {
  try {
    const raw = window.localStorage.getItem(RECENT_SAMPLE_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, string[]>;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveRecentIds(scope: ExamScope, ids: string[]): void {
  try {
    const map = loadRecentMap();
    map[scope] = ids;
    window.localStorage.setItem(RECENT_SAMPLE_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota or private-mode failures
  }
}

/**
 * Draws `count` random questions from `pool`, prioritizing items NOT seen in `recentSet`
 * so consecutive retakes surface fresh questions first.
 */
function pickFreshFirst(
  pool: Question[],
  count: number,
  recentSet: Set<string>
): { picked: Question[]; freshUsed: number } {
  const unseen = fisherYatesShuffle(pool.filter((q) => !recentSet.has(q.id)));
  const seen = fisherYatesShuffle(pool.filter((q) => recentSet.has(q.id)));

  const fromUnseen = unseen.slice(0, count);
  const remaining = Math.max(0, count - fromUnseen.length);
  const fromSeen = seen.slice(0, remaining);

  return {
    picked: [...fromUnseen, ...fromSeen],
    freshUsed: fromUnseen.length,
  };
}

/**
 * Samples a fresh randomized test from the 200-question master bank (or from a single unit).
 * - When `scope === 'all'`, distributes questions evenly across the 3 units (e.g. 20 + 20 + 20 = 60)
 *   while avoiding questions shown on the immediately previous test.
 * - When `scope` is a specific `UnitId`, draws up to `count` random questions from that unit's bank.
 */
export function sampleExamQuestions(
  allQuestions: Question[],
  count: number,
  scope: ExamScope
): SampledExamResult {
  const recentMap = loadRecentMap();
  const recentSet = new Set(recentMap[scope] ?? []);

  if (scope !== 'all') {
    const unit = GCP_UNITS.find((u) => u.id === scope) ?? GCP_UNITS[0];
    const unitPool = allQuestions.filter((q) => unit.topicIds.includes(q.topicId));
    const targetCount = Math.min(count, unitPool.length);
    const { picked, freshUsed } = pickFreshFirst(unitPool, targetCount, recentSet);
    const shuffled = fisherYatesShuffle(picked);
    saveRecentIds(scope, shuffled.map((q) => q.id));

    return {
      questions: shuffled,
      poolSize: unitPool.length,
      freshCount: freshUsed,
    };
  }

  // Balanced random draw across all 3 units (e.g. 60 -> 20 from Unit 1, 20 from Unit 2, 20 from Unit 3)
  const targetTotal = Math.min(count, allQuestions.length);
  const basePerUnit = Math.floor(targetTotal / GCP_UNITS.length);
  let remainder = targetTotal - basePerUnit * GCP_UNITS.length;

  const selected: Question[] = [];
  const usedIds = new Set<string>();
  let freshTotal = 0;

  for (const unit of GCP_UNITS) {
    const unitQuota = basePerUnit + (remainder > 0 ? 1 : 0);
    if (remainder > 0) remainder -= 1;

    const unitPool = allQuestions.filter((q) => unit.topicIds.includes(q.topicId));
    const { picked, freshUsed } = pickFreshFirst(unitPool, unitQuota, recentSet);
    for (const q of picked) {
      selected.push(q);
      usedIds.add(q.id);
    }
    freshTotal += freshUsed;
  }

  // Fill any edge-case shortfall from the rest of the bank
  if (selected.length < targetTotal) {
    const leftover = allQuestions.filter((q) => !usedIds.has(q.id));
    const { picked, freshUsed } = pickFreshFirst(
      leftover,
      targetTotal - selected.length,
      recentSet
    );
    selected.push(...picked);
    freshTotal += freshUsed;
  }

  const finalOrder = fisherYatesShuffle(selected);
  saveRecentIds(scope, finalOrder.map((q) => q.id));

  return {
    questions: finalOrder,
    poolSize: allQuestions.length,
    freshCount: freshTotal,
  };
}
