"use client";

import React, { useState, useMemo } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useDemo } from "@/context/DemoContext";

const FAQ_CATEGORIES = ["All", "Product", "Pricing", "Security", "Integrations", "AI Features", "Account Management"];

const FAQS = [
  { q: "What is TenderFlow?", a: "TenderFlow is an AI-powered platform that automates RFP, RFI, DDQ, and security questionnaire responses. It centralizes organizational knowledge and uses RAG (Retrieval-Augmented Generation) technology to generate verified, source-cited proposal answers.", cat: "Product" },
  { q: "How does the AI generate responses?", a: "TenderFlow uses a RAG pipeline that searches your Knowledge Hub for relevant content, then generates responses grounded in your verified organizational data. Every response includes source citations, and no answer is fabricated — if information isn't found in your knowledge base, the system transparently reports it.", cat: "AI Features" },
  { q: "What document formats does TenderFlow support?", a: "TenderFlow supports Word (.docx), PDF, Excel (.xlsx), PowerPoint (.pptx), and plain text uploads. Our document parser extracts questions, tables, and metadata automatically for structured processing.", cat: "Product" },
  { q: "How much does TenderFlow cost?", a: "TenderFlow offers three plans: Starter ($99/mo per user), Professional ($249/mo per user), and Enterprise (custom pricing). All plans include a 14-day free trial. Volume discounts are available for teams of 10+.", cat: "Pricing" },
  { q: "Is there a free trial?", a: "Yes! All plans include a 14-day free trial with full feature access. No credit card required to start. You can also request a personalized demo with our sales team.", cat: "Pricing" },
  { q: "How is my data secured?", a: "TenderFlow uses AES-256 encryption at rest, TLS 1.3 in transit, and operates on SOC 2 Type II certified infrastructure. We support SSO/SAML, RBAC, and provide complete audit logs. See our Security page for full details.", cat: "Security" },
  { q: "Is TenderFlow SOC 2 compliant?", a: "Yes. TenderFlow holds SOC 2 Type II certification. Our annual audit report is available under NDA. We also align with ISO 27001 and support GDPR and HIPAA requirements.", cat: "Security" },
  { q: "What integrations does TenderFlow support?", a: "TenderFlow integrates with Salesforce, HubSpot, Microsoft Dynamics 365, Slack, Microsoft Teams, Jira, SharePoint, Google Workspace, and 40+ other enterprise tools via our REST API and webhook system.", cat: "Integrations" },
  { q: "Can I connect TenderFlow to my CRM?", a: "Yes. Native integrations are available for Salesforce, HubSpot, and Microsoft Dynamics 365. Our API also supports custom CRM integrations with webhooks for deal and opportunity syncing.", cat: "Integrations" },
  { q: "What is the Knowledge Hub?", a: "The Knowledge Hub is TenderFlow's centralized content repository where you store all organizational knowledge — policies, product specs, compliance docs, case studies, and past proposals. The AI searches this hub to generate accurate, grounded responses.", cat: "AI Features" },
  { q: "Can I use TenderFlow for security questionnaires?", a: "Absolutely. TenderFlow specializes in security questionnaire automation. Upload SOC 2 reports, ISO 27001 controls, GDPR policies, and other compliance documentation, and the AI will auto-complete vendor security assessments.", cat: "AI Features" },
  { q: "How do I manage team members?", a: "Admins can invite team members, assign roles (Admin, Manager, Contributor, Viewer), and manage permissions through the Organization Settings panel. SCIM provisioning is supported for automated user management.", cat: "Account Management" },
  { q: "Can I export proposals?", a: "Yes. TenderFlow supports exporting completed proposals to Word (.docx), PDF, and Excel (.xlsx) formats. Branded export templates with your company logo and formatting are available on Professional and Enterprise plans.", cat: "Product" },
  { q: "What AI models does TenderFlow use?", a: "TenderFlow uses a proprietary RAG pipeline built on top of large language models. All inference happens within your dedicated tenant environment, and no customer data is used for model training.", cat: "AI Features" },
  { q: "How do I cancel my subscription?", a: "You can cancel anytime from your Account Settings. Your data remains accessible for 30 days after cancellation. Enterprise customers should contact their account manager for contract terms.", cat: "Account Management" },
];

const POPULAR_QUESTIONS = [
  "What is TenderFlow?",
  "How does the AI generate responses?",
  "How much does TenderFlow cost?",
  "Is TenderFlow SOC 2 compliant?",
  "What integrations does TenderFlow support?",
];

export default function FAQPage() {
  const { activateFullWorkflow } = useDemo();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const filtered = useMemo(() => {
    return FAQS.filter((faq) => {
      const matchCat = activeCategory === "All" || faq.cat === activeCategory;
      const matchSearch = search === "" || faq.q.toLowerCase().includes(search.toLowerCase()) || faq.a.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [search, activeCategory]);

  return (
    <>
      <Navbar />
      <main className="pt-[68px] bg-[#f8fafc] text-slate-800 min-h-screen">

        {/* ─── Hero ─── */}
        <section className="bg-slate-950 text-white py-20 md:py-28 px-6 relative overflow-hidden">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-teal-500/10 rounded-full blur-[120px] pointer-events-none" />
          <div className="max-w-5xl mx-auto text-center relative z-10 space-y-6">
            <span className="text-[0.72rem] md:text-[0.78rem] bg-teal-500/15 text-teal-400 font-extrabold px-3.5 py-1.5 rounded-full uppercase tracking-wider border border-teal-500/20 inline-block">
              Help Center
            </span>
            <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-[1.1]">
              Frequently Asked{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#14FFEC] to-teal-400">Questions</span>
            </h1>
            <p className="text-[0.95rem] md:text-[1.15rem] text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Find quick answers to common questions about TenderFlow — or ask our AI assistant for instant help.
            </p>

            {/* Search bar in hero */}
            <div className="max-w-xl mx-auto pt-4">
              <div className="relative">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                  <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2"/>
                  <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                <input
                  type="text"
                  placeholder="Search FAQs..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-11 pr-4 py-3.5 bg-white/10 backdrop-blur-sm border border-slate-700 rounded-xl text-[0.88rem] text-white placeholder:text-slate-500 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-all"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ─── Popular Questions ─── */}
        <section className="py-8 px-6 max-w-4xl mx-auto">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2.5 h-2.5 rounded-full bg-[#0D7377]" />
            <h3 className="text-[0.72rem] font-extrabold uppercase tracking-widest text-[#0D7377]">Popular Questions</h3>
          </div>
          <div className="flex gap-2 flex-wrap">
            {POPULAR_QUESTIONS.map((pq, idx) => (
              <button
                key={idx}
                onClick={() => { setSearch(pq); setActiveCategory("All"); }}
                className="px-3.5 py-2 bg-white border border-slate-200 rounded-xl text-[0.78rem] font-medium text-slate-600 hover:border-[#0D7377]/40 hover:text-[#0D7377] transition-all cursor-pointer"
              >
                {pq}
              </button>
            ))}
          </div>
        </section>

        {/* ─── Category Filter ─── */}
        <section className="px-6 max-w-4xl mx-auto pb-4">
          <div className="flex gap-2 flex-wrap">
            {FAQ_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-[0.78rem] font-bold transition-all cursor-pointer ${
                  activeCategory === cat
                    ? "bg-[#0D7377] text-white shadow-sm"
                    : "bg-white border border-slate-200 text-slate-600 hover:border-[#0D7377]/40"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* ─── FAQ List ─── */}
        <section className="py-8 px-6 max-w-4xl mx-auto">
          {filtered.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-4xl mb-4">🔍</div>
              <p className="text-slate-500 text-[0.9rem]">No FAQs match your search. Try a different query or ask our AI assistant.</p>
              <button onClick={activateFullWorkflow} className="mt-4 px-5 py-2.5 bg-[#0D7377] text-white text-[0.85rem] font-bold rounded-xl hover:bg-[#0a5f62] transition-colors cursor-pointer">
                Ask Genie AI
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {filtered.map((faq, idx) => (
                <div key={idx} className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm">
                  <button
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full flex items-center justify-between p-5 text-left hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-[0.68rem] font-bold text-[#0D7377] bg-[#0D7377]/8 px-2 py-0.5 rounded-full flex-shrink-0">{faq.cat}</span>
                      <span className="font-bold text-[0.88rem] text-slate-800">{faq.q}</span>
                    </div>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className={`transition-transform flex-shrink-0 ml-3 ${openFaq === idx ? "rotate-180" : ""}`}>
                      <path d="M6 9l6 6 6-6" stroke="#0D7377" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                  {openFaq === idx && (
                    <div className="px-5 pb-5 text-[0.85rem] text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        {/* ─── AI Assistant CTA ─── */}
        <section className="py-16 px-6 max-w-4xl mx-auto border-t border-slate-200/60">
          <div className="bg-slate-900 text-white rounded-3xl p-8 md:p-12 border border-slate-800 shadow-xl relative overflow-hidden text-center space-y-5">
            <div className="absolute top-0 right-0 w-48 h-48 bg-teal-500/10 rounded-full blur-[80px]" />
            <div className="text-4xl relative z-10">🧞</div>
            <h3 className="text-xl md:text-2xl font-bold relative z-10">Can&apos;t find your answer?</h3>
            <p className="text-[0.85rem] text-slate-400 max-w-lg mx-auto relative z-10">
              Ask Genie AI — our intelligent assistant searches all documentation, FAQs, and knowledge base articles to find exactly what you need.
            </p>
            <button onClick={activateFullWorkflow} className="px-6 py-3 bg-[#0D7377] text-white text-[0.88rem] font-bold rounded-xl hover:bg-[#0a5f62] transition-colors cursor-pointer relative z-10">
              Ask Genie AI
            </button>
          </div>
        </section>

        {/* ─── CTA ─── */}
        <section className="py-16 px-6 max-w-5xl mx-auto text-center">
          <div className="bg-slate-950 text-white rounded-3xl p-8 md:p-14 border border-slate-800 shadow-2xl relative overflow-hidden space-y-6">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-teal-500/5 via-transparent to-transparent pointer-events-none" />
            <h2 className="text-2xl md:text-4xl font-black tracking-tight leading-tight max-w-3xl mx-auto relative z-10">
              Ready to See TenderFlow in Action?
            </h2>
            <div className="pt-2 flex justify-center gap-3.5 flex-wrap relative z-10">
              <button onClick={activateFullWorkflow} className="px-6 py-3 bg-[#0D7377] text-white text-[0.88rem] font-bold rounded-xl shadow-md hover:bg-[#0a5f62] transition-colors cursor-pointer">
                Book a Demo
              </button>
              <button onClick={activateFullWorkflow} className="px-6 py-3 border border-slate-700 hover:border-teal-500 text-slate-300 hover:text-white text-[0.88rem] font-bold rounded-xl transition-all">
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
