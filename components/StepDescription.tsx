"use client";

const examples = [
  { text: "A CLI that reviews PRs", icon: "🔍" },
  { text: "A Slack bot for standups", icon: "💬" },
  { text: "An agent that monitors servers", icon: "🖥️" },
  { text: "A code explainer for legacy code", icon: "📖" },
];

interface Props {
  value: string;
  onChange: (value: string) => void;
  onNext: () => void;
}

export default function StepDescription({ value, onChange, onNext }: Props) {
  const maxLength = 500;

  return (
    <div className="space-y-5 anim-fade">
      <div className="text-center">
        <h2 className="text-xl font-bold text-slate-900">What are you building?</h2>
        <p className="text-sm text-slate-400 mt-1">Describe your agent in a sentence or two.</p>
      </div>

      <div>
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey && value.trim()) { e.preventDefault(); onNext(); }
          }}
          placeholder="e.g., An AI agent that turns Figma designs into production React code..."
          className="input-clean w-full h-28 p-4 resize-none text-sm leading-relaxed"
          maxLength={maxLength}
        />
        <div className="text-right mt-1">
          <span className="text-[11px] text-slate-300 font-mono">{value.length}/{maxLength}</span>
        </div>
      </div>

      <div>
        <p className="text-[11px] text-slate-300 font-semibold uppercase tracking-wider mb-2">Or try one</p>
        <div className="flex flex-wrap gap-2">
          {examples.map((ex) => (
            <button
              key={ex.text}
              onClick={() => onChange(ex.text)}
              className="tag hover:bg-violet-50 hover:border-violet-200 transition-colors cursor-pointer"
            >
              <span className="mr-1.5">{ex.icon}</span>
              {ex.text}
            </button>
          ))}
        </div>
      </div>

      <button onClick={onNext} disabled={!value.trim()} className="btn-primary w-full py-3 text-sm">
        Continue →
      </button>
    </div>
  );
}
