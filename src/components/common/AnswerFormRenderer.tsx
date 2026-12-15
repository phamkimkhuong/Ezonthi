import React from 'react';
import type { AnswerField, Question, StructuredAnswer } from '../../types';
import { cn } from '../../utils/cn';
import { LatexRenderer } from './LatexRenderer';

interface AnswerFormRendererProps {
  question: Question;
  value: StructuredAnswer;
  onChange: (value: StructuredAnswer) => void;
  disabled?: boolean;
  className?: string;
}

const inputModeForField = (field: AnswerField): React.HTMLAttributes<HTMLInputElement>['inputMode'] => {
  if (field.valueType === 'number' || field.valueType === 'fraction') return 'decimal';
  return 'text';
};

const autoCompleteForField = (field: AnswerField): string => {
  if (field.valueType === 'number' || field.valueType === 'fraction' || field.valueType === 'expression') {
    return 'off';
  }
  return 'on';
};

export const AnswerFormRenderer: React.FC<AnswerFormRendererProps> = ({
  question,
  value,
  onChange,
  disabled = false,
  className
}) => {
  const schema = question.answerSchema;
  if (!schema) return null;

  const updateField = (key: string, fieldValue: string) => {
    onChange({
      ...value,
      [key]: fieldValue
    });
  };

  const isConstructed = question.responseType === 'constructed_response';
  const headerLabel = isConstructed
    ? (schema.autoCheckMode === 'manual'
      ? 'Bài làm tự luận (không bắt buộc gõ nếu làm ra giấy)'
      : 'Bài làm tự luận (điền từng ý)')
    : 'Đáp án cuối cùng';

  const widthClassForField = (field: AnswerField): string => {
    switch (field.inputWidth) {
      case 'xs':
        return 'w-16 sm:w-20';
      case 'sm':
        return 'w-24 sm:w-28';
      case 'md':
        return 'w-32 sm:w-40';
      case 'lg':
        return 'w-44 sm:w-56';
      default:
        return 'w-28 sm:w-36';
    }
  };

  return (
    <div className={cn('space-y-3', className)}>
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-bold text-muted-foreground block">{headerLabel}</span>
        {schema.autoCheckMode === 'manual' && (
          <span className="text-[10px] font-bold text-amber-700 dark:text-amber-300 bg-amber-500/10 border border-amber-500/20 px-2.5 py-0.5 rounded-full">
            Đối chiếu Barem / AI sau khi nộp
          </span>
        )}
      </div>

      <div className={cn('grid grid-cols-1 gap-3', schema.fields.length > 1 && 'sm:grid-cols-2')}>
        {schema.fields.map((field) => {
          const fieldValue = value[field.key] ?? '';
          const useTextarea = question.responseType === 'constructed_response'
            && schema.autoCheckMode === 'manual'
            && field.valueType === 'text';
          const isInlineField = field.inlineBefore !== undefined || field.inlineAfter !== undefined;
          const spanFullRow = Boolean(
            field.fullWidth
            || field.inputWidth === 'lg'
            || useTextarea
            || (field.valueType === 'expression' && schema.fields.length > 1)
          );

          if (field.valueType === 'choice') {
            return (
              <fieldset key={field.key} className="space-y-2 rounded-xl border border-border/60 bg-card p-3.5">
                <legend className="sr-only">{field.label}</legend>
                <span className="text-[11px] font-bold text-foreground block leading-relaxed">
                  <LatexRenderer text={field.label} />
                </span>
                <div className="grid grid-cols-2 gap-2" role="group" aria-label={field.label}>
                  {[
                    { value: 'Đ', label: 'Đúng' },
                    { value: 'S', label: 'Sai' }
                  ].map(option => {
                    const isSelected = fieldValue.toLocaleUpperCase('vi-VN') === option.value;
                    const selectedClasses = option.value === 'Đ'
                      ? 'border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                      : 'border-rose-500 bg-rose-500/10 text-rose-700 dark:text-rose-300';

                    return (
                      <button
                        key={option.value}
                        type="button"
                        disabled={disabled}
                        aria-pressed={isSelected}
                        onClick={() => updateField(field.key, option.value)}
                        className={cn(
                          'min-h-11 rounded-xl border px-3 py-2 text-xs font-extrabold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 disabled:cursor-not-allowed disabled:opacity-60',
                          isSelected
                            ? selectedClasses
                            : 'border-border bg-secondary/40 text-muted-foreground hover:border-primary/40 hover:text-foreground'
                        )}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
                {field.hint && (
                  <span className="block text-[10px] font-semibold text-muted-foreground leading-relaxed">
                    {field.hint}
                  </span>
                )}
              </fieldset>
            );
          }

          if (isInlineField) {
            return (
              <div
                key={field.key}
                className={cn(
                  'rounded-xl border border-border/60 bg-secondary/20 px-3.5 py-2.5 space-y-1',
                  spanFullRow && schema.fields.length > 1 && 'sm:col-span-2'
                )}
              >
                <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold text-foreground">
                  {field.inlineBefore && (
                    <span className="leading-relaxed">
                      <LatexRenderer text={field.inlineBefore} />
                    </span>
                  )}
                  <input
                    type="text"
                    value={fieldValue}
                    disabled={disabled}
                    inputMode={inputModeForField(field)}
                    autoComplete={autoCompleteForField(field)}
                    spellCheck={false}
                    autoCapitalize="none"
                    autoCorrect="off"
                    data-gramm="false"
                    data-enable-grammarly="false"
                    data-lt-active="false"
                    onChange={(event) => updateField(field.key, event.target.value)}
                    placeholder={field.placeholder ?? '...'}
                    aria-label={field.label}
                    className={cn(
                      'h-9 rounded-lg border border-primary/40 bg-background px-2.5 text-center text-sm font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 placeholder:text-muted-foreground/50 placeholder:font-normal disabled:opacity-70 disabled:cursor-not-allowed',
                      widthClassForField(field)
                    )}
                  />
                  {field.inlineAfter && (
                    <span className="leading-relaxed">
                      <LatexRenderer text={field.inlineAfter} />
                    </span>
                  )}
                </div>
                {field.hint && (
                  <span className="block text-[10px] font-semibold text-muted-foreground leading-relaxed">
                    {field.hint}
                  </span>
                )}
              </div>
            );
          }

          return (
            <label
              key={field.key}
              className={cn('space-y-1.5', spanFullRow && schema.fields.length > 1 && 'sm:col-span-2')}
            >
              <span className="text-[11px] font-bold text-foreground block">
                <LatexRenderer text={field.label} />
              </span>
              {useTextarea ? (
                <textarea
                  value={fieldValue}
                  disabled={disabled}
                  autoComplete={autoCompleteForField(field)}
                  onChange={(event) => updateField(field.key, event.target.value)}
                  placeholder={field.placeholder ?? 'Trình bày câu trả lời theo từng ý...'}
                  aria-label={field.label}
                  rows={5}
                  className="w-full resize-y bg-slate-50 dark:bg-slate-900 border border-border rounded-xl px-4 py-3 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground font-semibold placeholder:text-muted-foreground/50 placeholder:font-normal disabled:opacity-70 disabled:cursor-not-allowed"
                />
              ) : (
                <input
                  type="text"
                  value={fieldValue}
                  disabled={disabled}
                  inputMode={inputModeForField(field)}
                  autoComplete={autoCompleteForField(field)}
                  spellCheck={false}
                  autoCapitalize="none"
                  autoCorrect="off"
                  data-gramm="false"
                  data-enable-grammarly="false"
                  data-lt-active="false"
                  onChange={(event) => updateField(field.key, event.target.value)}
                  placeholder={field.placeholder ?? 'Nhập câu trả lời...'}
                  aria-label={field.label}
                  className="w-full h-10 bg-slate-50 dark:bg-slate-900 border border-border rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground font-semibold placeholder:text-muted-foreground/50 placeholder:font-normal disabled:opacity-70 disabled:cursor-not-allowed"
                />
              )}
              {field.hint && (
                <span className="block text-[10px] font-semibold text-muted-foreground leading-relaxed">
                  {field.hint}
                </span>
              )}
            </label>
          );
        })}
      </div>
    </div>
  );
};

export default AnswerFormRenderer;
