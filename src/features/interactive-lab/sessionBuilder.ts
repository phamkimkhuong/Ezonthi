import type { GradeCode, SubjectCode } from '../../types';
import {
  INTERACTIVE_FOCUS_META,
  type InteractiveActivity,
  type InteractiveFocusMode,
  type InteractiveTier,
  type MatchPairItem,
  type MatchPairsActivity,
  type SortingBucketItem,
  type SortingBucketsActivity,
} from './types';
import { getQuestionTypeLabel, getTopicLabel, getTopicShortLabel } from './data/labels';

export type ScopeMode = 'topics' | 'question_type';

export interface TierBreakdown {
  theory: number;
  apply: number;
  total: number;
}

export interface TopicPoolSummary {
  topicId: string;
  label: string;
  shortLabel: string;
  questionTypeIds: string[];
  counts: TierBreakdown;
}

export interface QuestionTypePoolSummary {
  questionTypeId: string;
  label: string;
  topicId: string;
  topicShortLabel: string;
  counts: TierBreakdown;
}

export interface FilteredPoolResult {
  totalMatchingCards: number;
  matchPairs: MatchPairItem[];
  matchDistractors: { id: string; label: string }[];
  matchSourceTitle: string;
  matchLeftLabel: string;
  matchRightLabel: string;
  tfItems: SortingBucketItem[];
  groupActivities: {
    source: SortingBucketsActivity;
    items: SortingBucketItem[];
  }[];
}

const MAX_MIXED_MATCH_PAIRS = 8;
const MAX_MIXED_TF_ITEMS = 10;
const MAX_MIXED_SORTING_ITEMS = 9;

function emptyCounts(): TierBreakdown {
  return { theory: 0, apply: 0, total: 0 };
}

function bumpTier(counts: TierBreakdown, tier: InteractiveTier): void {
  counts[tier] += 1;
  counts.total += 1;
}

/**
 * Lấy xen kẽ tròn (round-robin) qua từng nhóm (chương hoặc rổ) để đảm bảo
 * khi có 2–6+ chương, phiên chơi luôn cân đối và không vượt quá giới hạn ~90–120s.
 */
function sampleRoundRobin<T>(
  items: T[],
  keyFn: (item: T) => string,
  limit: number
): T[] {
  if (items.length <= limit) return items;
  const groups = new Map<string, T[]>();
  for (const item of items) {
    const key = keyFn(item);
    const list = groups.get(key) ?? [];
    list.push(item);
    groups.set(key, list);
  }
  const queues = [...groups.values()];
  const result: T[] = [];
  let round = 0;
  while (result.length < limit) {
    let addedAny = false;
    for (const q of queues) {
      if (round < q.length && result.length < limit) {
        result.push(q[round]);
        addedAny = true;
      }
    }
    if (!addedAny) break;
    round += 1;
  }
  return result;
}

export function isTrueFalseActivity(activity: InteractiveActivity): boolean {
  return (
    activity.kind === 'sorting_buckets' &&
    activity.buckets.length === 2 &&
    activity.buckets[0].id === 'true' &&
    activity.buckets[1].id === 'false'
  );
}

export function getActivityTopics(activity: InteractiveActivity): string[] {
  if (activity.topicIds?.length) return activity.topicIds;
  const set = new Set<string>([activity.topicId]);
  if (activity.kind === 'match_pairs') {
    for (const p of activity.pairs) if (p.topicId) set.add(p.topicId);
  } else {
    for (const it of activity.items) if (it.topicId) set.add(it.topicId);
  }
  return [...set];
}

export function extractTopicSummaries(activities: InteractiveActivity[]): TopicPoolSummary[] {
  const map = new Map<string, { qts: Set<string>; counts: TierBreakdown }>();

  const touch = (topicId: string, qtId: string | undefined, tier: InteractiveTier) => {
    let entry = map.get(topicId);
    if (!entry) {
      entry = { qts: new Set(), counts: emptyCounts() };
      map.set(topicId, entry);
    }
    if (qtId) entry.qts.add(qtId);
    bumpTier(entry.counts, tier);
  };

  for (const act of activities) {
    if (act.kind === 'match_pairs') {
      for (const p of act.pairs) touch(p.topicId ?? act.topicId, p.questionTypeId, p.tier);
    } else {
      for (const it of act.items) touch(it.topicId ?? act.topicId, it.questionTypeId, it.tier);
    }
  }

  return [...map.entries()]
    .map(([topicId, entry]) => ({
      topicId,
      label: getTopicLabel(topicId),
      shortLabel: getTopicShortLabel(topicId),
      questionTypeIds: [...entry.qts].sort(),
      counts: entry.counts,
    }))
    .sort((a, b) => a.topicId.localeCompare(b.topicId));
}

export function extractQuestionTypeSummaries(
  activities: InteractiveActivity[]
): QuestionTypePoolSummary[] {
  const map = new Map<string, { topicId: string; counts: TierBreakdown }>();

  const touch = (topicId: string, qtId: string | undefined, tier: InteractiveTier) => {
    if (!qtId) return;
    let entry = map.get(qtId);
    if (!entry) {
      entry = { topicId, counts: emptyCounts() };
      map.set(qtId, entry);
    }
    bumpTier(entry.counts, tier);
  };

  for (const act of activities) {
    if (act.kind === 'match_pairs') {
      for (const p of act.pairs) touch(p.topicId ?? act.topicId, p.questionTypeId, p.tier);
    } else {
      for (const it of act.items) touch(it.topicId ?? act.topicId, it.questionTypeId, it.tier);
    }
  }

  return [...map.entries()]
    .map(([questionTypeId, entry]) => ({
      questionTypeId,
      label: getQuestionTypeLabel(questionTypeId),
      topicId: entry.topicId,
      topicShortLabel: getTopicShortLabel(entry.topicId),
      counts: entry.counts,
    }))
    .sort((a, b) => a.questionTypeId.localeCompare(b.questionTypeId, undefined, { numeric: true }));
}

function matchesFilter(
  itemTopicId: string,
  itemQtId: string | undefined,
  tier: InteractiveTier,
  scopeMode: ScopeMode,
  selectedTopicIds: string[],
  selectedQtId: string,
  focusMode: InteractiveFocusMode
): boolean {
  if (focusMode !== 'all' && tier !== focusMode) return false;
  if (scopeMode === 'topics') {
    return selectedTopicIds.length > 0 && selectedTopicIds.includes(itemTopicId);
  }
  return Boolean(selectedQtId) && itemQtId === selectedQtId;
}

export function filterInteractivePool(
  activities: InteractiveActivity[],
  scopeMode: ScopeMode,
  selectedTopicIds: string[],
  selectedQtId: string,
  focusMode: InteractiveFocusMode
): FilteredPoolResult {
  const matchPairs: MatchPairItem[] = [];
  const matchDistractorPools: { id: string; label: string }[][] = [];
  let matchSourceCount = 0;
  let matchSourceTitle = 'Ghép cặp tùy chọn';
  let matchLeftLabel = 'Tình huống / Dữ kiện';
  let matchRightLabel = 'Đáp án đúng';

  const tfItems: SortingBucketItem[] = [];
  const groupActivities: { source: SortingBucketsActivity; items: SortingBucketItem[] }[] = [];

  for (const act of activities) {
    if (act.kind === 'match_pairs') {
      const matched = act.pairs.filter((p) =>
        matchesFilter(
          p.topicId ?? act.topicId,
          p.questionTypeId,
          p.tier,
          scopeMode,
          selectedTopicIds,
          selectedQtId,
          focusMode
        )
      );
      if (matched.length > 0) {
        matchSourceCount += 1;
        if (matchSourceCount === 1) {
          matchSourceTitle = act.title;
          matchLeftLabel = act.leftColumnLabel;
          matchRightLabel = act.rightColumnLabel;
        } else {
          matchSourceTitle = 'Ghép cặp tổng hợp';
          matchLeftLabel = 'Dữ kiện / Quy luật';
          matchRightLabel = 'Đặc tính / Kết quả đúng';
        }
        matchPairs.push(...matched.map((p) => ({ ...p, id: `${act.id}:${p.id}` })));
        matchDistractorPools.push(
          act.distractors.map((d) => ({ ...d, id: `${act.id}:${d.id}` }))
        );
      }
      continue;
    }

    const matchedItems = act.items.filter((it) =>
      matchesFilter(
        it.topicId ?? act.topicId,
        it.questionTypeId,
        it.tier,
        scopeMode,
        selectedTopicIds,
        selectedQtId,
        focusMode
      )
    );

    if (matchedItems.length === 0) continue;

    if (isTrueFalseActivity(act)) {
      tfItems.push(...matchedItems.map((it) => ({ ...it, id: `${act.id}:${it.id}` })));
    } else {
      groupActivities.push({ source: act, items: matchedItems });
    }
  }

  // Lấy tối đa 2 thẻ nhiễu, ưu tiên lấy đều mỗi bộ 1 thẻ khi trộn nhiều bộ ghép cặp
  const matchDistractors: { id: string; label: string }[] = [];
  const seenDistractors = new Set<string>();
  for (let round = 0; round < 2 && matchDistractors.length < 2; round++) {
    for (const dList of matchDistractorPools) {
      const candidate = dList[round];
      if (candidate && !seenDistractors.has(candidate.label) && matchDistractors.length < 2) {
        seenDistractors.add(candidate.label);
        matchDistractors.push(candidate);
      }
    }
  }

  const groupTotal = groupActivities.reduce((sum, g) => sum + g.items.length, 0);
  return {
    totalMatchingCards: matchPairs.length + tfItems.length + groupTotal,
    matchPairs,
    matchDistractors,
    matchSourceTitle,
    matchLeftLabel,
    matchRightLabel,
    tfItems,
    groupActivities,
  };
}

function describeScopeLabel(
  scopeMode: ScopeMode,
  selectedTopicIds: string[],
  selectedQtId: string
): string {
  if (scopeMode === 'question_type' && selectedQtId) {
    return getQuestionTypeLabel(selectedQtId);
  }
  if (selectedTopicIds.length > 2) {
    return `${selectedTopicIds.length} chương đã chọn`;
  }
  if (selectedTopicIds.length > 0) {
    return selectedTopicIds.map(getTopicShortLabel).join(' + ');
  }
  return 'Tất cả chương';
}

function getModeTitle(prefix: string, focusMode: InteractiveFocusMode, isMultiTopic: boolean): string {
  if (focusMode !== 'all') return `${prefix}: ${INTERACTIVE_FOCUS_META[focusMode].label}`;
  return isMultiTopic ? `${prefix} tổng hợp` : prefix;
}

export function buildCustomMatchActivity(
  pool: FilteredPoolResult,
  grade: GradeCode,
  subject: SubjectCode,
  scopeMode: ScopeMode,
  selectedTopicIds: string[],
  selectedQtId: string,
  focusMode: InteractiveFocusMode
): MatchPairsActivity | null {
  if (pool.matchPairs.length < 2) return null;
  const scopeText = describeScopeLabel(scopeMode, selectedTopicIds, selectedQtId);
  const isMultiTopic = scopeMode === 'topics' && selectedTopicIds.length > 1;
  const chosenPairs = isMultiTopic
    ? sampleRoundRobin(pool.matchPairs, (p) => p.topicId ?? 'default', MAX_MIXED_MATCH_PAIRS)
    : pool.matchPairs;
  const qtIds = [
    ...new Set(chosenPairs.map((p) => p.questionTypeId).filter((x): x is string => Boolean(x))),
  ];
  const topicIds = [
    ...new Set(chosenPairs.map((p) => p.topicId).filter((x): x is string => Boolean(x))),
  ];

  return {
    id: `custom-match-${grade}-${subject}-${focusMode}-${topicIds.join('_')}-${chosenPairs.length}`,
    kind: 'match_pairs',
    title: getModeTitle('Ghép cặp', focusMode, isMultiTopic),
    subtitle: `Phạm vi: ${scopeText} (${chosenPairs.length} cặp chọn lọc).`,
    grade,
    subject,
    topicId: topicIds[0] ?? `${subject}-custom`,
    topicIds,
    questionTypeIds: qtIds,
    estimatedSeconds: Math.max(30, chosenPairs.length * 15),
    leftColumnLabel: pool.matchLeftLabel,
    rightColumnLabel: pool.matchRightLabel,
    pairs: chosenPairs,
    distractors: pool.matchDistractors,
    isCustomSession: true,
  };
}

export function buildCustomTfActivity(
  pool: FilteredPoolResult,
  grade: GradeCode,
  subject: SubjectCode,
  scopeMode: ScopeMode,
  selectedTopicIds: string[],
  selectedQtId: string,
  focusMode: InteractiveFocusMode
): SortingBucketsActivity | null {
  if (pool.tfItems.length < 2) return null;
  const scopeText = describeScopeLabel(scopeMode, selectedTopicIds, selectedQtId);
  const isMultiTopic = scopeMode === 'topics' && selectedTopicIds.length > 1;
  const chosenItems = isMultiTopic
    ? sampleRoundRobin(pool.tfItems, (it) => it.topicId ?? 'default', MAX_MIXED_TF_ITEMS)
    : pool.tfItems;
  const qtIds = [
    ...new Set(chosenItems.map((it) => it.questionTypeId).filter((x): x is string => Boolean(x))),
  ];
  const topicIds = [
    ...new Set(chosenItems.map((it) => it.topicId).filter((x): x is string => Boolean(x))),
  ];

  return {
    id: `custom-tf-${grade}-${subject}-${focusMode}-${topicIds.join('_')}-${chosenItems.length}`,
    kind: 'sorting_buckets',
    title: getModeTitle('Đúng / Sai', focusMode, isMultiTopic),
    subtitle: `Phạm vi: ${scopeText} (${chosenItems.length} thẻ chọn lọc).`,
    grade,
    subject,
    topicId: topicIds[0] ?? `${subject}-custom`,
    topicIds,
    questionTypeIds: qtIds,
    estimatedSeconds: Math.max(30, chosenItems.length * 10),
    instruction: 'Phân loại mỗi khẳng định vào Đúng hoặc Sai',
    buckets: [
      { id: 'true', label: 'Đúng', subtitle: 'Chính xác về bản chất' },
      { id: 'false', label: 'Sai', subtitle: 'Chứa bẫy hoặc thiếu điều kiện' },
    ],
    items: chosenItems,
    isCustomSession: true,
  };
}

/**
 * Trộn thật toàn bộ thẻ Phân loại khớp điều kiện vào DUY NHẤT 1 phiên (~90s, tối đa 9 thẻ).
 * Khi có >= 2 chủ đề rổ khác nhau, mỗi thẻ tự mang bộ đáp án & hướng dẫn riêng — không chia Vòng 1/N.
 */
export function buildCustomSortingActivity(
  pool: FilteredPoolResult,
  grade: GradeCode,
  subject: SubjectCode,
  scopeMode: ScopeMode,
  selectedTopicIds: string[],
  selectedQtId: string,
  focusMode: InteractiveFocusMode
): SortingBucketsActivity | null {
  if (pool.groupActivities.length === 0) return null;

  const isMixedSources = pool.groupActivities.length > 1;
  const scopeText = describeScopeLabel(scopeMode, selectedTopicIds, selectedQtId);
  const isMultiTopic = scopeMode === 'topics' && selectedTopicIds.length > 1;

  const taggedItems: SortingBucketItem[] = pool.groupActivities.flatMap(({ source, items }) =>
    items.map((it) =>
      isMixedSources
        ? {
            ...it,
            id: `${source.id}:${it.id}`,
            topicId: it.topicId ?? source.topicId,
            buckets: source.buckets,
            instruction: source.instruction,
          }
        : it
    )
  );

  if (taggedItems.length < 2) return null;

  const chosenItems = isMixedSources
    ? sampleRoundRobin(
        taggedItems,
        (it) => `${it.topicId ?? 'default'}:${it.bucketId}`,
        MAX_MIXED_SORTING_ITEMS
      )
    : taggedItems;

  const qtIds = [
    ...new Set(chosenItems.map((it) => it.questionTypeId).filter((x): x is string => Boolean(x))),
  ];
  const topicIds = [
    ...new Set(chosenItems.map((it) => it.topicId).filter((x): x is string => Boolean(x))),
  ];
  const firstSource = pool.groupActivities[0].source;

  return {
    id: `custom-sort-${grade}-${subject}-${focusMode}-${topicIds.join('_')}-${chosenItems.length}`,
    kind: 'sorting_buckets',
    title: getModeTitle('Phân loại', focusMode, isMultiTopic || isMixedSources),
    subtitle: `Phạm vi: ${scopeText} (${chosenItems.length} thẻ chọn lọc).`,
    grade,
    subject,
    topicId: topicIds[0] ?? firstSource.topicId,
    topicIds,
    questionTypeIds: qtIds,
    estimatedSeconds: Math.max(30, chosenItems.length * 10),
    instruction: chosenItems[0]?.instruction ?? firstSource.instruction,
    buckets: chosenItems[0]?.buckets ?? firstSource.buckets,
    items: chosenItems,
    isCustomSession: true,
  };
}
