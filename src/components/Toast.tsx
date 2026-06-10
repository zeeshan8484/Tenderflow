"use client";

import { useEffect } from "react";
import { useDemo } from "@/context/DemoContext";

export function Toast() {
  const { toast, hideToast } = useDemo();

  useEffect(() => {
    if (toast.show) {
      const timer = setTimeout(() => {
        hideToast();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [toast.show, hideToast]);

  if (!toast.show) return null;

  const bgColors = {
    success: "bg-emerald-500/95 border-emerald-400/30 text-white shadow-emerald-500/10",
    info: "bg-[#0D7377]/95 border-[#14FFEC]/30 text-white shadow-teal-500/10",
    warning: "bg-amber-500/95 border-amber-400/30 text-white shadow-amber-500/10"
  };

  const icons = {
    success: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    info: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    warning: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    )
  };

  return (
    <div className="fixed top-6 right-6 z-50 animate-[slideIn_0.3s_ease-out] max-w-md w-full">
      <div className={`flex items-start gap-3.5 p-4 rounded-xl border backdrop-blur-md shadow-lg transition-all ${bgColors[toast.type]}`}>
        <span className="flex-shrink-0 mt-0.5">{icons[toast.type]}</span>
        <div className="flex-1 text-[0.88rem] font-medium leading-normal">
          {toast.message}
        </div>
        <button
          onClick={hideToast}
          className="flex-shrink-0 text-white/70 hover:text-white transition-colors cursor-pointer"
        >
          <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
}
