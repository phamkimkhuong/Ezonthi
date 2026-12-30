import React from 'react';
import { Button } from '@/components/ui/button';
import { LatexRenderer } from '@/components/common/LatexRenderer';
import { QuestionStimulusRenderer } from '@/components/common/QuestionStimulusRenderer';
import { Question, Solution, SubjectCode } from '@/types';
import { validateAnswer } from '@/utils/answerValidator';
import { cn } from '@/utils/cn';
import { getSubjectTheme } from '@/utils/theme';
import { CheckCircle, XCircle, ArrowLeft, ArrowRight } from 'lucide-react';

interface ExamPracticeViewProps {
  questions: Question[];
  currentIdx: number;
  setCurrentIdx: (val: number) => void;
  examAnswers: Record<string, string>;
  setExamAnswers: React.Dispatch<React.SetStateAction<Record<string, string>>>;
  isExamSubmitted: boolean;
  setIsExamSubmitted: (val: boolean) => void;
  examTimeLimit: number;
  examTimeLeft: number;
  examTotalTimeSpent: number;
  selectedSubTense: string | null;
  setSelectedSubTense: (val: any) => void;
  setIsExamMode: (val: boolean) => void;
  setIsConfiguringExam: (val: boolean) => void;
  setExamQuestions: (val: Question[]) => void;
  handleExamSubmit: (auto?: boolean) => void;
  startExamPractice: () => void;
  startTensesReview: () => void;
  handleOptionSelect: (letter: string) => void;
  handleNext: () => void;
  solutionDetail: Solution | null;
  routeSubject: SubjectCode;
}

export const ExamPracticeView: React.FC<ExamPracticeViewProps> = ({
  questions,
  currentIdx,
  setCurrentIdx,
  examAnswers,
  setExamAnswers,
  isExamSubmitted,
  setIsExamSubmitted,
  setIsExamMode,
  setIsConfiguringExam,
  setExamQuestions,
  examTimeLimit,
  examTimeLeft,
  examTotalTimeSpent,
  selectedSubTense,
  setSelectedSubTense,
  handleExamSubmit,
  startExamPractice,
  startTensesReview,
  handleOptionSelect,
  handleNext,
  solutionDetail,
  routeSubject,
}) => {
  if (questions.length === 0) return null;

  const currentQuestion = questions[currentIdx];

  // Phân tách options từ content nếu validatorType === 'choice' và không có options riêng biệt
  let displayOptions = currentQuestion.options;
  let cleanContent = currentQuestion.content;

  if (
    (!displayOptions || displayOptions.length === 0) &&
    currentQuestion.validatorType === 'choice' &&
    currentQuestion.content.includes('\nA.')
  ) {
    const parts = currentQuestion.content.split(/\n(?=[A-D]\.\s)/);
    if (parts.length >= 2) {
      cleanContent = parts[0];
      displayOptions = parts.slice(1).map(opt => opt.trim());
    }
  }
  const correctOptionIndex = ['A', 'B', 'C', 'D'].indexOf(currentQuestion.correctAnswer);
  const correctOptionText = correctOptionIndex >= 0
    ? displayOptions?.[correctOptionIndex]?.replace(/^[A-D][.)]\s*/, '').trim()
    : undefined;
  const score = questions.filter(q => validateAnswer(q, examAnswers[q.id] || '')).length;
  const correctAnswersCount = score;
  const incorrectAnswersCount = questions.length - score;
  const percentage = Math.round((score / questions.length) * 100);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-5 px-3 sm:px-6 py-3 animate-fade-in pb-12 font-sans">
      {/* Header: Timer / Results summary */}
      {!isExamSubmitted ? (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-card border border-border p-3.5 sm:p-4 rounded-xl shadow-xs">
          <button
            onClick={() => {
              const confirmQuit = window.confirm('Bạn có chắc chắn muốn thoát chế độ luyện thi và hủy bỏ bài làm này?');
              if (confirmQuit) {
                setIsExamMode(false);
                setIsConfiguringExam(false);
                setSelectedSubTense(null);
              }
            }}
            className="text-xs font-bold text-muted-foreground hover:text-foreground flex items-center gap-1 cursor-pointer bg-secondary/50 hover:bg-secondary px-3 py-1.5 rounded-xl transition-all"
          >
            ← Thoát luyện thi
          </button>

          {/* Timer banner */}
          <div className={cn(
            "px-3.5 py-1.5 rounded-xl border flex items-center gap-2 text-xs font-semibold shadow-2xs select-none",
            examTimeLimit === 0
              ? "bg-slate-50 dark:bg-slate-900 border-border text-muted-foreground"
              : examTimeLeft < 60
                ? "bg-rose-500/10 border-rose-500/30 text-rose-600 dark:text-rose-400 animate-pulse"
                : examTimeLeft < 120
                  ? "bg-amber-500/10 border-amber-500/30 text-amber-600 dark:text-amber-400 animate-pulse"
                  : "bg-blue-500/10 border-blue-500/30 text-blue-600 dark:text-blue-400"
          )}>
            <span className="relative flex h-2 w-2">
              <span className={cn(
                "animate-ping absolute inline-flex h-full w-full rounded-full opacity-75",
                examTimeLeft < 60 ? "bg-rose-400" : "bg-blue-400"
              )}></span>
              <span className={cn(
                "relative inline-flex rounded-full h-2 w-2",
                examTimeLeft < 60 ? "bg-rose-500" : "bg-blue-500"
              )}></span>
            </span>
            <span>
              {examTimeLimit === 0
                ? '⏱️ Thời gian: Không giới hạn'
                : `⏱️ Thời gian còn lại: ${formatTime(examTimeLeft)}`
              }
            </span>
          </div>

          <Button
            onClick={() => handleExamSubmit(false)}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs px-4 py-2 rounded-xl cursor-pointer h-9"
          >
            Nộp bài thi
          </Button>
        </div>
      ) : (
        /* Results Dashboard after submission */
        <div className="border border-blue-500/20 shadow-md bg-card rounded-xl overflow-hidden">
          <div className="academic-hero-banner p-5 sm:p-6 text-white text-center space-y-4">
            <h2 className="text-lg font-bold tracking-tight flex items-center justify-center gap-2">
              🏆 Kết quả bài thi trắc nghiệm
            </h2>
            <div className="flex justify-center items-center gap-6">
              <div className="w-20 h-20 rounded-full border-4 border-white/20 flex flex-col items-center justify-center bg-white/10">
                <span className="text-xl font-bold">{percentage}%</span>
                <span className="text-[9px] font-bold opacity-80">Điểm</span>
              </div>
              <div className="text-left space-y-1">
                <p className="text-xs font-bold">Số câu đúng: <span className="text-emerald-300 font-bold">{correctAnswersCount} / {questions.length}</span></p>
                <p className="text-xs font-bold">Số câu sai: <span className="text-rose-300 font-bold">{incorrectAnswersCount} / {questions.length}</span></p>
                <p className="text-xs font-bold">Thời gian làm bài: <span className="text-amber-300 font-bold">{formatTime(examTotalTimeSpent)}</span></p>
              </div>
            </div>

            {selectedSubTense === 'tenses_review' && (
              <div className={cn(
                "p-4 rounded-xl border text-left text-xs font-semibold space-y-1 mt-3 leading-relaxed",
                percentage >= 75
                  ? "bg-emerald-500/20 border-emerald-500/30 text-emerald-100"
                  : "bg-rose-500/20 border-rose-500/30 text-rose-100"
              )}>
                {percentage >= 75 ? (
                  <>
                    <h4 className="text-sm font-bold text-emerald-300 flex items-center gap-1.5">
                      🎉 ĐÃ MỞ KHÓA DẠNG 2 CẤU TRÚC ĐỘNG TỪ!
                    </h4>
                    <p>Chúc mừng bạn đã hoàn thành bài kiểm tra điều kiện xuất sắc với {correctAnswersCount}/20 câu đúng ({percentage}%). Dạng 2: Cấu trúc động từ (to V, V-ing, V0) đã được mở khóa thành công!</p>
                  </>
                ) : (
                  <>
                    <h4 className="text-sm font-bold text-rose-300 flex items-center gap-1.5">
                      🔒 CHƯA ĐỦ ĐIỀU KIỆN MỞ KHÓA DẠNG 2
                    </h4>
                    <p>Bạn đạt được {correctAnswersCount}/20 câu đúng ({percentage}%). Hãy làm lại bài kiểm tra hoặc ôn tập kỹ lại các thì cơ bản để đạt tối thiểu 75% (15/20 câu đúng) nhé!</p>
                  </>
                )}
              </div>
            )}

            <div className="flex justify-center gap-3 pt-2">
              <Button
                onClick={selectedSubTense === 'tenses_review' ? startTensesReview : startExamPractice}
                className="bg-white hover:bg-slate-100 text-blue-700 font-bold text-xs px-4 py-2 rounded-xl cursor-pointer"
              >
                {selectedSubTense === 'tenses_review' ? '🔄 Thi lại bài test' : '🔄 Thi đề khác'}
              </Button>

              <Button
                onClick={() => {
                  setIsExamMode(false);
                  setIsExamSubmitted(false);
                  setExamQuestions([]);
                  setExamAnswers({});
                  setSelectedSubTense(null);
                }}
                variant="outline"
                className="border-white/40 hover:bg-white/10 text-white font-bold text-xs px-4 py-2 rounded-xl cursor-pointer"
              >
                🚪 Thoát luyện thi
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Question Stepper Header Grid */}
      <div className="space-y-2 border-b border-border pb-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-foreground">
            Câu {currentIdx + 1} / {questions.length}
          </span>
          {isExamSubmitted && (
            <span className="text-[10px] font-bold text-muted-foreground">
              Đúng {correctAnswersCount}/{questions.length} câu ({percentage}%)
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5 justify-start">
          {questions.map((q, idx) => {
            const isActive = idx === currentIdx;
            const hasAnswer = examAnswers[q.id] !== undefined;
            const isCorrect = isExamSubmitted && validateAnswer(q, examAnswers[q.id] || '');

            return (
              <button
                key={q.id}
                onClick={() => {
                  setCurrentIdx(idx);
                }}
                className={cn(
                  "w-7 h-7 rounded-lg flex items-center justify-center text-xs font-semibold transition-all duration-150 cursor-pointer border shrink-0",
                  isActive
                    ? "bg-primary border-primary text-white shadow-xs scale-105"
                    : isExamSubmitted
                      ? isCorrect
                        ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400"
                        : "bg-rose-500/10 border-rose-500/30 text-rose-600 dark:text-rose-400"
                      : hasAnswer
                        ? "bg-blue-500/10 border-blue-500/30 text-blue-600 dark:text-blue-400"
                        : "bg-background border-border/60 text-muted-foreground hover:text-foreground"
                )}
                title={`Câu ${idx + 1}`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Question Body - Pure Flat Canvas */}
      <div className="space-y-5">
        <QuestionStimulusRenderer question={currentQuestion} />

        {/* Content */}
        <div className="text-sm font-bold leading-relaxed text-foreground bg-secondary/30 dark:bg-slate-950/20 p-4 sm:p-5 rounded-2xl border border-border/20 shadow-inner font-sans">
          <LatexRenderer text={cleanContent} />
        </div>

        {/* Answer Options list or text input for fill-in-the-blank */}
        <div className="grid grid-cols-1 gap-3">
          {displayOptions && displayOptions.length > 0 ? (
            displayOptions.map((opt: string, i: number) => {
              const letters = ['A', 'B', 'C', 'D'];
              const hasPrefix = /^[A-D]\.\s*/i.test(opt);
              const optLetter = hasPrefix ? opt.charAt(0).toUpperCase() : (letters[i] || String.fromCharCode(65 + i));
              const isSelected = examAnswers[currentQuestion.id] === optLetter;
              const isCorrectAnswer = currentQuestion.correctAnswer === optLetter;

              const buttonStyle = isExamSubmitted
                ? isCorrectAnswer
                  ? "bg-emerald-500/10 border-emerald-500 text-emerald-700 dark:text-emerald-400 shadow-xs"
                  : isSelected
                    ? "bg-rose-500/10 border-rose-500 text-rose-700 dark:text-rose-400 shadow-xs"
                    : "bg-card border-border opacity-70 text-foreground"
                : isSelected
                  ? "bg-blue-500/10 border-blue-500 text-blue-600 shadow-xs"
                  : "bg-card border-border hover:bg-slate-50/50 dark:hover:bg-slate-900/10 text-foreground";

              return (
                <button
                  key={i}
                  disabled={isExamSubmitted}
                  onClick={() => handleOptionSelect(optLetter)}
                  className={cn(
                    "w-full text-left p-4 rounded-xl text-xs font-semibold border transition-all duration-150 cursor-pointer",
                    !isExamSubmitted && "active:scale-[0.99] cursor-pointer",
                    buttonStyle
                  )}
                >
                  <LatexRenderer text={opt} />
                </button>
              );
            })
          ) : (
            <div className="space-y-2">
              <label className="text-xs font-bold text-muted-foreground">
                {isExamSubmitted ? "Đáp án của bạn:" : "Nhập đáp án của bạn:"}
              </label>
              <input
                type="text"
                disabled={isExamSubmitted}
                value={examAnswers[currentQuestion.id] || ''}
                onChange={(e) => {
                  const typedVal = e.target.value;
                  setExamAnswers(prev => ({ ...prev, [currentQuestion.id]: typedVal }));
                }}
                placeholder={isExamSubmitted ? "Không có câu trả lời" : "Nhập từ cần điền (ví dụ: inventions)..."}
                className={cn(
                  "w-full p-4 rounded-xl text-xs font-semibold border focus:outline-none transition-all duration-150 bg-card text-foreground",
                  isExamSubmitted
                    ? validateAnswer(currentQuestion, examAnswers[currentQuestion.id] || '')
                      ? "border-emerald-500 bg-emerald-500/5 text-emerald-700 dark:text-emerald-400"
                      : "border-rose-500 bg-rose-500/5 text-rose-700 dark:text-rose-400"
                    : "border-border focus:ring-2 focus:ring-primary/20 focus:border-primary"
                )}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !isExamSubmitted) {
                    handleNext();
                  }
                }}
              />
            </div>
          )}
        </div>

        {/* Review Status Banner after submission */}
        {isExamSubmitted && (
          <div className={cn(
            "p-4 rounded-xl border flex items-center gap-3",
            validateAnswer(currentQuestion, examAnswers[currentQuestion.id] || '')
              ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-700 dark:text-emerald-400"
              : "bg-rose-500/10 border-rose-500/20 text-rose-700 dark:text-rose-400"
          )}>
            {validateAnswer(currentQuestion, examAnswers[currentQuestion.id] || '') ? (
              <>
                <CheckCircle size={24} className="text-emerald-500 shrink-0" />
                <div>
                  <h4 className="font-semibold text-sm">Chính xác!</h4>
                  <p className="text-xs font-semibold opacity-90">
                    {displayOptions && displayOptions.length > 0 ? (
                      `Bạn đã chọn đáp án đúng.`
                    ) : (
                      `Bạn đã nhập đúng đáp án: "${examAnswers[currentQuestion.id]}".`
                    )}
                  </p>
                </div>
              </>
            ) : (
              <>
                <XCircle size={24} className="text-rose-500 shrink-0" />
                <div>
                  <h4 className="font-semibold text-sm">Chưa chính xác!</h4>
                  <p className="text-xs font-semibold opacity-90">
                    {displayOptions && displayOptions.length > 0 ? (
                      examAnswers[currentQuestion.id]
                        ? `Bạn đã chọn đáp án ${examAnswers[currentQuestion.id]}. Đáp án đúng là ${currentQuestion.correctAnswer}.`
                        : `Bạn đã bỏ qua câu hỏi này. Đáp án đúng là ${currentQuestion.correctAnswer}.`
                    ) : (
                      examAnswers[currentQuestion.id]
                        ? `Bạn đã nhập: "${examAnswers[currentQuestion.id]}". Đáp án đúng là "${currentQuestion.correctAnswer}".`
                        : `Bạn đã bỏ qua câu hỏi này. Đáp án đúng là "${currentQuestion.correctAnswer}".`
                    )}
                  </p>
                </div>
              </>
            )}
          </div>
        )}

        {/* Solution view after submission */}
        {isExamSubmitted && solutionDetail && (
          <div className="space-y-4 border-t border-border/30 pt-6 animate-fade-in">
            <h4 className="font-semibold text-sm text-foreground">🔬 Lời giải chi tiết:</h4>

            <div className={cn(
              "text-xs font-semibold text-muted-foreground p-3.5 rounded-xl border",
              getSubjectTheme(routeSubject).bg,
              getSubjectTheme(routeSubject).border
            )}>
              <span className="font-semibold text-foreground block mb-1">💡 Tư duy nhận dạng:</span>
              <LatexRenderer text={solutionDetail.recognition} />
            </div>

            {solutionDetail.translation && (
              <div className="text-xs font-semibold text-muted-foreground p-3.5 rounded-xl border bg-slate-50/50 dark:bg-slate-900/10 border-border/30">
                <span className="font-semibold text-foreground block mb-1">🇬🇧 Dịch nghĩa / yêu cầu câu hỏi:</span>
                <p className="italic">"{solutionDetail.translation}"</p>
              </div>
            )}

            <div className="space-y-5 pl-1.5">
              {solutionDetail.detailedSteps.map((step: any, idx: number) => (
                <div key={idx} className="space-y-1">
                  <h5 className="font-semibold text-xs text-foreground flex items-center gap-1.5">
                    <span className="w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center text-[10px] shrink-0 font-bold">
                      {step.order}
                    </span>
                    {step.title}
                  </h5>
                  <div className="pl-6.5 text-xs font-semibold text-muted-foreground leading-relaxed whitespace-pre-line">
                    <LatexRenderer text={step.explanation} />
                    {step.formula && (
                      <div className="my-2 p-2 bg-secondary/50 rounded-lg text-foreground border border-border/5 overflow-x-auto">
                        <LatexRenderer text={step.formula} block={true} />
                      </div>
                    )}
                    {step.result && (
                      <p className="text-primary font-bold mt-1">
                        👉 Kết quả bước: <LatexRenderer text={step.result} />
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-900 border border-border/30 rounded-xl text-xs space-y-2">
              <div className="font-semibold text-foreground flex items-baseline gap-1.5">
                <span className="shrink-0">Đáp án đúng:</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                  <LatexRenderer
                    text={`${currentQuestion.correctAnswer}${correctOptionText ? `. ${correctOptionText}` : ''}`}
                  />
                </span>
              </div>
              {solutionDetail.commonMistakes.length > 0 && (
                <div className="pt-2 border-t border-border/20 text-rose-600 dark:text-rose-400 font-semibold leading-relaxed">
                  <span className="font-semibold block text-foreground mb-1.5">⚠️ Lỗi dễ mắc (Tránh bẫy):</span>
                  <div className="space-y-1">
                    {solutionDetail.commonMistakes.map((m: string, i: number) => (
                      <div key={i} className="flex items-start gap-1.5">
                        <span className="font-bold shrink-0 select-none text-rose-500">•</span>
                        <div className="flex-1"><LatexRenderer text={m} /></div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {solutionDetail.reviewSuggestions.length > 0 && (
                <div className="pt-2 border-t border-border/20 text-blue-600 dark:text-blue-400 font-semibold leading-relaxed">
                  <span className="font-semibold block text-foreground mb-1.5">📚 Cần ôn lại:</span>
                  <div className="space-y-1">
                    {solutionDetail.reviewSuggestions.map((suggestion: string, index: number) => (
                      <div key={index} className="flex items-start gap-1.5">
                        <span className="font-bold shrink-0 select-none text-blue-500">•</span>
                        <div className="flex-1"><LatexRenderer text={suggestion} /></div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Navigation controls - Bố cục 2 hàng cố định chuẩn */}
        <div className="space-y-3 mt-4">
          {!isExamSubmitted && (
            <Button
              onClick={() => handleExamSubmit(false)}
              className="w-full font-bold py-3.5 text-xs active:scale-[0.98] rounded-xl shadow-md cursor-pointer flex items-center justify-center gap-1.5 h-11 bg-emerald-600 hover:bg-emerald-700 text-white"
            >
              Nộp bài thi
            </Button>
          )}

          <div className="flex gap-2.5 w-full">
            <Button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => {
                setCurrentIdx(currentIdx - 1);
              }}
              variant="outline"
              className="flex-1 font-bold py-2.5 text-xs border border-border/50 text-muted-foreground hover:text-foreground active:scale-[0.98] flex items-center justify-center gap-1.5 h-10.5 rounded-xl cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              <ArrowLeft size={14} /> Câu trước
            </Button>
            <Button
              type="button"
              onClick={handleNext}
              disabled={currentIdx === questions.length - 1}
              variant="outline"
              className="flex-1 font-bold py-2.5 text-xs border border-border/50 text-muted-foreground hover:text-foreground active:scale-[0.98] flex items-center justify-center gap-1.5 h-10.5 rounded-xl cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              Câu sau <ArrowRight size={14} />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ExamPracticeView;
