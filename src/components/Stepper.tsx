import { Check } from 'lucide-react';

const STEPPER_STAGES = [
  'Document',
  'Requester',
  'Receiving',
  'Details',
  'Delivery & Verification',
  'Review',
  'Payment',
] as const;

export function getStepperStageIndex(step: number): number {
  if (step <= 0) return 0;
  if (step === 1) return 1;
  if (step === 2) return 2;
  if (step === 3) return 3;
  if (step >= 4 && step <= 6) return 4;
  if (step === 7) return 5;
  return 6;
}

interface StepperProps {
  currentStep: number;
}

export default function Stepper({ currentStep }: StepperProps) {
  const activeStage = getStepperStageIndex(currentStep);
  const progressPercent = Math.round(((activeStage + 1) / STEPPER_STAGES.length) * 100);

  return (
    <nav aria-label="Order progress" className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
        <span className="text-blue-700">
          Step {activeStage + 1} of {STEPPER_STAGES.length} — {STEPPER_STAGES[activeStage]}
        </span>
        <span className="text-slate-500">{progressPercent}% complete</span>
      </div>

      <div
        className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200"
        role="progressbar"
        aria-valuenow={activeStage + 1}
        aria-valuemin={1}
        aria-valuemax={STEPPER_STAGES.length}
        aria-label={`Step ${activeStage + 1} of ${STEPPER_STAGES.length}`}
      >
        <div
          className="h-full rounded-full bg-blue-700 transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <ol className="mt-4 hidden grid-cols-7 gap-2 md:grid">
        {STEPPER_STAGES.map((label, index) => {
          const isCompleted = index < activeStage;
          const isCurrent = index === activeStage;

          return (
            <li
              key={label}
              aria-current={isCurrent ? 'step' : undefined}
              className="flex flex-col items-center text-center"
            >
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition ${
                  isCompleted
                    ? 'bg-emerald-700 text-white'
                    : isCurrent
                      ? 'bg-blue-700 text-white ring-4 ring-blue-100'
                      : 'border border-slate-300 bg-slate-50 text-slate-500'
                }`}
              >
                {isCompleted ? <Check className="h-4 w-4" aria-hidden="true" /> : index + 1}
              </span>
              <span
                className={`mt-1.5 text-[11px] leading-tight ${
                  isCurrent
                    ? 'font-semibold text-blue-800'
                    : isCompleted
                      ? 'font-medium text-slate-700'
                      : 'text-slate-500'
                }`}
              >
                {label}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
