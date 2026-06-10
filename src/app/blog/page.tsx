"use client";

import React, { useState, useMemo } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useDemo } from "@/context/DemoContext";

const CATEGORIES = ["All", "RFP Management", "AI Automation", "Sales Enablement", "Security Compliance", "Revenue Operations", "Product Updates"];

const BLOG_POSTS = [
  { id: 1, title: "How AI-Powered RAG Pipelines Are Transforming RFP Responses", excerpt: "Discover how Retrieval-Augmented Generation (RAG) technology enables proposal teams to draft verified, source-cited answers in seconds instead of hours.", category: "AI Automation", author: "Sarah Chen", date: "2025-06-01", readTime: "8 min", featured: true },
  { id: 2, title: "The Complete Guide to Security Questionnaire Automation", excerpt: "Enterprise security teams spend 40+ hours per month on vendor questionnaires. Learn how TenderFlow automates SOC 2, ISO 27001, and GDPR responses.", category: "Security Compliance", author: "James Rodriguez", date: "2025-05-28", readTime: "12 min", featured: true },
  { id: 3, title: "5 Revenue Operations Metrics Every Proposal Team Should Track", excerpt: "From response latency to win-rate correlation — here are the KPIs that separate high-performing proposal teams from the rest.", category: "Revenue Operations", author: "Priya Sharma", date: "2025-05-22", readTime: "6 min", featured: true },
  { id: 4, title: "Building a Centralized Knowledge Hub for Enterprise Sales", excerpt: "How to structure, tag, and maintain organizational knowledge so your AI co-pilot delivers accurate answers every time.", category: "Sales Enablement", author: "Michael Torres", date: "2025-05-18", readTime: "10 min", featured: false },
  { id: 5, title: "RFP Response Best Practices: From Intake to Submission", excerpt: "A step-by-step guide to building a repeatable RFP response workflow that scales with your team.", category: "RFP Management", author: "Sarah Chen", date: "2025-05-14", readTime: "9 min", featured: false },
  { id: 6, title: "TenderFlow v3.2: AI Response Studio & Enhanced Analytics", excerpt: "Introducing the AI Response Studio — generate department-specific responses with template management and RAG-based grounding.", category: "Product Updates", author: "TenderFlow Team", date: "2025-05-10", readTime: "4 min", featured: false },
  { id: 7, title: "How Marketing Teams Use TenderFlow to Scale Content Production", excerpt: "Learn how marketing teams centralize brand messaging, case studies, and campaign assets for consistent content generation.", category: "Sales Enablement", author: "Priya Sharma", date: "2025-05-06", readTime: "7 min", featured: false },
  { id: 8, title: "Compliance Automation: GDPR, HIPAA, and SOC 2 Made Simple", excerpt: "Automate your compliance questionnaire responses with pre-verified policy mappings and audit-ready documentation.", category: "Security Compliance", author: "James Rodriguez", date: "2025-04-30", readTime: "11 min", featured: false },
  { id: 9, title: "The ROI of AI-Powered Proposal Automation", excerpt: "Real data from 200+ enterprise teams shows 80% faster response times and 3x more proposals completed per quarter.", category: "RFP Management", author: "Michael Torres", date: "2025-04-24", readTime: "5 min", featured: false },
];

export default function BlogPage() {
  const { activateFullWorkflow } = useDemo();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const filtered = useMemo(() => {
    return BLOG_POSTS.filter((post) => {
      const matchCat = activeCategory === "All" || post.category === activeCategory;
      const matchSearch = search === "" || post.title.toLowerCase().includes(search.toLowerCase()) || post.excerpt.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [search, activeCategory]);

  const featured = BLOG_POSTS.filter((p) => p.featured);

  return (
    <>
      <Navbar />
      <main className="pt-[68px] bg-[#f8fafc] text-slate-800 min-h-screen">

        {/* ─── Hero ─── */}
        <section className="bg-slate-950 text-white py-20 md:py-28 px-6 relative overflow-hidden">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-teal-500/10 rounded-full blur-[120px] pointer-events-none" />
          <div className="max-w-5xl mx-auto text-center relative z-10 space-y-6">
            <span className="text-[0.72rem] md:text-[0.78rem] bg-teal-500/15 text-teal-400 font-extrabold px-3.5 py-1.5 rounded-full uppercase tracking-wider border border-teal-500/20 inline-block">
              TenderFlow Blog
            </span>
            <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-[1.1]">
              Insights for{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#14FFEC] to-teal-400">Revenue Teams</span>
            </h1>
            <p className="text-[0.95rem] md:text-[1.15rem] text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Everything you need for RFPs, AI proposals, sales automation, and compliance management.
            </p>
          </div>
        </section>

        {/* ─── Search & Filters ─── */}
        <section className="py-8 px-6 max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
            <div className="relative w-full md:w-96">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2"/>
                <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <input
                type="text"
                placeholder="Search articles..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-[0.88rem] text-slate-800 focus:outline-none focus:border-[#0D7377] focus:ring-2 focus:ring-[#0D7377]/10 transition-all"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {CATEGORIES.map((cat) => (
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
          </div>
        </section>

        {/* ─── Featured Articles ─── */}
        {activeCategory === "All" && search === "" && (
          <section className="px-6 max-w-6xl mx-auto pb-8 border-b border-slate-200/60">
            <div className="flex items-center gap-2 mb-6">
              <span className="w-2.5 h-2.5 rounded-full bg-[#0D7377]" />
              <h3 className="text-[0.72rem] font-extrabold uppercase tracking-widest text-[#0D7377]">Featured Articles</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featured.map((post) => (
                <article key={post.id} className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-[#0D7377]/40 transition-all group cursor-pointer">
                  <div className="bg-gradient-to-br from-slate-900 to-slate-800 h-40 flex items-center justify-center">
                    <span className="text-4xl">📝</span>
                  </div>
                  <div className="p-5 space-y-3">
                    <span className="text-[0.68rem] font-bold text-[#0D7377] bg-[#0D7377]/8 px-2 py-0.5 rounded-full">{post.category}</span>
                    <h4 className="font-bold text-[0.95rem] text-slate-800 leading-snug group-hover:text-[#0D7377] transition-colors">{post.title}</h4>
                    <p className="text-[0.78rem] text-slate-500 leading-relaxed line-clamp-2">{post.excerpt}</p>
                    <div className="flex items-center gap-3 text-[0.72rem] text-slate-400 pt-1">
                      <span>{post.author}</span>
                      <span>·</span>
                      <span>{post.readTime} read</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* ─── All Articles ─── */}
        <section className="py-10 px-6 max-w-6xl mx-auto">
          <div className="flex items-center gap-2 mb-6">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-400" />
            <h3 className="text-[0.72rem] font-extrabold uppercase tracking-widest text-slate-400">
              {activeCategory === "All" ? "All Articles" : activeCategory} ({filtered.length})
            </h3>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-4xl mb-4">🔍</div>
              <p className="text-slate-500 text-[0.9rem]">No articles found matching your criteria.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filtered.map((post) => (
                <article key={post.id} className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-[#0D7377]/40 transition-all flex flex-col md:flex-row gap-5 cursor-pointer group">
                  <div className="bg-gradient-to-br from-slate-900 to-slate-800 w-full md:w-48 h-32 md:h-auto rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-3xl">📝</span>
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[0.68rem] font-bold text-[#0D7377] bg-[#0D7377]/8 px-2 py-0.5 rounded-full">{post.category}</span>
                      <span className="text-[0.68rem] text-slate-400">{post.date}</span>
                    </div>
                    <h4 className="font-bold text-[0.95rem] text-slate-800 group-hover:text-[#0D7377] transition-colors">{post.title}</h4>
                    <p className="text-[0.82rem] text-slate-500 leading-relaxed">{post.excerpt}</p>
                    <div className="flex items-center gap-3 text-[0.72rem] text-slate-400">
                      <span>By {post.author}</span>
                      <span>·</span>
                      <span>{post.readTime} read</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* ─── Newsletter ─── */}
        <section className="py-16 px-6 max-w-4xl mx-auto border-t border-slate-200/60">
          <div className="bg-slate-900 text-white rounded-3xl p-8 md:p-12 border border-slate-800 shadow-xl relative overflow-hidden text-center space-y-5">
            <div className="absolute top-0 right-0 w-48 h-48 bg-teal-500/10 rounded-full blur-[80px]" />
            <h3 className="text-[0.72rem] font-extrabold uppercase tracking-widest text-teal-400 relative z-10">Newsletter</h3>
            <h2 className="text-xl md:text-2xl font-bold relative z-10">Get the Latest RFP & AI Insights</h2>
            <p className="text-[0.85rem] text-slate-400 max-w-lg mx-auto relative z-10">Join 5,000+ revenue professionals receiving weekly insights on proposal automation and AI.</p>
            {subscribed ? (
              <div className="bg-emerald-500/15 border border-emerald-500/30 rounded-xl px-5 py-3 text-emerald-400 font-bold text-[0.88rem] relative z-10">
                ✓ You&apos;re subscribed! Check your inbox for the welcome email.
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto relative z-10">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-[0.85rem] text-white placeholder:text-slate-500 focus:outline-none focus:border-teal-500"
                />
                <button
                  onClick={() => { if (email) setSubscribed(true); }}
                  className="px-6 py-3 bg-[#0D7377] text-white text-[0.85rem] font-bold rounded-xl hover:bg-[#0a5f62] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Subscribe
                </button>
              </div>
            )}
          </div>
        </section>

        {/* ─── CTA ─── */}
        <section className="py-16 px-6 max-w-5xl mx-auto text-center">
          <div className="bg-slate-950 text-white rounded-3xl p-8 md:p-14 border border-slate-800 shadow-2xl relative overflow-hidden space-y-6">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-teal-500/5 via-transparent to-transparent pointer-events-none" />
            <h2 className="text-2xl md:text-4xl font-black tracking-tight leading-tight max-w-3xl mx-auto relative z-10">
              See TenderFlow AI in Action
            </h2>
            <p className="text-[0.88rem] text-slate-400 max-w-2xl mx-auto relative z-10">
              Experience the platform that 500+ enterprise teams use to automate RFP responses.
            </p>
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
