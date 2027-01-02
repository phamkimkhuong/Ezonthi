import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Bot,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  X,
  XCircle,
} from 'lucide-react';
import type { ExamResult, GradeCode, Question, Solution, SubjectCode } from '../../../types';
import { mathQuestionTypes, mathQuestions } from '../../../data/mathData';
import { englishQuestionTypes, englishQuestions } from '../../../data/englishData';
import { allQuestionTypesMap, allQuestionsMap } from '../../../data/allDataRegistry';
import { getSolutions } from '../../../data';
import { aiService } from '../../../services/aiService';
import { examDataService } from '../../../services/examDataService';
import { progressService } from '../../../services/progressService';
import { recalculateExamResultTotals } from '../../exam-engine/utils/examAnalysis';
import { formatAnswerForDisplay } from '../../../utils/answerValidator';
import { getExamGrade, getExamSubject } from '../../../utils/examMeta';
import { getGradeLabel, getSubjectIcon, getSubjectName } from '../../../utils/subject';
import { LatexRenderer } from '../../../components/common/LatexRenderer';
import { Button } from '../../../components/ui/button';
import { cn } from '../../../utils/cn';

interface StudentExamsTabProps {
  exams: ExamResult[];
  studentId?: string;
  selectedExamForDetail: ExamResult | null;
  onSelectExamForDetail: (exam: ExamResult | null) => void;
  onExamUpdated?: (updatedExam: ExamResult) => void;
}

type QuestionFilter = 'all' | 'wrong' | 'partial' | 'pending' | 'correct';

type AttemptOutcome = 'pending' | 'correct' | 'partial' | 'wrong';

function getAiScoreRatio(att: ExamResult['attempts'][string]): number | null {
  const isAi = att.gradingMode === 'ai' || Boolean(att.aiEvaluation);
  if (!isAi) return null;
  if (att.maxPoints === undefined || att.maxPoints <= 0) return null;
  const earned = att.earnedPoints ?? att.aiEvaluation?.score ?? 0;
  return earned / att.maxPoints;
}

function getAttemptOutcome(att: ExamResult['attempts'][string]): AttemptOutcome {
  if (att.gradingStatus === 'pending') return 'pending';
  const ratio = getAiScoreRatio(att);
  if (ratio !== null) {
    if (ratio >= 0.8) return 'correct';
    if (ratio >= 0.5) return 'partial';
    return 'wrong';
  }
  return att.isCorrect ? 'correct' : 'wrong';
}

interface LoadedR2PackageInfo {
  title?: string;
  questionMap: Map<string, Question>;
  solutionMap: Map<string, Solution>;
}

interface TrueFalsePartRow {
  key: string;
  label: string;
  studentValue?: string;
  correctValue?: string;
  isCorrect?: boolean;
  earnedPoints?: number;
  maxPoints?: number;
}

function formatPoints(value: number): string {
  const rounded = Math.round(value * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : String(rounded);
}

function parsePairString(raw?: string): Record<string, string> {
  const map: Record<string, string> = {};
  if (!raw) return map;
  // Dạng chuẩn trong exam.json: "a:Đ|b:Đ|c:S|d:S"
  if (raw.includes('|') && raw.includes(':')) {
    for (const part of raw.split('|')) {
      const idx = part.indexOf(':');
      if (idx <= 0) continue;
      const k = part.slice(0, idx).trim();
      const v = part.slice(idx + 1).trim();
      if (k && v) map[k] = v;
    }
    return map;
  }
  return map;
}

function extractTrueFalseRows(
  q: Question | undefined,
  att: ExamResult['attempts'][string]
): TrueFalsePartRow[] {
  const isCluster = q?.answerSchema?.type === 'true-false-cluster';
  const partResults = att.partResults;
  if (!isCluster && !partResults) return [];

  const fields = q?.answerSchema?.fields ?? [];
  const correctMap = {
    ...parsePairString(typeof q?.correctAnswer === 'string' ? q.correctAnswer : undefined),
    ...(q?.correctFinalAnswer ?? {}),
  };
  const studentMap = {
    ...parsePairString(att.userAnswer),
    ...(att.finalAnswer ?? {}),
  };

  if (fields.length > 0) {
    return fields.map((field) => {
      const studentValue = studentMap[field.key];
      const correctValue = correctMap[field.key];
      const pr = partResults?.[field.key];
      const isCorrect =
        pr !== undefined
          ? pr.isCorrect
          : studentValue && correctValue
            ? studentValue.trim().toUpperCase() === correctValue.trim().toUpperCase()
            : undefined;
      return {
        key: field.key,
        label: field.label || `${field.key})`,
        studentValue,
        correctValue,
        isCorrect,
        earnedPoints: pr?.earnedPoints,
        maxPoints: pr?.maxPoints,
      };
    });
  }

  return Object.entries(partResults ?? {})
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, pr]) => ({
      key,
      label: `Ý ${key})`,
      studentValue: studentMap[key],
      correctValue: correctMap[key],
      isCorrect: pr.isCorrect,
      earnedPoints: pr.earnedPoints,
      maxPoints: pr.maxPoints,
    }));
}

async function fetchRemoteImageBase64(
  url: string
): Promise<{ data: string; mimeType: string } | undefined> {
  try {
    const response = await fetch(url);
    if (!response.ok) return undefined;
    const blob = await response.blob();
    return await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const raw = typeof reader.result === 'string' ? reader.result : '';
        const base64Data = raw.split(',')[1];
        resolve(base64Data ? { data: base64Data, mimeType: blob.type || 'image/jpeg' } : undefined);
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } catch {
    return undefined;
  }
}

const SUBJECT_BADGE_CLASSES: Record<SubjectCode, string> = {
  math: 'bg-info/10 text-info',
  english: 'bg-primary/10 text-primary',
  physics: 'bg-info/15 text-info',
  chemistry: 'bg-success/10 text-success',
  biology: 'bg-success/15 text-success',
  history: 'bg-warning/15 text-warning',
};

function resolveExamMeta(
  exam: ExamResult,
  loadedTitle?: string
): {
  subject: SubjectCode | null;
  grade: GradeCode | null;
  badgeText: string;
  badgeClass: string;
  title: string;
  subtitle?: string;
} {
  const attempts = exam.attempts ?? {};
  const firstQuestion = Object.keys(attempts)
    .map((qId) => allQuestionsMap.get(qId))
    .find(Boolean);

  const subject = getExamSubject(exam, firstQuestion?.questionTypeId);
  const grade = getExamGrade(exam, firstQuestion?.questionTypeId);

  const subjectLabel = subject ? getSubjectName(subject) : 'Không rõ môn';
  const gradeLabel = grade ? getGradeLabel(grade) : null;
  const icon = subject ? getSubjectIcon(subject) : '📝';
  const badgeText = `${icon} ${subjectLabel}${gradeLabel ? ` · ${gradeLabel}` : ''}`;
  const badgeClass = subject ? SUBJECT_BADGE_CLASSES[subject] : 'bg-muted text-muted-foreground';

  let title = exam.examTitle?.trim() || loadedTitle?.trim() || '';
  if (!title) {
    if (subject && grade === 'grade9') {
      title = `Đề thi thử ${subjectLabel} Vào 10`;
    } else if (subject && gradeLabel) {
      title = `Đề thi thử ${subjectLabel} ${gradeLabel}`;
    } else if (subject) {
      title = `Đề thi thử ${subjectLabel}`;
    } else {
      title = 'Bài thi thử';
    }
  }

  return {
    subject,
    grade,
    badgeText,
    badgeClass,
    title,
    subtitle: exam.sourceExamId ? `Mã đề: ${exam.sourceExamId}` : undefined,
  };
}

export const StudentExamsTab: React.FC<StudentExamsTabProps> = ({
  exams,
  studentId,
  selectedExamForDetail,
  onSelectExamForDetail,
  onExamUpdated,
}) => {
  const [r2Packages, setR2Packages] = useState<Record<string, LoadedR2PackageInfo>>({});
  const [loadingSourceId, setLoadingSourceId] = useState<string | null>(null);
  const [questionFilter, setQuestionFilter] = useState<QuestionFilter>('all');
  const [aiGradingKey, setAiGradingKey] = useState<string | null>(null);
  const [aiErrorByKey, setAiErrorByKey] = useState<Record<string, string>>({});
  const [expandedAiSteps, setExpandedAiSteps] = useState<Record<string, boolean>>({});

  const sortedExams = useMemo(
    () =>
      [...exams].sort((a, b) =>
        (b.completedAt || '').localeCompare(a.completedAt || '')
      ),
    [exams]
  );

  useEffect(() => {
    setQuestionFilter('all');
  }, [selectedExamForDetail?.examId]);

  useEffect(() => {
    if (!selectedExamForDetail?.sourceExamId) return;
    const sourceId = selectedExamForDetail.sourceExamId;
    if (r2Packages[sourceId]) return;

    const meta = resolveExamMeta(selectedExamForDetail);
    if (!meta.grade || !meta.subject) return;

    let active = true;
    setLoadingSourceId(sourceId);
    examDataService
      .loadExamPackage(meta.grade, meta.subject, sourceId)
      .then((pkg) => {
        if (!active) return;
        const qMap = new Map<string, Question>();
        for (const q of pkg.questions) {
          qMap.set(q.id, q);
        }
        const sMap = new Map<string, Solution>();
        for (const s of pkg.solutions ?? []) {
          sMap.set(s.questionId, s);
        }
        setR2Packages((prev) => ({
          ...prev,
          [sourceId]: {
            title: pkg.exam?.title,
            questionMap: qMap,
            solutionMap: sMap,
          },
        }));
      })
      .catch(() => {
        // Đề bundled nội bộ hoặc mất mạng: giữ fallback hiển thị bài làm học sinh
      })
      .finally(() => {
        if (active) setLoadingSourceId((cur) => (cur === sourceId ? null : cur));
      });

    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedExamForDetail?.examId, selectedExamForDetail?.sourceExamId]);

  if (sortedExams.length === 0) {
    return (
      <div className="py-8 text-center text-xs text-muted-foreground font-semibold bg-muted/30 rounded-xl border border-dashed border-border">
        Học sinh này chưa tham gia đề thi thử nào.
      </div>
    );
  }

  const findQuestion = (qId: string, sourceExamId?: string): Question | undefined => {
    if (sourceExamId && r2Packages[sourceExamId]?.questionMap.has(qId)) {
      return r2Packages[sourceExamId].questionMap.get(qId);
    }
    return (
      allQuestionsMap.get(qId) ||
      mathQuestions.find((question) => question.id === qId) ||
      englishQuestions.find((question) => question.id === qId)
    );
  };

  const findSolution = (
    qId: string,
    exam: ExamResult,
    meta: { grade: GradeCode | null; subject: SubjectCode | null }
  ): Solution | undefined => {
    if (exam.sourceExamId && r2Packages[exam.sourceExamId]?.solutionMap.has(qId)) {
      return r2Packages[exam.sourceExamId].solutionMap.get(qId);
    }
    if (meta.grade && meta.subject) {
      return (
        examDataService.getCachedSolutionByQuestionId(meta.grade, meta.subject, qId) ||
        getSolutions(meta.grade, meta.subject).find((s) => s.questionId === qId)
      );
    }
    return undefined;
  };

  const handleTeacherAiGrade = async (
    exam: ExamResult,
    qId: string,
    q: Question,
    meta: { grade: GradeCode | null; subject: SubjectCode | null }
  ) => {
    if (!studentId) return;
    const att = exam.attempts?.[qId];
    if (!att) return;
    const key = `${exam.examId}:${qId}`;
    setAiGradingKey(key);
    setAiErrorByKey((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });

    try {
      const solution = findSolution(qId, exam, meta);
      const proofUrl = att.proofImages?.[0]?.downloadUrl;
      const imagePayload = proofUrl ? await fetchRemoteImageBase64(proofUrl) : undefined;
      const maxPts = att.maxPoints ?? q.points ?? 1;

      const evaluation = await aiService.gradeProofAttempt(
        q,
        solution,
        att.userAnswer || '',
        imagePayload,
        { maxPoints: maxPts }
      );

      const updatedAttempt: ExamResult['attempts'][string] = {
        ...att,
        earnedPoints: Math.min(maxPts, Math.max(0, Math.round(evaluation.score * 1000) / 1000)),
        isCorrect: evaluation.isCorrect,
        gradingStatus: 'graded',
        gradingMode: 'ai',
        aiEvaluation: evaluation,
      };

      const nextExam = recalculateExamResultTotals({
        ...exam,
        attempts: {
          ...exam.attempts,
          [qId]: updatedAttempt,
        },
      });

      await progressService.teacherUpdateExamResultGrading(studentId, nextExam);
      onExamUpdated?.(nextExam);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Không thể chấm bù bằng AI lúc này. Hãy thử lại sau.';
      setAiErrorByKey((prev) => ({ ...prev, [key]: msg }));
    } finally {
      setAiGradingKey((cur) => (cur === key ? null : cur));
    }
  };

  const getExamAnalysisForTeacher = (ex: ExamResult) => {
    const typeAnalysis: Record<string, { name: string; total: number; correct: number }> = {};

    Object.entries(ex.attempts ?? {}).forEach(([qId, attempt]) => {
      const q = findQuestion(qId, ex.sourceExamId);
      if (!q) return;

      const qType = allQuestionTypesMap.get(q.questionTypeId);
      const qTypeName =
        qType?.name ||
        (q.id.startsWith('math')
          ? mathQuestionTypes.find((t) => t.id === q.questionTypeId)?.name
          : englishQuestionTypes.find((t) => t.id === q.questionTypeId)?.name) ||
        `Dạng ${q.questionTypeId}`;

      if (!typeAnalysis[q.questionTypeId]) {
        typeAnalysis[q.questionTypeId] = {
          name: qTypeName,
          total: 0,
          correct: 0,
        };
      }

      typeAnalysis[q.questionTypeId].total++;
      const outcome = getAttemptOutcome(attempt);
      if (outcome === 'correct' || outcome === 'partial') {
        typeAnalysis[q.questionTypeId].correct++;
      }
    });

    return Object.entries(typeAnalysis).map(([typeId, data]) => ({
      typeId,
      name: data.name,
      total: data.total,
      correct: data.correct,
      percent: data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0,
    }));
  };

  return (
    <div className="space-y-3">
      {sortedExams.map((exam) => {
        const loadedPkg = exam.sourceExamId ? r2Packages[exam.sourceExamId] : undefined;
        const meta = resolveExamMeta(exam, loadedPkg?.title);
        const examDate = new Date(exam.completedAt).toLocaleDateString('vi-VN', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        });
        const isSelectedExam = selectedExamForDetail?.examId === exam.examId;
        const attemptEntries = Object.entries(exam.attempts ?? {});
        const analysis = isSelectedExam ? getExamAnalysisForTeacher(exam) : [];

        const correctCount = attemptEntries.filter(
          ([, a]) => getAttemptOutcome(a) === 'correct'
        ).length;
        const partialCount = attemptEntries.filter(
          ([, a]) => getAttemptOutcome(a) === 'partial'
        ).length;
        const pendingCount = attemptEntries.filter(
          ([, a]) => getAttemptOutcome(a) === 'pending'
        ).length;
        const wrongCount = attemptEntries.length - correctCount - partialCount - pendingCount;

        const hasPendingPoints = (exam.pendingPoints ?? 0) > 0;
        const gradedMaxPoints =
          exam.gradedMaxPoints ??
          Math.max(0, (exam.maxPoints ?? 10) - (exam.pendingPoints ?? 0));
        const earnedPoints = exam.earnedPoints ?? 0;

        const filteredEntries = attemptEntries
          .map(([qId, att], originalIndex) => ({ qId, att, originalIndex }))
          .filter(({ att }) => {
            if (questionFilter === 'all') return true;
            return getAttemptOutcome(att) === questionFilter;
          });

        return (
          <div
            key={exam.examId}
            className="border border-border/60 bg-muted/20 rounded-xl p-4 space-y-4 transition-all hover:border-primary/35"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span
                    className={cn(
                      'text-[10px] font-bold px-2 py-0.5 rounded-md',
                      meta.badgeClass
                    )}
                  >
                    {meta.badgeText}
                  </span>
                  <span className="text-[10px] text-muted-foreground font-semibold">
                    {examDate}
                  </span>
                </div>
                <h6 className="font-semibold text-xs sm:text-sm text-foreground mt-0.5 truncate">
                  {meta.title}
                </h6>
                {meta.subtitle && (
                  <p className="text-[10px] text-muted-foreground font-medium truncate">
                    {meta.subtitle}
                  </p>
                )}
              </div>

              <div className="text-right shrink-0 flex items-center gap-3">
                <div className="tabular-nums">
                  {hasPendingPoints ? (
                    <>
                      <div>
                        <span className="text-sm sm:text-base font-bold text-warning">
                          {formatPoints(earnedPoints)}
                        </span>
                        <span className="text-[10px] text-muted-foreground font-bold">
                          {' '}
                          / {formatPoints(gradedMaxPoints)}đ
                        </span>
                      </div>
                      <p className="text-[10px] font-semibold text-warning/90">
                        chưa gồm {formatPoints(exam.pendingPoints!)}đ tự luận
                      </p>
                    </>
                  ) : (
                    <>
                      <span className="text-sm sm:text-base font-bold text-success">
                        {exam.score}
                      </span>
                      <span className="text-[10px] text-muted-foreground font-bold"> / 10đ</span>
                    </>
                  )}
                </div>
                <Button
                  onClick={() => onSelectExamForDetail(isSelectedExam ? null : exam)}
                  variant="outline"
                  size="sm"
                  className="h-7 text-[10px] font-semibold px-2.5 rounded-lg cursor-pointer"
                >
                  {isSelectedExam ? 'Ẩn chi tiết' : 'Xem chi tiết'}
                </Button>
              </div>
            </div>

            {isSelectedExam && (
              <div className="pt-3.5 border-t border-border/40 space-y-4 text-xs text-muted-foreground">
                {/* Nhận xét năng lực */}
                <div className="p-3 bg-info/10 border border-info/20 rounded-xl space-y-1">
                  <span className="font-semibold text-foreground">Nhận xét năng lực:</span>
                  {hasPendingPoints ? (
                    <p className="text-warning text-[11px] font-medium tabular-nums">
                      Điểm tạm tính trên phần đã chấm ({formatPoints(earnedPoints)}/
                      {formatPoints(gradedMaxPoints)}đ). Còn{' '}
                      {formatPoints(exam.pendingPoints!)}đ tự luận ({pendingCount} câu) chưa chấm.
                    </p>
                  ) : exam.score >= 8.0 ? (
                    <p className="text-success text-[11px] font-medium">
                      Xuất sắc! Năng lực hiện tại của học sinh đã rất vững chắc.
                    </p>
                  ) : exam.score >= 5.0 ? (
                    <p className="text-warning text-[11px] font-medium">
                      Khá tốt! Đạt mức trung bình khá nhưng vẫn còn một số lỗ hổng kiến thức.
                    </p>
                  ) : (
                    <p className="text-destructive text-[11px] font-medium">
                      Cần cố gắng nhiều hơn! Học sinh còn hổng nhiều dạng bài cốt lõi.
                    </p>
                  )}
                </div>

                {/* Phân tích theo dạng bài */}
                {analysis.length > 0 && (
                  <div className="space-y-2">
                    <span className="font-semibold text-foreground">
                      Phân tích chi tiết theo dạng bài:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {analysis.map((item) => {
                        const isWeak = item.percent < 60;
                        return (
                          <div
                            key={item.typeId}
                            className={cn(
                              'p-2.5 rounded-lg border flex flex-col justify-between gap-1 bg-card',
                              isWeak ? 'border-destructive/30' : 'border-border/60'
                            )}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-semibold text-[11px] text-foreground truncate">
                                {item.name}
                              </span>
                              {isWeak && (
                                <span className="text-[9px] bg-destructive/10 text-destructive font-bold px-1.5 py-0.5 rounded uppercase">
                                  Yếu
                                </span>
                              )}
                            </div>
                            <span className="text-[10px] text-muted-foreground">
                              Tỷ lệ đúng: {item.correct}/{item.total} ({item.percent}%)
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Chi tiết từng câu hỏi */}
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-foreground">
                      Chi tiết câu trả lời học sinh ({attemptEntries.length} câu):
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-semibold">
                      {(
                        [
                          { id: 'all', label: `Tất cả (${attemptEntries.length})` },
                          { id: 'wrong', label: `Sai (${wrongCount})` },
                          ...(partialCount > 0
                            ? [{ id: 'partial' as const, label: `Đạt một phần (${partialCount})` }]
                            : []),
                          ...(pendingCount > 0
                            ? [{ id: 'pending' as const, label: `Chờ chấm (${pendingCount})` }]
                            : []),
                          { id: 'correct', label: `Đúng (${correctCount})` },
                        ] as Array<{ id: QuestionFilter; label: string }>
                      ).map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setQuestionFilter(tab.id)}
                          className={cn(
                            'rounded-md border px-2 py-1 transition-colors cursor-pointer tabular-nums',
                            questionFilter === tab.id
                              ? 'border-primary bg-primary text-primary-foreground'
                              : 'border-border bg-card text-muted-foreground hover:text-foreground'
                          )}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {loadingSourceId === exam.sourceExamId && (
                    <p className="text-[11px] text-muted-foreground italic">
                      Đang tải nội dung đề gốc từ CDN...
                    </p>
                  )}

                  <div className="space-y-3 max-h-[640px] overflow-y-auto pr-1">
                    {filteredEntries.map(({ qId, att, originalIndex }) => {
                      const q = findQuestion(qId, exam.sourceExamId);
                      const isPending = att.gradingStatus === 'pending';
                      const outcome = getAttemptOutcome(att);
                      const tfRows = !isPending ? extractTrueFalseRows(q, att) : [];
                      const isTrueFalseView = tfRows.length > 0;
                      const tfCorrectCount = tfRows.filter((r) => r.isCorrect === true).length;
                      const tfTotalCount = tfRows.length;
                      const isPartialTf =
                        isTrueFalseView && tfCorrectCount > 0 && tfCorrectCount < tfTotalCount;
                      const hasPoints =
                        att.maxPoints !== undefined && att.maxPoints > 0;
                      const isAiScored =
                        (att.gradingMode === 'ai' || Boolean(att.aiEvaluation)) && hasPoints;
                      const pointsSuffix = hasPoints
                        ? ` · ${formatPoints(att.earnedPoints ?? 0)}/${formatPoints(att.maxPoints!)}đ`
                        : '';

                      const badgeLabel = isPending
                        ? 'Chờ chấm'
                        : isTrueFalseView
                          ? `${tfCorrectCount}/${tfTotalCount} ý${pointsSuffix}`
                          : isAiScored
                            ? outcome === 'partial'
                              ? `AI: ${formatPoints(att.earnedPoints ?? 0)}/${formatPoints(att.maxPoints!)}đ · Đạt một phần`
                              : `AI: ${formatPoints(att.earnedPoints ?? 0)}/${formatPoints(att.maxPoints!)}đ`
                            : outcome === 'correct'
                              ? 'Đúng'
                              : 'Sai';

                      const badgeClass = isPending || isPartialTf || (isAiScored && outcome === 'partial')
                        ? 'bg-warning/15 text-warning'
                        : isTrueFalseView
                          ? tfCorrectCount === tfTotalCount
                            ? 'bg-success/10 text-success'
                            : 'bg-destructive/10 text-destructive'
                          : outcome === 'correct'
                            ? 'bg-success/10 text-success'
                            : 'bg-destructive/10 text-destructive';

                      const correctDisplay =
                        !isTrueFalseView && q
                          ? formatAnswerForDisplay(
                              q,
                              q.answerSchema ? (q.correctFinalAnswer ?? {}) : q.correctAnswer
                            )
                          : '';

                      const hasEvidence = Boolean(
                        att.userAnswer?.trim() || (att.proofImages && att.proofImages.length > 0)
                      );
                      const actionKey = `${exam.examId}:${qId}`;
                      const isGradingThis = aiGradingKey === actionKey;
                      const gradeError = aiErrorByKey[actionKey];
                      const maxPts = att.maxPoints ?? q?.points ?? 1;

                      return (
                        <div
                          key={qId}
                          className="p-3.5 rounded-xl border border-border/60 bg-card space-y-2.5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-[11px] font-bold text-muted-foreground">
                              Câu {originalIndex + 1}
                              <span className="font-normal ml-1.5 text-[10px]">({qId})</span>
                            </span>
                            <div className="flex items-center gap-2">
                              {isPending && studentId && q && hasEvidence && (
                                <Button
                                  type="button"
                                  size="sm"
                                  variant="outline"
                                  disabled={aiGradingKey !== null}
                                  onClick={() => void handleTeacherAiGrade(exam, qId, q, meta)}
                                  className="h-6 px-2.5 text-[10px] font-semibold gap-1 rounded-md border-primary/40 text-primary hover:bg-primary/10 cursor-pointer"
                                >
                                  <Bot size={12} />
                                  {isGradingThis
                                    ? 'Đang chấm AI...'
                                    : `Chấm bù bằng AI (${formatPoints(maxPts)}đ)`}
                                </Button>
                              )}
                              <span
                                className={cn(
                                  'text-[10px] font-bold px-2 py-0.5 rounded-md tabular-nums',
                                  isPending || (!isTrueFalseView && att.gradingMode !== 'ai')
                                    ? 'uppercase'
                                    : '',
                                  badgeClass
                                )}
                              >
                                {badgeLabel}
                              </span>
                            </div>
                          </div>

                          {gradeError && (
                            <p className="text-[11px] font-medium text-destructive bg-destructive/10 border border-destructive/30 rounded-lg px-2.5 py-1.5">
                              {gradeError}
                            </p>
                          )}

                          {q ? (
                            <div className="text-xs text-foreground/90 leading-relaxed font-medium bg-muted/30 p-2.5 rounded-lg border border-border/30">
                              <LatexRenderer text={q.content} />
                            </div>
                          ) : (
                            <p className="text-[11px] text-muted-foreground italic">
                              Chưa nạp được đề gốc cho câu này ({qId}).
                            </p>
                          )}

                          {isTrueFalseView ? (
                            <div className="space-y-1.5">
                              {tfRows.map((row) => {
                                const rowWrong = row.isCorrect === false;
                                const rowRight = row.isCorrect === true;
                                return (
                                  <div
                                    key={row.key}
                                    className={cn(
                                      'rounded-lg border px-2.5 py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px]',
                                      rowWrong
                                        ? 'border-destructive/40 bg-destructive/10'
                                        : 'border-border/50 bg-muted/20'
                                    )}
                                  >
                                    <div
                                      className={cn(
                                        'min-w-0 flex-1 leading-relaxed font-medium',
                                        rowWrong ? 'text-foreground' : 'text-foreground/85'
                                      )}
                                    >
                                      <LatexRenderer text={row.label} />
                                    </div>
                                    <div className="shrink-0 flex items-center gap-2 tabular-nums text-[10px] font-bold">
                                      <span
                                        className={cn(
                                          'rounded px-1.5 py-0.5 border',
                                          rowWrong
                                            ? 'border-destructive/40 bg-card text-destructive'
                                            : rowRight
                                              ? 'border-success/30 bg-success/10 text-success'
                                              : 'border-border bg-card text-foreground'
                                        )}
                                      >
                                        HS: {row.studentValue || '—'}
                                      </span>
                                      {row.correctValue && (
                                        <>
                                          <span className="text-muted-foreground">↔</span>
                                          <span className="rounded px-1.5 py-0.5 border border-primary/30 bg-primary/10 text-primary">
                                            ĐA: {row.correctValue}
                                          </span>
                                        </>
                                      )}
                                      {rowRight && (
                                        <Check size={14} className="text-success shrink-0" />
                                      )}
                                      {rowWrong && (
                                        <X size={14} className="text-destructive shrink-0" />
                                      )}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[11px]">
                              <div className="rounded-lg border border-border/40 bg-muted/20 p-2">
                                <span className="text-[10px] font-bold text-muted-foreground block mb-0.5">
                                  BÀI LÀM HỌC SINH:
                                </span>
                                <span
                                  className={cn(
                                    'font-semibold leading-relaxed break-words',
                                    isPending
                                      ? 'text-foreground'
                                      : outcome === 'correct'
                                        ? 'text-success'
                                        : outcome === 'partial'
                                          ? 'text-warning'
                                          : 'text-destructive'
                                  )}
                                >
                                  <LatexRenderer text={att.userAnswer || '(Không có)'} />
                                </span>
                              </div>

                              {correctDisplay && (
                                <div className="rounded-lg border border-border/40 bg-muted/20 p-2">
                                  <span className="text-[10px] font-bold text-muted-foreground block mb-0.5">
                                    ĐÁP ÁN ĐÚNG:
                                  </span>
                                  <span className="font-semibold text-primary leading-relaxed break-words">
                                    <LatexRenderer text={correctDisplay} />
                                  </span>
                                </div>
                              )}
                            </div>
                          )}

                          {att.aiEvaluation?.summaryFeedback && (() => {
                            const steps = att.aiEvaluation.stepsEvaluation ?? [];
                            const missingCount = steps.filter((s) => s.status === 'missing').length;
                            const wrongStepsCount = steps.filter((s) => s.status === 'incorrect').length;
                            const isStepsOpen = Boolean(expandedAiSteps[actionKey]);
                            const stepSummaryParts: string[] = [];
                            if (missingCount > 0) stepSummaryParts.push(`${missingCount} thiếu`);
                            if (wrongStepsCount > 0) stepSummaryParts.push(`${wrongStepsCount} sai`);
                            const stepSummarySuffix =
                              stepSummaryParts.length > 0 ? ` (${stepSummaryParts.join(', ')})` : '';

                            return (
                              <div className="rounded-lg border border-primary/20 bg-primary/[0.05] px-3 py-2 text-[11px] leading-relaxed text-foreground/90 space-y-2">
                                <div>
                                  <span className="font-bold text-primary mr-1">Nhận xét AI:</span>
                                  <LatexRenderer text={att.aiEvaluation.summaryFeedback} />
                                </div>

                                {steps.length > 0 && (
                                  <div className="border-t border-primary/15 pt-1.5">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setExpandedAiSteps((prev) => ({
                                          ...prev,
                                          [actionKey]: !prev[actionKey],
                                        }))
                                      }
                                      className="flex items-center gap-1 text-[10px] font-semibold text-primary hover:underline cursor-pointer"
                                    >
                                      {isStepsOpen ? (
                                        <ChevronUp size={13} />
                                      ) : (
                                        <ChevronDown size={13} />
                                      )}
                                      <span>
                                        Chi tiết {steps.length} ý chấm điểm{stepSummarySuffix}
                                      </span>
                                    </button>

                                    {isStepsOpen && (
                                      <ul className="mt-2 space-y-1.5">
                                        {steps.map((step, sIdx) => {
                                          const statusMeta =
                                            step.status === 'correct'
                                              ? {
                                                  label: 'Đúng',
                                                  pillClass: 'bg-success/10 text-success',
                                                  icon: (
                                                    <CheckCircle2
                                                      size={13}
                                                      className="text-success shrink-0 mt-0.5"
                                                    />
                                                  ),
                                                }
                                              : step.status === 'missing'
                                                ? {
                                                    label: 'Thiếu',
                                                    pillClass: 'bg-warning/15 text-warning',
                                                    icon: (
                                                      <AlertTriangle
                                                        size={13}
                                                        className="text-warning shrink-0 mt-0.5"
                                                      />
                                                    ),
                                                  }
                                                : {
                                                    label: 'Sai',
                                                    pillClass: 'bg-destructive/10 text-destructive',
                                                    icon: (
                                                      <XCircle
                                                        size={13}
                                                        className="text-destructive shrink-0 mt-0.5"
                                                      />
                                                    ),
                                                  };

                                          return (
                                            <li
                                              key={`${step.stepOrder}-${sIdx}`}
                                              className="flex items-start gap-2 rounded-md border border-border/50 bg-card/85 px-2.5 py-1.5 text-[11px]"
                                            >
                                              {statusMeta.icon}
                                              <div className="min-w-0 flex-1 space-y-0.5">
                                                <div className="flex flex-wrap items-center justify-between gap-1.5">
                                                  <span className="font-semibold text-foreground">
                                                    {step.title}
                                                  </span>
                                                  <span
                                                    className={cn(
                                                      'text-[9px] font-bold px-1.5 py-0.5 rounded uppercase',
                                                      statusMeta.pillClass
                                                    )}
                                                  >
                                                    {statusMeta.label}
                                                  </span>
                                                </div>
                                                <p className="text-[10.5px] text-muted-foreground leading-relaxed">
                                                  <LatexRenderer text={step.feedback} />
                                                </p>
                                              </div>
                                            </li>
                                          );
                                        })}
                                      </ul>
                                    )}
                                  </div>
                                )}
                              </div>
                            );
                          })()}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
