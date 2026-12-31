import type { GradeCode, SubjectCode } from '@/types';

/**
 * Tầng sư phạm của mỗi thẻ trong mini-game tương tác:
 * - theory: Lý thuyết lõi (~30%)
 * - trap: Phân biệt bẫy / lỗi hay nhầm trong đề thi thật (~40%)
 * - apply: Vận dụng nhanh 5–15 giây (~30%)
 */
export type InteractiveTier = 'theory' | 'trap' | 'apply';

export interface InteractiveBaseActivity {
  id: string;
  title: string;
  subtitle: string;
  grade: GradeCode;
  subject: SubjectCode;
  topicId: string;
  /** Các dạng bài liên quan sẽ tự động hiển thị hoạt động này */
  questionTypeIds: string[];
  estimatedSeconds: number;
}

export interface MatchPairItem {
  id: string;
  prompt: string;
  match: string;
  tier: InteractiveTier;
  /** 1 dòng chốt bản chất khi học sinh ghép đúng hoặc sai */
  explanation: string;
  hint?: string;
}

export interface MatchPairsDistractor {
  id: string;
  label: string;
}

export interface MatchPairsActivity extends InteractiveBaseActivity {
  kind: 'match_pairs';
  leftColumnLabel: string;
  rightColumnLabel: string;
  pairs: MatchPairItem[];
  /** Thẻ nhiễu dư ở cột phải để chống đoán mò bằng loại trừ */
  distractors: MatchPairsDistractor[];
}

export interface SortingBucketDef {
  id: string;
  label: string;
  subtitle?: string;
}

export interface SortingBucketItem {
  id: string;
  content: string;
  bucketId: string;
  tier: InteractiveTier;
  explanation: string;
  hint?: string;
}

export interface SortingBucketsActivity extends InteractiveBaseActivity {
  kind: 'sorting_buckets';
  instruction: string;
  buckets: SortingBucketDef[];
  items: SortingBucketItem[];
}

export type InteractiveActivity = MatchPairsActivity | SortingBucketsActivity;

export interface InteractiveProgressRecord {
  completed: boolean;
  bestAccuracy: number;
  attempts: number;
  completedAt: string;
}

export const INTERACTIVE_TIER_META: Record<
  InteractiveTier,
  { label: string; badgeClass: string }
> = {
  theory: {
    label: 'Lý thuyết lõi',
    badgeClass: 'bg-info/10 text-info border border-info/25',
  },
  trap: {
    label: 'Phân biệt bẫy',
    badgeClass: 'bg-warning/10 text-warning border border-warning/25',
  },
  apply: {
    label: 'Vận dụng nhanh',
    badgeClass: 'bg-success/10 text-success border border-success/25',
  },
};
