"use client";

import { useState } from "react";
import Link from "next/link";

const tabs = [
  { id: "rfx", label: "AI-Powered RFx Management" },
  { id: "assistant", label: "AI Sales Assistant" },
  { id: "knowledge", label: "Knowledge Hub" },
  { id: "collab", label: "Seamless Collaboration" },
  { id: "proposals", label: "Automated Proposal Generation" },
];

/* ---- Panel: RFx ---- */
function RfxPanel() {
  return (
    <div className="rounded-2xl bg-[#fdf5e6] p-10 grid md:grid-cols-2 gap-10 items-center">
      <div>
        <p className="text-[0.72rem] font-semibold text-[#0D7377] uppercase tracking-widest mb-3">
          AI-Powered RFx Management
        </p>
        <h3 className="text-[clamp(1.6rem,3vw,2rem)] font-extrabold text-[#2d2d2d] tracking-tight leading-[1.2] mb-4">
          Complex RFPs<br />close 80% faster.
        </h3>
        <p className="text-[0.93rem] text-[#4a4a5a] leading-[1.7] mb-7">
          Automate RFx with smart mapping, context and instructions to deliver accurate responses in record time.
        </p>
        <div className="flex gap-3 flex-wrap">
          <Link href="#demo" className="px-5 py-2.5 bg-[#0D7377] text-white text-[0.88rem] font-semibold rounded-[9px] hover:bg-[#0a5f62] hover:-translate-y-0.5 transition-all">
            Book a Demo
          </Link>
          <Link href="#" className="px-5 py-2.5 border border-gray-200 text-[#2d2d2d] text-[0.88rem] font-semibold rounded-[9px] hover:border-[#0D7377] hover:text-[#0D7377] transition-all">
            Discover →
          </Link>
        </div>
      </div>
      {/* Mockup */}
      <div className="bg-white rounded-xl shadow-xl overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-100 bg-gray-50">
          <span className="text-2xl">📊</span>
          <div>
            <p className="font-semibold text-[0.85rem]">Acme Corp - RFP.xlsx</p>
            <p className="text-[0.72rem] text-gray-400">163 Questions</p>
          </div>
        </div>
        <div className="p-4 flex flex-col gap-3">
          {["How does your solution meet our business needs?", "What is your implementation methodology?"].map((q, i) => (
            <div key={i} className="flex gap-2.5 text-[0.78rem] text-[#4a4a5a] pb-2.5 border-b border-gray-100">
              <span className="font-bold text-[#0D7377] text-[0.72rem] flex-shrink-0 mt-0.5">Q{i + 1}</span>
              <p>{q}</p>
            </div>
          ))}
          <div className="bg-[#1a1a2e] text-white rounded-lg p-3">
            <div className="flex items-center gap-1.5 mb-2">
              <span className="w-2 h-2 rounded-full bg-[#14FFEC]" />
              <span className="text-[0.7rem] font-semibold text-[#14FFEC]">TenderFlow AI</span>
            </div>
            <p className="text-[0.74rem] leading-[1.5] opacity-90 mb-2">Our solution is designed to seamlessly integrate with your existing infrastructure...</p>
            <p className="text-[0.68rem] opacity-50">Reviewed by <span className="bg-[rgba(20,255,236,0.2)] text-[#14FFEC] px-1.5 py-0.5 rounded text-[0.68rem]">High confidence</span> from 2 sources</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---- Panel: AI Sales Assistant ---- */
function AssistantPanel() {
  return (
    <div className="rounded-2xl bg-[#f0f6ff] p-10 grid md:grid-cols-2 gap-10 items-center">
      <div>
        <p className="text-[0.72rem] font-semibold text-[#0D7377] uppercase tracking-widest mb-3">AI Sales Assistant</p>
        <h3 className="text-[clamp(1.6rem,3vw,2rem)] font-extrabold text-[#2d2d2d] tracking-tight leading-[1.2] mb-4">
          Stop searching.<br />Start answering.
        </h3>
        <p className="text-[0.93rem] text-[#4a4a5a] leading-[1.7] mb-7">
          Ask, verify and respond to questions instantly with AI grounded in your organisational knowledge.
        </p>
        <div className="flex gap-3">
          <Link href="#demo" className="px-5 py-2.5 bg-[#0D7377] text-white text-[0.88rem] font-semibold rounded-[9px] hover:bg-[#0a5f62] transition-all">Book a Demo</Link>
          <Link href="#" className="px-5 py-2.5 border border-gray-200 text-[#2d2d2d] text-[0.88rem] font-semibold rounded-[9px] hover:border-[#0D7377] hover:text-[#0D7377] transition-all">Discover →</Link>
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-xl p-5 flex flex-col gap-3">
        <div className="flex items-start gap-2 justify-end">
          <div className="bg-gray-50 rounded-xl rounded-br-none px-3.5 py-2.5 text-[0.82rem] text-[#2d2d2d] max-w-[75%]">What are the key features of our latest product?</div>
          <div className="w-8 h-8 rounded-full bg-[#fde8f5] flex-shrink-0 flex items-center justify-center text-base">👩</div>
        </div>
        <div className="flex items-start gap-2">
          <div className="w-8 h-8 rounded-full bg-[#0D7377] flex-shrink-0 flex items-center justify-center flex-shrink-0">
            <svg width="16" height="16" viewBox="0 0 32 32" fill="none"><path d="M8 10h10a2 2 0 0 1 2 2v0a2 2 0 0 1-2 2H8v-4z" fill="white"/><path d="M8 16h14a2 2 0 0 1 2 2v0a2 2 0 0 1-2 2H8v-4z" fill="white"/></svg>
          </div>
          <div className="bg-[#f0f7f7] rounded-xl rounded-bl-none px-3.5 py-2.5 text-[0.82rem] text-[#2d2d2d] max-w-[75%]">
            Robust data encryption, secure access controls, continuous monitoring, compliance with industry standards, and built-in privacy controls.
          </div>
        </div>
        <div className="flex items-start gap-2 justify-end">
          <div className="bg-gray-50 rounded-xl rounded-br-none px-3.5 py-2.5 text-[0.82rem] text-[#2d2d2d] max-w-[75%]">What are the key features of our HR Tool?</div>
          <div className="w-8 h-8 rounded-full bg-[#fde8f5] flex-shrink-0 flex items-center justify-center text-base">👩</div>
        </div>
      </div>
    </div>
  );
}

/* ---- Panel: Knowledge Hub ---- */
function KnowledgePanel() {
  return (
    <div className="rounded-2xl bg-[#eafaf1] p-10 grid md:grid-cols-2 gap-10 items-center">
      <div>
        <p className="text-[0.72rem] font-semibold text-[#0D7377] uppercase tracking-widest mb-3">Knowledge Hub</p>
        <h3 className="text-[clamp(1.6rem,3vw,2rem)] font-extrabold text-[#2d2d2d] tracking-tight leading-[1.2] mb-4">
          Centralised hub<br />for every answer.
        </h3>
        <p className="text-[0.93rem] text-[#4a4a5a] leading-[1.7] mb-7">
          A single source of truth that turns scattered knowledge into verified, ready-to-use answers.
        </p>
        <div className="flex gap-3">
          <Link href="#demo" className="px-5 py-2.5 bg-[#0D7377] text-white text-[0.88rem] font-semibold rounded-[9px] hover:bg-[#0a5f62] transition-all">Book a Demo</Link>
          <Link href="#" className="px-5 py-2.5 border border-gray-200 text-[#2d2d2d] text-[0.88rem] font-semibold rounded-[9px] hover:border-[#0D7377] hover:text-[#0D7377] transition-all">Discover →</Link>
        </div>
      </div>
      <div className="relative h-56 flex items-center justify-center">
        <svg className="absolute w-52 h-52" viewBox="0 0 200 200" aria-hidden="true">
          <circle cx="100" cy="100" r="70" fill="none" stroke="#0D7377" strokeWidth="1" strokeDasharray="5 5" opacity="0.25"/>
          <circle cx="100" cy="100" r="40" fill="none" stroke="#0D7377" strokeWidth="1" opacity="0.15"/>
        </svg>
        <div className="absolute w-14 h-14 bg-white rounded-full shadow-lg flex items-center justify-center z-10">
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none"><rect width="32" height="32" rx="7" fill="#0D7377"/><path d="M8 10h10a2 2 0 0 1 2 2v0a2 2 0 0 1-2 2H8v-4z" fill="white"/><path d="M8 16h14a2 2 0 0 1 2 2v0a2 2 0 0 1-2 2H8v-4z" fill="white"/></svg>
        </div>
        {[
          { label: "Tribal Knowledge", pos: "top-2 left-4", emoji: "📝" },
          { label: "Team Stack", pos: "top-2 right-4", emoji: "👥" },
          { label: "Past Deals & CRM", pos: "bottom-2 left-4", emoji: "🗂️" },
          { label: "Cloud Docs", pos: "bottom-2 right-4", emoji: "☁️" },
        ].map(({ label, pos, emoji }) => (
          <div key={label} className={`absolute ${pos} bg-white rounded-xl shadow px-2.5 py-1.5 text-center z-10`}>
            <span className="text-base block">{emoji}</span>
            <p className="text-[0.68rem] font-semibold text-[#2d2d2d] leading-tight mt-0.5">{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---- Panel: Collaboration ---- */
function CollabPanel() {
  return (
    <div className="rounded-2xl bg-[#fffbee] p-10 grid md:grid-cols-2 gap-10 items-center">
      <div>
        <p className="text-[0.72rem] font-semibold text-[#0D7377] uppercase tracking-widest mb-3">Seamless Collaboration</p>
        <h3 className="text-[clamp(1.6rem,3vw,2rem)] font-extrabold text-[#2d2d2d] tracking-tight leading-[1.2] mb-4">
          Edit together.<br />Approve faster.
        </h3>
        <p className="text-[0.93rem] text-[#4a4a5a] leading-[1.7] mb-7">
          Collaborate across teams in one place bringing sales, legal, security, and product together to move work forward efficiently.
        </p>
        <div className="flex gap-3">
          <Link href="#demo" className="px-5 py-2.5 bg-[#0D7377] text-white text-[0.88rem] font-semibold rounded-[9px] hover:bg-[#0a5f62] transition-all">Book a Demo</Link>
          <Link href="#" className="px-5 py-2.5 border border-gray-200 text-[#2d2d2d] text-[0.88rem] font-semibold rounded-[9px] hover:border-[#0D7377] hover:text-[#0D7377] transition-all">Discover →</Link>
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-xl p-5 flex flex-col gap-3.5">
        <div className="flex gap-3 items-start">
          <span className="font-bold text-gray-300 text-[0.75rem] flex-shrink-0">01</span>
          <p className="text-[0.82rem] text-[#4a4a5a]">
            Describe your incident response plan and how it complies with{" "}
            <mark className="bg-yellow-100 text-[#2d2d2d] rounded px-0.5">regulatory requirements</mark>.
          </p>
        </div>
        <div className="flex items-center gap-2.5 bg-[#1a1a2e] text-white rounded-xl px-3.5 py-2.5 self-start">
          <div className="w-8 h-8 rounded-full bg-[#0D7377] flex items-center justify-center text-[0.65rem] font-bold flex-shrink-0">AJ</div>
          <div>
            <p className="font-semibold text-[0.82rem]">Aluya John</p>
            <p className="text-[0.72rem] opacity-60">Information Security</p>
          </div>
        </div>
        <div className="flex gap-3 items-start">
          <span className="font-bold text-gray-300 text-[0.75rem] flex-shrink-0">02</span>
          <p className="text-[0.82rem] text-[#4a4a5a]">What measures are in place to ensure compliance with GDPR and other privacy regulations?</p>
        </div>
      </div>
    </div>
  );
}

/* ---- Panel: Proposals ---- */
function ProposalsPanel() {
  return (
    <div className="rounded-2xl bg-[#eef5ff] p-10 grid md:grid-cols-2 gap-10 items-center">
      <div>
        <p className="text-[0.72rem] font-semibold text-[#0D7377] uppercase tracking-widest mb-3">Automated Proposal Generation</p>
        <h3 className="text-[clamp(1.6rem,3vw,2rem)] font-extrabold text-[#2d2d2d] tracking-tight leading-[1.2] mb-4">
          Generate winning<br />proposals instantly.
        </h3>
        <p className="text-[0.93rem] text-[#4a4a5a] leading-[1.7] mb-7">
          Create tailored, professional proposals in minutes using AI trained on your best-performing responses and company data.
        </p>
        <div className="flex gap-3">
          <Link href="#demo" className="px-5 py-2.5 bg-[#0D7377] text-white text-[0.88rem] font-semibold rounded-[9px] hover:bg-[#0a5f62] transition-all">Book a Demo</Link>
          <Link href="#" className="px-5 py-2.5 border border-gray-200 text-[#2d2d2d] text-[0.88rem] font-semibold rounded-[9px] hover:border-[#0D7377] hover:text-[#0D7377] transition-all">Discover →</Link>
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-xl p-5 flex flex-col gap-3">
        {[
          { label: "RFP Imported", sub: "42 questions detected", done: true },
          { label: "AI Drafting", sub: "36/42 answers completed", done: true },
          { label: "Review & Export", sub: "Ready in 2 minutes", done: false },
        ].map(({ label, sub, done }) => (
          <div key={label} className="flex items-center gap-3.5 pb-3 border-b border-gray-100 last:border-0">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-[0.85rem] flex-shrink-0 ${done ? "bg-[#4ade80]" : "bg-[#0D7377]"} ${!done ? "pulse-step" : ""}`}>
              {done ? "✓" : "⚡"}
            </div>
            <div>
              <p className="font-semibold text-[0.85rem]">{label}</p>
              <p className="text-[0.75rem] text-gray-400">{sub}</p>
            </div>
          </div>
        ))}
        <div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden mb-1.5">
            <div className="progress-fill h-full bg-gradient-to-r from-[#0D7377] to-[#14FFEC] rounded-full" />
          </div>
          <span className="text-[0.75rem] text-gray-400">86% Complete</span>
        </div>
      </div>
    </div>
  );
}

const panelComponents: Record<string, React.FC> = {
  rfx: RfxPanel,
  assistant: AssistantPanel,
  knowledge: KnowledgePanel,
  collab: CollabPanel,
  proposals: ProposalsPanel,
};

export function Features() {
  const [activeTab, setActiveTab] = useState("rfx");
  const ActivePanel = panelComponents[activeTab];

  return (
    <section id="platform" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-[clamp(2rem,4vw,2.8rem)] font-extrabold text-[#2d2d2d] tracking-tight leading-[1.2] mb-4">
            Bring{" "}
            <em className="font-[var(--font-lora)] text-[#0D7377]" style={{ fontStyle: "italic" }}>
              speed and control
            </em>
            <br />
            to complex tender cycles.
          </h2>
          <p className="text-[1rem] text-[#4a4a5a] leading-[1.7]">
            Unlock faster, smarter tender cycles with<br />
            TenderFlow&apos;s secure automation.
          </p>
        </div>

        {/* Layout: sidebar + panel */}
        <div className="grid lg:grid-cols-[220px_1fr] gap-10 items-start">
          {/* Sidebar nav */}
          <div className="lg:sticky lg:top-[88px] flex flex-row flex-wrap lg:flex-col gap-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                id={`fnav-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 px-4 py-3 text-left text-[0.88rem] rounded-lg transition-all duration-200 font-normal cursor-pointer ${
                  activeTab === tab.id
                    ? "text-[#2d2d2d] font-semibold"
                    : "text-gray-400 hover:text-[#2d2d2d] hover:bg-gray-50"
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full flex-shrink-0 transition-colors ${
                    activeTab === tab.id ? "bg-[#0D7377]" : "bg-transparent"
                  }`}
                />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Panel */}
          <div>
            <ActivePanel />
          </div>
        </div>
      </div>
    </section>
  );
}
