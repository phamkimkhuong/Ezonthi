import type { GradeCode, SubjectCode } from '@/types';

/**
 * Tầng sư phạm của mỗi thẻ trong mini-game tương tác:
 * - theory: Lý thuyết lõi (~30%)
 * - trap: Phân biệt bẫy / lỗi hay nhầm trong đề thi thật (~40%)
 * - apply: Vận dụng nhanh 5–15 giây (~30%)
 */
export type InteractiveTier = 'theory' | 'trap' | 'apply';

/** Chế độ trọng tâm học sinh có thể chủ động chọn (VD: chỉ ôn lý thuyết khi mất gốc) */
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

export const INTERACTIVE_FOCUS_META: Record<
  InteractiveFocusMode,
  { label: string; description: string }
> = {
  all: {
    label: 'Hỗn hợp',
    description: 'Trộn lý thuyết, bẫy và vận dụng nhanh giống nhịp ôn thi thật.',
  },
  theory: {
    label: 'Chỉ Lý thuyết',
    description: 'Chỉ gồm định nghĩa, quy luật và công thức nền tảng cho bạn yếu lý thuyết.',
  },
  trap: {
    label: 'Chuyên săn bẫy',
    description: 'Tập trung toàn bộ các câu dễ nhầm dấu, thiếu điều kiện hoặc ngoại lệ.',
  },
  apply: {
    label: 'Vận dụng nhanh',
    description: 'Bài tập mini tính nhẩm và xử lí tình huống trong 5–15 giây.',
  },
};
