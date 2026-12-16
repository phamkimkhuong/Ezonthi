/**
 * R2 ASSET HELPERS
 *
 * Chuẩn hóa đường dẫn tài nguyên tĩnh lưu trên Cloudflare R2 (ảnh đề thi gốc, SGK...).
 */

export const DEFAULT_R2_PUBLIC_URL = 'https://pub-2d2aecd54c5d4fbaa53c59d09c29b464.r2.dev';

/**
 * Lấy base URL công khai của Cloudflare R2.
 * Có thể truyền overrideBaseUrl khi test hoặc chuyển domain CDN riêng.
 */
export function getR2PublicBaseUrl(overrideBaseUrl?: string): string {
  const envUrl =
    typeof import.meta !== 'undefined' && import.meta.env
      ? import.meta.env.VITE_R2_PUBLIC_URL
      : undefined;

  const rawBase = overrideBaseUrl !== undefined ? overrideBaseUrl : envUrl || DEFAULT_R2_PUBLIC_URL;
  return String(rawBase).trim().replace(/\/+$/, '');
}

/**
 * Chuyển path tương đối trên R2 thành URL công khai hoàn chỉnh.
 * - Giữ nguyên URL tuyệt đối (`http://`, `https://`, `data:`, `blob:`).
 * - Nối sạch dấu `/` với `VITE_R2_PUBLIC_URL` (hoặc default R2 CDN URL).
 */
export function resolveR2AssetUrl(assetPath: string, overrideBaseUrl?: string): string {
  const trimmed = String(assetPath || '').trim();
  if (!trimmed) return '';

  if (/^(https?:|data:|blob:)/i.test(trimmed)) {
    return trimmed;
  }

  const cleanPath = trimmed.replace(/^\/+/, '');
  const baseUrl = getR2PublicBaseUrl(overrideBaseUrl);
  if (!baseUrl) {
    return `/${cleanPath}`;
  }

  return `${baseUrl}/${cleanPath}`;
}

/**
 * Trả về URL media cho câu hỏi/đề thi:
 * - Giữ nguyên đường dẫn cục bộ `/assets/...`, `/images/...` và URL tuyệt đối.
 * - Đường dẫn R2 (`exams/...`): trong `npm run dev` ưu tiên middleware `/__local-r2/`
 *   để xem ngay tài nguyên mới xuất; bản production dùng Cloudflare R2 CDN.
 */
export function resolveQuestionMediaSrc(src: string, overrideBaseUrl?: string): string {
  const trimmed = String(src || '').trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('/') || /^(https?:|data:|blob:)/i.test(trimmed)) {
    return trimmed;
  }

  const cleanPath = trimmed.replace(/^\/+/, '');
  const isDev = typeof import.meta !== 'undefined' && Boolean(import.meta.env?.DEV);
  if (isDev && !overrideBaseUrl && cleanPath.startsWith('exams/')) {
    return `/__local-r2/${cleanPath}`;
  }

  return resolveR2AssetUrl(cleanPath, overrideBaseUrl);
}
