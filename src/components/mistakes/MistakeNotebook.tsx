import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { useAppStore } from '../../services/store';
import { storageService } from '../../services/storage';
import { progressService } from '../../services/progressService';
import { aiService } from '../../services/aiService';
import { getTopics, getQuestionTypes, getQuestions, getSolutions, getAssessmentBlueprints } from '../../data';
import { useRoadmapBundle } from '../../services/roadmapService';
import { examDataService } from '../../services/examDataService';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { LatexRenderer } from '../../components/common/LatexRenderer';
import { AnswerFormRenderer } from '../../components/common/AnswerFormRenderer';
import { ProofImageUploader } from '../../components/common/ProofImageUploader';
import {
  Bookmark,
  CheckCircle,
  XCircle,
  Calendar,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  RotateCcw,
  ChevronDown,
  X,
  Play,
  Clock,
  Award,
  Lightbulb,
  Layers
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Question, Solution, SolutionStep, UserAttempt, StructuredAnswer, AiEvaluation } from '../../types';
import { cn } from '../../utils/cn';
import { getSubjectTheme } from '../../utils/theme';
import { getSubjectIcon, getSubjectName } from '../../utils/subject';
import { formatAnswerForDisplay, isAnswerComplete, validateAnswer } from '../../utils/answerValidator';
import { LocalProofImage, revokeLocalProofImages } from '../../utils/proofImages';
import { proofImageService } from '../../services/proofImageService';
import { MathLoginRequired } from '../common/MathLoginRequired';
import {
  EnrichedMistake,
  MistakeTypeGroup,
  SemesterFilter,
  TopicMetadata,
  DAILY_REVIEW_BATCH_SIZE,
  buildDailyReviewQueue,
  buildTopicMetadataMap,
  buildUpcomingPreviewQueue,
  enrichQuestionWithTopic,
  filterMistakesBySemester,
  getSemesterCounts,
  groupMistakesByType,
  inferDefaultSemesterFilter,
  isMistakeDue,
  sortMistakesByPriority
} from './mistakeNotebookModel';

const convertFileToBase64 = (file: File): Promise<{ data: string; mimeType: string }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      const base64Data = result.split(',')[1];
      resolve({
        data: base64Data,
        mimeType: file.type
      });
    };
    reader.onerror = (error) => reject(error);
  });
};

const scrollViewportToTop = () => {
  window.scrollTo(0, 0);
  const mainEl = document.querySelector('main');
  if (mainEl) {
    mainEl.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }
};

const createDemoMistakes = (
  questionsList: Question[],
  typesList: { id: string; name: string; topicId?: string }[],
  topicMetaMap: ReadonlyMap<string, TopicMetadata>
): EnrichedMistake[] => {
  const now = new Date();
  const pastDay = new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString();
  const futureDay = new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000).toISOString();

  let selectedQuestions: Question[] = [];
  if (questionsList && questionsList.length > 0) {
    const seenTypes = new Set<string>();
    for (const q of questionsList) {
      if (!seenTypes.has(q.questionTypeId)) {
        seenTypes.add(q.questionTypeId);
        selectedQuestions.push(q);
      }
      if (selectedQuestions.length >= 3) break;
    }
    if (selectedQuestions.length < 2) {
      selectedQuestions = questionsList.slice(0, 3);
    }
  }

  if (selectedQuestions.length === 0) {
    selectedQuestions = [
      {
        id: 'demo-fallback-1',
        subjectId: 'math',
        topicId: 'algebra',
        questionTypeId: 'demo-type-1',
        content: 'Cho phương trình bậc hai $x^2 - 2(m-1)x + m^2 - 3 = 0$. Tìm tất cả các giá trị của $m$ để phương trình có hai nghiệm phân biệt $x_1, x_2$ thỏa mãn $x_1^2 + x_2^2 = 10$.',
        correctAnswer: 'm = 2',
        options: ['m = 2', 'm = -2', 'm = 1', 'm = 3'],
        difficulty: 'medium',
        sourceType: 'manual'
      },
      {
        id: 'demo-fallback-2',
        subjectId: 'math',
        topicId: 'algebra',
        questionTypeId: 'demo-type-2',
        content: 'Rút gọn biểu thức $P = \\left(\\frac{\\sqrt{x}}{\\sqrt{x}-1} - \\frac{1}{x-\\sqrt{x}}\\right) : \\frac{\\sqrt{x}+1}{\\sqrt{x}-1}$ với $x > 0, x \\ne 1$.',
        correctAnswer: 'P = 1',
        options: ['P = 1', 'P = \\sqrt{x}', 'P = \\frac{1}{\\sqrt{x}}', 'P = x'],
        difficulty: 'easy',
        sourceType: 'manual'
      }
    ];
  }

  return selectedQuestions.map((q, idx) => {
    const type = typesList.find(t => t.id === q.questionTypeId);
    const topicMeta = enrichQuestionWithTopic(type as any, topicMetaMap, q.topicId);
    let wrongAnswerText = 'Chưa điền đáp án';
    if (q.options && q.options.length > 1) {
      const wrongOpt = q.options.find(opt => opt !== q.correctAnswer);
      if (wrongOpt) wrongAnswerText = wrongOpt;
    } else if (q.correctAnswer) {
      wrongAnswerText = 'Sai dấu hoặc thiếu điều kiện xác định';
    }

    return {
      id: `demo-mistake-${idx + 1}`,
      userId: 'guest-demo',
      questionId: q.id,
      questionTypeId: q.questionTypeId || 'demo-type',
      typeName: type?.name || (idx === 0 ? 'Phương trình & Hệ thức Vi-ét' : 'Rút gọn biểu thức chứa căn'),
      topicId: topicMeta.topicId,
      topicName: topicMeta.topicName,
      topicOrder: topicMeta.topicOrder,
      semester: topicMeta.semester,
      wrongAnswer: wrongAnswerText,
      reviewStatus: 'reviewing',
      reviewCount: idx === 0 ? 2 : 1,
      nextReviewAt: idx === 0 ? now.toISOString() : futureDay,
      lastAttemptedAt: pastDay,
      teacherFeedback: idx === 0 ? 'Chú ý điều kiện có 2 nghiệm phân biệt (Delta > 0) trước khi áp dụng Vi-ét!' : undefined,
      question: q
    };
  });
};

export const MistakeNotebook: React.FC = () => {
  const { selectedSubject, selectedGrade, user, progressVersion, refreshProgress } = useAppStore();

  const [mistakes, setMistakes] = useState<EnrichedMistake[]>([]);
  const [semesterFilter, setSemesterFilter] = useState<SemesterFilter | null>(null);
  const [expandedChapters, setExpandedChapters] = useState<Record<string, boolean>>({});
  const [selectedTypeId, setSelectedTypeId] = useState<string | null>(null);

  // Trạng thái phiên gỡ lỗi (hỗ trợ ôn liên hoàn 1 mạch hoặc từng câu đơn lẻ)
  const [reviewQueue, setReviewQueue] = useState<EnrichedMistake[]>([]);
  const [reviewQueueIdx, setReviewQueueIdx] = useState(0);
  const [sessionResults, setSessionResults] = useState<Record<string, boolean>>({});
  const [sessionCompleted, setSessionCompleted] = useState(false);

  // Trạng thái làm lại câu hiện tại
  const [reAnswer, setReAnswer] = useState('');
  const [reStructuredAnswer, setReStructuredAnswer] = useState<StructuredAnswer>({});
  const [reProofImages, setReProofImages] = useState<LocalProofImage[]>([]);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [reSubmitted, setReSubmitted] = useState(false);
  const [reCorrect, setReCorrect] = useState(false);
  const [reSolution, setReSolution] = useState<Solution | null>(null);
  const [isReSubmitting, setIsReSubmitting] = useState(false);
  const [reSubmitError, setReSubmitError] = useState<string | null>(null);
  const [latestAttempt, setLatestAttempt] = useState<UserAttempt | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);

  const { bundle: roadmapBundle } = useRoadmapBundle(selectedGrade, selectedSubject);
  const topics = useMemo(
    () => (roadmapBundle?.topics?.length ? roadmapBundle.topics : getTopics(selectedGrade, selectedSubject)),
    [roadmapBundle, selectedGrade, selectedSubject]
  );
  const blueprints = useMemo(
    () => getAssessmentBlueprints(selectedGrade, selectedSubject),
    [selectedGrade, selectedSubject]
  );
  const { byTopicId: topicMetaMap, hasSemesterSplit } = useMemo(
    () => buildTopicMetadataMap(topics, blueprints, selectedGrade),
    [topics, blueprints, selectedGrade]
  );
  const questionTypes = useMemo(
    () => (roadmapBundle?.questionTypes?.length ? roadmapBundle.questionTypes : getQuestionTypes(selectedGrade, selectedSubject)),
    [roadmapBundle, selectedGrade, selectedSubject]
  );
  const questions = useMemo(() => getQuestions(selectedGrade, selectedSubject), [selectedGrade, selectedSubject]);
  const solutions = useMemo(() => getSolutions(selectedGrade, selectedSubject), [selectedGrade, selectedSubject]);

  const activeMistake = !sessionCompleted && reviewQueue.length > 0
    ? (reviewQueue[reviewQueueIdx] ?? null)
    : null;

  const loadMistakes = useCallback(async () => {
    if (!user) {
      const demoList = createDemoMistakes(questions, questionTypes, topicMetaMap);
      setMistakes(demoList);
      return;
    }
    const currentUserId = user.uid;
    let list = storageService.getMistakes(currentUserId);

    if (list.length === 0) {
      const remoteMistakes = await progressService.getMistakes(currentUserId);
      if (remoteMistakes.length > 0) {
        storageService.saveMistakesLocal(currentUserId, remoteMistakes);
        list = remoteMistakes;
      }
    }

    const activeRawMistakes = list.filter(m => m.reviewStatus !== 'fixed');
    const baseQuestions = getQuestions(selectedGrade, selectedSubject);
    const baseQuestionIdSet = new Set(baseQuestions.map(q => q.id));
    const missingQuestionIds = activeRawMistakes
      .filter(m => !baseQuestionIdSet.has(m.questionId))
      .map(m => m.questionId);
    if (missingQuestionIds.length > 0) {
      await examDataService.ensurePackagesForQuestionIds(selectedGrade, selectedSubject, missingQuestionIds);
    }
    const latestQuestions = getQuestions(selectedGrade, selectedSubject);

    const filtered = activeRawMistakes
      .map(m => {
        const q = latestQuestions.find(item => item.id === m.questionId);
        const type = questionTypes.find(t => t.id === m.questionTypeId);
        const topicMeta = enrichQuestionWithTopic(type, topicMetaMap, q?.topicId);
        return {
          ...m,
          question: q,
          typeName: type?.name || 'Chưa phân loại',
          topicId: topicMeta.topicId,
          topicName: topicMeta.topicName,
          topicOrder: topicMeta.topicOrder,
          semester: topicMeta.semester,
        };
      })
      .filter((m): m is EnrichedMistake => m.question !== undefined);

    setMistakes(filtered);
  }, [user, questions, questionTypes, topicMetaMap, selectedGrade, selectedSubject]);

  // Chỉ reset phiên ôn và bộ lọc học kỳ khi học sinh đổi môn học hoặc khối lớp
  useEffect(() => {
    setSemesterFilter(null);
    setExpandedChapters({});
    setSelectedTypeId(null);
    setReviewQueue([]);
    setReviewQueueIdx(0);
    setSessionResults({});
    setSessionCompleted(false);
  }, [selectedSubject, selectedGrade]);

  // Nạp lại danh sách lỗi nền khi tiến trình thay đổi mà không ngắt ngang phiên đang làm
  useEffect(() => {
    loadMistakes();
  }, [loadMistakes, progressVersion]);

  const semesterCounts = useMemo(() => getSemesterCounts(mistakes), [mistakes]);

  const effectiveSemesterFilter: SemesterFilter = useMemo(() => {
    if (!hasSemesterSplit) return 'all';
    return semesterFilter ?? inferDefaultSemesterFilter(mistakes, hasSemesterSplit);
  }, [hasSemesterSplit, semesterFilter, mistakes]);

  const filteredMistakes = useMemo(
    () => filterMistakesBySemester(mistakes, effectiveSemesterFilter),
    [mistakes, effectiveSemesterFilter]
  );

  const groupedSummary = useMemo(
    () => groupMistakesByType(filteredMistakes, selectedSubject),
    [filteredMistakes, selectedSubject]
  );

  const dailyQueue = useMemo(
    () => buildDailyReviewQueue(filteredMistakes, DAILY_REVIEW_BATCH_SIZE),
    [filteredMistakes]
  );

  const upcomingPreviewQueue = useMemo(
    () => buildUpcomingPreviewQueue(filteredMistakes, DAILY_REVIEW_BATCH_SIZE),
    [filteredMistakes]
  );

  // Mặc định mở sẵn Chương có câu làm sai gần nhất (hoặc chương đầu tiên đến hạn)
  const defaultOpenChapterId = useMemo(() => {
    if (groupedSummary.dueChapters.length === 0) return null;
    const dueIds = new Set(groupedSummary.dueChapters.map(c => c.topicId));
    const latestDue = [...filteredMistakes]
      .filter(m => dueIds.has(m.topicId))
      .sort((a, b) => Date.parse(b.lastAttemptedAt || '') - Date.parse(a.lastAttemptedAt || ''))[0];
    return latestDue?.topicId ?? groupedSummary.dueChapters[0].topicId;
  }, [groupedSummary.dueChapters, filteredMistakes]);

  const isChapterExpanded = (topicId: string) =>
    expandedChapters[topicId] ?? (topicId === defaultOpenChapterId);

  const toggleChapter = (topicId: string) => {
    setExpandedChapters(prev => ({
      ...prev,
      [topicId]: !(prev[topicId] ?? (topicId === defaultOpenChapterId)),
    }));
  };

  const prepareQuestionState = useCallback(
    (mistake: EnrichedMistake) => {
      setReProofImages(prev => {
        revokeLocalProofImages(prev);
        return [];
      });
      setReAnswer('');
      setReStructuredAnswer({});
      setSelectedOption(null);
      setReSubmitted(false);
      setReCorrect(false);
      setIsReSubmitting(false);
      setReSubmitError(null);
      setLatestAttempt(null);

      const sol =
        examDataService.getCachedSolutionByQuestionId(selectedGrade, selectedSubject, mistake.questionId) ??
        getSolutions(selectedGrade, selectedSubject).find(s => s.questionId === mistake.questionId) ??
        solutions.find(s => s.questionId === mistake.questionId);
      if (!sol && mistake.id.startsWith('demo-')) {
        setReSolution({
          questionId: mistake.questionId,
          detailedSteps: [
            {
              order: 1,
              title: 'Phân tích yêu cầu & thiết lập công thức',
              explanation: 'Xác định điều kiện xác định và công thức liên quan trước khi thay số.'
            },
            {
              order: 2,
              title: 'Biến đổi & kiểm tra lại kết quả',
              explanation: 'Tính toán cẩn thận dấu, đơn vị và đối chiếu với điều kiện ban đầu.'
            }
          ],
          finalAnswer: mistake.question.correctAnswer || 'Xem lại lý thuyết và phương pháp giải'
        } as Solution);
      } else {
        setReSolution(sol || null);
      }
    },
    [solutions, selectedGrade, selectedSubject]
  );

  const startReviewSession = (queue: EnrichedMistake[], startIndex = 0) => {
    if (queue.length === 0) return;
    const clampedIndex = Math.max(0, Math.min(startIndex, queue.length - 1));
    setReviewQueue(queue);
    setReviewQueueIdx(clampedIndex);
    setSessionResults({});
    setSessionCompleted(false);
    prepareQuestionState(queue[clampedIndex]);
    scrollViewportToTop();
  };

  const closeReview = () => {
    revokeLocalProofImages(reProofImages);
    setReProofImages([]);
    setReviewQueue([]);
    setReviewQueueIdx(0);
    setSessionResults({});
    setSessionCompleted(false);
    setLatestAttempt(null);
    loadMistakes();
    scrollViewportToTop();
  };

  const handleNextInSession = () => {
    const nextIdx = reviewQueueIdx + 1;
    if (nextIdx < reviewQueue.length) {
      setReviewQueueIdx(nextIdx);
      prepareQuestionState(reviewQueue[nextIdx]);
      scrollViewportToTop();
      return;
    }

    setSessionCompleted(true);
    scrollViewportToTop();
  };

  const handleReSubmit = async () => {
    if (!activeMistake || reSubmitted || isReSubmitting) return;

    if (!user) {
      setShowAuthModal(true);
      return;
    }

    setIsReSubmitting(true);
    setReSubmitError(null);

    const answerInput = activeMistake.question.answerSchema
      ? reStructuredAnswer
      : activeMistake.question.options
        ? selectedOption || ''
        : reAnswer;
    const finalAns = formatAnswerForDisplay(activeMistake.question, answerInput);
    const currentUserId = user.uid;
    const submittedAt = new Date().toISOString();
    const attemptId = `attempt-review-${activeMistake.questionId}-${Date.now()}`;
    let uploadedProofImages: UserAttempt['proofImages'] = [];

    try {
      if (reProofImages.length > 0) {
        uploadedProofImages = await proofImageService.uploadProofImages(
          user.uid,
          attemptId,
          reProofImages.map(image => ({ id: image.id, file: image.file }))
        );
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Không thể upload ảnh bài làm. Vui lòng thử lại.';
      setReSubmitError(message);
      setIsReSubmitting(false);
      return;
    }

    let aiEvaluation: AiEvaluation | undefined = undefined;
    let correct = validateAnswer(activeMistake.question, answerInput);
    const gradingMode = 'auto' as const;

    if ((selectedSubject === 'math' || selectedSubject === 'chemistry') && reProofImages.length > 0) {
      try {
        const base64Image = await convertFileToBase64(reProofImages[0].file);
        const evaluation = await aiService.gradeProofAttempt(
          activeMistake.question,
          reSolution || undefined,
          finalAns,
          base64Image
        );
        aiEvaluation = evaluation;
        correct = evaluation.isCorrect;
      } catch (err) {
        console.error('Lỗi khi gọi AI chấm bài trong sổ lỗi:', err);
        setReSubmitError('Hệ thống AI chấm ảnh đang bận. Vui lòng thử lại sau hoặc nhập đáp án trực tiếp.');
        setIsReSubmitting(false);
        return;
      }
    }

    const attemptData: UserAttempt = {
      id: attemptId,
      userId: currentUserId,
      questionId: activeMistake.questionId,
      questionTypeId: activeMistake.questionTypeId,
      userAnswer: finalAns,
      ...(activeMistake.question.answerSchema ? { finalAnswer: reStructuredAnswer } : {}),
      ...(uploadedProofImages.length > 0 ? { proofImages: uploadedProofImages } : {}),
      gradingMode,
      isCorrect: correct,
      timeSpent: 30,
      createdAt: submittedAt,
      ...(aiEvaluation ? { aiEvaluation } : {}),
      ...(aiEvaluation ? { teacherFeedback: aiEvaluation.summaryFeedback } : {})
    };

    setReCorrect(correct);
    setSessionResults(prev => ({ ...prev, [activeMistake.id]: correct }));
    setLatestAttempt(attemptData);
    setReSubmitted(true);
    setIsReSubmitting(false);

    storageService.saveAttempt(currentUserId, attemptData);
    refreshProgress();

    if (correct) {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.75 }
      });
    }

    progressService.saveAttempt(user.uid, attemptData);
    const localMistakes = storageService.getMistakes(user.uid);
    const updated = localMistakes.find(m => m.questionId === activeMistake.questionId);
    if (updated) {
      progressService.saveMistake(user.uid, updated);
    }
  };

  const reviewProofImageRequired = activeMistake?.question.answerSchema?.proofImageRequired ?? false;
  const reviewSubmitDisabled = activeMistake
    ? activeMistake.question.answerSchema
      ? !isAnswerComplete(activeMistake.question, reStructuredAnswer) || (reviewProofImageRequired && reProofImages.length === 0)
      : activeMistake.question.options
        ? !selectedOption
        : !reAnswer.trim()
    : true;

  const formatReviewTime = (dateStr?: string) => {
    if (!dateStr || isMistakeDue({ nextReviewAt: dateStr })) {
      return (
        <span className="text-amber-700 dark:text-amber-300 font-bold flex items-center gap-1">
          <Clock size={12} /> Đến lịch ôn hôm nay
        </span>
      );
    }

    return (
      <span className="text-muted-foreground font-semibold flex items-center gap-1">
        <Calendar size={12} /> Hẹn ôn: {new Date(dateStr).toLocaleDateString('vi-VN')}
      </span>
    );
  };

  const renderGroupCard = (group: MistakeTypeGroup, isUpcomingOnly: boolean) => {
    const subjectTheme = getSubjectTheme(group.subject);
    const subjectIcon = getSubjectIcon(group.subject);
    const subjectName = getSubjectName(group.subject);

    return (
      <Card
        key={group.typeId}
        className={cn(
          'cursor-pointer transition-all duration-200 border bg-card hover:border-primary/45 hover:shadow-sm',
          isUpcomingOnly && 'opacity-85 hover:opacity-100'
        )}
        onClick={() => {
          setSelectedTypeId(group.typeId);
          scrollViewportToTop();
        }}
      >
        <CardContent className="p-4 sm:p-5 flex flex-col justify-between h-full gap-3.5">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className={cn('text-[10px] font-bold px-2.5 py-0.5 rounded-full', subjectTheme.badge)}>
                {subjectIcon} {subjectName}
              </span>

              {group.dueCount > 0 ? (
                <span className="text-[10px] font-extrabold text-amber-800 dark:text-amber-200 bg-amber-500/15 border border-amber-500/25 px-2.5 py-0.5 rounded-full">
                  {group.dueCount} câu cần ôn
                </span>
              ) : (
                <span className="text-[10px] font-bold text-muted-foreground bg-secondary px-2.5 py-0.5 rounded-full">
                  {group.mistakes.length} câu chờ lịch
                </span>
              )}
            </div>

            <h4 className="font-extrabold text-sm text-foreground leading-snug">
              <LatexRenderer text={group.typeName} />
            </h4>

            <p className="text-[11px] text-muted-foreground font-medium leading-relaxed">
              {group.dueCount > 0 ? (
                <>
                  Ưu tiên xử lý trong ~{Math.max(1, group.dueCount)} phút
                  {group.upcomingCount > 0 && ` • còn ${group.upcomingCount} câu hẹn sau`}
                </>
              ) : group.earliestNextReviewAt ? (
                `Hẹn ôn lại gần nhất: ${new Date(group.earliestNextReviewAt).toLocaleDateString('vi-VN')}`
              ) : (
                'Đang nghỉ chờ chu kỳ lặp lại ngắt quãng'
              )}
            </p>
          </div>

          <div className="border-t border-border/25 pt-2.5 flex items-center justify-between text-[11px] font-bold text-primary">
            <span>Xem {group.mistakes.length} câu trong dạng</span>
            <span className="flex items-center gap-1">
              Ôn dạng này <ArrowRight size={13} />
            </span>
          </div>
        </CardContent>
      </Card>
    );
  };

  const selectedGroup = selectedTypeId
    ? [...groupedSummary.dueGroups, ...groupedSummary.upcomingGroups].find(g => g.typeId === selectedTypeId) ?? null
    : null;

  const fixedInSessionCount = Object.values(sessionResults).filter(Boolean).length;
  const sessionTotalCount = reviewQueue.length;
  const progressPercent = sessionTotalCount > 0
    ? Math.round(((reviewQueueIdx + (reSubmitted ? 1 : 0)) / sessionTotalCount) * 100)
    : 0;

  const topGroupNames = groupedSummary.dueGroups
    .slice(0, 2)
    .map(g => g.typeName)
    .join(', ');

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      {/* Tiêu đề gọn, không tạo cảm giác phán xét */}
      <div className="text-center space-y-1.5">
        <h2 className="text-2xl font-black text-foreground flex items-center justify-center gap-2">
          <Bookmark className="text-primary fill-primary" size={22} />
          Sổ tay gỡ lỗi — {getSubjectName(selectedSubject)}
        </h2>
        <p className="text-xs font-semibold text-muted-foreground">
          Ôn đúng câu đến hạn mỗi ngày 3–5 phút để lấp lỗ hổng kiến thức mà không bị ngợp.
        </p>
      </div>

      {/* Banner Xem trước gọn nhẹ khi chưa đăng nhập */}
      {!user && !activeMistake && !sessionCompleted && (
        <div className="bg-amber-500/8 border border-amber-500/25 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/25 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0 mt-0.5">
              <Sparkles size={18} />
            </div>
            <div className="space-y-0.5">
              <p className="text-xs sm:text-sm font-black text-foreground">
                Chế độ xem trước ({getSubjectName(selectedSubject)})
              </p>
              <p className="text-[11px] font-medium text-muted-foreground leading-relaxed">
                Hệ thống tự ghi lại các câu bạn làm sai và nhắc ôn đúng nhịp 1 – 3 – 7 ngày sau khi đăng nhập.
              </p>
            </div>
          </div>
          <Button
            onClick={() => setShowAuthModal(true)}
            className="font-black text-xs px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-xl shadow-xs shrink-0 cursor-pointer"
          >
            Đăng nhập để lưu tiến trình
          </Button>
        </div>
      )}

      {/* TRẠNG THÁI 1: MÀN HÌNH HOÀN THÀNH PHIÊN ÔN */}
      {sessionCompleted ? (
        <Card className="border-emerald-500/25 bg-card shadow-md">
          <CardContent className="p-8 text-center flex flex-col items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <Award size={34} />
            </div>
            <div className="space-y-1.5">
              <h3 className="text-xl font-black text-foreground">
                Hoàn thành phiên gỡ lỗi!
              </h3>
              <p className="text-sm font-semibold text-muted-foreground">
                Bạn đã làm xong <span className="text-foreground font-black">{sessionTotalCount} câu</span> và gỡ dứt điểm{' '}
                <span className="text-emerald-600 dark:text-emerald-400 font-black">{fixedInSessionCount}/{sessionTotalCount} câu</span> khỏi sổ.
              </p>
              {fixedInSessionCount < sessionTotalCount && (
                <p className="text-xs font-medium text-muted-foreground max-w-md mx-auto pt-1">
                  Các câu còn vướng sẽ được tự động lùi lịch để bạn ôn lại sau, không cần cố nhồi hết trong một lần.
                </p>
              )}
            </div>

            <Button
              onClick={closeReview}
              className="mt-2 font-bold text-xs px-6 py-2.5 rounded-xl cursor-pointer flex items-center gap-1.5"
            >
              Quay về Sổ tay gỡ lỗi <ArrowRight size={15} />
            </Button>
          </CardContent>
        </Card>
      ) : activeMistake ? (
        /* TRẠNG THÁI 2: PHIÊN GỠ LỖI LIÊN HOÀN 1 MẠCH */
        <Card className="border-primary/20 shadow-md overflow-hidden">
          <CardHeader className="bg-secondary/35 border-b border-border/30 py-4 space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[10px] font-black px-2.5 py-0.5 rounded-full bg-primary/12 text-primary border border-primary/20 uppercase tracking-wider">
                    Câu {reviewQueueIdx + 1} / {reviewQueue.length}
                  </span>
                  {activeMistake.semester && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-secondary text-muted-foreground border border-border/40">
                      Học kỳ {activeMistake.semester === 1 ? 'I' : 'II'}
                    </span>
                  )}
                  <span className="text-[11px] font-bold text-muted-foreground">
                    • {formatReviewTime(activeMistake.nextReviewAt)}
                  </span>
                </div>
                <p className="text-[11px] font-bold text-muted-foreground">
                  {activeMistake.topicName}
                </p>
                <CardTitle className="text-foreground text-sm md:text-base font-extrabold leading-snug">
                  <LatexRenderer text={activeMistake.typeName} />
                </CardTitle>
              </div>

              <button
                type="button"
                onClick={closeReview}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-background border border-border/50 text-xs font-bold text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
              >
                <X size={14} /> Thoát phiên
              </button>
            </div>

            {/* Thanh tiến độ trong phiên */}
            <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
              <div
                className="h-full bg-primary transition-all duration-300 rounded-full"
                style={{ width: `${Math.max(8, progressPercent)}%` }}
              />
            </div>
          </CardHeader>

          <CardContent className="p-5 sm:p-6 space-y-5">
            {!user && (
              <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs font-semibold text-amber-800 dark:text-amber-200 flex items-center justify-between gap-3">
                <span>💡 Đây là câu hỏi mẫu. Đăng nhập để làm bài thật và lưu tiến độ gỡ lỗi.</span>
                <Button
                  size="sm"
                  onClick={() => setShowAuthModal(true)}
                  className="text-[10px] h-7 px-3 bg-amber-500 hover:bg-amber-600 text-white font-bold shrink-0 cursor-pointer"
                >
                  Đăng nhập
                </Button>
              </div>
            )}

            {/* Nhắc siêu nhận thức nhẹ nhàng trước khi làm lại */}
            {!reSubmitted && activeMistake.wrongAnswer && activeMistake.wrongAnswer !== 'Trống' && activeMistake.wrongAnswer !== 'Chưa trả lời' && (
              <div className="rounded-xl border border-amber-500/25 bg-amber-500/6 px-3.5 py-2.5 text-xs font-medium text-foreground/85 space-y-1">
                <div className="flex items-start gap-2">
                  <Lightbulb size={14} className="text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold">Lần trước bạn từng chọn: </span>
                    <span className="text-amber-800 dark:text-amber-200 font-bold">
                      <LatexRenderer text={activeMistake.wrongAnswer} />
                    </span>
                  </div>
                </div>
                {activeMistake.teacherFeedback && (
                  <p className="pl-5 text-[11px] text-muted-foreground">
                    Gợi ý chú ý: <LatexRenderer text={activeMistake.teacherFeedback} />
                  </p>
                )}
              </div>
            )}

            {/* Đề bài */}
            <div className="text-sm md:text-base font-semibold leading-relaxed text-foreground bg-secondary/25 p-4 rounded-2xl border border-border/30">
              <LatexRenderer text={activeMistake.question.content} />
            </div>

            {!reSubmitted ? (
              <div className="space-y-4">
                {activeMistake.question.options ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeMistake.question.options.map((opt: string, i: number) => {
                      const letters = ['A', 'B', 'C', 'D'];
                      const hasPrefix = /^[A-D]\.\s*/i.test(opt);
                      const optLetter = hasPrefix ? opt.charAt(0).toUpperCase() : (letters[i] || String.fromCharCode(65 + i));
                      const displayText = hasPrefix ? opt.replace(/^[A-D]\.\s*/i, '') : opt;
                      const isSelected = selectedOption === optLetter;

                      return (
                        <button
                          key={i}
                          type="button"
                          onClick={() => setSelectedOption(optLetter)}
                          className={cn(
                            'w-full text-left p-3.5 rounded-xl text-xs md:text-sm font-semibold border transition-all duration-150 active:scale-[0.99] cursor-pointer flex items-start gap-2',
                            isSelected
                              ? 'bg-primary/10 border-primary text-primary shadow-xs'
                              : 'bg-card border-border/70 hover:bg-secondary/40 text-foreground'
                          )}
                        >
                          <span className="font-black shrink-0">{optLetter}.</span>
                          <span className="min-w-0 flex-1 leading-relaxed">
                            <LatexRenderer text={displayText} />
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ) : activeMistake.question.answerSchema ? (
                  <AnswerFormRenderer
                    question={activeMistake.question}
                    value={reStructuredAnswer}
                    onChange={setReStructuredAnswer}
                  />
                ) : (
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-muted-foreground block">
                      Giải lại và nhập đáp số mới của bạn:
                    </label>
                    <input
                      type="text"
                      value={reAnswer}
                      onChange={(e) => setReAnswer(e.target.value)}
                      placeholder="Nhập câu trả lời tại đây..."
                      className="w-full bg-secondary/40 border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground font-semibold placeholder:text-muted-foreground/50"
                    />
                  </div>
                )}

                {(selectedSubject === 'math' || selectedSubject === 'chemistry') && (
                  <ProofImageUploader
                    images={reProofImages}
                    onChange={setReProofImages}
                    disabled={isReSubmitting}
                    required={reviewProofImageRequired}
                    cloudEnabled={Boolean(user)}
                  />
                )}

                {reSubmitError && (
                  <p className="text-xs font-bold text-rose-600 dark:text-rose-400">
                    {reSubmitError}
                  </p>
                )}

                <Button
                  onClick={handleReSubmit}
                  disabled={reviewSubmitDisabled || isReSubmitting}
                  className="w-full font-bold py-3 text-xs md:text-sm active:scale-[0.98] cursor-pointer"
                >
                  {isReSubmitting
                    ? (reProofImages.length > 0 ? 'AI đang chấm lại bài...' : 'Đang kiểm tra đáp án...')
                    : 'Kiểm tra đáp án'}
                </Button>
              </div>
            ) : (
              <div className="space-y-5 animate-fade-in">
                <div
                  className={cn(
                    'p-4 rounded-xl border flex items-center gap-3',
                    reCorrect
                      ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-700 dark:text-emerald-300'
                      : 'bg-amber-500/10 border-amber-500/25 text-amber-800 dark:text-amber-200'
                  )}
                >
                  {reCorrect ? (
                    <>
                      <CheckCircle size={22} className="text-emerald-500 shrink-0" />
                      <div>
                        <h4 className="font-extrabold text-sm">Chính xác! Bạn đã gỡ xong câu này.</h4>
                        <p className="text-xs font-semibold opacity-90">
                          Câu hỏi đã được đánh dấu hoàn thành và cộng điểm thành thạo cho dạng bài.
                        </p>
                      </div>
                    </>
                  ) : (
                    <>
                      <XCircle className="text-amber-500 shrink-0" size={22} />
                      <div>
                        <h4 className="font-extrabold text-sm">Vẫn vướng một chút — xem nhanh lời giải bên dưới nhé!</h4>
                        <p className="text-xs font-semibold opacity-90">
                          Hệ thống sẽ hẹn nhắc lại bạn câu này sau để ghi nhớ chắc hơn.
                        </p>
                      </div>
                    </>
                  )}
                </div>

                {/* Báo cáo chấm điểm tự luận từ AI (khi có ảnh tự luận) */}
                {(selectedSubject === 'math' || selectedSubject === 'chemistry') && latestAttempt?.aiEvaluation && (
                  <div className="space-y-4 p-5 bg-secondary/25 rounded-2xl border border-border/50 text-left">
                    <div className="flex items-center justify-between border-b border-border/40 pb-3 flex-wrap gap-2">
                      <h4 className="text-xs font-black uppercase text-foreground tracking-wider">
                        📝 Nhận xét & chấm điểm bài giải
                      </h4>
                      <span
                        className={cn(
                          'px-2.5 py-1 rounded-full text-xs font-black border',
                          latestAttempt.aiEvaluation.score >= 8
                            ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20'
                            : latestAttempt.aiEvaluation.score >= 5
                              ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20'
                              : 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20'
                        )}
                      >
                        {latestAttempt.aiEvaluation.score} / 10 điểm
                      </span>
                    </div>

                    <div className="p-3 bg-card rounded-xl border border-border/30 text-xs font-semibold text-muted-foreground leading-relaxed">
                      <span className="font-extrabold text-foreground block mb-1">💬 Nhận xét tổng quan:</span>
                      <LatexRenderer text={latestAttempt.aiEvaluation.summaryFeedback} />
                    </div>

                    <div className="space-y-2.5">
                      {(latestAttempt.aiEvaluation.stepsEvaluation || []).map((step) => {
                        const isCorrect = step.status === 'correct';
                        const isMissing = step.status === 'missing';

                        return (
                          <div
                            key={step.stepOrder}
                            className={cn(
                              'p-3 rounded-xl border bg-card flex flex-col gap-1.5',
                              isCorrect
                                ? 'border-emerald-500/25'
                                : isMissing
                                  ? 'border-amber-500/25'
                                  : 'border-rose-500/25'
                            )}
                          >
                            <div className="flex items-start justify-between gap-2 flex-wrap">
                              <h5 className="font-extrabold text-xs text-foreground">
                                Bước {step.stepOrder}: {step.title}
                              </h5>
                              <span
                                className={cn(
                                  'text-[9px] font-bold px-2 py-0.5 rounded-full shrink-0',
                                  isCorrect
                                    ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                                    : isMissing
                                      ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                                      : 'bg-rose-500/10 text-rose-600 dark:text-rose-400'
                                )}
                              >
                                {isCorrect ? '✓ Đạt' : isMissing ? '⚠️ Thiếu' : '✗ Lỗi'}
                              </span>
                            </div>
                            {step.studentContent && (
                              <div className="text-[11px] bg-secondary/40 p-2 rounded-lg text-muted-foreground font-semibold">
                                <LatexRenderer text={step.studentContent} />
                              </div>
                            )}
                            <div className="text-xs text-muted-foreground font-semibold leading-relaxed">
                              <LatexRenderer text={step.feedback} />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Lời giải mẫu */}
                {reSolution ? (
                  <div className="space-y-3 border-t border-border/30 pt-4">
                    <h4 className="font-extrabold text-xs md:text-sm text-foreground">
                      🔬 Giải thích từng bước:
                    </h4>
                    <div className="space-y-3">
                      {reSolution.detailedSteps.map((step: SolutionStep, sIdx: number) => (
                        <div key={sIdx} className="space-y-1">
                          <h5 className="font-extrabold text-xs text-foreground flex items-center gap-1.5">
                            <span className="w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center text-[10px] font-bold shrink-0">
                              {step.order}
                            </span>
                            <LatexRenderer text={step.title} />
                          </h5>
                          <div className="pl-6.5 text-xs font-semibold text-muted-foreground leading-relaxed space-y-1.5">
                            <LatexRenderer text={step.explanation} />
                            {step.formula && (
                              <div className="p-2 bg-secondary/35 rounded text-foreground overflow-x-auto">
                                <LatexRenderer text={step.formula} block={true} />
                              </div>
                            )}
                            {step.result && (
                              <p className="text-primary font-bold">
                                👉 Kết quả bước: <LatexRenderer text={step.result} />
                              </p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="p-3.5 bg-secondary/35 border border-border/30 rounded-xl text-xs">
                      <span className="font-extrabold text-foreground">Đáp án đúng: </span>
                      <span className="text-emerald-600 dark:text-emerald-400 font-black">
                        <LatexRenderer text={activeMistake.question.correctAnswer} />
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="p-3.5 bg-secondary/35 border border-border/30 rounded-xl text-xs">
                    <span className="font-extrabold text-foreground">Đáp án đúng: </span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-black">
                      <LatexRenderer text={activeMistake.question.correctAnswer} />
                    </span>
                  </div>
                )}

                <Button
                  onClick={handleNextInSession}
                  className="w-full font-bold py-3 text-xs md:text-sm active:scale-[0.98] flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {reviewQueueIdx + 1 < reviewQueue.length ? (
                    <>
                      Câu tiếp theo ({reviewQueueIdx + 2}/{reviewQueue.length}) <ArrowRight size={16} />
                    </>
                  ) : (
                    <>
                      Xem tổng kết phiên ôn <ArrowRight size={16} />
                    </>
                  )}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      ) : mistakes.length === 0 ? (
        /* TRẠNG THÁI 3: SỔ LỖI SAI TRỐNG */
        <Card className="border-emerald-500/20 shadow-sm">
          <CardContent className="p-8 text-center flex flex-col items-center gap-3">
            <CheckCircle className="text-emerald-500" size={44} />
            <h3 className="text-base font-bold text-foreground">Sổ lỗi sai đang sạch bóng!</h3>
            <p className="text-xs text-muted-foreground max-w-sm leading-relaxed">
              Bạn chưa có câu sai nào cần gỡ ở môn {getSubjectName(selectedSubject)}. Hãy tiếp tục luyện tập thêm nhé!
            </p>
          </CardContent>
        </Card>
      ) : selectedGroup ? (
        /* TRẠNG THÁI 4: CHI TIẾT 1 DẠNG BÀI ĐƯỢC CHỌN */
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={() => {
                  setSelectedTypeId(null);
                  scrollViewportToTop();
                }}
                className="p-2 text-xs font-bold text-muted-foreground hover:text-foreground flex items-center justify-center cursor-pointer bg-secondary/60 hover:bg-secondary rounded-xl transition-all shrink-0"
                title="Quay lại danh sách dạng bài"
                aria-label="Quay lại danh sách dạng bài"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div className="min-w-0">
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider block">
                  {getSubjectIcon(selectedGroup.subject)} {getSubjectName(selectedGroup.subject)}
                  {selectedGroup.semester && ` • Học kỳ ${selectedGroup.semester === 1 ? 'I' : 'II'}`}
                  {selectedGroup.topicName && ` • ${selectedGroup.topicName}`}
                </span>
                <h3 className="text-sm sm:text-base font-extrabold text-foreground truncate">
                  <LatexRenderer text={selectedGroup.typeName} />
                </h3>
              </div>
            </div>

            <Button
              onClick={() => startReviewSession(selectedGroup.mistakes, 0)}
              className="font-bold text-xs px-4 py-2 rounded-xl shadow-xs cursor-pointer flex items-center gap-1.5 shrink-0"
            >
              <Play size={14} className="fill-current" />
              Ôn liên hoàn {selectedGroup.mistakes.length} câu dạng này
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-3.5">
            {sortMistakesByPriority(selectedGroup.mistakes).map((mistake, idx) => {
              const dueNow = isMistakeDue(mistake);
              return (
                <Card
                  key={mistake.id}
                  className={cn(
                    'border transition-all duration-200',
                    dueNow ? 'border-amber-500/30 hover:border-primary/40' : 'border-border/60 hover:border-border'
                  )}
                >
                  <CardContent className="p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="space-y-2 flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap text-[11px]">
                        <span className="font-black text-muted-foreground">Câu {idx + 1}</span>
                        <span>•</span>
                        {formatReviewTime(mistake.nextReviewAt)}
                      </div>

                      <div className="text-xs md:text-sm font-semibold text-foreground line-clamp-2 leading-relaxed bg-secondary/30 p-3 rounded-xl border border-border/25">
                        <LatexRenderer text={mistake.question.content} />
                      </div>

                      {mistake.wrongAnswer && (
                        <div className="text-[11px] text-muted-foreground font-medium">
                          Lần trước đã chọn:{' '}
                          <span className="text-foreground font-bold">
                            <LatexRenderer text={mistake.wrongAnswer} />
                          </span>
                        </div>
                      )}

                      {mistake.proofImages?.[0]?.downloadUrl && (
                        <a
                          href={mistake.proofImages[0].downloadUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 text-[10px] font-bold text-primary hover:underline"
                        >
                          <img
                            src={mistake.proofImages[0].downloadUrl}
                            alt="Ảnh bài làm đã lưu"
                            className="h-10 w-14 rounded-lg object-cover border border-border"
                          />
                          Xem ảnh bài làm cũ
                        </a>
                      )}
                    </div>

                    <Button
                      variant={dueNow ? 'primary' : 'outline'}
                      onClick={() => startReviewSession([mistake], 0)}
                      className="self-start md:self-center font-bold text-xs py-2 px-4 shrink-0 cursor-pointer"
                    >
                      Ôn câu này
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      ) : (
        /* TRẠNG THÁI 5: MÀN HÌNH CHÍNH (BỘ LỌC HỌC KỲ -> 1 NHIỆM VỤ HÔM NAY -> CHƯƠNG ACCORDION) */
        <div className="space-y-6">
          {/* BỘ LỌC HỌC KỲ THÔNG MINH */}
          {hasSemesterSplit && (
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-1 p-1 rounded-2xl bg-secondary/60 border border-border/40">
                  {[
                    { id: 'sem2' as const, label: `Học kỳ II (${semesterCounts.sem2})` },
                    { id: 'sem1' as const, label: `Học kỳ I (${semesterCounts.sem1})` },
                    { id: 'all' as const, label: `Cả năm (${semesterCounts.all})` },
                  ].map((tab) => {
                    const active = effectiveSemesterFilter === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => {
                          setSemesterFilter(tab.id);
                          setSelectedTypeId(null);
                        }}
                        className={cn(
                          'px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer',
                          active
                            ? 'bg-card text-foreground shadow-xs border border-border/50'
                            : 'text-muted-foreground hover:text-foreground'
                        )}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <span className="text-[11px] font-semibold text-muted-foreground">
                  {effectiveSemesterFilter === 'sem2'
                    ? 'Đang tập trung vào chương trình Học kỳ II'
                    : effectiveSemesterFilter === 'sem1'
                      ? 'Đang xem phần kiến thức Học kỳ I'
                      : 'Đang hiển thị toàn bộ cả năm học'}
                </span>
              </div>

              {effectiveSemesterFilter === 'sem1' && semesterCounts.sem1 > 0 && (
                <div className="rounded-xl border border-border/50 bg-secondary/30 px-3.5 py-2 text-[11px] font-medium text-muted-foreground leading-relaxed">
                  {selectedSubject === 'math' || selectedSubject === 'chemistry' || selectedSubject === 'english'
                    ? '💡 Kiến thức Học kỳ I của môn này vẫn hay xuất hiện lại trong đề Cuối kỳ — bạn có thể chọn vài dạng cốt lõi để ôn thêm.'
                    : '📦 Phần lớn kiến thức Học kỳ I đã thi xong. Bạn chỉ cần mở lại khi muốn hệ thống hóa hoặc ôn tổng hợp cuối năm.'}
                </div>
              )}
            </div>
          )}

          {filteredMistakes.length === 0 ? (
            <Card className="border-emerald-500/20 shadow-sm">
              <CardContent className="p-8 text-center flex flex-col items-center gap-3">
                <CheckCircle className="text-emerald-500" size={40} />
                <h3 className="text-base font-bold text-foreground">
                  {effectiveSemesterFilter === 'sem2'
                    ? 'Không có câu sai nào ở Học kỳ II!'
                    : effectiveSemesterFilter === 'sem1'
                      ? 'Không có câu sai nào ở Học kỳ I!'
                      : 'Không có câu sai nào cần gỡ!'}
                </h3>
                <p className="text-xs text-muted-foreground max-w-md leading-relaxed">
                  {effectiveSemesterFilter === 'sem2' && semesterCounts.sem1 > 0
                    ? `Các câu thuộc Học kỳ II đều đã sạch bóng. Hiện còn ${semesterCounts.sem1} câu cũ thuộc Học kỳ I nếu bạn muốn xem lại.`
                    : `Tuyệt vời! Bạn đã xử lý gọn các câu trong phạm vi này.`}
                </p>
                {effectiveSemesterFilter !== 'all' && mistakes.length > 0 && (
                  <Button
                    variant="outline"
                    onClick={() => setSemesterFilter('all')}
                    className="mt-1 font-bold text-xs px-4 py-2 rounded-xl cursor-pointer"
                  >
                    Xem toàn bộ cả năm ({semesterCounts.all} câu)
                  </Button>
                )}
              </CardContent>
            </Card>
          ) : (
            <>
              {/* TẦNG 1: HERO CARD - MỘT LỐI VÀO DUY NHẤT KHÔNG GÂY NGỢP */}
              {groupedSummary.totalDueCount > 0 ? (
                <Card className="border-primary/25 bg-gradient-to-br from-primary/8 via-card to-amber-500/5 shadow-sm">
                  <CardContent className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary/12 text-primary text-[10px] font-black uppercase tracking-wider">
                        <RotateCcw size={12} /> Nhiệm vụ hôm nay
                        {hasSemesterSplit && effectiveSemesterFilter !== 'all' && (
                          <span>• {effectiveSemesterFilter === 'sem2' ? 'Học kỳ II' : 'Học kỳ I'}</span>
                        )}
                        <span>• ~{Math.max(2, dailyQueue.length)} phút</span>
                      </div>
                      <h3 className="text-base sm:text-lg font-black text-foreground">
                        Gỡ nhanh {dailyQueue.length} câu đến lịch ôn hôm nay
                      </h3>
                      <p className="text-xs font-medium text-muted-foreground leading-relaxed max-w-xl">
                        Hệ thống đã chọn sẵn {dailyQueue.length} câu ưu tiên nhất
                        {topGroupNames ? ` (${topGroupNames}${groupedSummary.dueGroups.length > 2 ? ', ...' : ''})` : ''}.
                        {groupedSummary.totalDueCount > dailyQueue.length && (
                          <> Còn {groupedSummary.totalDueCount - dailyQueue.length} câu đến hạn khác trong phạm vi này.</>
                        )}
                      </p>
                    </div>

                    <Button
                      onClick={() => startReviewSession(dailyQueue, 0)}
                      className="font-black text-xs sm:text-sm px-5 py-3 rounded-xl shadow-md shrink-0 cursor-pointer flex items-center justify-center gap-2 active:scale-[0.98]"
                    >
                      <Play size={15} className="fill-current" />
                      Bắt đầu gỡ {dailyQueue.length} câu
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <Card className="border-emerald-500/25 bg-gradient-to-br from-emerald-500/8 via-card to-card shadow-sm">
                  <CardContent className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[10px] font-black uppercase tracking-wider">
                        <CheckCircle size={12} /> Hoàn thành lịch ôn hôm nay
                      </div>
                      <h3 className="text-base sm:text-lg font-black text-foreground">
                        Không có câu nào bị quá hạn cần xử lý ngay!
                      </h3>
                      <p className="text-xs font-medium text-muted-foreground leading-relaxed max-w-xl">
                        Hiện có {groupedSummary.totalUpcomingCount} câu đang ở chế độ nghỉ chờ đúng nhịp nhắc lại. Nếu muốn, bạn vẫn có thể ôn trước một lượt ngắn.
                      </p>
                    </div>

                    <Button
                      variant="outline"
                      onClick={() => startReviewSession(upcomingPreviewQueue, 0)}
                      className="font-bold text-xs px-4 py-2.5 rounded-xl shrink-0 cursor-pointer flex items-center gap-1.5"
                    >
                      <Play size={14} />
                      Ôn trước {upcomingPreviewQueue.length} câu
                    </Button>
                  </CardContent>
                </Card>
              )}

              {/* TẦNG 2A: GOM THEO CHƯƠNG HỌC (ACCORDION THEO THỨ TỰ SGK) */}
              {groupedSummary.dueChapters.length > 0 && (
                <section className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xs font-black text-foreground uppercase tracking-wider flex items-center gap-1.5">
                      <Clock size={14} className="text-amber-500" />
                      Theo chương học cần ôn ({groupedSummary.dueChapters.length} chương)
                    </h3>
                    <span className="text-[11px] font-semibold text-muted-foreground">
                      Tổng {groupedSummary.totalDueCount} câu đến hạn
                    </span>
                  </div>

                  <div className="space-y-3">
                    {groupedSummary.dueChapters.map((chapter) => {
                      const isOpen = isChapterExpanded(chapter.topicId);
                      const chapterBatch = chapter.dueMistakes.slice(0, DAILY_REVIEW_BATCH_SIZE);

                      return (
                        <div
                          key={chapter.topicId}
                          className="rounded-2xl border border-border/60 bg-card shadow-2xs overflow-hidden"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3.5 bg-secondary/25">
                            <button
                              type="button"
                              aria-expanded={isOpen}
                              onClick={() => toggleChapter(chapter.topicId)}
                              className="flex items-start sm:items-center gap-3 text-left min-w-0 flex-1 cursor-pointer group"
                            >
                              <ChevronDown
                                size={17}
                                className={cn(
                                  'shrink-0 mt-0.5 sm:mt-0 text-muted-foreground transition-transform duration-200',
                                  isOpen ? 'rotate-180 text-foreground' : '-rotate-90'
                                )}
                              />
                              <div className="min-w-0 space-y-1">
                                <div className="flex items-center gap-2 flex-wrap">
                                  {chapter.semester && (
                                    <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-background border border-border/50 text-muted-foreground">
                                      Học kỳ {chapter.semester === 1 ? 'I' : 'II'}
                                    </span>
                                  )}
                                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-800 dark:text-amber-200 border border-amber-500/25">
                                    {chapter.dueCount} câu cần ôn • {chapter.dueTypeGroups.length} dạng
                                  </span>
                                </div>
                                <h4 className="text-sm font-extrabold text-foreground leading-snug group-hover:text-primary transition-colors">
                                  <LatexRenderer text={chapter.topicName} />
                                </h4>
                              </div>
                            </button>

                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => startReviewSession(chapterBatch, 0)}
                              className="self-start sm:self-center text-xs font-bold px-3.5 py-1.5 rounded-xl shrink-0 cursor-pointer flex items-center gap-1.5"
                            >
                              <Layers size={13} />
                              Ôn {chapterBatch.length} câu chương này
                            </Button>
                          </div>

                          {isOpen && (
                            <div className="p-4 border-t border-border/35 space-y-3">
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                                {chapter.dueTypeGroups.map(group => renderGroupCard(group, false))}
                              </div>

                              {chapter.upcomingTypeGroups.length > 0 && (
                                <p className="text-[11px] font-medium text-muted-foreground pt-1">
                                  + {chapter.upcomingTypeGroups.length} dạng khác trong chương này ({chapter.upcomingCount} câu) đang nghỉ chờ tới lịch ôn.
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* TẦNG 2B: CÁC CHƯƠNG CHƯA TỚI LỊCH (THU GỌN MẶC ĐỊNH KHI ĐÃ CÓ CHƯƠNG ĐẾN HẠN) */}
              {groupedSummary.upcomingChapters.length > 0 && (
                <details
                  open={groupedSummary.dueChapters.length === 0}
                  className="group rounded-2xl border border-border/50 bg-secondary/20 p-4"
                >
                  <summary className="flex items-center justify-between gap-2 cursor-pointer list-none select-none text-xs font-extrabold text-muted-foreground hover:text-foreground">
                    <span className="flex items-center gap-2">
                      <Calendar size={14} />
                      Đang chờ lịch nhắc lại ({groupedSummary.upcomingChapters.length} chương • {groupedSummary.totalUpcomingCount} câu)
                    </span>
                    <ChevronDown size={16} className="transition-transform duration-200 group-open:rotate-180" />
                  </summary>

                  <p className="text-[11px] font-medium text-muted-foreground mt-2 mb-3.5">
                    Các câu này mới được làm hoặc mới ôn gần đây, chưa đến ngày cần nhắc lại để não tự củng cố trí nhớ.
                  </p>

                  <div className="space-y-4">
                    {groupedSummary.upcomingChapters.map((chapter) => (
                      <div key={chapter.topicId} className="space-y-2.5">
                        <div className="flex items-center gap-2 flex-wrap text-xs font-extrabold text-foreground/85">
                          {chapter.semester && (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-card border border-border/50 text-muted-foreground">
                              HK {chapter.semester === 1 ? 'I' : 'II'}
                            </span>
                          )}
                          <LatexRenderer text={chapter.topicName} />
                          <span className="text-[11px] font-semibold text-muted-foreground">
                            ({chapter.mistakes.length} câu chờ lịch)
                          </span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                          {chapter.upcomingTypeGroups.map(group => renderGroupCard(group, true))}
                        </div>
                      </div>
                    ))}
                  </div>
                </details>
              )}
            </>
          )}
        </div>
      )}

      {/* Modal Popup Yêu Cầu Đăng Nhập */}
      {showAuthModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in"
          onClick={() => setShowAuthModal(false)}
        >
          <div
            className="relative w-full max-w-lg animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowAuthModal(false)}
              className="absolute top-10 right-2 sm:right-4 z-20 p-2 rounded-full text-muted-foreground hover:text-foreground hover:bg-secondary/60 transition-colors cursor-pointer"
              title="Đóng"
            >
              <X size={18} />
            </button>
            <MathLoginRequired
              title="Kích hoạt Sổ tay gỡ lỗi thông minh"
              description="Đăng nhập miễn phí bằng Google để tự động lưu câu làm sai, theo dõi chu kỳ nhắc nhở ôn tập (Spaced Repetition) và lưu tiến độ gỡ lỗi!"
              onBack={() => setShowAuthModal(false)}
              backText="Tiếp tục xem trước"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default MistakeNotebook;
