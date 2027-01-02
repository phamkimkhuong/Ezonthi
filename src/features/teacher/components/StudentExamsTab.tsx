import React, { useEffect, useMemo, useState } from 'react';
import type { ExamResult, GradeCode, Question, SubjectCode } from '../../../types';
import { mathQuestionTypes, mathQuestions } from '../../../data/mathData';
import { englishQuestionTypes, englishQuestions } from '../../../data/englishData';
import { allQuestionTypesMap, allQuestionsMap } from '../../../data/allDataRegistry';
import { examDataService } from '../../../services/examDataService';
import { formatAnswerForDisplay } from '../../../utils/answerValidator';
import { getExamGrade, getExamSubject } from '../../../utils/examMeta';
import { getGradeLabel, getSubjectIcon, getSubjectName } from '../../../utils/subject';
import { Check, X } from 'lucide-react';
import { LatexRenderer } from '../../../components/common/LatexRenderer';
import { Button } from '../../../components/ui/button';
import { cn } from '../../../utils/cn';

interface StudentExamsTabProps {
  exams: ExamResult[];
  selectedExamForDetail: ExamResult | null;
  onSelectExamForDetail: (exam: ExamResult | null) => void;
}

type QuestionFilter = 'all' | 'wrong' | 'pending' | 'correct';

interface LoadedR2PackageInfo {
  title?: string;
  questionMap: Map<string, Question>;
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

  // Fallback khi chưa nạp được đề gốc R2 nhưng attempt có sẵn partResults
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
  selectedExamForDetail,
  onSelectExamForDetail,
}) => {
  const [r2Packages, setR2Packages] = useState<Record<string, LoadedR2PackageInfo>>({});
  const [loadingSourceId, setLoadingSourceId] = useState<string | null>(null);
  const [questionFilter, setQuestionFilter] = useState<QuestionFilter>('all');

  const sortedExams = useMemo(
    () =>
      [...exams].sort((a, b) =>
        (b.completedAt || '').localeCompare(a.completedAt || '')
      ),
    [exams]
  );

  // Reset bộ lọc câu khi đổi bài xem chi tiết
  useEffect(() => {
    setQuestionFilter('all');
  }, [selectedExamForDetail?.examId]);

  // Tải lười đúng 1 gói đề R2 (CDN Cloudflare, 0 Firestore read) khi giáo viên bấm Xem chi tiết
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
        setR2Packages((prev) => ({
          ...prev,
          [sourceId]: {
            title: pkg.exam?.title,
            questionMap: qMap,
          },
        }));
      })
      .catch(() => {
        // Nếu là đề bundled nội bộ hoặc mất mạng, giữ fallback hiển thị bài làm học sinh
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
      if (attempt.isCorrect) {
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
          ([, a]) => a.gradingStatus !== 'pending' && a.isCorrect
        ).length;
        const pendingCount = attemptEntries.filter(
          ([, a]) => a.gradingStatus === 'pending'
        ).length;
        const wrongCount = attemptEntries.length - correctCount - pendingCount;

        const filteredEntries = attemptEntries
          .map(([qId, att], originalIndex) => ({ qId, att, originalIndex }))
          .filter(({ att }) => {
            if (questionFilter === 'pending') return att.gradingStatus === 'pending';
            if (questionFilter === 'correct') return att.gradingStatus !== 'pending' && att.isCorrect;
            if (questionFilter === 'wrong') return att.gradingStatus !== 'pending' && !att.isCorrect;
            return true;
          });

        return (
          <div
            key={exam.examId}
            className="border border-border/60 bg-muted/20 rounded-xl p-4 space-y-4 transition-all hover:border-primary/35"
          >
            <div className="flex items-center justify-between gap-4">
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
                <div>
                  <span className="text-sm sm:text-base font-bold text-success">{exam.score}</span>
                  <span className="text-[10px] text-muted-foreground font-bold"> / 10đ</span>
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
                  {exam.score >= 8.0 ? (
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

                {/* Chi tiết từng câu hỏi — bỏ cuộn lồng nhau, thêm lọc nhanh */}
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
                      const tfRows = !isPending ? extractTrueFalseRows(q, att) : [];
                      const isTrueFalseView = tfRows.length > 0;
                      const tfCorrectCount = tfRows.filter((r) => r.isCorrect === true).length;
                      const tfTotalCount = tfRows.length;
                      const isPartial =
                        isTrueFalseView && tfCorrectCount > 0 && tfCorrectCount < tfTotalCount;
                      const hasPoints =
                        att.maxPoints !== undefined && att.maxPoints > 0;
                      const pointsSuffix = hasPoints
                        ? ` · ${formatPoints(att.earnedPoints ?? 0)}/${formatPoints(att.maxPoints!)}đ`
                        : '';

                      const badgeLabel = isPending
                        ? 'Chờ chấm'
                        : isTrueFalseView
                          ? `${tfCorrectCount}/${tfTotalCount} ý${pointsSuffix}`
                          : att.isCorrect
                            ? 'Đúng'
                            : 'Sai';

                      const badgeClass = isPending || isPartial
                        ? 'bg-warning/15 text-warning'
                        : isTrueFalseView
                          ? tfCorrectCount === tfTotalCount
                            ? 'bg-success/10 text-success'
                            : 'bg-destructive/10 text-destructive'
                          : att.isCorrect
                            ? 'bg-success/10 text-success'
                            : 'bg-destructive/10 text-destructive';

                      const correctDisplay =
                        !isTrueFalseView && q
                          ? formatAnswerForDisplay(
                              q,
                              q.answerSchema ? (q.correctFinalAnswer ?? {}) : q.correctAnswer
                            )
                          : '';

                      return (
                        <div
                          key={qId}
                          className="p-3.5 rounded-xl border border-border/60 bg-card space-y-2.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-bold text-muted-foreground">
                              Câu {originalIndex + 1}
                              <span className="font-normal ml-1.5 text-[10px]">({qId})</span>
                            </span>
                            <span
                              className={cn(
                                'text-[10px] font-bold px-2 py-0.5 rounded-md tabular-nums',
                                isPending || !isTrueFalseView ? 'uppercase' : '',
                                badgeClass
                              )}
                            >
                              {badgeLabel}
                            </span>
                          </div>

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
                                      : att.isCorrect
                                        ? 'text-success'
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
