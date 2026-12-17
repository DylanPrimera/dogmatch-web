import { IconCheck } from "@tabler/icons-react";
import { onboardingSteps } from "@/config/onboarding";

export function Stepper({ current }: { current: number }) {
  const total = onboardingSteps.length;
  return (
    <nav aria-label="Pasos del registro" className="mb-8">
      <p className="text-sm font-semibold text-ink-2 lg:hidden">
        Paso {current} de {total} · <span className="text-ink">{onboardingSteps[current - 1]}</span>
      </p>
      <ol className="mt-3 flex gap-1.5 lg:mt-0 lg:items-center lg:gap-0">
        {onboardingSteps.map((label, index) => {
          const step = index + 1;
          const done = step < current;
          const active = step === current;
          return (
            <li
              key={label}
              aria-current={active ? "step" : undefined}
              data-step={done ? "done" : active ? "current" : "todo"}
              className="flex min-w-0 flex-1 flex-col gap-2 lg:flex-none lg:flex-row lg:items-center lg:gap-2"
            >
              <span className={`stepper-segment h-1.5 rounded-full lg:hidden ${done || active ? "bg-accent" : "bg-line"}`} aria-hidden="true" />
              <span className="flex items-center gap-2">
                {done ? (
                  <span className="hidden size-8 shrink-0 items-center justify-center rounded-full bg-accent text-on-accent lg:flex">
                    <IconCheck className="size-4" aria-hidden="true" />
                  </span>
                ) : active ? (
                  <span className="hidden size-8 shrink-0 items-center justify-center rounded-full border-2 border-accent bg-card text-sm font-bold text-accent-ink lg:flex">
                    {step}
                  </span>
                ) : (
                  <span className="hidden size-8 shrink-0 items-center justify-center rounded-full border border-line-strong bg-card text-sm font-semibold text-ink-2 lg:flex">
                    {step}
                  </span>
                )}
                <span className={`hidden text-sm font-semibold lg:inline ${done ? "text-ink" : active ? "font-bold text-accent-ink" : "text-ink-2"}`}>
                  {label}
                  {active ? <span className="sr-only"> (paso actual)</span> : done ? <span className="sr-only"> (completado)</span> : null}
                </span>
              </span>
              {step < total ? (
                <span className="stepper-connector mx-3 hidden h-px min-w-6 flex-1 bg-line lg:block" aria-hidden="true">
                  <span className={`stepper-connector-fill block h-full bg-accent ${done ? "w-full" : "w-0"}`} />
                </span>
              ) : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
