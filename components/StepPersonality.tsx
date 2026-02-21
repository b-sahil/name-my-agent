"use client";

const personalities = [
  { label: "Professional", desc: "Corporate & reliable", emoji: "💼", color: "#6366f1" },
  { label: "Playful", desc: "Fun & charismatic", emoji: "🎉", color: "#ec4899" },
  { label: "Technical", desc: "Precise & nerdy", emoji: "⚡", color: "#0ea5e9" },
  { label: "Friendly", desc: "Warm & inviting", emoji: "☀️", color: "#f59e0b" },
  { label: "Mysterious", desc: "Dark & intriguing", emoji: "🌙", color: "#8b5cf6" },
  { label: "Minimal", desc: "Sleek & clean", emoji: "◆", color: "#64748b" },
];

interface Props {
  value: string;
  onChange: (value: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function StepPersonality({ value, onChange, onNext, onBack }: Props) {
  return (
    <div className="space-y-5 anim-fade">
      <div className="text-center">
        <h2 className="text-xl font-bold text-slate-900">What&apos;s the vibe?</h2>
        <p className="text-sm text-slate-400 mt-1">Pick the energy your agent should radiate.</p>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {personalities.map((p) => {
          const sel = value === p.label;
          return (
            <button
              key={p.label}
              onClick={() => onChange(p.label)}
              className={`chip p-4 text-left relative ${sel ? "chip-selected" : ""}`}
              style={sel ? { borderColor: p.color, boxShadow: `0 0 0 3px ${p.color}18` } : {}}
            >
              <div className="text-2xl mb-1.5">{p.emoji}</div>
              <div className="text-sm font-bold text-slate-800">{p.label}</div>
              <div className="text-[11px] text-slate-400 mt-0.5">{p.desc}</div>
              {sel && (
                <div className="absolute top-3 right-3 w-5 h-5 rounded-full flex items-center justify-center" style={{ background: p.color }}>
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
            </button>
          );
        })}
      </div>

      <div className="flex gap-2.5">
        <button onClick={onBack} className="btn-secondary flex-1 py-3 text-sm">← Back</button>
        <button onClick={onNext} disabled={!value} className="btn-primary flex-1 py-3 text-sm">Continue →</button>
      </div>
    </div>
  );
}
