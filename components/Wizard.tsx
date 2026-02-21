"use client";

import { useState, useEffect } from "react";
import ProgressBar from "./ProgressBar";
import StepDescription from "./StepDescription";
import StepPersonality from "./StepPersonality";
import StepLanguage from "./StepLanguage";
import Results from "./Results";
import type { NameResult } from "@/lib/prompt";

export default function Wizard() {
  const [step, setStep] = useState(1);
  const [description, setDescription] = useState("");
  const [personality, setPersonality] = useState("");
  const [language, setLanguage] = useState("");
  const [results, setResults] = useState<NameResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [boops, setBoops] = useState(0);
  const [booping, setBooping] = useState(false);

  useEffect(() => {
    const s = localStorage.getItem("agent-namer-boops");
    if (s) setBoops(parseInt(s, 10));
  }, []);

  const boop = () => {
    setBooping(true);
    const next = boops + 1;
    setBoops(next);
    localStorage.setItem("agent-namer-boops", String(next));
    setTimeout(() => setBooping(false), 500);
  };

  const generateNames = async () => {
    setLoading(true);
    setError("");
    setStep(4);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description, personality, language }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      setResults(data.names);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to generate names");
      setStep(3);
    } finally {
      setLoading(false);
    }
  };

  const startOver = () => {
    setStep(1);
    setDescription("");
    setPersonality("");
    setLanguage("");
    setResults([]);
    setError("");
  };

  return (
    <div className="bg-dots min-h-screen flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-lg">

        {/* Header */}
        <div className="text-center mb-6">
          <button
            onClick={boop}
            className={`text-5xl select-none inline-block mb-3 cursor-pointer ${booping ? "anim-wiggle" : "hover:scale-110 transition-transform"}`}
            title={boops > 0 ? `${boops} boop${boops !== 1 ? "s" : ""}` : "Boop me!"}
          >
            🤖
          </button>
          {boops >= 5 && <div className="text-[10px] text-slate-300 font-mono -mt-1 mb-1">{boops} boops</div>}
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Name My Agent
          </h1>
          <p className="mt-1.5 text-sm text-slate-400">
            Give your AI creation a name it deserves
          </p>
        </div>

        {/* Card */}
        <div className="card p-6 sm:p-8">
          <ProgressBar currentStep={step} />

          {error && (
            <div className="mb-5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm font-medium">
              {error}
            </div>
          )}

          {step === 1 && <StepDescription value={description} onChange={setDescription} onNext={() => setStep(2)} />}
          {step === 2 && <StepPersonality value={personality} onChange={setPersonality} onNext={() => setStep(3)} onBack={() => setStep(1)} />}
          {step === 3 && <StepLanguage value={language} onChange={setLanguage} onGenerate={generateNames} onBack={() => setStep(2)} loading={loading} />}
          {step === 4 && <Results names={results} onRegenerate={generateNames} onStartOver={startOver} loading={loading} />}
        </div>

        <p className="text-center mt-6 text-[11px] text-slate-300">
          Powered by Claude
        </p>
      </div>
    </div>
  );
}
