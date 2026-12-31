import React, { useState, useEffect, useMemo, useRef } from 'react';
import '@fontsource/source-serif-4/400.css';
import '@fontsource/source-serif-4/400-italic.css';
import '@fontsource/source-serif-4/500.css';
import '@fontsource/source-serif-4/600.css';
import '@fontsource/source-serif-4/700.css';
import { useParams, useNavigate } from 'react-router-dom';
import { getQuestions, getSolutions, getLearningOutcomes, isSubjectDataLoaded } from '@/data';
import { useRoadmapBundle } from '@/services/roadmapService';
import { getFallbackRoadmapQuestionTypes } from '../roadmap/roadmapFallback';
import type { RoadmapQuestionType } from '@/types/roadmapContract';
import { useAppStore } from '@/services/store';
import { authService } from '@/services/authService';
import { TextbookDrawer } from '@/components/common/TextbookDrawer';
import { GradeCode, SubjectCode } from '@/types';
import { Button } from '@/components/ui/button';
import { LatexRenderer } from '@/components/common/LatexRenderer';
import { WorkedExampleBlock } from './components/WorkedExampleBlock';
import { buildAdaptedLessonModel, buildLessonSpeechTextArray } from './questionTypeLessonModel';
import {
  AlertTriangle,
  Activity,
  ArrowLeft,
  ChevronDown,
  PlayCircle,
  LockKeyhole,
  BookOpen,
  Volume2,
  VolumeX,
  Crown,
  Gamepad2,
  ArrowRight
} from 'lucide-react';
import { cn } from '@/utils/cn';
import { getSubjectTheme, getStarsFromScore } from '@/utils/theme';
import { getGradeLabel, getSubjectFromQuestionTypeId, getGradeCodeFromQuestionTypeId, getSubjectName, getSubjectIcon, isQuestionTypePremiumLocked } from '@/utils/subject';
import { storageService } from '@/services/storage';
import { progressService } from '@/services/progressService';
import { convertLatexToSpeechText } from '@/utils/speech';
import { SeoHead } from '@/components/common/SeoHead';
import { createBreadcrumbSchema, createFAQSchema, createQuizSchema } from '@/utils/seoSchemas';
import { buildCoursePath, isCourseContext } from '@/utils/courseRoutes';

import { hasInteractiveActivities } from '../interactive-lab/registry';

export const QuestionTypeDetail: React.FC = () => {
  const { grade: routeGradeParam, subject: routeSubjectParam, questionTypeId } = useParams<{
    grade?: GradeCode;
    subject?: SubjectCode;
    questionTypeId?: string;
  }>();
  const navigate = useNavigate();
  const { selectedSubject, selectedGrade, setSubject, user, refreshProgress, isPremium, isLoadingData } = useAppStore();

  const [showFloatingBar, setShowFloatingBar] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Chỉ kích hoạt Floating Bar trên màn hình Mobile (width < 768px)
      // và khi học sinh đã cuộn qua khỏi header banner (scrollY > 220px)
      if (window.innerWidth < 768 && window.scrollY > 220) {
        setShowFloatingBar(true);
      } else {
        setShowFloatingBar(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const effectiveGrade = (routeGradeParam && isCourseContext(routeGradeParam, routeSubjectParam)) ? routeGradeParam : selectedGrade;
  const routeSubject = ((routeSubjectParam && isCourseContext(effectiveGrade, routeSubjectParam))
    ? routeSubjectParam
    : (getSubjectFromQuestionTypeId(questionTypeId) ?? selectedSubject)) as SubjectCode;
  const isCourseDataReady = isSubjectDataLoaded(effectiveGrade, routeSubject);
  const { bundle, loading: bundleLoading } = useRoadmapBundle(effectiveGrade, routeSubject);
  const routeQuestions = getQuestions(effectiveGrade, routeSubject);
  const routeSolutions = getSolutions(effectiveGrade, routeSubject);

  useEffect(() => {
    if (!questionTypeId) return;
    const inferredSubject = getSubjectFromQuestionTypeId(questionTypeId);
    const inferredGrade = getGradeCodeFromQuestionTypeId(questionTypeId);

    if (routeSubjectParam && inferredSubject && inferredSubject !== routeSubjectParam) {
      const targetGrade = inferredGrade || effectiveGrade;
      navigate(buildCoursePath(targetGrade, inferredSubject, 'question-types', questionTypeId), { replace: true });
      return;
    }

    if (routeGradeParam && inferredGrade && inferredGrade !== routeGradeParam) {
      navigate(buildCoursePath(inferredGrade, inferredSubject || routeSubjectParam || selectedSubject, 'question-types', questionTypeId), { replace: true });
      return;
    }

    if (!routeSubjectParam && inferredSubject && inferredSubject !== selectedSubject) {
      setSubject(inferredSubject);
    }
  }, [questionTypeId, routeSubjectParam, routeGradeParam, effectiveGrade, selectedSubject, setSubject, navigate]);

  // Tìm dạng bài trực tiếp từ R2 Bundle, fallback sang Course Registry cục bộ nếu R2 chưa đồng bộ
  const detail: RoadmapQuestionType | null = useMemo(() => {
    if (!questionTypeId) return null;
    const fromBundle = bundle?.questionTypes.find(t => t.id === questionTypeId);
    if (fromBundle) return fromBundle;
    if (!isCourseDataReady) return null;
    return getFallbackRoadmapQuestionTypes(effectiveGrade, routeSubject).find(t => t.id === questionTypeId) || null;
  }, [questionTypeId, bundle, isCourseDataReady, effectiveGrade, routeSubject]);

  // Dựng cấu trúc bài học thích ứng theo bản chất (Lý thuyết thuần vs Công thức + Ví dụ)
  const lessonModel = useMemo(() => {
    if (!detail) return null;
    const effectiveSubj = (getSubjectFromQuestionTypeId(detail.id) ?? routeSubject) as SubjectCode;
    return buildAdaptedLessonModel(detail, effectiveSubj, routeQuestions, routeSolutions);
  }, [detail, routeSubject, routeQuestions, routeSolutions]);

  const [checkpointAnswers, setCheckpointAnswers] = useState<Record<string, string>>({});
  const [passedCheckpointIds, setPassedCheckpointIds] = useState<Set<string>>(new Set());
  const [showLessonCompletedMsg, setShowLessonCompletedMsg] = useState(false);
  const [isPlayingSpeech, setIsPlayingSpeech] = useState(false);
  const [isTextbookOpen, setIsTextbookOpen] = useState(false);

  const outcomes = getLearningOutcomes(effectiveGrade, routeSubject);
  const currentOutcome = outcomes.find(o => o.questionTypeIds.includes(detail?.id || ''));
  const textbookData = currentOutcome?.textbook;
  const isTypeLockedByPremium = detail
    ? isQuestionTypePremiumLocked(detail.id, 1, routeSubject, effectiveGrade) && !isPremium
    : false;

  const prevQuestionTypeIdRef = useRef<string | undefined>(undefined);
  const prevUserUidRef = useRef<string | undefined>(undefined);

  useEffect(() => {
    if (!detail) return;

    const isDifferentLesson = prevQuestionTypeIdRef.current !== questionTypeId;
    const isUserJustLoggedIn = !prevUserUidRef.current && !!user?.uid;

    prevQuestionTypeIdRef.current = questionTypeId;
    prevUserUidRef.current = user?.uid;

    if (isDifferentLesson) {
      setCheckpointAnswers({});
      setShowLessonCompletedMsg(false);
    }

    const readLessons = user ? storageService.getReadLessons(user.uid) : [];
    const requiredCheckpointIds = (detail.theoryCheckpoints ?? []).map(item => item.id);
    const storedCheckpointIds = new Set(user ? storageService.getPassedTheoryCheckpoints(user.uid) : []);

    const restoredPassedIds = isDifferentLesson
      ? new Set(requiredCheckpointIds.filter(id => storedCheckpointIds.has(id)))
      : new Set([...passedCheckpointIds, ...storedCheckpointIds]);
    setPassedCheckpointIds(restoredPassedIds);

    const hasPassedRequiredCheckpoints =
      requiredCheckpointIds.length === 0 ||
      requiredCheckpointIds.every(id => restoredPassedIds.has(id));

    if (user && readLessons.includes(detail.id) && hasPassedRequiredCheckpoints) {
      setShowLessonCompletedMsg(true);
    } else if (user && (hasPassedRequiredCheckpoints || isUserJustLoggedIn)) {
      if (hasPassedRequiredCheckpoints) {
        progressService.saveLessonRead(user.uid, detail.id);
        restoredPassedIds.forEach(checkpointId => {
          progressService.saveTheoryCheckpointPassed(user.uid, checkpointId);
        });
        refreshProgress();
        setShowLessonCompletedMsg(true);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questionTypeId, detail, user, refreshProgress]);

  // Hủy đọc thoại khi rời trang hoặc đổi dạng bài
  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  useEffect(() => {
    window.speechSynthesis.cancel();
    setIsPlayingSpeech(false);
    setShowFloatingBar(false);

    const scrollToTop = () => {
      window.scrollTo(0, 0);
      const mainEl = document.querySelector('main');
      if (mainEl) {
        mainEl.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      }
    };

    scrollToTop();
    const rafId = window.requestAnimationFrame(scrollToTop);
    return () => window.cancelAnimationFrame(rafId);
  }, [questionTypeId]);

  useEffect(() => {
    if (detail) {
      localStorage.setItem('otv10_last_active_theory', detail.id);
    }
  }, [detail]);

  const lessonSpeechArray = React.useMemo(() => {
    if (!detail || !lessonModel) return [];
    return buildLessonSpeechTextArray(detail, lessonModel);
  }, [detail, lessonModel]);

  if ((bundleLoading || isLoadingData) && !detail) {
    return (
      <div className="w-full max-w-5xl mx-auto p-4 sm:p-6 space-y-6 animate-pulse">
        <div className="h-8 w-48 bg-slate-200/70 dark:bg-slate-800/70 rounded-lg" />
        <div className="h-28 bg-slate-200/70 dark:bg-slate-800/70 rounded-2xl" />
        <div className="h-64 bg-slate-200/50 dark:bg-slate-800/50 rounded-2xl" />
      </div>
    );
  }

  if (!detail || !lessonModel) {
    return (
      <div className="p-8 text-center text-muted-foreground font-semibold">
        Không tìm thấy thông tin chi tiết dạng bài. Vui lòng quay lại lộ trình.
      </div>
    );
  }

  // Lấy chính xác môn học và theme
  const currentSubject = getSubjectFromQuestionTypeId(detail.id) ?? selectedSubject;
  const theme = getSubjectTheme(currentSubject);
  const subjectName = getSubjectName(currentSubject);
  const subjectIcon = getSubjectIcon(currentSubject);

  const requiresLoginForPractice = !user;

  // Lấy thông tin tiến độ học tập (Mastery Score & Stars) của người học
  const userId = user?.uid || 'guest';
  const progress = storageService.getProgress(userId);
  const masteryScore = progress.masteryLevels[detail.id] || 0;
  const starsCount = getStarsFromScore(masteryScore);

  const toggleSpeechPlayback = () => {
    if (isPlayingSpeech) {
      window.speechSynthesis.cancel();
      setIsPlayingSpeech(false);
    } else {
      window.speechSynthesis.cancel();
      if (lessonSpeechArray.length === 0) return;

      const fullSpeechText = lessonSpeechArray
        .map(t => convertLatexToSpeechText(t, currentSubject))
        .join('. ');

      const utterance = new SpeechSynthesisUtterance(fullSpeechText);
      utterance.lang = 'vi-VN';

      const voices = window.speechSynthesis.getVoices();
      const viVoice = voices.find(v => v.lang.includes('vi') || v.lang.includes('VI'));
      if (viVoice) {
        utterance.voice = viVoice;
      }

      utterance.onend = () => {
        setIsPlayingSpeech(false);
      };

      utterance.onerror = () => {
        setIsPlayingSpeech(false);
      };

      window.speechSynthesis.speak(utterance);
      setIsPlayingSpeech(true);
    }
  };

  const persistCompletionIfReady = (passedIds: Set<string>) => {
    if (!detail) return;
    const requiredCheckpointIds = (detail.theoryCheckpoints ?? []).map(item => item.id);
    const hasPassedAllCheckpoints =
      requiredCheckpointIds.length === 0 ||
      requiredCheckpointIds.every(id => passedIds.has(id));

    if (hasPassedAllCheckpoints && user) {
      const readLessons = storageService.getReadLessons(user.uid);
      if (!readLessons.includes(detail.id)) {
        progressService.saveLessonRead(user.uid, detail.id);
        refreshProgress();
      }
      setShowLessonCompletedMsg(true);
    }
  };

  const handleCheckpointAnswer = (checkpointId: string, answer: string) => {
    if (!detail) return;
    setCheckpointAnswers(previous => ({ ...previous, [checkpointId]: answer }));
    const checkpoint = detail.theoryCheckpoints?.find(item => item.id === checkpointId);
    if (!checkpoint || answer !== checkpoint.correctAnswer) return;

    if (user) {
      progressService.saveTheoryCheckpointPassed(user.uid, checkpointId);
      refreshProgress();
    }

    setPassedCheckpointIds(previous => {
      const next = new Set(previous);
      next.add(checkpointId);
      persistCompletionIfReady(next);
      return next;
    });
  };

  const renderCheckpointsSection = () => {
    if (!detail.theoryCheckpoints || detail.theoryCheckpoints.length === 0) return null;

    return (
      <div className="space-y-4 border-t border-border/40 pt-5">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-300">
            Tự kiểm tra nhanh sau khi đọc
          </p>
          <p className="mt-1 text-xs font-semibold text-muted-foreground">
            Chọn đúng đáp án để xác nhận bạn đã nắm phần kiến thức trọng tâm trước khi vào luyện tập.
          </p>
        </div>

        {detail.theoryCheckpoints.map((checkpoint, checkpointIndex) => {
          const selectedAnswer = checkpointAnswers[checkpoint.id];
          const hasPassed = passedCheckpointIds.has(checkpoint.id);
          const optionLabels = ['A', 'B', 'C', 'D'];

          return (
            <div
              key={checkpoint.id}
              className="space-y-3 rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-4"
            >
              <p className="text-xs md:text-sm font-semibold leading-relaxed text-foreground">
                Câu {checkpointIndex + 1}: <LatexRenderer text={checkpoint.question} />
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {checkpoint.options.map((option, optionIndex) => {
                  const answer = optionLabels[optionIndex];
                  const isSelected = selectedAnswer === answer;
                  const isCorrectOption = hasPassed && answer === checkpoint.correctAnswer;

                  return (
                    <button
                      key={answer}
                      type="button"
                      disabled={hasPassed}
                      onClick={() => handleCheckpointAnswer(checkpoint.id, answer)}
                      className={cn(
                        "rounded-xl border px-3 py-2.5 text-left text-xs font-semibold leading-relaxed transition-colors cursor-pointer disabled:cursor-default",
                        isCorrectOption
                          ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                          : isSelected
                            ? "border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300"
                            : "border-border/60 bg-background hover:border-cyan-500/40 hover:bg-cyan-500/5"
                      )}
                    >
                      <span className="mr-1.5 font-bold">{answer}.</span>
                      <LatexRenderer text={option} />
                    </button>
                  );
                })}
              </div>

              {selectedAnswer && (
                <div
                  className={cn(
                    "rounded-xl px-3 py-2.5 text-xs font-semibold leading-relaxed",
                    hasPassed
                      ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                      : "bg-rose-500/10 text-rose-700 dark:text-rose-300"
                  )}
                >
                  {hasPassed
                    ? <>✓ Chính xác. <LatexRenderer text={checkpoint.explanation} /></>
                    : 'Chưa đúng. Hãy đọc lại phần lý thuyết phía trên và chọn lại.'}
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  const gradeLabel = getGradeLabel(effectiveGrade);

  const pageTitle = detail
    ? `${detail.name} - ${subjectName} ${gradeLabel} | ezonthi`
    : `Dạng Bài Học Tốt ${subjectName} ${gradeLabel} | ezonthi`;

  const pageDescription = detail
    ? `Hướng dẫn lý thuyết, phương pháp giải, bẫy thường gặp và bài tập mẫu dạng ${detail.name} môn ${subjectName} ${gradeLabel} bám sát chương trình GDPT mới.`
    : `Hệ thống dạng bài học tập môn ${subjectName} ${gradeLabel} chuẩn hóa giúp học sinh bứt phá điểm số.`;

  const canonicalPath = detail ? buildCoursePath(effectiveGrade, routeSubject, 'question-types', detail.id) : buildCoursePath(effectiveGrade, routeSubject, 'roadmap');

  const breadcrumbSchema = createBreadcrumbSchema([
    { name: 'Trang chủ', item: '/' },
    { name: gradeLabel, item: buildCoursePath(effectiveGrade, routeSubject, 'roadmap') },
    { name: `${subjectName} ${gradeLabel}`, item: buildCoursePath(effectiveGrade, routeSubject, 'roadmap') },
    ...(detail ? [{ name: detail.name, item: buildCoursePath(effectiveGrade, routeSubject, 'question-types', detail.id) }] : [])
  ]);

  const faqItems = detail
    ? [
        ...(detail.recognitionSigns || []).map((sign, idx) => ({
          question: `Dấu hiệu nhận biết dạng bài ${detail.name} (Ý ${idx + 1})?`,
          answer: sign
        })),
        ...(detail.commonMistakes || []).map((mistake, idx) => ({
          question: `Lỗi sai thường gặp khi làm dạng bài ${detail.name} (Bẫy ${idx + 1})?`,
          answer: mistake
        }))
      ]
    : [];
  const faqSchema = createFAQSchema(faqItems);

  const quizQuestions = detail?.theoryCheckpoints
    ? detail.theoryCheckpoints.map(cp => ({
        text: cp.question,
        options: cp.options,
        answer: cp.correctAnswer
      }))
    : [];
  const quizSchema = detail && quizQuestions.length > 0 ? createQuizSchema({
    name: `Tự kiểm tra lý thuyết: ${detail.name}`,
    description: `Bài tự kiểm tra lý thuyết dạng ${detail.name} môn ${subjectName} ${gradeLabel}`,
    url: buildCoursePath(effectiveGrade, routeSubject, 'question-types', detail.id),
    questions: quizQuestions
  }) : null;

  const jsonLdSchemas = [
    breadcrumbSchema,
    ...(faqSchema ? [faqSchema] : []),
    ...(quizSchema ? [quizSchema] : [])
  ];

  return (
    <div className="w-full max-w-5xl xl:max-w-6xl 2xl:max-w-7xl mx-auto space-y-6 px-3 sm:px-6 py-3 animate-fade-in pb-20 md:pb-6">
      <SeoHead
        title={pageTitle}
        description={pageDescription}
        canonicalUrl={canonicalPath}
        jsonLd={jsonLdSchemas}
      />

      {/* 🌟 Guest Mode Banner */}
      {!user && (
        <div className="bg-primary/7 border border-primary/20 border-l-4 border-l-primary rounded-xl p-5 flex flex-col md:flex-row items-center justify-between gap-4 w-full mx-auto">
          <div className="space-y-1 text-left">
            <h3 className="text-sm font-bold text-foreground">Bạn đang xem bài học ở chế độ xem thử</h3>
            <p className="text-[11px] text-muted-foreground font-semibold">Đăng nhập tài khoản để lưu tiến trình học tập, mở khóa toàn bộ lộ trình và bắt đầu thực hành luyện tập.</p>
          </div>
          <button
            onClick={async () => {
              try {
                await authService.signInWithGoogle();
              } catch (err: any) {
                alert(err.message || 'Lỗi đăng nhập bằng Google.');
              }
            }}
            className="px-6 py-2.5 font-bold text-xs bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl transition-all cursor-pointer shadow-md active:scale-95 shrink-0"
          >
            Đăng nhập ngay
          </button>
        </div>
      )}

      {/* Header Dạng bài - Hero Section phẳng tràn viền mỏng nhẹ */}
      <div className="py-1 space-y-3 font-sans">
        <div className="flex flex-wrap items-center gap-2">
          {/* Nút Back về lộ trình - Icon button inline gọn gàng */}
          <button
            onClick={() => navigate(`${buildCoursePath(effectiveGrade, routeSubject, 'roadmap')}?view=roadmap`)}
            className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-border/50 bg-card hover:bg-secondary text-foreground cursor-pointer transition-colors shrink-0 mr-0.5"
            aria-label="Quay về lộ trình học"
          >
            <ArrowLeft size={16} />
          </button>

          <span className={cn('text-[10px] md:text-xs font-bold px-3 py-1 rounded-full shadow-xs border border-border/40', theme.badge)}>
            {subjectIcon} {subjectName} {gradeLabel}
          </span>
          <span className="inline-flex items-center gap-1.5 text-[10px] md:text-xs bg-secondary/60 text-muted-foreground border border-border/40 font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            <span className={cn("w-1.5 h-1.5 rounded-full shrink-0",
              detail.difficulty === 'hard' ? 'bg-rose-500' :
                detail.difficulty === 'medium' ? 'bg-amber-500' :
                  'bg-emerald-500'
            )} />
            Độ khó: {detail.difficulty === 'hard' ? 'Nâng cao' : detail.difficulty === 'medium' ? 'Trung bình' : 'Cơ bản'}
          </span>
        </div>

        <h1 className="text-2xl md:text-3xl font-bold text-foreground tracking-tight leading-snug">
          <LatexRenderer text={detail.name} />
        </h1>
        <div className="text-xs md:text-sm text-muted-foreground leading-relaxed max-w-4xl font-semibold">
          <LatexRenderer text={detail.description} />
        </div>
      </div>

      {/* Bố cục 2 cột chính - Kích hoạt sớm từ breakpoint md */}
      <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-6 xl:gap-8 items-start">
        {/* Cột trái (70-75%): Luồng học sư phạm thích ứng (không chia 5 tab nặng nề) */}
        <div className="md:col-span-2 xl:col-span-3 space-y-5">
          {/* Thanh trạng thái & Công cụ hỗ trợ (SGK + Nghe bài giảng) */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-1 py-1 select-none">
            <div className="flex flex-wrap items-center gap-2">
              {showLessonCompletedMsg ? (
                <div className="px-3 py-1.5 rounded-xl border border-emerald-500/20 bg-emerald-500/5 text-emerald-600 dark:text-emerald-400 font-semibold text-[11px] flex items-center gap-1.5 animate-fade-in shadow-xs">
                  <span>✓ Bạn đã hoàn thành đọc bài giảng này!</span>
                </div>
              ) : (
                <span className={cn(
                  "inline-flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1 rounded-xl border",
                  theme.bg,
                  theme.border,
                  theme.text
                )}>
                  {lessonModel.mode === 'theory'
                    ? '📖 Lý thuyết trọng tâm'
                    : lessonModel.isEnglishGrammar
                      ? '📘 Ngữ pháp: Quy tắc & Lưu ý → Ví dụ'
                      : '🧮 Công thức & Lưu ý → Ví dụ giải chi tiết'}
                </span>
              )}

              {detail.theoryCheckpoints && detail.theoryCheckpoints.length > 0 && (
                <span className="text-[11px] font-bold text-muted-foreground">
                  • Tự kiểm tra: {passedCheckpointIds.size}/{detail.theoryCheckpoints.length}
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 self-end sm:self-auto">
              {textbookData && (
                <button
                  type="button"
                  onClick={() => setIsTextbookOpen(true)}
                  className={cn(
                    "inline-flex items-center gap-1.5 text-[10px] font-semibold px-3 py-1.5 rounded-xl border shadow-xs transition-all active:scale-95 cursor-pointer h-7",
                    "text-brand-ink border-brand-ink/25 hover:bg-brand-ink/7 bg-brand-ink/5"
                  )}
                >
                  <BookOpen size={12} /> Tương ứng với SGK (Trang {textbookData.pages[0]} - {textbookData.pages[textbookData.pages.length - 1]})
                </button>
              )}

              <button
                type="button"
                onClick={toggleSpeechPlayback}
                className={cn(
                  "inline-flex items-center gap-1 text-[10px] font-semibold px-3 py-1.5 rounded-xl border shadow-xs transition-all active:scale-95 cursor-pointer h-7",
                  isPlayingSpeech
                    ? "bg-rose-500 border-rose-600 text-white hover:bg-rose-600 animate-pulse"
                    : "text-brand-learning border-brand-learning/25 hover:bg-brand-learning/7"
                )}
              >
                {isPlayingSpeech ? (
                  <>
                    <VolumeX size={12} /> Dừng đọc bài
                  </>
                ) : (
                  <>
                    <Volume2 size={12} /> Nghe đọc bài giảng
                  </>
                )}
              </button>
            </div>
          </div>

          {hasInteractiveActivities(detail.id) && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 rounded-2xl border border-primary/25 bg-primary/[0.04] px-4 py-2.5">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-foreground min-w-0">
                <Gamepad2 size={16} className="text-primary shrink-0" />
                <span className="truncate">
                  Muốn khởi động nhanh bằng ghép cặp &amp; phân loại trước khi đọc sâu?
                </span>
              </div>
              <button
                type="button"
                onClick={() =>
                  navigate(
                    `${buildCoursePath(effectiveGrade, routeSubject, 'interactive')}?qt=${encodeURIComponent(detail.id)}`
                  )
                }
                className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:text-primary/80 shrink-0 self-end sm:self-center cursor-pointer transition-colors"
              >
                Mở Chơi mà học <ArrowRight size={13} />
              </button>
            </div>
          )}

          {lessonModel.mode === 'theory' ? (
            /* CHẾ ĐỘ LÝ THUYẾT THUẦN: Gọn mạch lạc + Lưu ý dễ nhầm (nếu có) + 1–2 câu hỏi minh họa */
            <div className="space-y-5">
              <section className={cn("border bg-card p-4 sm:p-6 rounded-2xl space-y-5 shadow-sm", theme.border)}>
                <h2 className="font-semibold text-sm md:text-base text-foreground flex items-center gap-2 pb-2.5 border-b border-border/30">
                  <BookOpen size={18} className={theme.iconColor} /> Kiến thức cốt lõi cần nắm
                </h2>

                {lessonModel.primarySections.length > 0 ? (
                  <div className="space-y-4 font-reading text-sm md:text-base text-foreground/90 leading-8">
                    {lessonModel.primarySections.map((section, idx) => (
                      <div key={idx} className="space-y-1.5">
                        {section.title && (
                          <h3 className="font-sans text-sm md:text-base font-semibold text-foreground">
                            <LatexRenderer text={section.title} />
                          </h3>
                        )}
                        <div className="prose dark:prose-invert max-w-none leading-relaxed">
                          <LatexRenderer text={section.body} />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-sm text-foreground/90 leading-relaxed">
                    <LatexRenderer text={detail.description} />
                  </div>
                )}

                {lessonModel.deepDiveSections.length > 0 && (
                  <details className="group border-t border-border/30 pt-3">
                    <summary className="flex items-center justify-between gap-2 cursor-pointer list-none text-xs font-semibold text-muted-foreground hover:text-foreground select-none py-1">
                      <span>Xem thêm nội dung mở rộng ({lessonModel.deepDiveSections.length} phần)</span>
                      <ChevronDown size={15} className="transition-transform duration-200 group-open:rotate-180" />
                    </summary>
                    <div className="mt-3 space-y-4 font-reading text-sm md:text-base text-foreground/90 leading-8">
                      {lessonModel.deepDiveSections.map((section, idx) => (
                        <div key={idx} className="space-y-1.5">
                          {section.title && (
                            <h3 className="font-sans text-sm md:text-base font-semibold text-foreground">
                              <LatexRenderer text={section.title} />
                            </h3>
                          )}
                          <div className="prose dark:prose-invert max-w-none leading-relaxed">
                            <LatexRenderer text={section.body} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </details>
                )}

                {lessonModel.mistakes.length > 0 && (
                  <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-4 space-y-2.5">
                    <h3 className="text-xs md:text-sm font-semibold text-amber-700 dark:text-amber-300 flex items-center gap-2">
                      <AlertTriangle size={15} className="text-amber-500 shrink-0" /> Điểm dễ nhầm cần phân biệt:
                    </h3>
                    <ul className="space-y-2">
                      {lessonModel.mistakes.slice(0, 3).map((mistake, idx) => (
                        <li key={idx} className="text-xs md:text-sm font-medium text-foreground/85 flex items-start gap-2.5 leading-relaxed">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0" />
                          <LatexRenderer text={mistake} />
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {renderCheckpointsSection()}
              </section>

              {lessonModel.conceptualSamples.length > 0 && (
                <section className={cn("border bg-card p-4 sm:p-6 rounded-2xl space-y-4 shadow-sm", theme.border)}>
                  <div className="pb-2.5 border-b border-border/30 space-y-1">
                    <h2 className="font-semibold text-sm md:text-base text-foreground flex items-center gap-2">
                      <PlayCircle size={18} className={theme.iconColor} /> Câu hỏi minh họa thực tế
                    </h2>
                    <p className="text-xs font-medium text-muted-foreground">
                      Xem nhanh cách kiến thức trên được hỏi trong đề trắc nghiệm trước khi sang làm bài.
                    </p>
                  </div>

                  <div className="space-y-4">
                    {lessonModel.conceptualSamples.map((sample, idx) => (
                      <WorkedExampleBlock
                        key={sample.question.id}
                        question={sample.question}
                        solution={sample.solution}
                        theme={theme}
                        defaultOpen={idx === 0}
                        label={lessonModel.conceptualSamples.length > 1 ? `Câu minh họa ${idx + 1}` : 'Câu minh họa'}
                      />
                    ))}
                  </div>
                </section>
              )}
            </div>
          ) : (
            /* CHẾ ĐỘ CÔNG THỨC / NGỮ PHÁP / PHƯƠNG PHÁP: Bắt buộc Công thức & Lưu ý TRƯỚC → Dạng bài + Ví dụ giải chi tiết SAU */
            <div className="space-y-6">
              {/* PHẦN 1: Công thức / Quy tắc + Lưu ý lỗi sai + Các bước làm bài */}
              <section className={cn("border bg-card p-4 sm:p-6 rounded-2xl space-y-5 shadow-sm", theme.border)}>
                <div className="pb-2.5 border-b border-border/30 space-y-1">
                  <h2 className="font-semibold text-sm md:text-base text-foreground flex items-center gap-2">
                    <BookOpen size={18} className={theme.iconColor} />
                    {lessonModel.isEnglishGrammar
                      ? 'Phần 1: Quy tắc ngữ pháp & Lưu ý cần nhớ'
                      : 'Phần 1: Công thức cốt lõi & Lưu ý cần nhớ'}
                  </h2>
                  <p className="text-xs font-medium text-muted-foreground">
                    {lessonModel.isEnglishGrammar
                      ? 'Nắm vững cấu trúc và các ngoại lệ trước khi xem mẫu câu ở Phần 2.'
                      : 'Nắm chắc công thức và lỗi hay mất điểm trước khi xem ví dụ giải chi tiết ở Phần 2.'}
                  </p>
                </div>

                {lessonModel.formulaHighlights.length > 0 && (
                  <div className={cn("rounded-2xl border p-4 space-y-3", theme.bg, theme.border)}>
                    <h3 className={cn("text-xs md:text-sm font-bold flex items-center gap-2", theme.text)}>
                      <span>📌</span>
                      {lessonModel.isEnglishGrammar ? 'Cấu trúc trọng tâm cần ghi nhớ:' : 'Bảng công thức cần nhớ trước khi làm bài:'}
                    </h3>
                    <div className="space-y-2.5">
                      {lessonModel.formulaHighlights.map((item, idx) => (
                        <div
                          key={idx}
                          className="rounded-xl border border-border/40 bg-background/85 px-3.5 py-2.5 text-xs md:text-sm font-medium text-foreground leading-relaxed"
                        >
                          {item.label && (
                            <p className="text-[11px] font-semibold text-muted-foreground mb-1">
                              <LatexRenderer text={item.label} />
                            </p>
                          )}
                          <LatexRenderer text={item.formulaText} />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {lessonModel.primarySections.length > 0 && (
                  <div className="space-y-4 font-reading text-sm md:text-base text-foreground/90 leading-8">
                    {lessonModel.primarySections.map((section, idx) => (
                      <div key={idx} className="space-y-1.5">
                        {section.title && (
                          <h3 className="font-sans text-sm md:text-base font-semibold text-foreground">
                            <LatexRenderer text={section.title} />
                          </h3>
                        )}
                        <div className="prose dark:prose-invert max-w-none leading-relaxed">
                          <LatexRenderer text={section.body} />
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {lessonModel.deepDiveSections.length > 0 && (
                  <details className="group border-t border-border/30 pt-3">
                    <summary className="flex items-center justify-between gap-2 cursor-pointer list-none text-xs font-semibold text-muted-foreground hover:text-foreground select-none py-1">
                      <span>Xem thêm phần giải thích bổ sung ({lessonModel.deepDiveSections.length} ý)</span>
                      <ChevronDown size={15} className="transition-transform duration-200 group-open:rotate-180" />
                    </summary>
                    <div className="mt-3 space-y-4 font-reading text-sm md:text-base text-foreground/90 leading-8">
                      {lessonModel.deepDiveSections.map((section, idx) => (
                        <div key={idx} className="space-y-1.5">
                          {section.title && (
                            <h3 className="font-sans text-sm md:text-base font-semibold text-foreground">
                              <LatexRenderer text={section.title} />
                            </h3>
                          )}
                          <div className="prose dark:prose-invert max-w-none leading-relaxed">
                            <LatexRenderer text={section.body} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </details>
                )}

                {(lessonModel.mistakes.length > 0 || lessonModel.solvingSteps.length > 0) && (
                  <div className={cn(
                    "grid grid-cols-1 gap-4 pt-1",
                    lessonModel.mistakes.length > 0 && lessonModel.solvingSteps.length > 0 && "lg:grid-cols-2"
                  )}>
                    {lessonModel.mistakes.length > 0 && (
                      <div className="rounded-2xl border border-rose-500/20 bg-rose-500/5 p-4 space-y-2.5">
                        <h3 className="text-xs md:text-sm font-semibold text-rose-600 dark:text-rose-400 flex items-center gap-2">
                          <AlertTriangle size={15} className="text-rose-500 shrink-0" /> Lưu ý & Lỗi hay sai cần tránh:
                        </h3>
                        <ul className="space-y-2">
                          {lessonModel.mistakes.map((mistake, idx) => (
                            <li key={idx} className="text-xs md:text-sm font-medium text-rose-700 dark:text-rose-300 flex items-start gap-2 leading-relaxed">
                              <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-2 shrink-0" />
                              <LatexRenderer text={mistake} />
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {lessonModel.solvingSteps.length > 0 && (
                      <div className="rounded-2xl border border-border/50 bg-secondary/25 p-4 space-y-2.5">
                        <h3 className="text-xs md:text-sm font-semibold text-foreground flex items-center gap-2">
                          <Activity size={15} className={cn(theme.iconColor, "shrink-0")} /> Các bước làm bài ngắn gọn:
                        </h3>
                        <ol className="space-y-2">
                          {lessonModel.solvingSteps.map((step, idx) => (
                            <li key={idx} className="flex items-start gap-2.5 text-xs md:text-sm font-medium text-foreground/85 leading-relaxed">
                              <span className={cn("w-5 h-5 rounded-full flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5", theme.badge)}>
                                {idx + 1}
                              </span>
                              <div className="min-w-0 flex-1">
                                <LatexRenderer text={step} />
                              </div>
                            </li>
                          ))}
                        </ol>
                      </div>
                    )}
                  </div>
                )}
              </section>

              {/* PHẦN 2: Gộp Dạng bài thường gặp + Ví dụ đề thật & Lời giải chi tiết */}
              {(lessonModel.subTypeExamples.length > 0 || lessonModel.fallbackExample) && (
                <section className={cn("border bg-card p-4 sm:p-6 rounded-2xl space-y-4 shadow-sm", theme.border)}>
                  <div className="pb-2.5 border-b border-border/30 space-y-1">
                    <h2 className="font-semibold text-sm md:text-base text-foreground flex items-center gap-2">
                      <PlayCircle size={18} className={theme.iconColor} />
                      {lessonModel.isEnglishGrammar
                        ? 'Phần 2: Các dạng câu thường gặp & Ví dụ giải thích'
                        : 'Phần 2: Các dạng thường gặp & Ví dụ giải chi tiết'}
                    </h2>
                    <p className="text-xs font-medium text-muted-foreground">
                      Mỗi dạng bài đi kèm phương pháp nhận diện nhanh và một đề minh họa có lời giải từng bước.
                    </p>
                  </div>

                  {lessonModel.subTypeExamples.length > 0 && (
                    <div className="space-y-3.5">
                      {lessonModel.subTypeExamples.map((item, idx) => (
                        <details
                          key={item.subType.id || idx}
                          open={idx === 0}
                          className="group rounded-2xl border border-border/50 bg-secondary/20 dark:bg-slate-900/20 overflow-hidden"
                        >
                          <summary className="flex items-start justify-between gap-3 p-4 cursor-pointer list-none select-none hover:bg-secondary/35 transition-colors">
                            <div className="flex items-start gap-3 min-w-0">
                              <div className={cn("w-6 h-6 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 shadow-xs", theme.badge)}>
                                {idx + 1}
                              </div>
                              <div className="min-w-0 space-y-0.5">
                                <div className="text-sm font-bold text-foreground leading-snug">
                                  <LatexRenderer text={item.subType.name} />
                                </div>
                                {item.hasRealSample && (
                                  <span className="inline-block text-[10px] font-bold text-muted-foreground">
                                    Kèm đề minh họa & lời giải từng bước
                                  </span>
                                )}
                              </div>
                            </div>
                            <ChevronDown size={16} className="shrink-0 mt-1 text-muted-foreground transition-transform duration-200 group-open:rotate-180" />
                          </summary>

                          <div className="px-4 pb-4 pt-3 space-y-3 border-t border-border/30">
                            {item.subType.recognitionSigns && item.subType.recognitionSigns.length > 0 && (
                              <div className="text-xs text-muted-foreground bg-background/60 px-3 py-2 rounded-xl border border-border/30 leading-relaxed">
                                <span className="font-semibold text-foreground">🔎 Nhận diện nhanh: </span>
                                {item.subType.recognitionSigns.map((sign, sIdx) => (
                                  <React.Fragment key={sIdx}>
                                    {sIdx > 0 && ' • '}
                                    <LatexRenderer text={sign} />
                                  </React.Fragment>
                                ))}
                              </div>
                            )}

                            {item.subType.note && (
                              <div className="text-xs md:text-sm text-foreground/85 leading-relaxed bg-background/70 p-3 rounded-xl border border-border/30">
                                <span className="font-semibold text-foreground">💡 Cách làm nhanh: </span>
                                <LatexRenderer text={item.subType.note} />
                              </div>
                            )}

                            {item.sampleQuestion ? (
                              <WorkedExampleBlock
                                question={item.sampleQuestion}
                                solution={item.sampleSolution}
                                theme={theme}
                                defaultOpen={idx === 0}
                                label="Ví dụ minh họa cho dạng này"
                              />
                            ) : (
                              <div className="p-3.5 bg-card border border-border/40 rounded-xl text-xs md:text-sm font-medium text-foreground leading-relaxed">
                                <span className="text-amber-600 dark:text-amber-400 font-semibold block mb-1 text-xs">
                                  🔬 Tình huống / Ví dụ tóm tắt:
                                </span>
                                <LatexRenderer text={item.subType.example} />
                              </div>
                            )}
                          </div>
                        </details>
                      ))}
                    </div>
                  )}

                  {lessonModel.fallbackExample &&
                    (lessonModel.subTypeExamples.length === 0 ||
                      lessonModel.subTypeExamples.every(s => !s.hasRealSample)) && (
                    <WorkedExampleBlock
                      question={lessonModel.fallbackExample.question}
                      solution={lessonModel.fallbackExample.solution}
                      theme={theme}
                      defaultOpen={true}
                      label="Ví dụ đề minh họa & Lời giải từng bước"
                    />
                  )}
                </section>
              )}

              {detail.theoryCheckpoints && detail.theoryCheckpoints.length > 0 && (
                <section className={cn("border bg-card p-4 sm:p-6 rounded-2xl shadow-sm", theme.border)}>
                  {renderCheckpointsSection()}
                </section>
              )}
            </div>
          )}
        </div>

        {/* Cột phải (30%): Sidebar thông tin + Mastery + CTA Luyện tập (Sticky & Cuộn độc lập khi quá dài) */}
        <div className="md:col-span-1 space-y-6 md:sticky md:top-24 md:max-h-[calc(100vh-120px)] md:overflow-y-auto pr-1.5 scrollbar-thin">

          {/* Card Luyện tập & Mastery */}
          <div className={cn("border overflow-hidden bg-card shadow-sm rounded-xl", theme.border)}>
            <div className={cn("p-4 border-b border-border/10", theme.bg)}>
              <h4 className="font-semibold text-xs md:text-sm text-foreground flex items-center gap-1.5">
                🎯 Tiến độ học tập
              </h4>
            </div>
            <div className="p-4 sm:p-5 space-y-4">
              {/* Mastery Progress Bar & Stars */}
              <div className="space-y-3.5">
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className="text-muted-foreground">Mức thành thạo:</span>
                  <span className={theme.text}>{masteryScore}/100</span>
                </div>

                {/* Thanh Progress */}
                <div className="w-full h-3 bg-secondary rounded-full overflow-hidden border border-border/40 p-0.5">
                  <div
                    className={cn("h-full transition-all duration-500 rounded-full", theme.dot)}
                    style={{ width: `${masteryScore}%` }}
                  />
                </div>

                {/* Stars Display */}
                <div className="flex justify-between items-center pt-1.5 border-t border-border/20">
                  <span className="text-xs text-muted-foreground font-semibold">Đánh giá:</span>
                  <div className="flex gap-1.5">
                    {[1, 2, 3].map((starNum) => (
                      <span
                        key={starNum}
                        className={cn(
                          "text-base transition-all duration-300",
                          starNum <= starsCount ? "scale-110" : "opacity-30 grayscale"
                        )}
                      >
                        ⭐
                      </span>
                    ))}
                  </div>
                </div>

                <p className="text-[10px] md:text-xs text-muted-foreground leading-relaxed italic text-center pt-2 font-semibold">
                  {starsCount === 3
                    ? "✨ Đã đạt cấp độ Thành Thạo hoàn hảo!"
                    : starsCount === 2
                      ? "💪 Đã có 2 sao, luyện thêm chút để đạt đỉnh cao!"
                      : starsCount === 1
                        ? "📚 Đang tiến bộ tốt, hãy tiếp tục luyện tập nhé!"
                        : "🌱 Bắt đầu luyện tập để nhận những ngôi sao đầu tiên!"}
                </p>
              </div>

              {/* Nút Bắt đầu Luyện tập chính */}
              {requiresLoginForPractice ? (
                <Button
                  onClick={async () => {
                    try {
                      await authService.signInWithGoogle();
                    } catch (err: any) {
                      alert(err.message || 'Lỗi đăng nhập bằng Google.');
                    }
                  }}
                  className="w-full font-bold text-xs py-3.5 flex items-center justify-center gap-1.5 active:scale-[0.98] shadow-md bg-amber-500 hover:bg-amber-600 border border-amber-600 text-white rounded-xl cursor-pointer"
                >
                  <LockKeyhole size={16} /> Đăng nhập để luyện tập
                </Button>
              ) : isTypeLockedByPremium ? (
                <Button
                  onClick={() => navigate('/premium')}
                  className="w-full font-bold text-xs py-3.5 flex items-center justify-center gap-1.5 active:scale-[0.98] shadow-md bg-brand-action hover:bg-brand-action/90 text-white rounded-xl cursor-pointer"
                >
                  <Crown size={16} /> Mở khóa Luyện tập (Gói Premium)
                </Button>
              ) : (
                <Button
                  onClick={() => navigate(buildCoursePath(effectiveGrade, routeSubject, 'practice', detail.id))}
                  className={cn(
                    "w-full font-bold text-xs py-3.5 flex items-center justify-center gap-1.5 active:scale-[0.98] shadow-md transition-all hover:shadow-lg rounded-xl cursor-pointer",
                    theme.solid
                  )}
                >
                  <PlayCircle size={16} /> Bắt đầu Luyện tập ngay
                </Button>
              )}

              {requiresLoginForPractice && (
                <div className="flex gap-2 rounded-xl border border-amber-500/10 bg-amber-500/5 p-3 text-[10px] leading-relaxed text-amber-700 dark:text-amber-400 font-semibold">
                  <AlertTriangle size={14} className="shrink-0 mt-0.5" />
                  <span>Yêu cầu đăng nhập trước khi nộp bài thi/luyện tập môn học.</span>
                </div>
              )}
            </div>
          </div>
          {/* Card Thông tin chung */}
          <div className="border border-border/80 bg-card p-4 rounded-xl shadow-sm space-y-3 text-xs font-semibold text-muted-foreground">
            <div className="flex justify-between items-center border-b border-border/30 pb-2">
              <span>⏱️ Thời gian ôn luyện:</span>
              <span className="text-foreground font-bold">~15-20 phút</span>
            </div>
            <div className="flex justify-between items-center">
              <span>🎒 Khối lớp học tập:</span>
              <span className="text-foreground font-bold">Lớp {effectiveGrade === 'grade9' ? '9' : effectiveGrade === 'grade10' ? '10' : '11'}</span>
            </div>
          </div>

        </div>
      </div>

      {/* Floating Bottom Action Bar trên Mobile (Chỉ xuất hiện khi cuộn qua Banner tiêu đề) */}
      <div className={cn(
        "md:hidden fixed bottom-0 left-0 right-0 p-4 bg-background/95 backdrop-blur-md border-t border-border z-40 shadow-lg flex items-center justify-between gap-3 transition-all duration-300 transform",
        showFloatingBar ? "translate-y-0 opacity-100" : "translate-y-full opacity-0 pointer-events-none"
      )}>
        <div className="flex flex-col truncate max-w-[60%]">
          <span className="text-[9px] text-muted-foreground font-bold uppercase tracking-wider">Đang xem bài học</span>
          <span className="text-xs font-bold text-foreground truncate">{detail.name}</span>
        </div>

        {requiresLoginForPractice ? (
          <Button
            onClick={async () => {
              try {
                await authService.signInWithGoogle();
              } catch (err: any) {
                alert(err.message || 'Lỗi đăng nhập bằng Google.');
              }
            }}
            className="font-bold text-xs py-2.5 px-4 shrink-0 shadow-md bg-amber-500 hover:bg-amber-600 text-white"
          >
            Đăng nhập
          </Button>
        ) : isTypeLockedByPremium ? (
          <Button
            onClick={() => navigate('/premium')}
            className="font-bold text-xs py-2.5 px-4 shrink-0 shadow-md bg-brand-action hover:bg-brand-action/90 text-white"
          >
            <Crown size={14} /> Mở khóa Premium
          </Button>
        ) : (
          <Button
            onClick={() => navigate(buildCoursePath(effectiveGrade, routeSubject, 'practice', detail.id))}
            className={cn(
              "font-bold text-xs py-2.5 px-4 shrink-0 shadow-md text-white active:scale-95 transition-transform",
              theme.solid
            )}
          >
            Luyện tập ngay
          </Button>
        )}
      </div>

      {textbookData && (
        <TextbookDrawer
          isOpen={isTextbookOpen}
          onClose={() => setIsTextbookOpen(false)}
          pages={textbookData.pages}
          bookName={textbookData.bookName}
        />
      )}

    </div>
  );
};

export default QuestionTypeDetail;
