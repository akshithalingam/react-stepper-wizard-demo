import type { ReactNode } from 'react';

export type WizardStatus = 'idle' | 'loading' | 'empty' | 'error';

export interface StepRenderProps<T> {
  /** Current accumulated form values across all wizard steps. */
  values: T;
  /** Field-keyed validation error messages for the active step. */
  errors: Record<string, string>;
  /** Type-safe updater for a single field; clears that field's error immediately. */
  updateField: <K extends keyof T>(field: K, value: T[K]) => void;
  /** Zero-based index of the currently active step. */
  stepIndex: number;
  /** Total number of steps in the wizard. */
  totalSteps: number;
}

export interface WizardStep<T> {
  /** Unique identifier for the step. */
  id: string;
  /** Short title rendered in the step rail and step header. */
  title: string;
  /** Supporting context describing what the user provides in this step. */
  description: string;
  /** Optional synchronous validator returning field-keyed error messages. */
  validate?: (values: T) => Record<string, string>;
  /** Render prop receiving current values, validation errors, and field updater. */
  render: (props: StepRenderProps<T>) => ReactNode;
}

export interface StepperWizardProps<T> {
  /** Ordered step definitions describing the multi-step workflow. */
  steps: WizardStep<T>[];
  /** Initial strongly typed values object retained across all step transitions. */
  initialValues: T;
  /** Invoked when the final step passes validation and is submitted. */
  onComplete: (values: T) => void;
  /** Controls dedicated status views: idle, loading, empty, or error. */
  status?: WizardStatus;
  /** Optional heading displayed above the step navigation rail. */
  title?: string;
  /** Optional short description displayed beneath the wizard title. */
  subtitle?: string;
  /** Label for the final submit button (defaults to "Submit"). */
  submitLabel?: string;
  /** Label for the forward step button (defaults to "Next"). */
  nextLabel?: string;
  /** Label for the backward step button (defaults to "Previous"). */
  previousLabel?: string;
  /** Accessible message shown during the loading state. */
  loadingMessage?: string;
  /** Heading shown when status is "empty" or steps array is empty. */
  emptyTitle?: string;
  /** Supporting message shown in the empty state. */
  emptyMessage?: string;
  /** Heading shown when status is "error". */
  errorTitle?: string;
  /** Detailed error explanation shown when status is "error". */
  errorMessage?: string;
  /** Callback triggered by the Retry action in error (or empty) state. */
  onRetry?: () => void;
  /** Optional callback fired whenever the active step index changes. */
  onStepChange?: (stepIndex: number) => void;
  /** Optional extra CSS class names for the outer wizard container. */
  className?: string;
}
