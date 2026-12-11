import React, { useCallback, useId, useRef, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  Inbox,
  Loader2,
  RotateCcw,
} from 'lucide-react';
import type { StepperWizardProps } from './types';

function hasValidationErrors(errors: Record<string, string>): boolean {
  return Object.values(errors).some((message) => Boolean(message && message.trim().length > 0));
}

function sanitizeErrors(errors: Record<string, string>): Record<string, string> {
  const cleaned: Record<string, string> = {};
  for (const [key, value] of Object.entries(errors)) {
    if (value && value.trim().length > 0) {
      cleaned[key] = value;
    }
  }
  return cleaned;
}

export function StepperWizard<T>({
  steps,
  initialValues,
  onComplete,
  status = 'idle',
  title,
  subtitle,
  submitLabel = 'Submit',
  nextLabel = 'Next',
  previousLabel = 'Previous',
  loadingMessage = 'Loading workflow configuration...',
  emptyTitle = 'No steps available',
  emptyMessage = 'No workflow steps are currently configured. Add at least one step to proceed.',
  errorTitle = 'Unable to load workflow',
  errorMessage = 'Something went wrong while preparing the form steps. Please try again.',
  onRetry,
  onStepChange,
  className = '',
}: StepperWizardProps<T>): React.ReactElement {
  const [values, setValues] = useState<T>(initialValues);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(() => new Set());
  const [highestReachedStep, setHighestReachedStep] = useState<number>(0);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const stepHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const headingId = useId();
  const errorSummaryId = useId();

  const focusStepHeading = useCallback(() => {
    requestAnimationFrame(() => {
      stepHeadingRef.current?.focus();
    });
  }, []);

  const updateField = useCallback(<K extends keyof T>(field: K, value: T[K]) => {
    setValues((prev) => ({
      ...prev,
      [field]: value,
    }));
    setErrors((prev) => {
      const fieldKey = String(field);
      if (!(fieldKey in prev)) {
        return prev;
      }
      const next = { ...prev };
      delete next[fieldKey];
      return next;
    });
  }, []);

  // Dedicated accessible loading state
  if (status === 'loading') {
    return (
      <section
        aria-label={title ?? 'Multi-step wizard'}
        className={`rounded-xl border border-slate-200 bg-white ${className}`}
      >
        <div
          role="status"
          aria-live="polite"
          className="flex flex-col items-center justify-center px-6 py-20 text-center sm:px-10"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-sky-200 bg-sky-50 text-sky-700">
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
          </div>
          <h2 className="mt-5 text-lg font-semibold text-slate-900">{loadingMessage}</h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-500">
            Fetching itinerary rules, validation constraints, and saved form state.
          </p>
          <div className="mt-8 w-full max-w-md space-y-3" aria-hidden="true">
            <div className="h-3 w-1/3 rounded bg-slate-100" />
            <div className="h-10 w-full rounded-lg bg-slate-100" />
            <div className="h-3 w-1/4 rounded bg-slate-100" />
            <div className="h-10 w-full rounded-lg bg-slate-100" />
          </div>
        </div>
      </section>
    );
  }

  // Dedicated accessible error state with functional Retry button
  if (status === 'error') {
    return (
      <section
        aria-label={title ?? 'Multi-step wizard'}
        className={`rounded-xl border border-slate-200 bg-white ${className}`}
      >
        <div
          role="alert"
          className="flex flex-col items-center justify-center px-6 py-20 text-center sm:px-10"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-red-200 bg-red-50 text-red-700">
            <AlertTriangle className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="mt-5 text-lg font-semibold text-slate-900">{errorTitle}</h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">{errorMessage}</p>
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="mt-6 inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2 sm:min-h-[40px]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Retry</span>
            </button>
          )}
        </div>
      </section>
    );
  }

  // Dedicated accessible empty state
  if (status === 'empty' || steps.length === 0) {
    return (
      <section
        aria-label={title ?? 'Multi-step wizard'}
        className={`rounded-xl border border-slate-200 bg-white ${className}`}
      >
        <div className="flex flex-col items-center justify-center px-6 py-20 text-center sm:px-10">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-500">
            <Inbox className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="mt-5 text-lg font-semibold text-slate-900">{emptyTitle}</h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-500">{emptyMessage}</p>
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="mt-6 inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-800 transition-colors duration-150 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2 sm:min-h-[40px]"
            >
              <span>Restore steps</span>
            </button>
          )}
        </div>
      </section>
    );
  }

  const safeActiveIndex = Math.min(activeStepIndex, steps.length - 1);
  const currentStep = steps[safeActiveIndex];
  const isFirstStep = safeActiveIndex === 0;
  const isLastStep = safeActiveIndex === steps.length - 1;
  const errorEntries = Object.entries(errors);
  const progressPercent = Math.round(((safeActiveIndex + 1) / steps.length) * 100);

  const validateCurrentStep = (): boolean => {
    if (!currentStep.validate) {
      setErrors({});
      return true;
    }
    const validationResult = sanitizeErrors(currentStep.validate(values));
    if (hasValidationErrors(validationResult)) {
      setErrors(validationResult);
      return false;
    }
    setErrors({});
    return true;
  };

  const navigateToStep = (nextIndex: number) => {
    setActiveStepIndex(nextIndex);
    setErrors({});
    onStepChange?.(nextIndex);
    focusStepHeading();
  };

  const handleNextOrSubmit = () => {
    const isValid = validateCurrentStep();
    if (!isValid) {
      return;
    }

    setCompletedSteps((prev) => {
      const next = new Set(prev);
      next.add(safeActiveIndex);
      return next;
    });

    if (isLastStep) {
      onComplete(values);
      return;
    }

    const nextIndex = safeActiveIndex + 1;
    setHighestReachedStep((prev) => Math.max(prev, nextIndex));
    navigateToStep(nextIndex);
  };

  const handlePrevious = () => {
    if (isFirstStep) {
      return;
    }
    navigateToStep(safeActiveIndex - 1);
  };

  const handleStepHeaderClick = (targetIndex: number) => {
    if (targetIndex === safeActiveIndex) {
      return;
    }

    // Backward navigation always preserves entered state without blocking
    if (targetIndex < safeActiveIndex) {
      navigateToStep(targetIndex);
      return;
    }

    // Forward click onto a previously reached or completed step validates current step first
    const canJumpForward = completedSteps.has(targetIndex) || targetIndex <= highestReachedStep;
    if (!canJumpForward) {
      return;
    }

    if (!validateCurrentStep()) {
      return;
    }

    setCompletedSteps((prev) => {
      const next = new Set(prev);
      next.add(safeActiveIndex);
      return next;
    });
    navigateToStep(targetIndex);
  };

  const handleFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    handleNextOrSubmit();
  };

  return (
    <section
      aria-labelledby={headingId}
      className={`overflow-hidden rounded-xl border border-slate-200 bg-white ${className}`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr]">
        {/* Step Progress Rail */}
        <aside className="border-b border-slate-200 bg-slate-50/80 p-6 lg:border-b-0 lg:border-r lg:p-7">
          <div className="mb-6">
            {title && (
              <h2 id={headingId} className="text-base font-semibold tracking-tight text-slate-900">
                {title}
              </h2>
            )}
            {subtitle && <p className="mt-1 text-sm leading-relaxed text-slate-500">{subtitle}</p>}

            <div className="mt-4 flex items-center justify-between text-xs text-slate-500 tabular-nums">
              <span>
                Step {safeActiveIndex + 1} of {steps.length}
              </span>
              <span>{progressPercent}%</span>
            </div>
            <div
              className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200"
              aria-hidden="true"
            >
              <div
                className="h-full origin-left rounded-full bg-sky-700 transition-transform duration-200 ease-out"
                style={{ transform: `scaleX(${progressPercent / 100})` }}
              />
            </div>
          </div>

          <nav aria-label="Wizard progress">
            <ol className="flex flex-col gap-1.5">
              {steps.map((step, index) => {
                const isActive = index === safeActiveIndex;
                const isCompleted = completedSteps.has(index);
                const isNavigable =
                  isActive || index < safeActiveIndex || isCompleted || index <= highestReachedStep;

                return (
                  <li key={step.id}>
                    <button
                      type="button"
                      onClick={() => handleStepHeaderClick(index)}
                      disabled={!isNavigable}
                      aria-current={isActive ? 'step' : undefined}
                      className={`group flex min-h-[44px] w-full items-start gap-3.5 rounded-lg px-3 py-2.5 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2 ${
                        isActive
                          ? 'bg-white text-slate-900 shadow-xs ring-1 ring-slate-200/90'
                          : isNavigable
                            ? 'cursor-pointer text-slate-700 hover:bg-slate-200/60 hover:text-slate-900'
                            : 'cursor-not-allowed text-slate-400'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold tabular-nums transition-colors duration-150 ${
                          isActive
                            ? 'bg-sky-700 text-white'
                            : isCompleted
                              ? 'bg-emerald-600 text-white'
                              : isNavigable
                                ? 'border border-slate-300 bg-white text-slate-700'
                                : 'border border-slate-200 bg-slate-100 text-slate-400'
                        }`}
                      >
                        {isCompleted && !isActive ? (
                          <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                        ) : (
                          String(index + 1).padStart(2, '0')
                        )}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span
                          className={`block truncate text-sm font-medium ${
                            isActive
                              ? 'text-slate-900'
                              : isNavigable
                                ? 'text-slate-800'
                                : 'text-slate-400'
                          }`}
                        >
                          {step.title}
                        </span>
                        <span
                          className={`mt-0.5 block truncate text-xs ${
                            isActive ? 'text-slate-500' : 'text-slate-400'
                          }`}
                        >
                          {isCompleted && !isActive
                            ? 'Completed'
                            : isActive
                              ? 'Current step'
                              : isNavigable
                                ? 'Visited'
                                : 'Upcoming'}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </nav>
        </aside>

        {/* Active Step Form Canvas */}
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10">
          <form onSubmit={handleFormSubmit} noValidate className="flex h-full flex-col">
            <div className="border-b border-slate-200 pb-6">
              <div className="flex items-center gap-2 text-xs text-slate-500 tabular-nums">
                <span>
                  Step {safeActiveIndex + 1} of {steps.length}
                </span>
                <span aria-hidden="true">·</span>
                <span>{currentStep.title}</span>
              </div>
              <h3
                ref={stepHeadingRef}
                tabIndex={-1}
                id={!title ? headingId : undefined}
                className="mt-2 text-xl font-semibold tracking-tight text-slate-900 focus:outline-none sm:text-2xl"
              >
                {currentStep.title}
              </h3>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600">
                {currentStep.description}
              </p>
            </div>

            {errorEntries.length > 0 && (
              <div
                id={errorSummaryId}
                role="alert"
                aria-live="assertive"
                className="mt-6 flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
                <div>
                  <p className="font-medium">
                    Please fix {errorEntries.length}{' '}
                    {errorEntries.length === 1 ? 'field' : 'fields'} below before continuing.
                  </p>
                </div>
              </div>
            )}

            <div className="flex-1 py-7">
              {currentStep.render({
                values,
                errors,
                updateField,
                stepIndex: safeActiveIndex,
                totalSteps: steps.length,
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-6">
              <div>
                {!isFirstStep && (
                  <button
                    type="button"
                    onClick={handlePrevious}
                    className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors duration-150 hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2 whitespace-nowrap shrink-0 sm:min-h-[40px]"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>{previousLabel}</span>
                  </button>
                )}
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg bg-sky-700 px-5 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-sky-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2 whitespace-nowrap shrink-0 sm:min-h-[40px]"
                >
                  <span>{isLastStep ? submitLabel : nextLabel}</span>
                  {isLastStep ? (
                    <Check className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
