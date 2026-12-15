import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Building2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileCheck2,
  FileText,
  Image as ImageIcon,
  Loader2,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { ExamSourceDocument } from '@/types';
import { Button } from '@/components/ui/button';
import { cn } from '@/utils/cn';
import { resolveR2AssetUrl } from '@/utils/r2Assets';
import { splitExamSourceDocuments } from '../../utils/examSourceDocuments';

export interface ExamSourceDocumentModalProps {
  isOpen: boolean;
  onClose: () => void;
  examTitle: string;
  sourceOrganization?: string;
  province?: string;
  academicYear?: string;
  sourceDocuments?: ExamSourceDocument[];
  /** Chỉ bật ở màn kết quả sau khi nộp bài; ExamIntroView luôn đặt false để chống lộ hướng dẫn chấm. */
  allowAnswerKeys?: boolean;
}

const MIN_ZOOM = 0.75;
const MAX_ZOOM = 2.5;
const ZOOM_STEP = 0.25;

export const ExamSourceDocumentModal: React.FC<ExamSourceDocumentModalProps> = ({
  isOpen,
  onClose,
  examTitle,
  sourceOrganization,
  province,
  academicYear,
  sourceDocuments,
  allowAnswerKeys = false,
}) => {
  const titleId = useId();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const onCloseRef = useRef(onClose);
  const activeLengthRef = useRef(0);

  const { examPages, answerKeys, visibleDocuments } = useMemo(
    () => splitExamSourceDocuments(sourceDocuments, allowAnswerKeys),
    [sourceDocuments, allowAnswerKeys],
  );

  const hasBothCategories = examPages.length > 0 && answerKeys.length > 0;
  const [activeCategory, setActiveCategory] = useState<'exam_page' | 'answer_key'>('exam_page');
  const [pageIndex, setPageIndex] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [retryToken, setRetryToken] = useState(0);
  const [loadedUrl, setLoadedUrl] = useState<string | null>(null);
  const [failedUrl, setFailedUrl] = useState<string | null>(null);

  const activeList = useMemo(() => {
    if (!hasBothCategories) return visibleDocuments;
    return activeCategory === 'answer_key' ? answerKeys : examPages;
  }, [hasBothCategories, visibleDocuments, activeCategory, answerKeys, examPages]);

  useEffect(() => {
    onCloseRef.current = onClose;
    activeLengthRef.current = activeList.length;
  }, [onClose, activeList.length]);

  const safeIndex = Math.min(pageIndex, Math.max(0, activeList.length - 1));
  const currentDoc = activeList[safeIndex] ?? null;

  const baseResolvedUrl = useMemo(() => {
    if (!currentDoc) return '';
    return resolveR2AssetUrl(currentDoc.path);
  }, [currentDoc]);

  const displayImageUrl = useMemo(() => {
    if (!baseResolvedUrl) return '';
    if (retryToken === 0) return baseResolvedUrl;
    const sep = baseResolvedUrl.includes('?') ? '&' : '?';
    return `${baseResolvedUrl}${sep}retry=${retryToken}`;
  }, [baseResolvedUrl, retryToken]);

  // Reset trạng thái xem khi mở lại modal hoặc đổi sang đề khác
  useEffect(() => {
    if (!isOpen) return;
    setActiveCategory(examPages.length > 0 ? 'exam_page' : 'answer_key');
    setPageIndex(0);
    setZoom(1);
    setRetryToken(0);
    setLoadedUrl(null);
    setFailedUrl(null);
  }, [isOpen, examTitle, examPages.length, visibleDocuments.length]);

  // Nếu ảnh đã nằm sẵn trong cache trình duyệt trước khi React gắn onLoad
  useEffect(() => {
    if (!isOpen || !displayImageUrl) return;
    const imgEl = imgRef.current;
    if (imgEl && imgEl.complete && imgEl.naturalWidth > 0) {
      setLoadedUrl(displayImageUrl);
      setFailedUrl(null);
    }
  }, [isOpen, displayImageUrl]);

  // Khóa cuộn nền, điều hướng bàn phím & khôi phục focus khi đóng
  useEffect(() => {
    if (!isOpen || visibleDocuments.length === 0) return;

    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCloseRef.current();
        return;
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setPageIndex((prev) => Math.max(0, prev - 1));
        return;
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        setPageIndex((prev) => Math.min(Math.max(0, activeLengthRef.current - 1), prev + 1));
        return;
      }
      if (event.key === '+' || event.key === '=') {
        event.preventDefault();
        setZoom((prev) => Math.min(MAX_ZOOM, Number((prev + ZOOM_STEP).toFixed(2))));
        return;
      }
      if (event.key === '-') {
        event.preventDefault();
        setZoom((prev) => Math.max(MIN_ZOOM, Number((prev - ZOOM_STEP).toFixed(2))));
        return;
      }
      if (event.key === '0') {
        event.preventDefault();
        setZoom(1);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previouslyFocused && document.contains(previouslyFocused)) {
        previouslyFocused.focus();
      }
    };
  }, [isOpen, visibleDocuments.length]);

  if (!isOpen || visibleDocuments.length === 0 || !currentDoc) {
    return null;
  }

  const isLoadingImage = Boolean(displayImageUrl) && loadedUrl !== displayImageUrl && failedUrl !== displayImageUrl;
  const hasImageError = Boolean(displayImageUrl) && failedUrl === displayImageUrl;

  const metaParts = [sourceOrganization, province, academicYear ? `Năm học ${academicYear}` : ''].filter(Boolean);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 animate-in fade-in duration-150"
    >
      <div className="w-full max-w-5xl h-[92vh] max-h-[92vh] bg-card border border-border rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-4 sm:px-5 py-3.5 border-b border-border/70 bg-card flex items-start justify-between gap-3 shrink-0">
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
                <ImageIcon size={11} />
                Ảnh tài liệu gốc
              </span>
              {metaParts.length > 0 && (
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-muted-foreground truncate">
                  <Building2 size={12} className="shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span className="truncate">{metaParts.join(' · ')}</span>
                </span>
              )}
            </div>
            <h2 id={titleId} className="text-sm sm:text-base font-black text-foreground truncate">
              {examTitle}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Đóng trình xem ảnh đề gốc"
            className="w-9 h-9 rounded-xl border border-border/70 bg-secondary/40 hover:bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors cursor-pointer shrink-0"
          >
            <X size={18} />
          </button>
        </div>

        {/* Toolbar: Category tabs + Page switcher + Zoom controls */}
        <div className="px-3 sm:px-5 py-2.5 border-b border-border/60 bg-secondary/30 flex flex-wrap items-center justify-between gap-2.5 shrink-0">
          {/* Tách Đề gốc / Hướng dẫn chấm */}
          <div className="flex flex-wrap items-center gap-1.5">
            {hasBothCategories ? (
              <div className="inline-flex rounded-xl bg-background border border-border/80 p-0.5">
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('exam_page');
                    setPageIndex(0);
                  }}
                  className={cn(
                    'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer',
                    activeCategory === 'exam_page'
                      ? 'bg-primary text-primary-foreground shadow-2xs'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  <FileText size={13} />
                  <span>Đề gốc ({examPages.length})</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('answer_key');
                    setPageIndex(0);
                  }}
                  className={cn(
                    'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer',
                    activeCategory === 'answer_key'
                      ? 'bg-emerald-600 text-white shadow-2xs'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  <FileCheck2 size={13} />
                  <span>Hướng dẫn chấm ({answerKeys.length})</span>
                </button>
              </div>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-background border border-border/70 text-xs font-bold text-foreground">
                {currentDoc.kind === 'answer_key' ? (
                  <>
                    <FileCheck2 size={13} className="text-emerald-600 dark:text-emerald-400" />
                    <span>Hướng dẫn chấm ({activeList.length} trang)</span>
                  </>
                ) : (
                  <>
                    <FileText size={13} className="text-primary" />
                    <span>Đề gốc ({activeList.length} trang)</span>
                  </>
                )}
              </span>
            )}

            {/* Chọn trang */}
            {activeList.length > 1 && (
              <div className="inline-flex items-center gap-1 ml-0 sm:ml-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={safeIndex <= 0}
                  onClick={() => setPageIndex((prev) => Math.max(0, prev - 1))}
                  aria-label="Trang trước"
                  className="h-8 w-8 p-0 rounded-lg cursor-pointer"
                >
                  <ChevronLeft size={15} />
                </Button>

                <div className="inline-flex items-center gap-1">
                  {activeList.map((doc, idx) => (
                    <button
                      key={doc.id || `${doc.path}-${idx}`}
                      type="button"
                      onClick={() => setPageIndex(idx)}
                      className={cn(
                        'px-2.5 h-8 rounded-lg text-xs font-bold border transition-colors cursor-pointer',
                        idx === safeIndex
                          ? 'bg-primary/10 border-primary/40 text-primary'
                          : 'bg-background border-border/70 text-muted-foreground hover:text-foreground',
                      )}
                    >
                      {doc.label || `Trang ${idx + 1}`}
                    </button>
                  ))}
                </div>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={safeIndex >= activeList.length - 1}
                  onClick={() => setPageIndex((prev) => Math.min(activeList.length - 1, prev + 1))}
                  aria-label="Trang tiếp theo"
                  className="h-8 w-8 p-0 rounded-lg cursor-pointer"
                >
                  <ChevronRight size={15} />
                </Button>
              </div>
            )}
          </div>

          {/* Điều khiển thu phóng & mở tab mới */}
          <div className="flex items-center gap-1.5">
            <div className="inline-flex items-center gap-1 rounded-xl bg-background border border-border/80 px-1.5 py-1">
              <button
                type="button"
                disabled={zoom <= MIN_ZOOM}
                onClick={() => setZoom((prev) => Math.max(MIN_ZOOM, Number((prev - ZOOM_STEP).toFixed(2))))}
                aria-label="Thu nhỏ ảnh"
                className="w-7 h-7 rounded-lg hover:bg-secondary disabled:opacity-40 flex items-center justify-center text-foreground cursor-pointer"
              >
                <ZoomOut size={14} />
              </button>
              <span className="text-xs font-bold tabular-nums w-11 text-center text-foreground">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                disabled={zoom >= MAX_ZOOM}
                onClick={() => setZoom((prev) => Math.min(MAX_ZOOM, Number((prev + ZOOM_STEP).toFixed(2))))}
                aria-label="Phóng to ảnh"
                className="w-7 h-7 rounded-lg hover:bg-secondary disabled:opacity-40 flex items-center justify-center text-foreground cursor-pointer"
              >
                <ZoomIn size={14} />
              </button>
              {zoom !== 1 && (
                <button
                  type="button"
                  onClick={() => setZoom(1)}
                  aria-label="Đặt lại mức thu phóng 100%"
                  title="Về 100%"
                  className="w-7 h-7 rounded-lg hover:bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground cursor-pointer"
                >
                  <RotateCcw size={13} />
                </button>
              )}
            </div>

            {baseResolvedUrl && (
              <a
                href={baseResolvedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 h-9 px-2.5 rounded-xl bg-background border border-border/80 hover:bg-secondary text-xs font-bold text-foreground transition-colors"
                title="Mở ảnh ở tab mới"
              >
                <ExternalLink size={13} />
                <span className="hidden sm:inline">Mở ảnh</span>
              </a>
            )}
          </div>
        </div>

        {/* Image Viewport (block overflow-auto + mx-auto child to prevent top/left clipping when zoomed) */}
        <div className="flex-1 overflow-auto bg-slate-100 dark:bg-slate-900/90 p-3 sm:p-5 relative">
          {isLoadingImage && !hasImageError && (
            <div className="flex flex-col items-center justify-center gap-2 py-16 text-muted-foreground">
              <Loader2 size={24} className="animate-spin text-primary" />
              <span className="text-xs font-semibold">Đang tải ảnh đề từ Cloudflare R2...</span>
            </div>
          )}

          {hasImageError ? (
            <div className="max-w-md mx-auto my-10 rounded-2xl border border-rose-500/25 bg-card p-6 text-center space-y-3 shadow-sm">
              <AlertCircle size={28} className="text-rose-500 mx-auto" />
              <div className="space-y-1">
                <p className="text-sm font-bold text-foreground">
                  Chưa tải được ảnh ({currentDoc.label || `Trang ${safeIndex + 1}`})
                </p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Vui lòng kiểm tra kết nối mạng hoặc xác nhận tệp đã được đưa lên Cloudflare R2 đúng khóa:
                </p>
                <code className="block text-[11px] px-2.5 py-1.5 rounded-lg bg-secondary text-foreground break-all font-mono">
                  {currentDoc.path}
                </code>
              </div>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => {
                  setFailedUrl(null);
                  setLoadedUrl(null);
                  setRetryToken((prev) => prev + 1);
                }}
                className="rounded-xl text-xs font-bold gap-1.5 cursor-pointer"
              >
                <RotateCcw size={13} />
                <span>Thử tải lại</span>
              </Button>
            </div>
          ) : (
            <div
              className="mx-auto transition-[width] duration-150"
              style={{
                width: `min(${Math.round(zoom * 100)}%, ${Math.round(760 * zoom)}px)`,
              }}
            >
              <img
                ref={imgRef}
                key={displayImageUrl}
                src={displayImageUrl}
                alt={`${examTitle} - ${currentDoc.label || `Trang ${safeIndex + 1}`}`}
                onLoad={() => {
                  setLoadedUrl(displayImageUrl);
                  setFailedUrl(null);
                }}
                onError={() => {
                  setFailedUrl(displayImageUrl);
                }}
                className={cn(
                  'w-full h-auto rounded-lg border border-border/80 bg-white shadow-md select-none block',
                  isLoadingImage ? 'opacity-0' : 'opacity-100 transition-opacity duration-150',
                )}
              />
            </div>
          )}
        </div>

        {/* Footer note */}
        <div className="px-4 sm:px-5 py-2 border-t border-border/60 bg-card text-[11px] text-muted-foreground flex flex-wrap items-center justify-between gap-2 shrink-0">
          <span>
            {currentDoc.label || `Trang ${safeIndex + 1}`} · Trang {safeIndex + 1}/{activeList.length}
          </span>
          <span className="hidden sm:inline">
            Mẹo: Dùng phím mũi tên Trái/Phải để chuyển trang, +/- để thu phóng, Esc để đóng.
          </span>
        </div>
      </div>
    </div>
  );
};
