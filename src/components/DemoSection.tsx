"use client";

import { useState } from "react";
import { useDemo } from "@/context/DemoContext";

export function DemoSection() {
  const { activateFullWorkflow } = useDemo();
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    activateFullWorkflow();
    setTimeout(() => {
      setSubmitted(false);
      setName("");
      setEmail("");
      setCompany("");
    }, 4000);
  };

  return (
    <section id="demo" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-gradient-to-br from-[#0D7377] via-[#0a5f62] to-[#145a5c] rounded-[28px] p-16 grid md:grid-cols-2 gap-16 items-center relative overflow-hidden">
          {/* Decorative glow */}
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#14FFEC]/10 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-12 -left-12 w-48 h-48 rounded-full bg-[#14FFEC]/5 blur-2xl pointer-events-none" />

          {/* Left: form */}
          <div className="relative z-10">
            <h2 className="text-[clamp(1.8rem,3vw,2.4rem)] font-extrabold text-white tracking-tight leading-[1.2] mb-3">
              Ready to win more tenders?
            </h2>
            <p className="text-[0.95rem] text-white/70 leading-[1.7] mb-8">
              Join 3,000+ companies already using TenderFlow to respond faster and win more deals.
            </p>

            {submitted ? (
              <div className="flex items-center gap-3 bg-[#4ade80]/20 border border-[#4ade80]/40 rounded-xl px-5 py-4">
                <span className="text-[#4ade80] text-xl">✓</span>
                <p className="text-white font-semibold">
                  Thanks {name.split(" ")[0]}! We&apos;ll be in touch shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} id="demo-form" className="flex flex-col gap-3">
                <input
                  id="demo-name"
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="px-4 py-3.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 text-[0.9rem] outline-none focus:border-[#14FFEC] focus:bg-white/15 transition-all"
                />
                <input
                  id="demo-email"
                  type="email"
                  placeholder="Work email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="px-4 py-3.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 text-[0.9rem] outline-none focus:border-[#14FFEC] focus:bg-white/15 transition-all"
                />
                <input
                  id="demo-company"
                  type="text"
                  placeholder="Company name"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  required
                  className="px-4 py-3.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 text-[0.9rem] outline-none focus:border-[#14FFEC] focus:bg-white/15 transition-all"
                />
                <button
                  id="btn-cta-submit"
                  type="submit"
                  className="mt-1 px-7 py-4 bg-white text-[#0D7377] font-bold text-[0.95rem] rounded-xl shadow-[0_4px_16px_rgba(0,0,0,0.15)] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(0,0,0,0.2)] transition-all duration-200 cursor-pointer"
                >
                  Book My Demo →
                </button>
                <p className="text-[0.78rem] text-white/40 mt-1">
                  No credit card required. Free 14-day trial included.
                </p>
              </form>
            )}
          </div>

          {/* Right: stats */}
          <div className="relative z-10 flex flex-col gap-7">
            {[
              { num: "3,000+", label: "Companies using TenderFlow" },
              { num: "80%", label: "Average time saved on RFPs" },
              { num: "15%", label: "Higher win rates reported" },
            ].map(({ num, label }) => (
              <div key={num} className="text-center">
                <p className="text-[2.8rem] font-black text-white tracking-[-2px] leading-none mb-1">
                  {num}
                </p>
                <p className="text-[0.85rem] text-white/60">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
