import React from 'react';
import { Camera, X } from 'lucide-react';
import type { LocalProofImage } from '@/utils/proofImages';

interface EssayProofImageDropzoneProps {
  images: LocalProofImage[];
  onAddImages?: (files: FileList | File[]) => void;
  onRemoveImage?: (imageId: string) => void;
  title?: string;
  subtitle?: string;
  buttonLabel?: string;
  maxImages?: number;
}

/**
 * Vùng chọn, kéo hoặc dán (Ctrl+V) ảnh bài làm tự luận viết tay cho phòng thi thử.
 */
export const EssayProofImageDropzone: React.FC<EssayProofImageDropzoneProps> = ({
  images,
  onAddImages,
  onRemoveImage,
  title = 'Đính kèm ảnh bài làm viết tay (tùy chọn)',
  subtitle = 'Chọn ảnh từ máy hoặc dán nhanh ảnh chụp màn hình bằng Ctrl+V (tối đa 3 ảnh).',
  buttonLabel = 'Thêm ảnh bài giải',
  maxImages = 3,
}) => {
  const canAddMore = Boolean(onAddImages) && images.length < maxImages;

  return (
    <div
      onPaste={(event) => {
        const files = event.clipboardData?.files;
        if (files && files.length > 0 && onAddImages && canAddMore) {
          onAddImages(files);
        }
      }}
      className="rounded-xl border border-dashed border-border/80 bg-secondary/20 p-3.5 space-y-2.5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="space-y-0.5">
          <p className="text-xs font-bold text-foreground">{title}</p>
          <p className="text-[11px] text-muted-foreground leading-relaxed">{subtitle}</p>
        </div>
        {canAddMore && onAddImages && (
          <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-background border border-border/80 hover:border-primary/50 text-xs font-bold text-primary cursor-pointer shadow-2xs shrink-0">
            <Camera size={14} />
            <span>{buttonLabel}</span>
            <input
              type="file"
              accept="image/*"
              multiple
              className="sr-only"
              onChange={(event) => {
                if (event.target.files && event.target.files.length > 0) {
                  onAddImages(event.target.files);
                  event.target.value = '';
                }
              }}
            />
          </label>
        )}
      </div>

      {images.length > 0 && (
        <div className="flex flex-wrap gap-2.5 pt-1">
          {images.map((img) => (
            <div
              key={img.id}
              className="relative group rounded-lg overflow-hidden border border-border/70 bg-card shadow-2xs"
            >
              <img src={img.previewUrl} alt="Ảnh bài làm tự luận" className="h-20 w-auto object-cover" />
              {onRemoveImage && (
                <button
                  type="button"
                  aria-label="Xóa ảnh bài làm"
                  onClick={() => onRemoveImage(img.id)}
                  className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-rose-600 cursor-pointer"
                >
                  <X size={11} />
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
