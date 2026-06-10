"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useDemo } from "@/context/DemoContext";

const DASHBOARD_STATS = [
  { label: "Total Referrals", value: "1,247", change: "+12%", icon: "👥" },
  { label: "Clicks This Month", value: "8,934", change: "+24%", icon: "🖱️" },
  { label: "Conversions", value: "89", change: "+18%", icon: "🎯" },
  { label: "Total Earnings", value: "$24,680", change: "+31%", icon: "💰" },
];

const COMMISSION_TIERS = [
  { tier: "Starter", referrals: "1-10", rate: "20%", payout: "Monthly", color: "bg-slate-100 border-slate-200" },
  { tier: "Growth", referrals: "11-50", rate: "25%", payout: "Bi-weekly", color: "bg-teal-50 border-teal-200" },
  { tier: "Elite", referrals: "51+", rate: "30%", payout: "Weekly", color: "bg-amber-50 border-amber-200" },
];

const RESOURCES = [
  { icon: "🖼️", title: "Banner Ads", desc: "High-converting display banners in all standard IAB sizes (300x250, 728x90, 160x600).", count: "12 assets" },
  { icon: "📧", title: "Email Templates", desc: "Pre-written email sequences for cold outreach, nurture campaigns, and product announcements.", count: "8 templates" },
  { icon: "📊", title: "Marketing Assets", desc: "One-pagers, comparison guides, ROI calculators, and social media graphics.", count: "15 assets" },
  { icon: "🎥", title: "Video Content", desc: "Product demo recordings, testimonial clips, and explainer videos for social sharing.", count: "6 videos" },
];

const HOW_IT_WORKS = [
  { step: "01", title: "Sign Up", desc: "Create your free affiliate account and get your unique tracking link in under 2 minutes." },
  { step: "02", title: "Share & Promote", desc: "Use your link, banners, and email templates to promote TenderFlow to your audience." },
  { step: "03", title: "Track Performance", desc: "Monitor clicks, conversions, and earnings in real-time through your affiliate dashboard." },
  { step: "04", title: "Get Paid", desc: "Receive commission payouts via bank transfer or PayPal on your preferred schedule." },
];

export default function AffiliatePage() {
  const { activateFullWorkflow } = useDemo();
  const [form, setForm] = useState({ name: "", email: "", website: "", audience: "" });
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
              Affiliate Program
            </span>
            <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-[1.1] max-w-4xl mx-auto">
              Earn Up to <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#14FFEC] to-teal-400">30% Recurring</span> Commission
            </h1>
            <p className="text-[0.95rem] md:text-[1.15rem] text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Promote TenderFlow and earn recurring revenue for every customer you refer. Join 200+ affiliates already earning.
            </p>
            <div className="pt-4 flex justify-center gap-4 flex-wrap">
              <a href="#signup" className="px-6 py-3 bg-[#0D7377] text-white text-[0.88rem] font-bold rounded-xl shadow-[0_4px_16px_rgba(13,115,119,0.3)] hover:bg-[#0a5f62] transition-all cursor-pointer">
                Become an Affiliate
              </a>
              <a href="#how" className="px-6 py-3 border border-slate-700 hover:border-teal-500 text-slate-300 hover:text-white text-[0.88rem] font-bold rounded-xl transition-all hover:bg-slate-900/40">
                How It Works ↓
              </a>
            </div>
          </div>
        </section>

        {/* ─── Dashboard Preview ─── */}
        <section className="py-16 md:py-20 px-6 max-w-6xl mx-auto border-b border-slate-200/60">
          <div className="text-center space-y-3 mb-12">
            <h3 className="text-[0.72rem] font-extrabold uppercase tracking-widest text-[#0D7377]">Affiliate Dashboard</h3>
            <h2 className="text-[1.45rem] md:text-[1.8rem] font-extrabold text-slate-800">Real-Time Performance Tracking</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {DASHBOARD_STATS.map((stat, idx) => (
              <div key={idx} className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm text-center space-y-2">
                <div className="text-2xl">{stat.icon}</div>
                <div className="text-2xl font-black text-slate-800">{stat.value}</div>
                <div className="text-[0.78rem] text-slate-500">{stat.label}</div>
                <div className="text-[0.72rem] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full inline-block">{stat.change}</div>
              </div>
            ))}
          </div>

          {/* Mini chart simulation */}
          <div className="mt-8 bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-bold text-[0.88rem] text-slate-800">Earnings Overview</h4>
              <span className="text-[0.72rem] text-slate-400">Last 6 months</span>
            </div>
            <div className="flex items-end gap-3 h-32">
              {[35, 48, 42, 65, 58, 82].map((h, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full bg-gradient-to-t from-[#0D7377] to-[#14FFEC] rounded-t-lg transition-all" style={{ height: `${h}%` }} />
                  <span className="text-[0.62rem] text-slate-400">{["Jan", "Feb", "Mar", "Apr", "May", "Jun"][i]}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Commission Tiers ─── */}
        <section className="py-16 md:py-20 px-6 max-w-6xl mx-auto border-b border-slate-200/60">
          <div className="text-center space-y-3 mb-12">
            <h3 className="text-[0.72rem] font-extrabold uppercase tracking-widest text-[#0D7377]">Commission Structure</h3>
            <h2 className="text-[1.45rem] md:text-[1.8rem] font-extrabold text-slate-800">Tiered Commission Rates</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COMMISSION_TIERS.map((tier, idx) => (
              <div key={idx} className={`${tier.color} border rounded-2xl p-6 shadow-sm text-center space-y-4`}>
                <h4 className="font-black text-[1rem] text-slate-800">{tier.tier}</h4>
                <div className="text-4xl font-black text-[#0D7377]">{tier.rate}</div>
                <p className="text-[0.82rem] text-slate-600">Recurring commission</p>
                <div className="space-y-2 text-[0.78rem] text-slate-500">
                  <div className="flex justify-between px-2"><span>Referrals</span><span className="font-bold text-slate-700">{tier.referrals}</span></div>
                  <div className="flex justify-between px-2"><span>Payout</span><span className="font-bold text-slate-700">{tier.payout}</span></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ─── How It Works ─── */}
        <section id="how" className="py-16 md:py-20 px-6 max-w-5xl mx-auto border-b border-slate-200/60">
          <div className="text-center space-y-3 mb-12">
            <h3 className="text-[0.72rem] font-extrabold uppercase tracking-widest text-[#0D7377]">Simple Process</h3>
            <h2 className="text-[1.45rem] md:text-[1.8rem] font-extrabold text-slate-800">How It Works</h2>
          </div>
          <div className="flex flex-col md:flex-row items-stretch gap-6">
            {HOW_IT_WORKS.map((step, idx) => (
              <div key={idx} className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm flex-1 flex flex-col items-center text-center gap-3 relative">
                <span className="w-8 h-8 rounded-full bg-slate-900 text-white font-mono font-bold text-[0.82rem] flex items-center justify-center">{step.step}</span>
                <h4 className="font-bold text-[0.92rem] text-slate-800">{step.title}</h4>
                <p className="text-[0.78rem] text-slate-500 leading-relaxed">{step.desc}</p>
                {idx < HOW_IT_WORKS.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-slate-200 z-10" />
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ─── Resources ─── */}
        <section className="py-16 md:py-20 px-6 max-w-6xl mx-auto border-b border-slate-200/60">
          <div className="text-center space-y-3 mb-12">
            <h3 className="text-[0.72rem] font-extrabold uppercase tracking-widest text-[#0D7377]">Marketing Resources</h3>
            <h2 className="text-[1.45rem] md:text-[1.8rem] font-extrabold text-slate-800">Everything You Need to Promote</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {RESOURCES.map((res, idx) => (
              <div key={idx} className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm hover:border-[#0D7377]/60 hover:shadow-md transition-all flex items-start gap-4">
                <div className="text-2xl flex-shrink-0">{res.icon}</div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-[0.92rem] text-slate-800">{res.title}</h4>
                    <span className="text-[0.68rem] font-bold text-[#0D7377] bg-[#0D7377]/8 px-2 py-0.5 rounded-full">{res.count}</span>
                  </div>
                  <p className="text-[0.82rem] text-slate-500 leading-relaxed mt-1">{res.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ─── Signup Form ─── */}
        <section id="signup" className="py-16 md:py-20 px-6 max-w-3xl mx-auto">
          <div className="text-center space-y-3 mb-12">
            <h3 className="text-[0.72rem] font-extrabold uppercase tracking-widest text-[#0D7377]">Get Started</h3>
            <h2 className="text-[1.45rem] md:text-[1.8rem] font-extrabold text-slate-800">Join the Affiliate Program</h2>
          </div>

          {submitted ? (
            <div className="bg-white border border-emerald-200 rounded-2xl p-8 text-center space-y-4 shadow-sm">
              <div className="text-4xl">🎉</div>
              <h3 className="text-xl font-bold text-slate-800">Welcome Aboard!</h3>
              <p className="text-[0.88rem] text-slate-500">Your affiliate account is being set up. Check your email for dashboard access and your unique referral link.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white border border-slate-200/80 rounded-2xl p-6 md:p-8 shadow-sm space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[0.78rem] font-bold text-slate-600">Full Name *</label>
                  <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-[0.85rem] focus:outline-none focus:border-[#0D7377] focus:ring-2 focus:ring-[#0D7377]/10" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[0.78rem] font-bold text-slate-600">Email *</label>
                  <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-[0.85rem] focus:outline-none focus:border-[#0D7377] focus:ring-2 focus:ring-[#0D7377]/10" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[0.78rem] font-bold text-slate-600">Website / Social</label>
                  <input value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-[0.85rem] focus:outline-none focus:border-[#0D7377] focus:ring-2 focus:ring-[#0D7377]/10" placeholder="https://" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[0.78rem] font-bold text-slate-600">Audience Size</label>
                  <select value={form.audience} onChange={(e) => setForm({ ...form, audience: e.target.value })} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-[0.85rem] focus:outline-none focus:border-[#0D7377] bg-white">
                    <option value="">Select</option>
                    <option>Under 1,000</option>
                    <option>1,000 - 10,000</option>
                    <option>10,000 - 50,000</option>
                    <option>50,000+</option>
                  </select>
                </div>
              </div>
              <button type="submit" className="w-full px-6 py-3 bg-[#0D7377] text-white text-[0.88rem] font-bold rounded-xl shadow-md hover:bg-[#0a5f62] transition-colors cursor-pointer">
                Create Affiliate Account
              </button>
            </form>
          )}
        </section>

      </main>
      <Footer />
    </>
  );
}
