import React, { useState } from 'react';
import { Check, CheckCircle2, Copy, Plane, RotateCcw } from 'lucide-react';
import { StepperWizard, type WizardStatus } from './components/StepperWizard';
import {
  FLIGHT_BOOKING_INITIAL_VALUES,
  LOUNGE_PASS_INITIAL_VALUES,
  SCENARIOS,
  findCityLabel,
  flightBookingSteps,
  loungePassSteps,
  type FlightBookingValues,
  type LoungePassValues,
  type ScenarioId,
} from './data/mockScenarios';

type SubmissionRecord =
  | {
      scenarioId: 'flight-booking';
      scenarioName: string;
      confirmationCode: string;
      submittedAt: string;
      payload: FlightBookingValues;
    }
  | {
      scenarioId: 'lounge-pass';
      scenarioName: string;
      confirmationCode: string;
      submittedAt: string;
      payload: LoungePassValues;
    };

const STATUS_OPTIONS: { value: WizardStatus; label: string }[] = [
  { value: 'idle', label: 'Normal' },
  { value: 'loading', label: 'Loading' },
  { value: 'empty', label: 'Empty' },
  { value: 'error', label: 'Error' },
];

export default function App(): React.ReactElement {
  const [activeScenario, setActiveScenario] = useState<ScenarioId>('flight-booking');
  const [wizardStatus, setWizardStatus] = useState<WizardStatus>('idle');
  const [submission, setSubmission] = useState<SubmissionRecord | null>(null);
  const [resetKey, setResetKey] = useState<number>(0);
  const [copied, setCopied] = useState<boolean>(false);

  const currentScenarioMeta = SCENARIOS[activeScenario];
  const alternateScenarioId: ScenarioId =
    activeScenario === 'flight-booking' ? 'lounge-pass' : 'flight-booking';

  const handleSelectScenario = (scenarioId: ScenarioId) => {
    setActiveScenario(scenarioId);
    setSubmission(null);
    setWizardStatus('idle');
    setCopied(false);
    setResetKey((prev) => prev + 1);
  };

  const handleSelectStatus = (nextStatus: WizardStatus) => {
    setWizardStatus(nextStatus);
    if (nextStatus !== 'idle') {
      setSubmission(null);
    }
  };

  const handleReset = () => {
    setSubmission(null);
    setWizardStatus('idle');
    setCopied(false);
    setResetKey((prev) => prev + 1);
  };

  const handleFlightComplete = (payload: FlightBookingValues) => {
    setSubmission({
      scenarioId: 'flight-booking',
      scenarioName: SCENARIOS['flight-booking'].name,
      confirmationCode: 'AV-9042-TK',
      submittedAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      }),
      payload,
    });
    setCopied(false);
  };

  const handleLoungeComplete = (payload: LoungePassValues) => {
    setSubmission({
      scenarioId: 'lounge-pass',
      scenarioName: SCENARIOS['lounge-pass'].name,
      confirmationCode: 'AV-3185-LN',
      submittedAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      }),
      payload,
    });
    setCopied(false);
  };

  const handleCopyJson = async () => {
    if (!submission) {
      return;
    }
    try {
      await navigator.clipboard.writeText(JSON.stringify(submission.payload, null, 2));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      {/* Aviation-Styled Top Header (3-zone contract) */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-4 sm:px-6 lg:px-8">
          <a
            href="#main-workspace"
            className="inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-slate-950 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2 rounded"
          >
            <Plane className="h-5 w-5 text-sky-700" aria-hidden="true" />
            <span>AeroVista Airlines</span>
          </a>

          <nav
            aria-label="Workflow presets"
            className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex"
          >
            <button
              type="button"
              onClick={() => handleSelectScenario('flight-booking')}
              className={`cursor-pointer rounded transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2 ${
                activeScenario === 'flight-booking'
                  ? 'text-slate-950 underline decoration-sky-700 decoration-2 underline-offset-8'
                  : 'hover:text-slate-900'
              }`}
            >
              Flight Booking
            </button>
            <button
              type="button"
              onClick={() => handleSelectScenario('lounge-pass')}
              className={`cursor-pointer rounded transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2 ${
                activeScenario === 'lounge-pass'
                  ? 'text-slate-950 underline decoration-sky-700 decoration-2 underline-offset-8'
                  : 'hover:text-slate-900'
              }`}
            >
              Lounge Pass
            </button>
          </nav>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors duration-150 hover:bg-slate-50 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Reset Wizard</span>
          </button>
        </div>
      </header>

      <main
        id="main-workspace"
        className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 lg:px-8 lg:py-10"
      >
        {/* Page Heading & Unboxed Metadata */}
        <div className="mb-7">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span>FE-008: Stepper Wizard</span>
            <span aria-hidden="true">·</span>
            <span>AeroVista Airlines Portal</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{currentScenarioMeta.stepCount} Steps</span>
          </div>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl [text-wrap:balance]">
            AeroVista Airlines — {currentScenarioMeta.name}
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600">
            Switch between two fictional AeroVista Airlines workflows or toggle simulated UI states
            below to verify step validation, state preservation, and accessibility.
          </p>
        </div>

        {/* Evaluator Top Control Toolbar */}
        <div
          role="region"
          aria-label="Evaluator controls toolbar"
          className="mb-6 flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between"
        >
          {/* Dataset Switcher */}
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
            <span className="text-xs font-medium text-slate-500 whitespace-nowrap shrink-0">
              Dataset
            </span>
            <div
              role="group"
              aria-label="Select airline dataset"
              className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1"
            >
              <button
                type="button"
                aria-pressed={activeScenario === 'flight-booking'}
                onClick={() => handleSelectScenario('flight-booking')}
                className={`min-h-[36px] cursor-pointer rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-1 ${
                  activeScenario === 'flight-booking'
                    ? 'bg-white text-slate-950 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Dataset 1: Flight Ticket Booking
              </button>
              <button
                type="button"
                aria-pressed={activeScenario === 'lounge-pass'}
                onClick={() => handleSelectScenario('lounge-pass')}
                className={`min-h-[36px] cursor-pointer rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-1 ${
                  activeScenario === 'lounge-pass'
                    ? 'bg-white text-slate-950 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Dataset 2: Airport Lounge Pass
              </button>
            </div>
          </div>

          {/* UI State Simulator */}
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
            <span className="text-xs font-medium text-slate-500 whitespace-nowrap shrink-0">
              UI State
            </span>
            <div
              role="group"
              aria-label="Simulate wizard UI state"
              className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1"
            >
              {STATUS_OPTIONS.map((option) => {
                const isSelected = wizardStatus === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleSelectStatus(option.value)}
                    className={`min-h-[36px] cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-1 ${
                      isSelected
                        ? 'bg-white text-slate-950 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Synthetic E-Ticket / Reservation Confirmation Card OR Active StepperWizard */}
        {submission && wizardStatus === 'idle' ? (
          <section
            aria-live="polite"
            aria-label="Reservation confirmation"
            className="overflow-hidden rounded-xl border border-slate-200 bg-white"
          >
            {/* Confirmation Banner */}
            <div className="flex flex-col gap-4 border-b border-slate-200 bg-slate-900 px-6 py-6 text-white sm:flex-row sm:items-center sm:justify-between sm:px-8">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/30">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-sky-300">
                    AeroVista Airlines · Synthetic Confirmation
                  </p>
                  <h2 className="mt-0.5 text-xl font-semibold tracking-tight text-white">
                    {submission.scenarioId === 'flight-booking'
                      ? 'E-Ticket Issued'
                      : 'Lounge Reservation Confirmed'}
                  </h2>
                  <p className="mt-1 text-xs text-slate-300">
                    {submission.scenarioName} submitted at{' '}
                    <span className="font-mono tabular-nums text-white">
                      {submission.submittedAt}
                    </span>
                  </p>
                </div>
              </div>

              <div className="text-left sm:text-right">
                <p className="text-xs text-slate-400">Confirmation Reference</p>
                <p className="mt-0.5 font-mono text-lg font-semibold tracking-wider text-white tabular-nums">
                  {submission.confirmationCode}
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              {/* Structured E-Ticket / Lounge Pass Details */}
              {submission.scenarioId === 'flight-booking' ? (
                <div className="mb-8">
                  <div className="grid grid-cols-1 gap-4 rounded-lg border border-slate-200 bg-slate-50/70 p-4 sm:grid-cols-4">
                    <div>
                      <p className="text-xs text-slate-500">Origin</p>
                      <p className="mt-0.5 text-sm font-semibold text-slate-900">
                        {findCityLabel(submission.payload.origin)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Destination</p>
                      <p className="mt-0.5 text-sm font-semibold text-slate-900">
                        {findCityLabel(submission.payload.destination)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Departure Date</p>
                      <p className="mt-0.5 font-mono text-sm font-semibold text-slate-900 tabular-nums">
                        {submission.payload.departureDate}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Cabin & Seat</p>
                      <p className="mt-0.5 text-sm font-semibold text-slate-900">
                        {submission.payload.cabinClass} · {submission.payload.seatPreference}
                      </p>
                    </div>
                  </div>

                  <dl className="mt-4 divide-y divide-slate-200 border-y border-slate-200 text-sm">
                    <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4">
                      <dt className="font-medium text-slate-500">Passenger</dt>
                      <dd className="font-medium text-slate-900 sm:col-span-2">
                        {submission.payload.fullName}
                      </dd>
                    </div>
                    <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4">
                      <dt className="font-medium text-slate-500">Synthetic Passport / ID</dt>
                      <dd className="font-mono uppercase text-slate-900 sm:col-span-2">
                        {submission.payload.passportId}
                      </dd>
                    </div>
                    <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4">
                      <dt className="font-medium text-slate-500">Contact Email</dt>
                      <dd className="font-mono text-slate-900 sm:col-span-2">
                        {submission.payload.contactEmail}
                      </dd>
                    </div>
                    <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4">
                      <dt className="font-medium text-slate-500">Extra Checked Baggage</dt>
                      <dd className="text-slate-900 sm:col-span-2">
                        {submission.payload.extraBaggage
                          ? 'Included (+23 kg allowance)'
                          : 'Not requested'}
                      </dd>
                    </div>
                  </dl>
                </div>
              ) : (
                <div className="mb-8">
                  <dl className="divide-y divide-slate-200 border-y border-slate-200 text-sm">
                    <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4">
                      <dt className="font-medium text-slate-500">Terminal</dt>
                      <dd className="font-medium text-slate-900 sm:col-span-2">
                        {submission.payload.terminal}
                      </dd>
                    </div>
                    <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4">
                      <dt className="font-medium text-slate-500">Guest Name</dt>
                      <dd className="font-medium text-slate-900 sm:col-span-2">
                        {submission.payload.guestName}
                      </dd>
                    </div>
                    <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4">
                      <dt className="font-medium text-slate-500">Stay Duration</dt>
                      <dd className="font-mono text-slate-900 tabular-nums sm:col-span-2">
                        {submission.payload.hours}{' '}
                        {Number(submission.payload.hours) === 1 ? 'hour' : 'hours'}
                      </dd>
                    </div>
                  </dl>
                </div>
              )}

              {/* Submitted JSON Payload */}
              <div>
                <div className="mb-2 flex items-center justify-between gap-4">
                  <span className="text-xs font-medium text-slate-600">
                    Submitted Payload (JSON)
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyJson}
                    className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1 text-xs font-medium text-slate-700 transition-colors duration-150 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-1 whitespace-nowrap shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy JSON</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="overflow-x-auto rounded-lg bg-slate-950 p-4 text-xs leading-relaxed text-slate-100 font-mono sm:text-sm">
                  <code>{JSON.stringify(submission.payload, null, 2)}</code>
                </pre>
              </div>

              {/* Post-Submission Actions */}
              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-6">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-2 rounded-lg bg-sky-700 px-5 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-sky-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Book Another</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectScenario(alternateScenarioId)}
                  className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2 text-sm font-medium text-slate-700 transition-colors duration-150 hover:bg-slate-50 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
                >
                  <span>Switch to {SCENARIOS[alternateScenarioId].name}</span>
                </button>
              </div>
            </div>
          </section>
        ) : activeScenario === 'flight-booking' ? (
          <StepperWizard<FlightBookingValues>
            key={`flight-booking-${resetKey}`}
            title={SCENARIOS['flight-booking'].name}
            subtitle={SCENARIOS['flight-booking'].subtitle}
            steps={flightBookingSteps}
            initialValues={FLIGHT_BOOKING_INITIAL_VALUES}
            status={wizardStatus}
            submitLabel={SCENARIOS['flight-booking'].submitLabel}
            loadingMessage="Loading AeroVista flight schedule..."
            emptyTitle="No booking steps configured"
            emptyMessage="No flight booking steps are currently available. Restore the workflow to continue."
            errorTitle="Flight booking service unavailable"
            errorMessage="Simulated upstream fare check failure. Click Retry to restore the booking form."
            onRetry={() => setWizardStatus('idle')}
            onComplete={handleFlightComplete}
          />
        ) : (
          <StepperWizard<LoungePassValues>
            key={`lounge-pass-${resetKey}`}
            title={SCENARIOS['lounge-pass'].name}
            subtitle={SCENARIOS['lounge-pass'].subtitle}
            steps={loungePassSteps}
            initialValues={LOUNGE_PASS_INITIAL_VALUES}
            status={wizardStatus}
            submitLabel={SCENARIOS['lounge-pass'].submitLabel}
            loadingMessage="Loading AeroVista SkyLounge availability..."
            emptyTitle="No lounge pass steps configured"
            emptyMessage="No lounge reservation steps are currently available. Restore the workflow to continue."
            errorTitle="Lounge availability check failed"
            errorMessage="Simulated terminal capacity lookup error. Click Retry to restore the reservation form."
            onRetry={() => setWizardStatus('idle')}
            onComplete={handleLoungeComplete}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 text-xs text-slate-500 sm:px-6 lg:px-8">
          <span>AeroVista Airlines · FE-008 Stepper Wizard</span>
          <span>Synthetic aviation datasets only · Client-side state</span>
        </div>
      </footer>
    </div>
  );
}
