"use client";

import { useState, useEffect, useCallback } from "react";
import type { NameResult } from "@/lib/prompt";
import Toast from "./Toast";
import Confetti from "./Confetti";

interface Props {
  names: NameResult[];
  onRegenerate: () => void;
  onStartOver: () => void;
  loading: boolean;
}

const loadingMessages = [
  { emoji: "🧠", text: "Reading your agent's mind..." },
  { emoji: "🔮", text: "Consulting the naming oracle..." },
  { emoji: "✨", text: "Sprinkling creativity..." },
  { emoji: "⚡", text: "Almost there..." },
];

const accentColors = ["#6d28d9", "#ec4899", "#0ea5e9"];
const accentBgs = ["bg-violet-50", "bg-pink-50", "bg-sky-50"];
const accentTexts = ["text-violet-600", "text-pink-600", "text-sky-600"];

export default function Results({ names, onRegenerate, onStartOver, loading }: Props) {
  const [toastMsg, setToastMsg] = useState("");
  const [showToast, setShowToast] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [loadIdx, setLoadIdx] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [wasLoading, setWasLoading] = useState(true);

  useEffect(() => {
    const s = localStorage.getItem("agent-name-favorites");
    if (s) setFavorites(JSON.parse(s));
  }, []);

  useEffect(() => {
    if (loading) {
      setLoadIdx(0);
      const iv = setInterval(() => setLoadIdx((p) => (p + 1) % loadingMessages.length), 2000);
      return () => clearInterval(iv);
    }
  }, [loading]);

  useEffect(() => {
    if (wasLoading && !loading && names.length > 0) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 100);
    }
    setWasLoading(loading);
  }, [loading, names.length, wasLoading]);

  const handleKey = useCallback((e: KeyboardEvent) => {
    if (loading) return;
    if (e.key === "r" && !e.metaKey && !e.ctrlKey && !e.altKey) { e.preventDefault(); onRegenerate(); }
    if (e.key === "Escape") onStartOver();
  }, [loading, onRegenerate, onStartOver]);

  useEffect(() => {
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [handleKey]);

  const copy = async (name: string) => {
    await navigator.clipboard.writeText(name);
    setToastMsg(`"${name}" copied!`);
    setShowToast(true);
  };

  const toggleFav = (name: string) => {
    setFavorites((prev) => {
      const next = prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name];
      localStorage.setItem("agent-name-favorites", JSON.stringify(next));
      return next;
    });
  };

  const share = async () => {
    const text = names.map((n) => `${n.name} — ${n.meaning}`).join("\n");
    await navigator.clipboard.writeText(`Check out these AI agent names:\n\n${text}\n\nMade with Name My Agent`);
    setToastMsg("Copied for sharing!");
    setShowToast(true);
  };

  if (loading) {
    const msg = loadingMessages[loadIdx];
    return (
      <div className="space-y-6 anim-fade">
        <div className="text-center space-y-3">
          <div className="text-4xl" style={{ animation: "popIn 0.3s ease-out" }} key={loadIdx}>{msg.emoji}</div>
          <h2 className="text-lg font-bold text-slate-800">
            <span key={loadIdx} className="inline-block anim-fade">{msg.text}</span>
          </h2>
          {/* Progress */}
          <div className="w-40 h-1.5 mx-auto rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-violet-500 transition-all duration-500 ease-out"
              style={{ width: `${((loadIdx + 1) / loadingMessages.length) * 100}%` }}
            />
          </div>
        </div>
        <div className="space-y-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="result-card p-5">
              <div className="skeleton h-5 w-24 mb-3" />
              <div className="skeleton h-3.5 w-full mb-2" />
              <div className="skeleton h-3.5 w-2/3" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Confetti fire={showConfetti} />
      <Toast message={toastMsg} visible={showToast} onDone={() => setShowToast(false)} />

      <div className="text-center anim-fade">
        <h2 className="text-xl font-bold text-slate-900">Here they are ✨</h2>
        <p className="text-sm text-slate-400 mt-1">3 names, crafted for your creation.</p>
      </div>

      <div className="space-y-3">
        {names.map((item, i) => {
          const isFav = favorites.includes(item.name);
          return (
            <div key={i} className="result-card overflow-hidden anim-pop" style={{ animationDelay: `${i * 0.1}s` }}>
              {/* Color accent top bar */}
              <div className="h-1" style={{ background: accentColors[i] }} />

              <div className="p-5">
                <div className="flex items-start gap-3">
                  {/* Number badge */}
                  <div className={`w-8 h-8 rounded-lg ${accentBgs[i]} flex items-center justify-center shrink-0`}>
                    <span className={`text-sm font-bold ${accentTexts[i]}`}>{i + 1}</span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-extrabold text-slate-900 font-mono tracking-tight">{item.name}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed mt-1">{item.meaning}</p>
                  </div>

                  <div className="flex gap-1.5 shrink-0">
                    <button
                      onClick={() => toggleFav(item.name)}
                      className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
                        isFav ? "bg-pink-50" : "bg-slate-50 hover:bg-slate-100"
                      }`}
                      style={isFav ? { animation: "heartPop 0.3s ease-out" } : {}}
                      title={isFav ? "Unfavorite" : "Favorite"}
                    >
                      <span className={isFav ? "text-pink-500" : "text-slate-300"}>
                        {isFav ? "♥" : "♡"}
                      </span>
                    </button>
                    <button
                      onClick={() => copy(item.name)}
                      className="w-8 h-8 rounded-lg bg-slate-50 hover:bg-slate-100 flex items-center justify-center transition-colors"
                      title="Copy"
                    >
                      <svg className="w-3.5 h-3.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Actions */}
      <div className="flex gap-2.5 pt-2">
        <button onClick={onStartOver} className="btn-secondary flex-1 py-3 text-sm">↩ Start Over</button>
        <button onClick={onRegenerate} className="btn-primary flex-1 py-3 text-sm">🔄 Regenerate</button>
      </div>

      <button
        onClick={share}
        className="w-full py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-all"
      >
        📤 Share these names
      </button>

      {/* Keyboard hints */}
      <div className="text-center">
        <p className="text-[11px] text-slate-300 font-mono">
          <kbd className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-400 text-[10px]">R</kbd> regenerate
          <span className="mx-2 text-slate-200">·</span>
          <kbd className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-400 text-[10px]">Esc</kbd> start over
        </p>
      </div>

      {/* Favorites */}
      {favorites.length > 0 && (
        <div className="pt-3 mt-1 border-t border-slate-100">
          <p className="text-[10px] text-slate-300 uppercase tracking-[0.15em] font-semibold mb-2.5">♥ Saved names</p>
          <div className="flex flex-wrap gap-1.5">
            {favorites.map((fav) => (
              <span key={fav} className="tag font-mono">{fav}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
