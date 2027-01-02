import type { GradeCode, SubjectCode } from '../../types';

/**
 * Trục kiến thức (MECE — không chồng lấn) của mỗi thẻ trong mini-game:
 * - theory: Lý thuyết (gồm cả định nghĩa, quy luật, ngoại lệ và bẫy khái niệm)
 * - apply: Vận dụng nhanh (tính nhẩm, đọc đồ thị, tình huống & bẫy áp dụng)
 */
export type InteractiveTier = 'theory' | 'apply';

/** Chế độ trọng tâm học sinh có thể chủ động chọn */
export type InteractiveFocusMode = 'all' | InteractiveTier;

export interface InteractiveBaseActivity {
  id: string;
  title: string;
  subtitle: string;
  grade: GradeCode;
  subject: SubjectCode;
  /** Chương chính (hoặc chương đầu tiên nếu hoạt động tổng hợp nhiều chương) */
  topicId: string;
  /** Danh sách tất cả các chương có mặt trong hoạt động (hỗ trợ lọc tổng hợp nhiều chương) */
  topicIds?: string[];
  /** Các dạng bài liên quan sẽ tự động hiển thị / liên kết tới hoạt động này */
  questionTypeIds: string[];
  estimatedSeconds: number;
  /** Đánh dấu phiên chơi tạo động từ bộ lọc (không tính vào tổng số màn cố định) */
  isCustomSession?: boolean;
}

export interface MatchPairItem {
  id: string;
  prompt: string;
  match: string;
  tier: InteractiveTier;
  /** Gắn trực tiếp từng thẻ với chương & dạng bài để lọc chuẩn xác */
  topicId?: string;
  questionTypeId?: string;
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
  /** Gắn trực tiếp từng thẻ với chương & dạng bài để lọc chuẩn xác */
  topicId?: string;
  questionTypeId?: string;
  /** Bộ đáp án & hướng dẫn riêng khi trộn nhiều chủ đề Phân loại trong 1 phiên */
  buckets?: SortingBucketDef[];
  instruction?: string;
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
  bestTimeMs?: number;
  bestStreak?: number;
  attempts: number;
  completedAt: string;
}

export const INTERACTIVE_TIER_META: Record<
  InteractiveTier,
  { label: string; badgeClass: string }
> = {
  theory: {
    label: 'Lý thuyết',
    badgeClass: 'bg-info/10 text-info border border-info/25',
  },
  apply: {
    label: 'Vận dụng nhanh',
    badgeClass: 'bg-success/10 text-success border border-success/25',
  },
};

export const INTERACTIVE_FOCUS_META: Record<
  InteractiveFocusMode,
  { label: string; description: string }
> = {
  all: {
    label: 'Hỗn hợp',
    description: 'Trộn cả lý thuyết và vận dụng nhanh giống nhịp ôn thi thật.',
  },
  theory: {
    label: 'Chỉ Lý thuyết',
    description: 'Gồm định nghĩa, quy luật, ngoại lệ và các bẫy khái niệm dễ nhầm.',
  },
  apply: {
    label: 'Vận dụng nhanh',
    description: 'Bài tập mini, đọc đồ thị và tình huống áp dụng trong 5–15 giây.',
  },
};
