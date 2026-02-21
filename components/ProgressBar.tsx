"use client";

const steps = ["Describe", "Vibe", "Flavor", "Names"];

export default function ProgressBar({ currentStep }: { currentStep: number }) {
  return (
    <div className="flex items-center justify-center mb-8">
      {steps.map((label, i) => {
        const n = i + 1;
        const active = n === currentStep;
        const done = n < currentStep;

        return (
          <div key={label} className="flex items-center">
            <div className="flex flex-col items-center gap-1.5">
              <div className={`step-pill ${active ? "step-pill-active" : done ? "step-pill-done" : "step-pill-pending"}`}>
                {done ? (
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                ) : n}
              </div>
              <span className={`text-[10px] font-semibold tracking-wide ${active ? "text-violet-700" : done ? "text-emerald-600" : "text-slate-300"}`}>
                {label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className={`step-connector mx-2.5 mb-5 ${done ? "step-connector-done" : ""}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}
