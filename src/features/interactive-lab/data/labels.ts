/**
 * Nhãn ngắn gọn tiếng Việt cho Chương và Dạng bài trong kho Chơi mà học.
 * Giữ tách riêng để chunk InteractiveLabPage không phải kéo toàn bộ dữ liệu khóa học.
 */
export const INTERACTIVE_TOPIC_LABELS: Record<string, string> = {
  'phy10-t1': 'Chương 1: Động học',
  'chem10-t2': 'Chương 2: Bảng tuần hoàn & Định luật tuần hoàn',
  'chem10-t3': 'Chương 3: Liên kết hóa học',
};

export const INTERACTIVE_TOPIC_SHORT_LABELS: Record<string, string> = {
  'phy10-t1': 'Động học',
  'chem10-t2': 'Bảng tuần hoàn',
  'chem10-t3': 'Liên kết hóa học',
};

export const INTERACTIVE_QT_LABELS: Record<string, string> = {
  // Vật lí 10 — Động học
  'phy10-qt8': 'Hệ quy chiếu & tọa độ',
  'phy10-qt9': 'Quãng đường & độ dịch chuyển',
  'phy10-qt10': 'Tốc độ & vận tốc',
  'phy10-qt11': 'Cộng vận tốc',
  'phy10-qt12': 'Đồ thị d–t',
  'phy10-qt13': 'Gia tốc & biến thiên vận tốc',
  'phy10-qt14': 'CĐ thẳng biến đổi đều',
  'phy10-qt15': 'Đồ thị v–t',
  'phy10-qt16': 'Rơi tự do',
  // Hóa học 10 — Bảng tuần hoàn & Liên kết
  'chem10-qt8': 'Ô nguyên tố, Chu kì & Nhóm',
  'chem10-qt9': 'Cấu hình e & Vị trí BTH',
  'chem10-qt10': 'Xu hướng Bán kính nguyên tử',
  'chem10-qt11': 'Độ âm điện & Tính KL–PK',
  'chem10-qt12': 'Oxide, Hydroxide & ĐLTH',
  'chem10-qt13': 'Quy tắc Octet & Tạo Ion',
  'chem10-qt14': 'Liên kết Ion & Tinh thể',
  'chem10-qt15': 'Liên kết CHT & Lewis',
  'chem10-qt16': 'Độ phân cực liên kết & Phân tử',
  'chem10-qt17': 'Hydrogen & Van der Waals',
};

export function getTopicLabel(topicId: string): string {
  return INTERACTIVE_TOPIC_LABELS[topicId] ?? topicId;
}

export function getTopicShortLabel(topicId: string): string {
  return INTERACTIVE_TOPIC_SHORT_LABELS[topicId] ?? topicId;
}

export function getQuestionTypeLabel(qtId: string): string {
  return INTERACTIVE_QT_LABELS[qtId] ?? qtId;
}
