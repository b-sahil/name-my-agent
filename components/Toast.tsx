"use client";

import { useEffect, useState } from "react";

interface ToastProps {
  message: string;
  visible: boolean;
  onDone: () => void;
}

export default function Toast({ message, visible, onDone }: ToastProps) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (visible) {
      setShow(true);
      const t = setTimeout(() => { setShow(false); onDone(); }, 2200);
      return () => clearTimeout(t);
    }
  }, [visible, onDone]);

  if (!show) return null;

  return (
    <div className="fixed bottom-8 left-1/2 z-50" style={{ animation: "toastIn 2.2s ease-out both" }}>
      <div className="bg-slate-900 text-white px-5 py-3 rounded-full flex items-center gap-2 text-sm font-medium shadow-lg">
        <span className="text-emerald-400">✓</span>
        {message}
      </div>
    </div>
  );
}
