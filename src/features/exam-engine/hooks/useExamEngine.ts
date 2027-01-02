import { useEffect, useState, useCallback, useRef, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { useAppStore } from '@/services/store';
import { storageService } from '@/services/storage';
import { progressService } from '@/services/progressService';
import { proofImageService } from '@/services/proofImageService';
import { examDataService } from '@/services/examDataService';
import { logCustomEvent } from '@/services/firebase';
import { aiService } from '@/services/aiService';
import { getQuestionTypes, getMockExams, getAssessmentBlueprints, getTopics, getQuestions, getPracticeQuestions, getSolutions, isSubjectDataLoaded } from '@/data';
import { AiEvaluation, Question, ExamResult, ProofImage, StructuredAnswer, UserAttempt, ActiveExamSession, ExamSummaryMap } from '@/types';
import { formatAnswerForDisplay, isOpenEndedConstructedQuestion, scoreAnswer } from '@/utils/answerValidator';
import { LocalProofImage, revokeLocalProofImages } from '@/utils/proofImages';
import { recalculateExamResultTotals } from '../utils/examAnalysis';
import { buildExamSections, buildQuestionPointMap } from '../utils/examMatrix';
import { formatExamSummaryTitle } from '../utils/examFormatters';
import { useExamTimer } from './useExamTimer';

const MAX_AUTO_AI_ESSAYS_PER_SUBMIT = 3;

const fetchRemoteImageBase64 = async (
  url: string
): Promise<{ data: string; mimeType: string } | undefined> => {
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
};

export const useExamEngine = () => {
  const { selectedSubject, selectedGrade, user, isPremium, progressVersion, isLoadingData } = useAppStore();
  const [searchParams] = useSearchParams();
  void isLoadingData;

  const [examDataVersion, setExamDataVersion] = useState(0);
  useEffect(() => examDataService.subscribe(() => setExamDataVersion(v => v + 1)), []);

  const isCourseLoaded = isSubjectDataLoaded(selectedGrade, selectedSubject);
  const subjectQuestionTypes = getQuestionTypes(selectedGrade, selectedSubject);
  const subjectTopics = getTopics(selectedGrade, selectedSubject);
  const mockExamsList = useMemo(() => {
    void examDataVersion;
    return isCourseLoaded ? getMockExams(selectedGrade, selectedSubject) : [];
  }, [selectedGrade, selectedSubject, isCourseLoaded, examDataVersion]);
  const subjectAssessmentBlueprints = useMemo(() => {
    void examDataVersion;
    return isCourseLoaded ? getAssessmentBlueprints(selectedGrade, selectedSubject) : [];
  }, [selectedGrade, selectedSubject, isCourseLoaded, examDataVersion]);
  const allSubjectQuestions = useMemo(() => {
    void examDataVersion;
    return isCourseLoaded ? getQuestions(selectedGrade, selectedSubject) : [];
  }, [selectedGrade, selectedSubject, isCourseLoaded, examDataVersion]);
  const allPracticeQuestions = useMemo(
    () => (isCourseLoaded ? getPracticeQuestions(selectedGrade, selectedSubject) : []),
    [selectedGrade, selectedSubject, isCourseLoaded]
  );
  const userAttempts = useMemo(() => {
    void progressVersion;
    return storageService.getAttempts(user?.uid || 'guest');
  }, [user?.uid, progressVersion]);
  const readLessonsSet = useMemo(() => {
    void progressVersion;
    return new Set(storageService.getReadLessons(user?.uid || 'guest'));
  }, [user?.uid, progressVersion]);

  const subjectLabels: Record<string, string> = {
    math: 'Toán học',
    english: 'Tiếng Anh',
    chemistry: 'Hóa học',
    physics: 'Vật lí',
    biology: 'Sinh học'
  };
  const subjectLabel = subjectLabels[selectedSubject] ?? 'Môn học';

  // Đo lường phiên học thi thử
  useEffect(() => {
    const start = Date.now();
    return () => {
      const durationSeconds = Math.round((Date.now() - start) / 1000);
      const durationMinutes = Math.round((durationSeconds / 60) * 100) / 100;
      if (durationSeconds > 2) {
        logCustomEvent('study_session_end', {
          subject: subjectLabel,
          duration_minutes: durationMinutes,
          duration_seconds: durationSeconds,
          mode: 'exam'
        });
      }
    };
  }, [selectedSubject, subjectLabel]);

  // State cốt lõi của phòng thi
  const [examState, setExamState] = useState<'intro' | 'testing' | 'result'>('intro');
  const [examQuestions, setExamQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [finalAnswers, setFinalAnswers] = useState<Record<string, StructuredAnswer>>({});
  const [proofImagesByQuestion, setProofImagesByQuestion] = useState<Record<string, LocalProofImage[]>>({});
  const proofImagesByQuestionRef = useRef<Record<string, LocalProofImage[]>>({});
  useEffect(() => {
    proofImagesByQuestionRef.current = proofImagesByQuestion;
  }, [proofImagesByQuestion]);
  useEffect(() => {
    return () => {
      Object.values(proofImagesByQuestionRef.current).forEach(imgs => revokeLocalProofImages(imgs));
    };
  }, []);

  const clearAllProofImages = useCallback(() => {
    setProofImagesByQuestion(prev => {
      Object.values(prev).forEach(imgs => revokeLocalProofImages(imgs));
      return {};
    });
  }, []);

  const handleAddProofImages = useCallback((questionId: string, files: FileList | File[]) => {
    const fileArray = Array.from(files).filter(f => f.type.startsWith('image/'));
    if (fileArray.length === 0) return;
    setProofImagesByQuestion(prev => {
      const existing = prev[questionId] ?? [];
      const remainingSlots = Math.max(0, 3 - existing.length);
      const picked = fileArray.slice(0, remainingSlots).map((file, idx) => ({
        id: `exam-img-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 7)}`,
        file,
        previewUrl: URL.createObjectURL(file)
      }));
      if (picked.length === 0) return prev;
      return {
        ...prev,
        [questionId]: [...existing, ...picked]
      };
    });
  }, []);

  const handleRemoveProofImage = useCallback((questionId: string, imageId: string) => {
    setProofImagesByQuestion(prev => {
      const existing = prev[questionId] ?? [];
      const removed = existing.filter(img => img.id === imageId);
      revokeLocalProofImages(removed);
      const nextList = existing.filter(img => img.id !== imageId);
      if (nextList.length === 0) {
        const rest = { ...prev };
        delete rest[questionId];
        return rest;
      }
      return { ...prev, [questionId]: nextList };
    });
  }, []);
  const [selectedExamId, setSelectedExamId] = useState<string>('');
  const [activeSessions, setActiveSessions] = useState<ActiveExamSession[]>([]);
  const [examSummaryMap, setExamSummaryMap] = useState<ExamSummaryMap>({});
  const [isLoadingReview, setIsLoadingReview] = useState<boolean>(false);
  const [isLoadingExamPackage, setIsLoadingExamPackage] = useState<boolean>(false);
  const [examLoadError, setExamLoadError] = useState<string | null>(null);
  const [examResult, setExamResult] = useState<ExamResult | null>(null);
  const examResultRef = useRef<ExamResult | null>(null);
  useEffect(() => {
    examResultRef.current = examResult;
  }, [examResult]);
  const [isSubmittingExam, setIsSubmittingExam] = useState(false);
  const [examSubmitError, setExamSubmitError] = useState<string | null>(null);

  // Cuộn về đỉnh khi bắt đầu bài thi
  useEffect(() => {
    if (examState === 'testing') {
      window.scrollTo(0, 0);
      const mainEl = document.querySelector('main');
      if (mainEl) mainEl.scrollTop = 0;
    }
  }, [examState]);

  // Hook quản lý đồng hồ đếm ngược phòng thi
  const handleSubmitExamRef = useRef<() => Promise<void>>(async () => {});
  const { timeLeft, setTimeLeft, timeSpent, setTimeSpent } = useExamTimer({
    examState,
    onTimeUp: () => {
      void handleSubmitExamRef.current();
    }
  });

  const lastSyncedActiveUserRef = useRef<string | null>(null);
  const lastSyncedSummaryUserRef = useRef<string | null>(null);

  // Đồng bộ bài thi dở dang (1 Read duy nhất từ Firestore)
  useEffect(() => {
    const currentUserId = user?.uid || 'guest';
    const localSavedList = storageService.getActiveExamSessions(currentUserId);
    const subjectSessions = localSavedList.filter(s => s.subjectId === selectedSubject && s.grade === selectedGrade);
    setActiveSessions(subjectSessions);

    if (user && user.uid !== 'guest' && examState === 'intro') {
      if (lastSyncedActiveUserRef.current === user.uid) return;
      lastSyncedActiveUserRef.current = user.uid;

      let isMounted = true;
      progressService.getActiveExamSessionsFromFirestore(user.uid).then(remoteSessionsMap => {
        if (!isMounted) return;
        let hasChanges = false;
        Object.values(remoteSessionsMap).forEach(remoteSession => {
          if (remoteSession && remoteSession.sourceExamId) {
            const local = storageService.getActiveExamSession(user.uid, remoteSession.sourceExamId);
            if (!local || new Date(remoteSession.lastSavedAt).getTime() > new Date(local.lastSavedAt).getTime()) {
              storageService.saveActiveExamSession(user.uid, remoteSession);
              hasChanges = true;
            }
          }
        });
        if (hasChanges) {
          const updatedList = storageService.getActiveExamSessions(user.uid);
          const updatedSubjectSessions = updatedList.filter(s => s.subjectId === selectedSubject && s.grade === selectedGrade);
          setActiveSessions(updatedSubjectSessions);
        }
      }).catch(err => console.error('Lỗi khi đồng bộ active exam từ Firestore:', err));

      return () => {
        isMounted = false;
      };
    }
  }, [user, selectedSubject, selectedGrade, examState]);

  // Tải bản tóm tắt thi thử (1 Read duy nhất từ Firestore hoặc LocalStorage)
  useEffect(() => {
    const currentUserId = user?.uid || 'guest';
    const localSummary = storageService.getExamSummaryMap(currentUserId);
    setExamSummaryMap(localSummary);

    if (user && user.uid !== 'guest' && examState === 'intro') {
      if (lastSyncedSummaryUserRef.current === user.uid) return;
      lastSyncedSummaryUserRef.current = user.uid;

      let isMounted = true;
      progressService.getExamSummary(user.uid).then(remoteSummary => {
        if (!isMounted) return;
        setExamSummaryMap(remoteSummary);
      }).catch(err => console.error('Lỗi khi tải tóm tắt thi thử từ Firestore:', err));

      return () => {
        isMounted = false;
      };
    }
  }, [user, examState]);

  useEffect(() => {
    setExamLoadError(null);
    const exams = getMockExams(selectedGrade, selectedSubject);
    if (exams.length > 0) {
      const requestedExamId = searchParams.get('examId');
      const matched = requestedExamId ? exams.find(exam => exam.id === requestedExamId) : undefined;
      if (matched) {
        setSelectedExamId(matched.id);
      } else {
        setSelectedExamId(prev => (prev && exams.some(exam => exam.id === prev) ? prev : exams[0].id));
      }
    } else {
      setSelectedExamId('');
    }
  }, [selectedSubject, selectedGrade, searchParams, examDataVersion]);

  const currentExam = useMemo(() => {
    return mockExamsList.find(exam => exam.id === selectedExamId) || mockExamsList[0];
  }, [mockExamsList, selectedExamId]);

  const currentBlueprint = currentExam?.blueprintId
    ? subjectAssessmentBlueprints.find(blueprint => blueprint.id === currentExam.blueprintId)
    : undefined;

  const examSections = useMemo(
    () => buildExamSections(examQuestions, currentBlueprint),
    [examQuestions, currentBlueprint]
  );

  const questionPointsById = useMemo(
    () => buildQuestionPointMap(examSections),
    [examSections]
  );

  const durationMinutes = currentExam
    ? currentExam.duration
    : (selectedSubject === 'chemistry' ? 45 : selectedSubject === 'math' ? 120 : 60);

  // Thuật toán nộp bài và chấm điểm
  const handleSubmitExam = useCallback(async () => {
    if (isSubmittingExam) return;

    setIsSubmittingExam(true);
    setExamSubmitError(null);

    const maxPoints = Math.round(examQuestions.reduce(
      (sum, question) => sum + (questionPointsById.get(question.id) ?? question.points ?? 1),
      0
    ) * 1000) / 1000;
    const attemptResults: ExamResult['attempts'] = {};
    const currentUserId = user?.uid || 'guest';
    const completedAt = new Date().toISOString();
    const examId = `exam-${selectedSubject}-${Date.now()}`;
    const examAttempts: UserAttempt[] = [];

    try {
      for (const q of examQuestions) {
        const answerInput = q.answerSchema ? (finalAnswers[q.id] ?? {}) : answers[q.id] || '';
        const userAns = formatAnswerForDisplay(q, answerInput);
        const questionPoints = questionPointsById.get(q.id) ?? q.points ?? 1;
        const attemptId = `attempt-${examId}-${q.id}`;
        const localImgs = proofImagesByQuestion[q.id] ?? [];
        let uploadedProofImages: ProofImage[] = [];

        if (user && user.uid !== 'guest' && localImgs.length > 0) {
          uploadedProofImages = await proofImageService.uploadProofImages(
            user.uid,
            attemptId,
            localImgs.map(img => ({ id: img.id, file: img.file }))
          );
        }

        if (isOpenEndedConstructedQuestion(q)) {
          attemptResults[q.id] = {
            userAnswer: userAns,
            ...(q.answerSchema ? { finalAnswer: finalAnswers[q.id] ?? {} } : {}),
            ...(uploadedProofImages.length > 0 ? { proofImages: uploadedProofImages } : {}),
            isCorrect: false,
            gradingStatus: 'pending',
            earnedPoints: 0,
            maxPoints: questionPoints
          };
          continue;
        }

        const answerScore = scoreAnswer(q, answerInput, questionPoints);
        const isCorrect = answerScore.isCorrect;
        const awardedPoints = answerScore.earnedPoints;

        attemptResults[q.id] = {
          userAnswer: userAns,
          ...(q.answerSchema ? { finalAnswer: finalAnswers[q.id] ?? {} } : {}),
          ...(uploadedProofImages.length > 0 ? { proofImages: uploadedProofImages } : {}),
          isCorrect,
          gradingStatus: 'graded',
          gradingMode: 'auto',
          earnedPoints: awardedPoints,
          maxPoints: questionPoints,
          ...(answerScore.partResults ? { partResults: answerScore.partResults } : {})
        };

        const attemptData: UserAttempt = {
          id: attemptId,
          userId: currentUserId,
          questionId: q.id,
          questionTypeId: q.questionTypeId,
          userAnswer: userAns,
          ...(q.answerSchema ? { finalAnswer: finalAnswers[q.id] ?? {} } : {}),
          ...(uploadedProofImages.length > 0 ? { proofImages: uploadedProofImages } : {}),
          gradingMode: 'auto',
          isCorrect,
          timeSpent: Math.round(timeSpent / Math.max(1, examQuestions.length)),
          createdAt: completedAt
        };

        examAttempts.push(attemptData);
        storageService.saveAttempt(currentUserId, attemptData);

        logCustomEvent('exam_question_graded', {
          subjectId: selectedSubject,
          examId,
          questionTypeId: q.questionTypeId,
          questionId: q.id,
          isCorrect
        });
      }

      const result = recalculateExamResultTotals({
        examId,
        sourceExamId: currentExam?.id,
        subjectId: selectedSubject,
        grade: selectedGrade,
        ...(currentExam ? { examTitle: formatExamSummaryTitle(currentExam) } : {}),
        score: 0,
        earnedPoints: 0,
        maxPoints,
        gradedMaxPoints: 0,
        pendingPoints: 0,
        gradedCount: 0,
        correctCount: 0,
        totalCount: examQuestions.length,
        timeSpent,
        completedAt,
        attempts: attemptResults
      });

      const score = result.score;
      setExamResult(result);
      examResultRef.current = result;
      setExamState('result');
      storageService.saveExamResult(currentUserId, result);

      if (currentExam) {
        const examKey = currentExam.id;
        setExamSummaryMap(prev => {
          const existing = prev[examKey];
          const attemptsCount = (existing?.attemptsCount ?? 0) + 1;
          const bestScore = existing ? Math.max(existing.bestScore, score) : score;
          return {
            ...prev,
            [examKey]: {
              bestScore,
              lastScore: score,
              attemptsCount,
              lastCompletedAt: completedAt,
              lastExamId: examId,
              lastTimeSpent: timeSpent
            }
          };
        });
        storageService.clearActiveExamSession(currentUserId, currentExam.id);
        setActiveSessions(prev => prev.filter(s => s.sourceExamId !== currentExam.id));
        if (user && user.uid !== 'guest') {
          void progressService.deleteActiveExamSessionFromFirestore(user.uid, currentExam.id);
        }
      }

      let saveSubmissionPromise: Promise<void> = Promise.resolve();
      if (user) {
        const examQuestionIds = new Set(examQuestions.map(q => q.id));
        const examMistakes = storageService
          .getMistakes(user.uid)
          .filter(mistake => examQuestionIds.has(mistake.questionId));

        saveSubmissionPromise = progressService.saveExamSubmission(user.uid, result, examAttempts, examMistakes);
      }

      if (score >= 8.0 && (result.pendingPoints ?? 0) === 0) {
        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.6 }
        });
      }

      // AI tự chấm ngầm (bất đồng bộ) CHỈ cho các câu tự luận có nhập chữ hoặc ảnh,
      // giới hạn tối đa 3 câu/bài, chạy tuần tự để dừng ngay nếu hết quota AI.
      if (user && user.uid !== 'guest') {
        const pendingWithEvidence = examQuestions
          .filter((q) => {
            const att = result.attempts[q.id];
            if (!att || att.gradingStatus !== 'pending') return false;
            return Boolean(att.userAnswer?.trim() || (att.proofImages && att.proofImages.length > 0));
          })
          .slice(0, MAX_AUTO_AI_ESSAYS_PER_SUBMIT);

        if (pendingWithEvidence.length > 0) {
          const submitUid = user.uid;
          const submitGrade = selectedGrade;
          const submitSubject = selectedSubject;
          const submitExamId = result.examId;
          const cachedSolutions = getSolutions(submitGrade, submitSubject);

          void (async () => {
            const gradedPatches: Record<string, ExamResult['attempts'][string]> = {};
            for (const q of pendingWithEvidence) {
              const latestAttempt = examResultRef.current?.attempts[q.id];
              if (examResultRef.current?.examId !== submitExamId) return;
              // Học sinh đã tự chấm tay hoặc bấm AI trước đó thì bỏ qua
              if (!latestAttempt || latestAttempt.gradingStatus !== 'pending') continue;

              try {
                const solution =
                  examDataService.getCachedSolutionByQuestionId(submitGrade, submitSubject, q.id) ||
                  cachedSolutions.find((s) => s.questionId === q.id);
                const proofUrl = latestAttempt.proofImages?.[0]?.downloadUrl;
                const imagePayload = proofUrl ? await fetchRemoteImageBase64(proofUrl) : undefined;
                const maxPts = latestAttempt.maxPoints ?? q.points ?? 1;

                const evaluation = await aiService.gradeProofAttempt(
                  q,
                  solution,
                  latestAttempt.userAnswer || '',
                  imagePayload,
                  { maxPoints: maxPts }
                );

                // Re-check sau khi await để không ghi đè nếu học sinh vừa tự chấm
                const afterAttempt = examResultRef.current?.attempts[q.id];
                if (examResultRef.current?.examId !== submitExamId) return;
                if (!afterAttempt || afterAttempt.gradingStatus !== 'pending') continue;

                gradedPatches[q.id] = {
                  ...afterAttempt,
                  earnedPoints: Math.min(maxPts, Math.max(0, Math.round(evaluation.score * 1000) / 1000)),
                  isCorrect: evaluation.isCorrect,
                  gradingStatus: 'graded',
                  gradingMode: 'ai',
                  aiEvaluation: evaluation
                };
              } catch {
                // Hết quota AI hoặc lỗi mạng: dừng ngay để tránh spam token, giữ CHỜ CHẤM an toàn
                break;
              }
            }

            if (Object.keys(gradedPatches).length === 0) return;
            // Đảm bảo bản nộp gốc đã ghi xong trước khi cập nhật kết quả AI
            await saveSubmissionPromise;
            const currentRes = examResultRef.current;
            if (!currentRes || currentRes.examId !== submitExamId) return;

            const mergedAttempts = { ...currentRes.attempts };
            let appliedCount = 0;
            for (const [qId, patched] of Object.entries(gradedPatches)) {
              if (mergedAttempts[qId]?.gradingStatus === 'pending') {
                mergedAttempts[qId] = patched;
                appliedCount += 1;
              }
            }
            if (appliedCount === 0) return;

            const finalResult = recalculateExamResultTotals({
              ...currentRes,
              attempts: mergedAttempts
            });
            setExamResult(finalResult);
            examResultRef.current = finalResult;
            // Chỉ ghi đúng 1 Write cho toàn bộ các câu AI vừa chấm xong
            await progressService.updateExamResultEvaluation(submitUid, finalResult);
            setExamSummaryMap(storageService.getExamSummaryMap(submitUid));
          })();
        }
      }
    } catch (error) {
      console.error('Lỗi khi nộp bài thi:', error);
      setExamSubmitError(error instanceof Error ? error.message : 'Không thể nộp bài lúc này. Vui lòng thử lại.');
    } finally {
      setIsSubmittingExam(false);
    }
  }, [examQuestions, answers, finalAnswers, proofImagesByQuestion, selectedSubject, selectedGrade, timeSpent, user, isSubmittingExam, currentExam, questionPointsById]);

  useEffect(() => {
    handleSubmitExamRef.current = handleSubmitExam;
  }, [handleSubmitExam]);

  // Tự động lưu nháp tiến trình bài thi và thời gian còn lại
  useEffect(() => {
    if (examState !== 'testing' || !currentExam || examQuestions.length === 0) return;
    const currentUserId = user?.uid || 'guest';
    const session: ActiveExamSession = {
      examId: `exam-${selectedSubject}-${Date.now()}`,
      sourceExamId: currentExam.id,
      examTitle: formatExamSummaryTitle(currentExam),
      subjectId: selectedSubject,
      grade: selectedGrade,
      questionIds: examQuestions.map(q => q.id),
      answers,
      finalAnswers,
      timeLeft,
      timeSpent,
      lastSavedAt: new Date().toISOString()
    };
    storageService.saveActiveExamSession(currentUserId, session);
  }, [examState, currentExam, examQuestions, answers, finalAnswers, timeLeft, timeSpent, user, selectedSubject, selectedGrade]);

  const handleStartExam = async () => {
    if (isLoadingExamPackage) return;
    const currentUserId = user?.uid || 'guest';
    setIsLoadingExamPackage(true);
    setExamLoadError(null);
    try {
      let nextQuestions: Question[] = [];
      let nextDuration = durationMinutes;

      if (currentExam) {
        const bundledQuestions = getQuestions(selectedGrade, selectedSubject);
        const bundledMap = new Map(bundledQuestions.map(q => [q.id, q]));
        const hasMissingQuestions = currentExam.questionIds.some(id => !bundledMap.has(id));

        if (currentExam.dataSource === 'r2' || hasMissingQuestions) {
          const pkg = await examDataService.loadExamPackage(selectedGrade, selectedSubject, currentExam);
          const pkgMap = new Map(pkg.questions.map(q => [q.id, q]));
          nextQuestions = currentExam.questionIds
            .map(id => pkgMap.get(id) ?? bundledMap.get(id))
            .filter((q): q is Question => q !== undefined);
        } else {
          nextQuestions = currentExam.questionIds
            .map(id => bundledMap.get(id))
            .filter((q): q is Question => q !== undefined);
        }

        if (nextQuestions.length === 0) {
          throw new Error('Đề thi chưa có danh sách câu hỏi hợp lệ.');
        }

        storageService.clearActiveExamSession(currentUserId, currentExam.id);
        setActiveSessions(prev => prev.filter(s => s.sourceExamId !== currentExam.id));
        if (user && user.uid !== 'guest') {
          void progressService.deleteActiveExamSessionFromFirestore(user.uid, currentExam.id);
        }
        nextDuration = currentExam.duration;
      }

      setExamQuestions(nextQuestions);
      setTimeLeft(nextDuration * 60);
      setAnswers({});
      setFinalAnswers({});
      clearAllProofImages();
      setIsSubmittingExam(false);
      setExamSubmitError(null);
      setTimeSpent(0);
      setExamState('testing');
    } catch (err) {
      setExamLoadError(err instanceof Error ? err.message : 'Không thể tải dữ liệu đề thi. Vui lòng thử lại.');
    } finally {
      setIsLoadingExamPackage(false);
    }
  };

  const handleResumeExam = async (sessionToResume?: ActiveExamSession) => {
    if (isLoadingExamPackage) return;
    const targetSession = sessionToResume || activeSessions.find(s => s.sourceExamId === selectedExamId);
    if (!targetSession) return;

    setIsLoadingExamPackage(true);
    setExamLoadError(null);
    try {
      await examDataService.ensurePackagesForQuestionIds(
        targetSession.grade,
        targetSession.subjectId,
        targetSession.questionIds
      );
      const allQuestions = getQuestions(targetSession.grade, targetSession.subjectId);
      const questionMap = new Map(allQuestions.map(q => [q.id, q]));
      const questionsForExam = targetSession.questionIds
        .map(id => questionMap.get(id))
        .filter((q): q is Question => q !== undefined);

      if (questionsForExam.length === 0) {
        throw new Error('Không tìm thấy dữ liệu câu hỏi của bài thi đang làm dở.');
      }

      setSelectedExamId(targetSession.sourceExamId);
      setExamQuestions(questionsForExam);
      setAnswers(targetSession.answers || {});
      setFinalAnswers(targetSession.finalAnswers || {});
      setTimeLeft(targetSession.timeLeft);
      setTimeSpent(targetSession.timeSpent);
      setIsSubmittingExam(false);
      setExamSubmitError(null);
      setExamState('testing');
    } catch (err) {
      setExamLoadError(err instanceof Error ? err.message : 'Không thể khôi phục đề thi. Vui lòng thử lại.');
    } finally {
      setIsLoadingExamPackage(false);
    }
  };

  const handleDiscardActiveSession = (sourceExamId?: string) => {
    const targetExamId = sourceExamId || selectedExamId;
    if (!targetExamId) return;
    const currentUserId = user?.uid || 'guest';
    storageService.clearActiveExamSession(currentUserId, targetExamId);
    setActiveSessions(prev => prev.filter(s => s.sourceExamId !== targetExamId));
    if (user && user.uid !== 'guest') {
      void progressService.deleteActiveExamSessionFromFirestore(user.uid, targetExamId);
    }
  };

  const handlePauseAndSave = () => {
    if (examState === 'testing' && currentExam && examQuestions.length > 0) {
      const currentUserId = user?.uid || 'guest';
      const session: ActiveExamSession = {
        examId: `exam-${selectedSubject}-${Date.now()}`,
        sourceExamId: currentExam.id,
        examTitle: formatExamSummaryTitle(currentExam),
        subjectId: selectedSubject,
        grade: selectedGrade,
        questionIds: examQuestions.map(q => q.id),
        answers,
        finalAnswers,
        timeLeft,
        timeSpent,
        lastSavedAt: new Date().toISOString()
      };
      storageService.saveActiveExamSession(currentUserId, session);
      setActiveSessions(prev => [...prev.filter(s => s.sourceExamId !== currentExam.id), session]);
      if (user && user.uid !== 'guest') {
        void progressService.saveActiveExamSessionToFirestore(user.uid, session);
      }
    }
    setExamState('intro');
  };

  const handleReviewPastResult = async (examId: string, resultExamId?: string) => {
    try {
      setIsLoadingReview(true);
      const currentUserId = user?.uid || 'guest';
      const detail = await progressService.getExamResultDetail(currentUserId, resultExamId || examId);
      if (!detail) {
        alert('Không tìm thấy dữ liệu chi tiết của bài thi này.');
        return;
      }

      const targetExam = mockExamsList.find(e => e.id === examId) || mockExamsList.find(e => e.id === detail.sourceExamId);
      const neededQuestionIds = targetExam ? targetExam.questionIds : Object.keys(detail.attempts || {});
      if (targetExam?.dataSource === 'r2') {
        await examDataService.loadExamPackage(selectedGrade, selectedSubject, targetExam);
      } else {
        await examDataService.ensurePackagesForQuestionIds(selectedGrade, selectedSubject, neededQuestionIds);
      }

      const allSubjectQuestions = getQuestions(selectedGrade, selectedSubject);

      if (targetExam) {
        setSelectedExamId(targetExam.id);
        const questionsForExam = targetExam.questionIds
          .map(id => allSubjectQuestions.find(q => q.id === id))
          .filter((q): q is Question => q !== undefined);
        setExamQuestions(questionsForExam);
      } else {
        const questionIds = Object.keys(detail.attempts || {});
        const questionsForExam = questionIds
          .map(id => allSubjectQuestions.find(q => q.id === id))
          .filter((q): q is Question => q !== undefined);
        setExamQuestions(questionsForExam);
      }

      const reconstructedAnswers: Record<string, string> = {};
      const reconstructedFinal: Record<string, StructuredAnswer> = {};
      Object.entries(detail.attempts || {}).forEach(([qId, att]) => {
        if (att.userAnswer) reconstructedAnswers[qId] = att.userAnswer;
        if (att.finalAnswer) reconstructedFinal[qId] = att.finalAnswer;
      });

      setAnswers(reconstructedAnswers);
      setFinalAnswers(reconstructedFinal);
      clearAllProofImages();
      setExamResult(detail);
      setExamState('result');
    } catch (err) {
      console.error('Lỗi khi tải lại bài thi cũ:', err);
      alert('Đã có lỗi xảy ra khi tải bài thi.');
    } finally {
      setIsLoadingReview(false);
    }
  };

  const handleOptionSelect = (questionId: string, optLetter: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: optLetter }));
  };

  const handleInputChange = (questionId: string, val: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: val }));
  };

  const handleFinalAnswerChange = (questionId: string, value: StructuredAnswer) => {
    setFinalAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const handleBackToIntro = () => {
    setAnswers({});
    setFinalAnswers({});
    clearAllProofImages();
    setExamState('intro');
  };

  const handleUpdateEssayGrading = useCallback((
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
  ) => {
    const current = examResultRef.current;
    if (!current) return;
    const existingAttempt = current.attempts[questionId];
    if (!existingAttempt) return;

    const updatedAttempt = {
      ...existingAttempt,
      earnedPoints: Math.min(existingAttempt.maxPoints ?? update.earnedPoints, Math.max(0, Math.round(update.earnedPoints * 1000) / 1000)),
      isCorrect: update.isCorrect,
      gradingStatus: 'graded' as const,
      gradingMode: update.gradingMode,
      ...(update.checkedCriteriaIds !== undefined ? { checkedCriteriaIds: update.checkedCriteriaIds } : {}),
      ...(update.aiEvaluation !== undefined ? { aiEvaluation: update.aiEvaluation } : {}),
      ...(update.proofImages !== undefined ? { proofImages: update.proofImages } : {}),
      ...(update.userAnswer !== undefined ? { userAnswer: update.userAnswer } : {})
    };

    const nextResult = recalculateExamResultTotals({
      ...current,
      attempts: {
        ...current.attempts,
        [questionId]: updatedAttempt
      }
    });

    const currentUserId = user?.uid || 'guest';
    setExamResult(nextResult);
    examResultRef.current = nextResult;
    void progressService.updateExamResultEvaluation(currentUserId, nextResult);
    setExamSummaryMap(storageService.getExamSummaryMap(currentUserId));
  }, [user?.uid]);

  const handleDiscardAndExit = () => {
    handleDiscardActiveSession();
    handleBackToIntro();
  };

  return {
    selectedSubject,
    selectedGrade,
    user,
    isPremium,
    subjectLabel,
    subjectQuestionTypes,
    subjectTopics,
    allSubjectQuestions,
    allPracticeQuestions,
    userAttempts,
    readLessonsSet,
    mockExamsList,
    subjectAssessmentBlueprints,
    examState,
    examQuestions,
    answers,
    finalAnswers,
    proofImagesByQuestion,
    selectedExamId,
    setSelectedExamId,
    activeSessions,
    examSummaryMap,
    isLoadingReview,
    isLoadingExamPackage,
    examLoadError,
    examResult,
    isSubmittingExam,
    examSubmitError,
    currentExam,
    examSections,
    durationMinutes,
    timeLeft,
    handleStartExam,
    handleResumeExam,
    handleDiscardActiveSession,
    handlePauseAndSave,
    handleReviewPastResult,
    handleOptionSelect,
    handleInputChange,
    handleFinalAnswerChange,
    handleAddProofImages,
    handleRemoveProofImage,
    handleUpdateEssayGrading,
    handleBackToIntro,
    handleDiscardAndExit,
    handleSubmitExam
  };
};
