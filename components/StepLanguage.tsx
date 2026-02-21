"use client";

const languages = [
  { label: "English", desc: "Universal & clean", emoji: "🌎" },
  { label: "Japanese-inspired", desc: "Minimal & zen", emoji: "⛩️" },
  { label: "Latin / Greek", desc: "Timeless & grand", emoji: "🏛️" },
  { label: "Sanskrit-inspired", desc: "Spiritual & deep", emoji: "🕉️" },
  { label: "Surprise me", desc: "Mix it up!", emoji: "🎲" },
];

interface Props {
  value: string;
  onChange: (value: string) => void;
  onGenerate: () => void;
  onBack: () => void;
  loading: boolean;
}

export default function StepLanguage({ value, onChange, onGenerate, onBack, loading }: Props) {
  return (
    <div className="space-y-5 anim-fade">
      <div className="text-center">
        <h2 className="text-xl font-bold text-slate-900">Pick a flavor</h2>
        <p className="text-sm text-slate-400 mt-1">What linguistic style should inspire the name?</p>
      </div>

      <div className="space-y-2">
        {languages.map((l) => {
          const sel = value === l.label;
          return (
            <button
              key={l.label}
              onClick={() => onChange(l.label)}
              className={`chip w-full p-3.5 flex items-center gap-3 ${sel ? "chip-selected" : ""}`}
            >
              <span className="text-xl w-8 text-center">{l.emoji}</span>
              <div className="flex-1 text-left">
                <span className="text-sm font-semibold text-slate-800">{l.label}</span>
                <span className="text-[11px] text-slate-400 ml-2">{l.desc}</span>
              </div>
              {sel && (
                <div className="w-2.5 h-2.5 rounded-full bg-violet-600" />
              )}
            </button>
          );
        })}
      </div>

      <div className="flex gap-2.5 pt-1">
        <button onClick={onBack} disabled={loading} className="btn-secondary flex-1 py-3 text-sm">← Back</button>
        <button onClick={onGenerate} disabled={!value || loading} className="btn-primary flex-1 py-3 text-sm">
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <span className="flex gap-1">
                <span className="w-1.5 h-1.5 bg-white rounded-full" style={{ animation: "bounceDot 1.4s infinite ease-in-out -0.32s" }} />
                <span className="w-1.5 h-1.5 bg-white rounded-full" style={{ animation: "bounceDot 1.4s infinite ease-in-out -0.16s" }} />
                <span className="w-1.5 h-1.5 bg-white rounded-full" style={{ animation: "bounceDot 1.4s infinite ease-in-out 0s" }} />
              </span>
            </span>
          ) : "Generate ✨"}
        </button>
      </div>
    </div>
  );
}
