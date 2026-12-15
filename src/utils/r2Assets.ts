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
