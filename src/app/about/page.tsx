"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useDemo } from "@/context/DemoContext";

const VALUES = [
  { icon: "🎯", title: "Customer Success", desc: "Every feature we build starts and ends with customer outcomes." },
  { icon: "💡", title: "Innovation", desc: "We push the boundaries of AI to automate what was previously manual." },
  { icon: "🤝", title: "Trust", desc: "Enterprise clients trust us with their most sensitive proposal data." },
  { icon: "🔒", title: "Security", desc: "SOC 2, ISO 27001, and GDPR compliance are foundational — not optional." },
  { icon: "🔍", title: "Transparency", desc: "Clear pricing, honest communication, and open product roadmaps." },
];

const BENEFITS = [
  { icon: "⚡", title: "Faster Proposal Creation", stat: "80%", desc: "Average reduction in proposal completion time" },
  { icon: "🎯", title: "Improved Accuracy", stat: "98.9%", desc: "AI-grounded response accuracy rate" },
  { icon: "🤖", title: "AI Automation", stat: "3x", desc: "More proposals completed per quarter" },
  { icon: "📚", title: "Centralized Knowledge", stat: "1", desc: "Single source of truth for all organizational content" },
];

const TIMELINE = [
  { year: "2023", event: "TenderFlow founded to solve the broken RFP response cycle" },
  { year: "2023", event: "First AI-powered RAG pipeline for proposal automation launched" },
  { year: "2024", event: "Knowledge Hub and Ask Genie AI co-pilot released" },
  { year: "2024", event: "SOC 2 Type II certification achieved" },
  { year: "2025", event: "500+ enterprise customers across 12 industries" },
  { year: "2025", event: "Series B funding to expand AI capabilities" },
];

export default function AboutPage() {
  const { activateFullWorkflow } = useDemo();

  return (
    <>
      <Navbar />
      <main className="pt-[68px] bg-[#f8fafc] text-slate-800 min-h-screen">

        {/* ─── Hero ─── */}
        <section className="bg-slate-950 text-white py-20 md:py-28 px-6 relative overflow-hidden">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-teal-500/10 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute top-0 right-10 w-72 h-72 bg-[#14FFEC]/5 rounded-full blur-[100px] pointer-events-none" />

          <div className="max-w-5xl mx-auto text-center relative z-10 space-y-6">
            <span className="text-[0.72rem] md:text-[0.78rem] bg-teal-500/15 text-teal-400 font-extrabold px-3.5 py-1.5 rounded-full uppercase tracking-wider border border-teal-500/20 inline-block">
              About TenderFlow
            </span>

            <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-[1.1] max-w-4xl mx-auto">
              AI-Powered RFP Automation Built for{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#14FFEC] to-teal-400">
                Modern Revenue Teams
              </span>
            </h1>

            <p className="text-[0.95rem] md:text-[1.15rem] text-slate-300 font-normal max-w-3xl mx-auto leading-relaxed">
              Helping organizations automate proposals, security reviews, and knowledge management — so teams can focus on winning.
            </p>

            <div className="pt-4 flex justify-center gap-4 flex-wrap">
              <button
                onClick={activateFullWorkflow}
                className="px-6 py-3 bg-[#0D7377] text-white text-[0.88rem] font-bold rounded-xl shadow-[0_4px_16px_rgba(13,115,119,0.3)] hover:bg-[#0a5f62] hover:shadow-[0_6px_24px_rgba(13,115,119,0.4)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
              >
                Book a Demo
              </button>
              <a
                href="#story"
                className="px-6 py-3 border border-slate-700 hover:border-teal-500 text-slate-300 hover:text-white text-[0.88rem] font-bold rounded-xl transition-all hover:bg-slate-900/40"
              >
                Our Story ↓
              </a>
            </div>
          </div>
        </section>

        {/* ─── Company Story ─── */}
        <section id="story" className="py-16 md:py-20 px-6 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center border-b border-slate-200/60">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#0D7377]" />
              <h3 className="text-[0.72rem] font-extrabold uppercase tracking-widest text-[#0D7377]">Our Story</h3>
            </div>

            <h2 className="text-[1.45rem] md:text-[1.8rem] font-extrabold text-slate-800 leading-tight">
              Why TenderFlow Was Created
            </h2>

            <div className="space-y-4 text-[0.88rem] text-slate-600 leading-relaxed">
              <p>
                Every enterprise revenue team faces the same hidden bottleneck: responding to RFPs, security questionnaires, and compliance reviews manually. Teams spend weeks searching through scattered documents, re-drafting the same answers, and waiting for SME approvals — losing deals in the process.
              </p>
              <p>
                TenderFlow was born from this frustration. Our founders spent years watching proposal teams drown in repetitive work while deals slipped away. We built an AI-powered platform that centralizes organizational knowledge, automates proposal responses with RAG-verified accuracy, and turns weeks of work into hours.
              </p>
              <p>
                Today, TenderFlow serves 500+ enterprise customers across financial services, healthcare, SaaS, and government sectors — helping teams respond 80% faster while maintaining 98.9% compliance accuracy.
              </p>
            </div>
          </div>

          {/* Timeline */}
          <div className="bg-slate-900 text-white rounded-3xl p-6 md:p-8 border border-slate-800 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-teal-500/10 rounded-full blur-[80px]" />
            <div className="space-y-5 relative z-10">
              <h3 className="text-[0.72rem] font-extrabold uppercase tracking-widest text-teal-400">Company Timeline</h3>
              <div className="space-y-3.5">
                {TIMELINE.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <span className="text-[0.72rem] font-mono font-bold text-teal-400 bg-teal-500/10 px-2 py-1 rounded-md flex-shrink-0 border border-teal-500/20">
                      {item.year}
                    </span>
                    <p className="text-[0.82rem] text-slate-300 leading-relaxed">{item.event}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ─── Mission & Vision ─── */}
        <section className="py-16 md:py-20 px-6 max-w-6xl mx-auto border-b border-slate-200/60">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white border border-slate-200/80 rounded-2xl p-8 shadow-sm hover:border-[#0D7377]/40 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-[#0D7377]/10 flex items-center justify-center text-xl mb-4">🚀</div>
              <h3 className="text-[0.72rem] font-extrabold uppercase tracking-widest text-[#0D7377] mb-2">Our Mission</h3>
              <h4 className="text-[1.15rem] font-bold text-slate-800 mb-3">Help organizations win more business through AI-powered automation.</h4>
              <p className="text-[0.85rem] text-slate-500 leading-relaxed">
                We exist to eliminate the proposal bottleneck — freeing revenue teams to focus on strategy, relationships, and closing deals instead of manual document assembly.
              </p>
            </div>

            <div className="bg-white border border-slate-200/80 rounded-2xl p-8 shadow-sm hover:border-[#0D7377]/40 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-[#0D7377]/10 flex items-center justify-center text-xl mb-4">🌍</div>
              <h3 className="text-[0.72rem] font-extrabold uppercase tracking-widest text-[#0D7377] mb-2">Our Vision</h3>
              <h4 className="text-[1.15rem] font-bold text-slate-800 mb-3">Become the operating system for proposal and knowledge management.</h4>
              <p className="text-[0.85rem] text-slate-500 leading-relaxed">
                Every organization deserves instant, accurate access to its own knowledge. We&apos;re building the intelligence layer that makes this possible — across every department, document, and deal.
              </p>
            </div>
          </div>
        </section>

        {/* ─── Core Values ─── */}
        <section className="py-16 md:py-20 px-6 max-w-6xl mx-auto border-b border-slate-200/60">
          <div className="text-center space-y-3 mb-12">
            <h3 className="text-[0.72rem] font-extrabold uppercase tracking-widest text-[#0D7377]">What Drives Us</h3>
            <h2 className="text-[1.45rem] md:text-[1.8rem] font-extrabold text-slate-800">Core Values</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {VALUES.map((val, idx) => (
              <div key={idx} className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm hover:border-[#0D7377]/60 hover:shadow-md transition-all text-center space-y-3">
                <div className="text-2xl">{val.icon}</div>
                <h4 className="font-bold text-[0.88rem] text-slate-800">{val.title}</h4>
                <p className="text-[0.78rem] text-slate-500 leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ─── Why Choose TenderFlow ─── */}
        <section className="py-16 md:py-20 px-6 max-w-6xl mx-auto border-b border-slate-200/60">
          <div className="text-center space-y-3 mb-12">
            <h3 className="text-[0.72rem] font-extrabold uppercase tracking-widest text-[#0D7377]">Proven Impact</h3>
            <h2 className="text-[1.45rem] md:text-[1.8rem] font-extrabold text-slate-800">Why Organizations Choose TenderFlow</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {BENEFITS.map((b, idx) => (
              <div key={idx} className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm hover:border-[#0D7377]/60 hover:shadow-md transition-all text-center space-y-3">
                <div className="text-2xl">{b.icon}</div>
                <div className="text-3xl font-black text-[#0D7377]">{b.stat}</div>
                <h4 className="font-bold text-[0.92rem] text-slate-800">{b.title}</h4>
                <p className="text-[0.78rem] text-slate-500 leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ─── CTA ─── */}
        <section className="py-20 px-6 max-w-5xl mx-auto text-center">
          <div className="bg-slate-950 text-white rounded-3xl p-8 md:p-14 border border-slate-800 shadow-2xl relative overflow-hidden space-y-6">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-teal-500/5 via-transparent to-transparent pointer-events-none" />

            <h2 className="text-2xl md:text-4xl font-black tracking-tight leading-tight max-w-3xl mx-auto relative z-10">
              Ready to Transform Your Proposal Workflow?
            </h2>
            <p className="text-[0.88rem] md:text-[0.98rem] text-slate-400 font-normal max-w-2xl mx-auto leading-relaxed relative z-10">
              Join 500+ enterprise teams using TenderFlow to win more business, faster.
            </p>
            <div className="pt-2 flex justify-center gap-3.5 flex-wrap relative z-10">
              <button
                onClick={activateFullWorkflow}
                className="px-6 py-3 bg-[#0D7377] text-white text-[0.88rem] font-bold rounded-xl shadow-md hover:bg-[#0a5f62] transition-colors cursor-pointer"
              >
                Book a Demo
              </button>
              <button
                onClick={activateFullWorkflow}
                className="px-6 py-3 border border-slate-700 hover:border-teal-500 text-slate-300 hover:text-white text-[0.88rem] font-bold rounded-xl transition-all"
              >
                Start Free Trial
              </button>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
