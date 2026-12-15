import React, { useState } from 'react';
import type { User } from 'firebase/auth';
import { CheckCircle2, AlertTriangle, Sparkles, CheckSquare, Square, ShieldCheck, XCircle } from 'lucide-react';
import type { AiEvaluation, ExamResult, ProofImage, Question, Solution } from '@/types';
import type { LocalProofImage } from '@/utils/proofImages';
import { Button } from '@/components/ui/button';
import { LatexRenderer } from '@/components/common/LatexRenderer';
import { EssayProofImageDropzone } from '../common/EssayProofImageDropzone';
import { aiService } from '@/services/aiService';
import { authService } from '@/services/authService';
import { proofImageService } from '@/services/proofImageService';
import { cn } from '@/utils/cn';

interface EssayGradingPanelProps {
  question: Question;
  attempt: ExamResult['attempts'][string] | undefined;
  solution: Solution | undefined;
  user: User | null;
  localImages: LocalProofImage[];
  onAddProofImages?: (questionId: string, files: FileList | File[]) => void;
  onRemoveProofImage?: (questionId: string, imageId: string) => void;
  onUpdateEssayGrading?: (
    questionId: string,
    update: {
      earnedPoints: number;
      isCorrect: boolean;
      gradingMode: 'self-check' | 'ai';
      checkedCriteriaIds?: string[];
      aiEvaluation?: AiEvaluation;
      proofImages?: ProofImage[];
      userAnswer?: string;
    }
  ) => void;
}

const fileToBase64Payload = (file: File): Promise<{ data: string; mimeType: string }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = String(reader.result || '');
      const base64Data = result.split(',')[1] || '';
      resolve({
        data: base64Data,
        mimeType: file.type || 'image/jpeg',
      });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

const fetchRemoteImageAsBase64 = async (url: string): Promise<{ data: string; mimeType: string }> => {
  const response = await fetch(url);
  const blob = await response.blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = String(reader.result || '');
      const base64Data = result.split(',')[1] || '';
      resolve({
        data: base64Data,
        mimeType: blob.type || 'image/jpeg',
      });
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
};

const roundScore = (value: number): number => Math.round(value * 100) / 100;

/**
 * Khối đối chiếu Barem tự chấm (mặc định, hỗ trợ cả khách) kết hợp tùy chọn AI chấm bài làm / cách giải khác.
 */
export const EssayGradingPanel: React.FC<EssayGradingPanelProps> = ({
  question,
  attempt,
  solution,
  user,
  localImages,
  onAddProofImages,
  onRemoveProofImage,
  onUpdateEssayGrading,
}) => {
  const maxPoints = attempt?.maxPoints ?? question.points ?? 1;
  const [postSubmitNote, setPostSubmitNote] = useState(attempt?.userAnswer ?? '');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  const rubric = solution?.rubric ?? [];
  const checkedIds = attempt?.checkedCriteriaIds ?? [];
  const savedAiEval = attempt?.aiEvaluation;
  const effectiveText = (attempt?.userAnswer?.trim() ? attempt.userAnswer : postSubmitNote).trim();
  const hasRemoteImages = (attempt?.proofImages?.length ?? 0) > 0;
  const hasAnyEvidenceForAi = Boolean(effectiveText) || localImages.length > 0 || hasRemoteImages;

  const handleToggleCriterion = (criterionId: string) => {
    if (!onUpdateEssayGrading) return;
    const isChecked = checkedIds.includes(criterionId);
    const nextIds = isChecked
      ? checkedIds.filter(id => id !== criterionId)
      : [...checkedIds, criterionId];
    const sum = rubric
      .filter(item => nextIds.includes(item.id))
      .reduce((acc, item) => acc + item.points, 0);
    const earned = Math.min(maxPoints, roundScore(sum));

    onUpdateEssayGrading(question.id, {
      earnedPoints: earned,
      isCorrect: earned >= maxPoints * 0.5,
      gradingMode: 'self-check',
      checkedCriteriaIds: nextIds,
    });
  };

  const handleQuickSelfScore = (earned: number) => {
    if (!onUpdateEssayGrading) return;
    const clamped = Math.min(maxPoints, Math.max(0, roundScore(earned)));
    const nextIds = clamped >= maxPoints ? rubric.map(item => item.id) : [];
    onUpdateEssayGrading(question.id, {
      earnedPoints: clamped,
      isCorrect: clamped >= maxPoints * 0.5,
      gradingMode: 'self-check',
      checkedCriteriaIds: nextIds,
    });
  };

  const handleRequestAiGrading = async () => {
    if (!user || !onUpdateEssayGrading || aiLoading || !hasAnyEvidenceForAi) return;
    setAiLoading(true);
    setAiError(null);

    try {
      let imagePayload: { data: string; mimeType: string } | undefined;
      if (localImages.length > 0) {
        imagePayload = await fileToBase64Payload(localImages[0].file);
      } else if (attempt?.proofImages?.[0]?.downloadUrl) {
        imagePayload = await fetchRemoteImageAsBase64(attempt.proofImages[0].downloadUrl);
      }

      let uploadedProofImages = attempt?.proofImages;
      if ((!uploadedProofImages || uploadedProofImages.length === 0) && localImages.length > 0) {
        try {
          uploadedProofImages = await proofImageService.uploadProofImages(
            user.uid,
            `exam-post-${Date.now()}-${question.id}`,
            localImages.map(img => ({ id: img.id, file: img.file }))
          );
        } catch (uploadErr) {
          console.warn('Không thể tải ảnh bổ sung lên Storage, vẫn tiếp tục chấm AI từ ảnh local:', uploadErr);
        }
      }

      const evaluation = await aiService.gradeProofAttempt(
        question,
        solution,
        effectiveText,
        imagePayload,
        { maxPoints }
      );

      onUpdateEssayGrading(question.id, {
        earnedPoints: evaluation.score,
        isCorrect: evaluation.isCorrect,
        gradingMode: 'ai',
        aiEvaluation: evaluation,
        ...(uploadedProofImages && uploadedProofImages.length > 0 ? { proofImages: uploadedProofImages } : {}),
        ...(effectiveText ? { userAnswer: effectiveText } : {}),
      });
    } catch (error) {
      setAiError(error instanceof Error ? error.message : 'Không thể nhờ AI chấm lúc này. Em có thể tự đối chiếu Barem ở trên.');
    } finally {
      setAiLoading(false);
    }
  };

  const discreteSteps = maxPoints <= 0.5
    ? [0, 0.25, maxPoints]
    : [0, roundScore(maxPoints * 0.25), roundScore(maxPoints * 0.5), roundScore(maxPoints * 0.75), maxPoints];

  return (
    <div className="space-y-4 pt-1">
      {/* Bài làm học sinh đã nhập */}
      {attempt?.userAnswer?.trim() && (
        <div className="p-3.5 rounded-xl border border-border/60 bg-secondary/25 space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
            Bài làm em đã ghi:
          </span>
          <div className="text-xs font-medium text-foreground whitespace-pre-line leading-relaxed">
            <LatexRenderer text={attempt.userAnswer} />
          </div>
        </div>
      )}

      {/* Tầng 2A: Tự đối chiếu Barem & Chấm điểm */}
      <div className="rounded-xl border border-amber-500/25 bg-amber-500/[0.04] p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <CheckSquare size={15} className="text-amber-600 dark:text-amber-400 shrink-0" />
            <h5 className="text-xs font-black text-foreground">
              Tự đối chiếu Barem & chấm điểm câu Tự luận (Tối đa {maxPoints} điểm)
            </h5>
          </div>
          {attempt?.gradingStatus === 'graded' ? (
            <span className="text-[11px] font-black text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-0.5 rounded-full">
              Đã ghi nhận: {roundScore(attempt.earnedPoints ?? 0)} / {maxPoints}đ
            </span>
          ) : (
            <span className="text-[11px] font-bold text-amber-700 dark:text-amber-300 bg-amber-500/15 px-2.5 py-0.5 rounded-full">
              Chọn các ý em làm đúng để cộng điểm
            </span>
          )}
        </div>

        {solution?.finalAnswer && (
          <div className="p-3 rounded-lg bg-background/80 border border-border/60 text-xs space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-primary block">
              Hướng dẫn chấm chuẩn:
            </span>
            <div className="font-medium text-foreground whitespace-pre-line leading-relaxed">
              <LatexRenderer text={solution.finalAnswer} />
            </div>
          </div>
        )}

        {rubric.length > 0 ? (
          <div className="space-y-2">
            {rubric.map((criterion, idx) => {
              const checked = checkedIds.includes(criterion.id);
              return (
                <button
                  key={criterion.id}
                  type="button"
                  aria-pressed={checked}
                  onClick={() => handleToggleCriterion(criterion.id)}
                  className={cn(
                    'w-full text-left p-3 rounded-xl border transition-all flex items-start gap-2.5 cursor-pointer',
                    checked
                      ? 'border-emerald-500 bg-emerald-500/10 text-foreground'
                      : 'border-border/70 bg-card hover:border-primary/40 text-foreground'
                  )}
                >
                  <span className={cn('mt-0.5 shrink-0', checked ? 'text-emerald-600 dark:text-emerald-400' : 'text-muted-foreground')}>
                    {checked ? <CheckSquare size={16} /> : <Square size={16} />}
                  </span>
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold">
                        Ý {idx + 1}: <LatexRenderer text={criterion.description} />
                      </span>
                      <span className="text-[11px] font-black text-emerald-700 dark:text-emerald-400 shrink-0">
                        +{criterion.points}đ
                      </span>
                    </div>
                    {criterion.evidence.length > 0 && (
                      <p className="text-[11px] text-muted-foreground leading-relaxed">
                        Yêu cầu cần có: <LatexRenderer text={criterion.evidence.join(' • ')} />
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
            <p className="text-[11px] text-muted-foreground italic">
              * Nếu em trình bày theo cách khác nhưng đúng bản chất và suy luận chính xác, vẫn tick đủ các ý tương đương.
            </p>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-muted-foreground mr-1">Chọn mức điểm em tự chấm:</span>
            {Array.from(new Set(discreteSteps)).map(stepVal => {
              const active = attempt?.gradingStatus === 'graded'
                && attempt.gradingMode === 'self-check'
                && Math.abs((attempt.earnedPoints ?? 0) - stepVal) < 1e-4;
              return (
                <button
                  key={stepVal}
                  type="button"
                  onClick={() => handleQuickSelfScore(stepVal)}
                  className={cn(
                    'px-3 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer',
                    active
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-card text-foreground border-border/70 hover:border-primary/40'
                  )}
                >
                  {stepVal}đ
                </button>
              );
            })}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => handleQuickSelfScore(maxPoints)}
            className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 hover:bg-emerald-500/20 px-2.5 py-1 rounded-lg cursor-pointer transition-colors"
          >
            Đạt tối đa ({maxPoints}đ)
          </button>
          <button
            type="button"
            onClick={() => handleQuickSelfScore(0)}
            className="text-[11px] font-bold text-muted-foreground bg-secondary hover:bg-secondary/80 px-2.5 py-1 rounded-lg cursor-pointer transition-colors"
          >
            Chưa làm được (0đ)
          </button>
        </div>
      </div>

      {/* Tầng 2B: Nhờ AI chấm theo Barem (tùy chọn, hỗ trợ kiểm tra cách giải khác) */}
      <div className="rounded-xl border border-purple-500/20 bg-purple-500/[0.04] p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-black text-purple-700 dark:text-purple-300">
            <Sparkles size={15} />
            <span>Hoặc nhờ AI đọc bài & chấm theo Barem (chấp nhận mọi cách giải đúng)</span>
          </div>
          {user && !savedAiEval && (
            <Button
              type="button"
              size="sm"
              onClick={handleRequestAiGrading}
              disabled={aiLoading || !hasAnyEvidenceForAi}
              className="h-8 text-xs font-bold bg-purple-600 hover:bg-purple-700 text-white gap-1.5 px-3.5 rounded-lg cursor-pointer"
            >
              {aiLoading ? (
                <>
                  <span className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Đang chấm bài...
                </>
              ) : (
                <>
                  <Sparkles size={13} />
                  Chấm bằng AI ({maxPoints}đ)
                </>
              )}
            </Button>
          )}
        </div>

        {!user && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-background/80 border border-border/60 p-3">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <ShieldCheck size={15} className="text-purple-600 dark:text-purple-400 shrink-0" />
              <span>
                Nếu em giải theo cách khác và muốn AI kiểm tra chi tiết, hãy đăng nhập tài khoản Google (miễn phí).
              </span>
            </div>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={async () => {
                try {
                  await authService.signInWithGoogle();
                } catch (err) {
                  alert(err instanceof Error ? err.message : 'Lỗi đăng nhập bằng Google.');
                }
              }}
              className="h-8 text-xs font-bold px-3 rounded-lg cursor-pointer shrink-0"
            >
              Đăng nhập để dùng AI chấm
            </Button>
          </div>
        )}

        {user && !savedAiEval && (
          <div className="space-y-2.5">
            {!attempt?.userAnswer?.trim() && (
              <textarea
                rows={3}
                value={postSubmitNote}
                onChange={(event) => setPostSubmitNote(event.target.value)}
                placeholder="Gõ tóm tắt bài giải của em tại đây (hoặc chụp / dán Ctrl+V ảnh tờ nháp ngay bên dưới để AI đọc)..."
                className="w-full resize-y bg-background border border-border/70 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-purple-500/40 text-foreground"
              />
            )}
            {!hasRemoteImages && onAddProofImages && (
              <EssayProofImageDropzone
                images={localImages}
                onAddImages={(files) => onAddProofImages(question.id, files)}
                onRemoveImage={onRemoveProofImage ? (imgId) => onRemoveProofImage(question.id, imgId) : undefined}
                title="Đính kèm / dán ảnh bài viết tay nếu muốn AI đọc trực tiếp"
                subtitle="Hỗ trợ Ctrl+V dán ảnh hoặc chụp trực tiếp trên điện thoại."
                buttonLabel="Thêm ảnh để AI chấm"
              />
            )}
            {!hasAnyEvidenceForAi && (
              <p className="text-[11px] font-medium text-muted-foreground">
                Hãy gõ bài làm hoặc đính kèm ít nhất 1 ảnh bài giải để bật nút chấm AI.
              </p>
            )}
          </div>
        )}

        {aiError && (
          <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-xs font-semibold text-rose-700 dark:text-rose-300 flex items-center gap-2">
            <AlertTriangle size={14} className="shrink-0" />
            <span>{aiError}</span>
          </div>
        )}

        {savedAiEval && (
          <div className="space-y-2.5 animate-fade-in">
            <div className={cn(
              'p-3 rounded-lg font-extrabold text-xs flex flex-wrap items-center justify-between gap-2',
              savedAiEval.isCorrect
                ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20'
                : 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/20'
            )}>
              <span className="flex items-center gap-1.5">
                {savedAiEval.isCorrect ? <CheckCircle2 size={15} /> : <AlertTriangle size={15} />}
                AI đề xuất: {savedAiEval.score} / {maxPoints} điểm
              </span>
              {attempt?.gradingMode !== 'ai' && onUpdateEssayGrading && (
                <button
                  type="button"
                  onClick={() => onUpdateEssayGrading(question.id, {
                    earnedPoints: savedAiEval.score,
                    isCorrect: savedAiEval.isCorrect,
                    gradingMode: 'ai',
                    aiEvaluation: savedAiEval,
                  })}
                  className="text-[11px] underline font-bold cursor-pointer"
                >
                  Áp dụng điểm AI vào bài thi
                </button>
              )}
            </div>

            <div className="p-3 rounded-lg bg-background/85 border border-border/60 text-xs leading-relaxed text-foreground">
              <LatexRenderer text={savedAiEval.summaryFeedback} />
            </div>

            {savedAiEval.stepsEvaluation && savedAiEval.stepsEvaluation.length > 0 && (
              <div className="space-y-1.5">
                {savedAiEval.stepsEvaluation.map((step) => (
                  <div key={`${step.stepOrder}-${step.title}`} className="p-2.5 rounded-lg bg-background/70 border border-border/50 text-[11px] space-y-1">
                    <div className="flex items-center gap-1.5 font-bold text-foreground">
                      {step.status === 'correct' && <CheckCircle2 size={13} className="text-emerald-600 dark:text-emerald-400 shrink-0" />}
                      {step.status === 'incorrect' && <XCircle size={13} className="text-rose-600 dark:text-rose-400 shrink-0" />}
                      {step.status === 'missing' && <AlertTriangle size={13} className="text-amber-600 dark:text-amber-400 shrink-0" />}
                      <span>{step.title}</span>
                    </div>
                    <p className="text-muted-foreground leading-relaxed pl-5">
                      <LatexRenderer text={step.feedback} />
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
