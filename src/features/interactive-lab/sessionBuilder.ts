import type { GradeCode, SubjectCode } from '@/types';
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

export type ScopeMode = 'all' | 'topics' | 'question_type';

export interface TierBreakdown {
  theory: number;
  trap: number;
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

function emptyCounts(): TierBreakdown {
  return { theory: 0, trap: 0, apply: 0, total: 0 };
}

function bumpTier(counts: TierBreakdown, tier: InteractiveTier): void {
  counts[tier] += 1;
  counts.total += 1;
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

export function getActivityTierCounts(activity: InteractiveActivity): TierBreakdown {
  const counts = emptyCounts();
  const list = activity.kind === 'match_pairs' ? activity.pairs : activity.items;
  for (const item of list) bumpTier(counts, item.tier);
  return counts;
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
  if (scopeMode === 'question_type') {
    return Boolean(selectedQtId) && itemQtId === selectedQtId;
  }
  return true;
}

export function filterInteractivePool(
  activities: InteractiveActivity[],
  scopeMode: ScopeMode,
  selectedTopicIds: string[],
  selectedQtId: string,
  focusMode: InteractiveFocusMode
): FilteredPoolResult {
  const matchPairs: MatchPairItem[] = [];
  const matchDistractors: { id: string; label: string }[] = [];
  const seenDistractors = new Set<string>();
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
        if (matchPairs.length === 0) {
          matchSourceTitle = act.title;
          matchLeftLabel = act.leftColumnLabel;
          matchRightLabel = act.rightColumnLabel;
        }
        matchPairs.push(...matched);
        for (const d of act.distractors) {
          if (!seenDistractors.has(d.label)) {
            seenDistractors.add(d.label);
            matchDistractors.push(d);
          }
        }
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
      tfItems.push(...matchedItems);
    } else {
      groupActivities.push({ source: act, items: matchedItems });
    }
  }

  const groupTotal = groupActivities.reduce((sum, g) => sum + g.items.length, 0);
  return {
    totalMatchingCards: matchPairs.length + tfItems.length + groupTotal,
    matchPairs,
    matchDistractors: matchDistractors.slice(0, 2),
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
  if (scopeMode === 'topics' && selectedTopicIds.length > 0) {
    return selectedTopicIds.map(getTopicShortLabel).join(' + ');
  }
  return 'Tổng hợp tất cả chương';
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
  const focusText = INTERACTIVE_FOCUS_META[focusMode].label;
  const qtIds = [
    ...new Set(pool.matchPairs.map((p) => p.questionTypeId).filter((x): x is string => Boolean(x))),
  ];
  const topicIds = [
    ...new Set(pool.matchPairs.map((p) => p.topicId).filter((x): x is string => Boolean(x))),
  ];

  return {
    id: `custom-match-${grade}-${subject}-${focusMode}-${pool.matchPairs.length}`,
    kind: 'match_pairs',
    title: `Ghép cặp: ${focusText}`,
    subtitle: `Phạm vi: ${scopeText} (${pool.matchPairs.length} cặp chọn lọc).`,
    grade,
    subject,
    topicId: topicIds[0] ?? `${subject}-custom`,
    topicIds,
    questionTypeIds: qtIds,
    estimatedSeconds: Math.max(30, pool.matchPairs.length * 15),
    leftColumnLabel: pool.matchLeftLabel,
    rightColumnLabel: pool.matchRightLabel,
    pairs: pool.matchPairs,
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
  const focusText = INTERACTIVE_FOCUS_META[focusMode].label;
  const qtIds = [
    ...new Set(pool.tfItems.map((it) => it.questionTypeId).filter((x): x is string => Boolean(x))),
  ];
  const topicIds = [
    ...new Set(pool.tfItems.map((it) => it.topicId).filter((x): x is string => Boolean(x))),
  ];

  return {
    id: `custom-tf-${grade}-${subject}-${focusMode}-${pool.tfItems.length}`,
    kind: 'sorting_buckets',
    title: `Đúng / Sai: ${focusText}`,
    subtitle: `Phạm vi: ${scopeText} (${pool.tfItems.length} mệnh đề chọn lọc).`,
    grade,
    subject,
    topicId: topicIds[0] ?? `${subject}-custom`,
    topicIds,
    questionTypeIds: qtIds,
    estimatedSeconds: Math.max(30, pool.tfItems.length * 10),
    instruction: 'Phân loại mỗi khẳng định vào Đúng hoặc Sai',
    buckets: [
      { id: 'true', label: 'Đúng', subtitle: 'Chính xác về bản chất' },
      { id: 'false', label: 'Sai', subtitle: 'Chứa bẫy hoặc thiếu điều kiện' },
    ],
    items: pool.tfItems,
    isCustomSession: true,
  };
}

export function buildCustomGroupActivity(
  source: SortingBucketsActivity,
  items: SortingBucketItem[],
  grade: GradeCode,
  subject: SubjectCode,
  scopeMode: ScopeMode,
  selectedTopicIds: string[],
  selectedQtId: string,
  focusMode: InteractiveFocusMode
): SortingBucketsActivity | null {
  if (items.length < 2) return null;
  const scopeText = describeScopeLabel(scopeMode, selectedTopicIds, selectedQtId);
  const focusText = INTERACTIVE_FOCUS_META[focusMode].label;
  const qtIds = [
    ...new Set(items.map((it) => it.questionTypeId).filter((x): x is string => Boolean(x))),
  ];
  const topicIds = [
    ...new Set(items.map((it) => it.topicId).filter((x): x is string => Boolean(x))),
  ];

  return {
    id: `custom-group-${source.id}-${focusMode}-${items.length}`,
    kind: 'sorting_buckets',
    title: `${source.title} (${focusText})`,
    subtitle: `Phạm vi: ${scopeText} (${items.length} thẻ chọn lọc).`,
    grade,
    subject,
    topicId: topicIds[0] ?? source.topicId,
    topicIds,
    questionTypeIds: qtIds,
    estimatedSeconds: Math.max(30, items.length * 12),
    instruction: source.instruction,
    buckets: source.buckets,
    items,
    isCustomSession: true,
  };
}
