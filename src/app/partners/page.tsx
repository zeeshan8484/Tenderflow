"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useDemo } from "@/context/DemoContext";

const PARTNER_TYPES = [
  { icon: "🔗", title: "Referral Partners", desc: "Refer enterprise customers and earn recurring commissions on every closed deal. Perfect for consultants and advisors with existing client networks.", benefits: ["15-25% recurring commission", "Dedicated partner portal", "Co-branded landing pages", "Lead tracking dashboard"] },
  { icon: "⚙️", title: "Technology Partners", desc: "Build integrations with TenderFlow APIs and marketplace connectors. Join our ecosystem of 50+ enterprise tools.", benefits: ["Full API access & SDKs", "Technical sandbox environment", "Joint product roadmap input", "Marketplace listing"] },
  { icon: "💼", title: "Consulting Partners", desc: "Provide implementation, onboarding, and optimization services for TenderFlow customers. Become a certified deployment partner.", benefits: ["Certified partner badge", "Implementation playbooks", "Priority support channel", "Training & certification"] },
  { icon: "🏢", title: "Reseller Partners", desc: "Sell TenderFlow solutions to your customer base with volume-based pricing and white-label options for managed service providers.", benefits: ["Volume discount pricing", "White-label options", "Sales enablement kit", "Quarterly business reviews"] },
];

const BENEFITS = [
  { icon: "💰", title: "Revenue Sharing", desc: "Earn competitive commissions on referrals and resales with transparent tracking." },
  { icon: "📣", title: "Marketing Support", desc: "Co-marketing programs, joint webinars, and campaign asset libraries." },
  { icon: "👤", title: "Dedicated Partner Manager", desc: "Your own partner success manager for strategy, pipeline, and support." },
  { icon: "🤝", title: "Co-Selling Opportunities", desc: "Joint selling motions with TenderFlow sales team on enterprise accounts." },
];

export default function PartnersPage() {
  const { activateFullWorkflow } = useDemo();
  const [form, setForm] = useState({ company: "", website: "", industry: "", name: "", email: "", type: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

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
              Partner Program
            </span>
            <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-[1.1] max-w-4xl mx-auto">
              Grow Your Business with{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#14FFEC] to-teal-400">TenderFlow</span>
            </h1>
            <p className="text-[0.95rem] md:text-[1.15rem] text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Join our partner ecosystem — earn commissions, build integrations, and deliver AI-powered proposal automation to your clients.
            </p>
            <div className="pt-4 flex justify-center gap-4 flex-wrap">
              <a href="#apply" className="px-6 py-3 bg-[#0D7377] text-white text-[0.88rem] font-bold rounded-xl shadow-[0_4px_16px_rgba(13,115,119,0.3)] hover:bg-[#0a5f62] transition-all cursor-pointer">
                Apply Now
              </a>
              <a href="#types" className="px-6 py-3 border border-slate-700 hover:border-teal-500 text-slate-300 hover:text-white text-[0.88rem] font-bold rounded-xl transition-all hover:bg-slate-900/40">
                Explore Partner Types ↓
              </a>
            </div>
          </div>
        </section>

        {/* ─── Partner Types ─── */}
        <section id="types" className="py-16 md:py-20 px-6 max-w-6xl mx-auto border-b border-slate-200/60">
          <div className="text-center space-y-3 mb-12">
            <h3 className="text-[0.72rem] font-extrabold uppercase tracking-widest text-[#0D7377]">Partner Types</h3>
            <h2 className="text-[1.45rem] md:text-[1.8rem] font-extrabold text-slate-800">Choose Your Partnership Model</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PARTNER_TYPES.map((pt, idx) => (
              <div key={idx} className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm hover:border-[#0D7377]/60 hover:shadow-md transition-all space-y-4">
                <div className="flex items-center gap-3">
                  <div className="text-2xl">{pt.icon}</div>
                  <h4 className="font-bold text-[1rem] text-slate-800">{pt.title}</h4>
                </div>
                <p className="text-[0.82rem] text-slate-500 leading-relaxed">{pt.desc}</p>
                <ul className="grid grid-cols-2 gap-2">
                  {pt.benefits.map((b, i) => (
                    <li key={i} className="flex items-center gap-2 text-[0.78rem] text-slate-600">
                      <span className="text-[#0D7377]">✓</span> {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ─── Benefits ─── */}
        <section className="py-16 md:py-20 px-6 max-w-6xl mx-auto border-b border-slate-200/60">
          <div className="text-center space-y-3 mb-12">
            <h3 className="text-[0.72rem] font-extrabold uppercase tracking-widest text-[#0D7377]">Why Partner With Us</h3>
            <h2 className="text-[1.45rem] md:text-[1.8rem] font-extrabold text-slate-800">Partner Benefits</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {BENEFITS.map((b, idx) => (
              <div key={idx} className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm hover:border-[#0D7377]/60 hover:shadow-md transition-all text-center space-y-3">
                <div className="text-2xl">{b.icon}</div>
                <h4 className="font-bold text-[0.92rem] text-slate-800">{b.title}</h4>
                <p className="text-[0.78rem] text-slate-500 leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ─── Application Form ─── */}
        <section id="apply" className="py-16 md:py-20 px-6 max-w-3xl mx-auto">
          <div className="text-center space-y-3 mb-12">
            <h3 className="text-[0.72rem] font-extrabold uppercase tracking-widest text-[#0D7377]">Join Our Ecosystem</h3>
            <h2 className="text-[1.45rem] md:text-[1.8rem] font-extrabold text-slate-800">Apply to Partner Program</h2>
          </div>

          {submitted ? (
            <div className="bg-white border border-emerald-200 rounded-2xl p-8 text-center space-y-4 shadow-sm">
              <div className="text-4xl">🎉</div>
              <h3 className="text-xl font-bold text-slate-800">Application Submitted!</h3>
              <p className="text-[0.88rem] text-slate-500">Our partner team will review your application and reach out within 2 business days.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white border border-slate-200/80 rounded-2xl p-6 md:p-8 shadow-sm space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[0.78rem] font-bold text-slate-600">Company Name *</label>
                  <input required value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-[0.85rem] focus:outline-none focus:border-[#0D7377] focus:ring-2 focus:ring-[#0D7377]/10" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[0.78rem] font-bold text-slate-600">Website *</label>
                  <input required value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-[0.85rem] focus:outline-none focus:border-[#0D7377] focus:ring-2 focus:ring-[#0D7377]/10" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[0.78rem] font-bold text-slate-600">Industry *</label>
                  <select required value={form.industry} onChange={(e) => setForm({ ...form, industry: e.target.value })} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-[0.85rem] focus:outline-none focus:border-[#0D7377] bg-white">
                    <option value="">Select industry</option>
                    <option>Technology</option>
                    <option>Consulting</option>
                    <option>Financial Services</option>
                    <option>Healthcare</option>
                    <option>Government</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[0.78rem] font-bold text-slate-600">Partnership Type *</label>
                  <select required value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-[0.85rem] focus:outline-none focus:border-[#0D7377] bg-white">
                    <option value="">Select type</option>
                    <option>Referral Partner</option>
                    <option>Technology Partner</option>
                    <option>Consulting Partner</option>
                    <option>Reseller Partner</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[0.78rem] font-bold text-slate-600">Contact Name *</label>
                  <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-[0.85rem] focus:outline-none focus:border-[#0D7377] focus:ring-2 focus:ring-[#0D7377]/10" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[0.78rem] font-bold text-slate-600">Email *</label>
                  <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-[0.85rem] focus:outline-none focus:border-[#0D7377] focus:ring-2 focus:ring-[#0D7377]/10" />
                </div>
              </div>
              <button type="submit" className="w-full px-6 py-3 bg-[#0D7377] text-white text-[0.88rem] font-bold rounded-xl shadow-md hover:bg-[#0a5f62] transition-colors cursor-pointer">
                Submit Application
              </button>
            </form>
          )}
        </section>

        {/* ─── CTA ─── */}
        <section className="py-20 px-6 max-w-5xl mx-auto text-center">
          <div className="bg-slate-950 text-white rounded-3xl p-8 md:p-14 border border-slate-800 shadow-2xl relative overflow-hidden space-y-6">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-teal-500/5 via-transparent to-transparent pointer-events-none" />
            <h2 className="text-2xl md:text-4xl font-black tracking-tight leading-tight max-w-3xl mx-auto relative z-10">
              Ready to Partner with TenderFlow?
            </h2>
            <p className="text-[0.88rem] text-slate-400 max-w-2xl mx-auto relative z-10">
              Join 100+ partners already earning revenue and growing their business with TenderFlow.
            </p>
            <div className="pt-2 flex justify-center gap-3.5 flex-wrap relative z-10">
              <button onClick={activateFullWorkflow} className="px-6 py-3 bg-[#0D7377] text-white text-[0.88rem] font-bold rounded-xl shadow-md hover:bg-[#0a5f62] transition-colors cursor-pointer">
                Book a Demo
              </button>
              <button onClick={activateFullWorkflow} className="px-6 py-3 border border-slate-700 hover:border-teal-500 text-slate-300 hover:text-white text-[0.88rem] font-bold rounded-xl transition-all">
                Contact Sales
              </button>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
