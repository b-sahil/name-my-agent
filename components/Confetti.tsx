"use client";

import { useEffect, useState } from "react";

const COLORS = ["#6d28d9", "#ec4899", "#f59e0b", "#10b981", "#0ea5e9", "#8b5cf6"];

interface Particle { id: number; left: number; delay: number; color: string; size: number; duration: number; }

export default function Confetti({ fire }: { fire: boolean }) {
  const [ps, setPs] = useState<Particle[]>([]);

  useEffect(() => {
    if (fire) {
      setPs(Array.from({ length: 35 }, (_, i) => ({
        id: i,
        left: 15 + Math.random() * 70,
        delay: Math.random() * 0.4,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        size: 5 + Math.random() * 6,
        duration: 1.2 + Math.random() * 0.8,
      })));
      const t = setTimeout(() => setPs([]), 2500);
      return () => clearTimeout(t);
    }
  }, [fire]);

  if (!ps.length) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {ps.map((p) => (
        <div
          key={p.id}
          style={{
            position: "absolute", left: `${p.left}%`, top: -10,
            width: p.size, height: p.size * 0.6,
            backgroundColor: p.color, borderRadius: 2,
            animation: `confettiFall ${p.duration}s ease-out ${p.delay}s both`,
          }}
        />
      ))}
    </div>
  );
}
