# FE-008: Stepper Wizard — AeroVista Airlines

A responsive, accessible React + TypeScript + Tailwind CSS web application featuring a standalone, strongly typed `<StepperWizard<T> />` component showcased across two fictional **AeroVista Airlines** workflows (`Flight Ticket Booking` and `Airport Lounge Pass`), complete with simulated UI states (`Normal`, `Loading`, `Empty`, `Error`), an E-Ticket / Reservation Confirmation view, and an automated Vitest + React Testing Library test suite.

---

## Architecture

```text
src/
├── components/
│   └── StepperWizard/
│       ├── types.ts                # Generic TypeScript contracts (WizardStatus, StepRenderProps<T>, WizardStep<T>, StepperWizardProps<T>)
│       ├── StepperWizard.tsx       # Standalone generic <StepperWizard<T> /> component
│       ├── StepperWizard.test.tsx  # Vitest + React Testing Library test suite
│       └── index.ts                # Public exports
├── data/
│   └── mockScenarios.tsx           # Fictional AeroVista Airlines datasets (Flight Ticket Booking & Airport Lounge Pass)
├── test/
│   └── setup.ts                    # Jest-DOM matchers & automatic test DOM cleanup
├── App.tsx                         # Aviation showcase shell with dataset switcher, UI state controls, and E-Ticket confirmation
├── index.css                       # Tailwind CSS v4 tokens, typography, and reduced-motion rules
└── main.tsx                        # Application entry point
```

---

## Component Props API (`StepperWizard<T>`)

### `WizardStatus`

```ts
export type WizardStatus = 'idle' | 'loading' | 'empty' | 'error';
```

### `StepRenderProps<T>`

| Prop | Type | Description |
| --- | --- | --- |
| `values` | `T` | Current accumulated form state across all steps. |
| `errors` | `Record<string, string>` | Active step's field-keyed validation error messages. |
| `updateField` | `<K extends keyof T>(field: K, value: T[K]) => void` | Updates a single typed field and clears that field's error immediately. |
| `stepIndex` | `number` | Zero-based active step index. |
| `totalSteps` | `number` | Total number of steps in the workflow. |

### `WizardStep<T>`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique step identifier. |
| `title` | `string` | Yes | Step title rendered in both the progress rail and step header. |
| `description` | `string` | Yes | Supporting instructions displayed for the active step. |
| `validate` | `(values: T) => Record<string, string>` | No | Synchronous validator evaluated only for the active step on `Next` or `Submit`. |
| `render` | `(props: StepRenderProps<T>) => ReactNode` | Yes | Render function for inputs or summary content. |

### `StepperWizardProps<T>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `steps` | `WizardStep<T>[]` | — | Ordered step definitions. |
| `initialValues` | `T` | — | Initial typed values retained across all step transitions. |
| `onComplete` | `(values: T) => void` | — | Called with the complete typed form object when the final step passes validation. |
| `status` | `WizardStatus` | `'idle'` | Renders `idle` (normal), `loading` (`role="status"`), `empty`, or `error` (`role="alert"`). |
| `errorMessage` | `string` | — | Error copy shown when `status="error"`. |
| `emptyMessage` | `string` | — | Placeholder copy shown when `status="empty"` or `steps.length === 0`. |
| `onRetry` | `() => void` | — | Callback triggered by the `Retry` button in error state (or `Restore steps` in empty state). |
| `submitLabel` | `string` | `'Submit'` | Label for the final step's submit button. |
| `title` | `string` | — | Optional wizard heading above the step progress list. |
| `subtitle` | `string` | — | Optional supporting subtitle beneath `title`. |
| `nextLabel` | `string` | `'Next'` | Forward step button label. |
| `previousLabel` | `string` | `'Previous'` | Backward step button label. |
| `loadingMessage` | `string` | `'Loading workflow configuration...'` | Accessible loading status text. |
| `emptyTitle` | `string` | `'No steps available'` | Empty state heading. |
| `errorTitle` | `string` | `'Unable to load workflow'` | Error state heading. |
| `onStepChange` | `(stepIndex: number) => void` | — | Optional callback invoked when the active step changes. |

---

## Validation & State-Retention Design

1. **Active-Step Validation Only**: Clicking `Next`, clicking `Submit`, or pressing `Enter` runs `currentStep.validate(values)` solely for the active step. Invalid fields block navigation, render inline error messages beneath inputs with `aria-invalid="true"` and `aria-describedby`, and surface a concise `role="alert"` summary.
2. **Immediate Error Clearing**: Calling `updateField(field, value)` updates the shared `values` state and deletes `errors[field]` right away so error indicators disappear as soon as the user corrects the input.
3. **Cross-Step Value Preservation**: All form values live in a single `values: T` state container inside `<StepperWizard<T> />`. Navigating backward via `Previous`, forward via `Next`, or jumping directly via already-completed step headers preserves every entered value.
4. **Progress Header Guardrails**: Previously visited and completed step headers remain clickable, while unreached future steps stay disabled until preceding steps pass validation. Going forward via a previously reached step header still validates the current step first so edits cannot bypass validation.

---

## Fictional AeroVista Airlines Datasets

1. **Dataset 1: Flight Ticket Booking** (4 steps)
   - *Route & Date*: Grouped Indian hubs (Bengaluru `BLR`, Mumbai `BOM`, New Delhi `DEL`, Hyderabad `HYD`, Chennai `MAA`, Kolkata `CCU`, Kochi `COK`, Goa `GOX`, Ahmedabad `AMD`, Pune `PNQ`, Jaipur `JAI`) and International destinations (Singapore `SIN`, Dubai `DXB`, London `LHR`, Tokyo `HND`, Zurich `ZRH`, Frankfurt `FRA`, Toronto `YYZ`, Sydney `SYD`), Departure Date picker, and Cabin Class (`Economy`, `Premium Economy`, `Business`, `First Class`). Validates all required fields and ensures Origin ≠ Destination.
   - *Passenger Details*: Full Name, Synthetic Passport/ID Number (6–10 alphanumeric characters), Contact Email (valid email format).
   - *Seat & Baggage*: Seat Preference (`Window`, `Middle`, `Aisle`) and Extra Checked Baggage checkbox.
   - *Review Ticket*: Boarding-pass style summary of Steps 1–3 prior to issuing the synthetic E-Ticket.
2. **Dataset 2: Airport Lounge Pass** (2 steps)
   - *Lounge Access*: Terminal dropdown across Indian and international SkyLounge hubs, Guest Name (non-empty), Hours (`1–6`).
   - *Review Pass*: Summary of the lounge reservation prior to confirmation.

---

## 3-Day Execution Breakdown

- **Day 1 — Generic Wizard Core & Accessibility**: Authored `types.ts` and `<StepperWizard<T> />` with generic state retention, active-step validation gating, immediate field error clearing, keyboard `<form>` submission, `aria-current="step"` progress rail, and dedicated `loading`, `empty`, and `error` (`Retry`) views.
- **Day 2 — Fictional Airline Datasets & Showcase UI**: Created the two AeroVista Airlines workflows (`Flight Ticket Booking` and `Airport Lounge Pass`) in `mockScenarios.tsx`, built the aviation header and evaluator toolbar (`Dataset 1` / `Dataset 2` + `Normal` / `Loading` / `Empty` / `Error`), and implemented the synthetic E-Ticket / Reservation Confirmation card.
- **Day 3 — Automated Testing, Verification & Documentation**: Configured Vitest + React Testing Library (`vitest.config.ts`), wrote unit and integration tests covering validation blocking, `Previous`/`Next`/header value preservation, status views, and dataset switching, verified zero TypeScript/build errors, and documented the API and architecture in `README.md`.

---

## Commands

```bash
# Install dependencies
npm install

# Run the development server (http://localhost:3000)
npm run dev

# Run the automated Vitest + React Testing Library test suite
npx vitest run

# Type-check with TypeScript
npm run lint

# Build for production
npm run build
```
