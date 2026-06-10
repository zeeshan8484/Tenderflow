"use client";

import { useEffect, useRef, useState } from "react";

function useCountUp(target: number, suffix: string, inView: boolean) {
  const [value, setValue] = useState("0" + suffix);

  useEffect(() => {
    if (!inView) return;
    const duration = 1800;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      setValue(current + suffix);
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, target, suffix]);

  return value;
}

function StatItem({
  number,
  suffix,
  label,
}: {
  number: number;
  suffix: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const displayValue = useCountUp(number, suffix, inView);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); observer.disconnect(); } },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="flex-1 text-center px-8 py-6">
      <p className="text-[clamp(2.2rem,4vw,3rem)] font-black text-[#2d2d2d] tracking-[-2px] leading-none mb-2">
        {displayValue}
      </p>
      <p className="text-[0.9rem] text-gray-400 font-medium">{label}</p>
    </div>
  );
}

export function Stats() {
  return (
    <section id="stats" className="py-16 bg-white border-b border-gray-100">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row items-center justify-center">
          <StatItem number={80} suffix="%" label="Faster RFP Responses" />
          <div className="hidden sm:block w-px h-16 bg-gray-200" />
          <div className="sm:hidden w-16 h-px bg-gray-200" />
          <StatItem number={5} suffix="x" label="More responses produced" />
          <div className="hidden sm:block w-px h-16 bg-gray-200" />
          <div className="sm:hidden w-16 h-px bg-gray-200" />
          <StatItem number={15} suffix="%" label="Higher win rates" />
        </div>
      </div>
    </section>
  );
}
