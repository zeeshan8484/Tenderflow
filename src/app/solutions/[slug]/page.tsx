"use client";

import React, { use } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useDemo } from "@/context/DemoContext";

interface SolutionConfig {
  title: string;
  tagline: string;
  objective: string;
  problems: string[];
  howSolves: string;
  features: { title: string; desc: string; icon: string }[];
  workflows: string[];
  widgets: string[];
  analytics: string;
  integrations: string[];
  ctaText: string;
}

const SOLUTIONS_DATA: Record<string, SolutionConfig> = {
  sales: {
    title: "Sales Teams",
    tagline: "Close Deals Faster & Accelerate Response Cycles",
    objective: "Help sales teams respond faster to customer questions, security reviews, RFPs, and product inquiries with instant, verified responses.",
    problems: [
      "Repetitive, manual customer questionnaire requests",
      "Slow initial proposal creation delaying responses",
      "Inconsistent product messaging across representative emails",
      "Difficulty locating technical specifications and security parameters",
      "Elongated sales cycles waiting for subject matter expert (SME) approval"
    ],
    howSolves: "Unleash an AI-powered sales intelligence assistant that acts as a real-time copilot, instantly searching and assembling verified data from your Knowledge Hub.",
    features: [
      {
        title: "Ask Genie AI Co-pilot",
        desc: "Instant QA co-pilot for sales reps. Ask Genie about product parameters, compliance SLA, or pricing structures on the fly.",
        icon: "💬"
      },
      {
        title: "Instant Response Generation",
        desc: "Generate professional emails, proposal copy, and security answers with a single click.",
        icon: "⚡"
      },
      {
        title: "Deep Knowledge Vault Search",
        desc: "Query your centralized repository for campaign messaging, security whitepapers, and FAQs semantically.",
        icon: "🔍"
      }
    ],
    workflows: [
      "Sales rep receives questionnaire or customer technical query.",
      "Representative queries Genie AI or selects a sales template.",
      "Genie AI conducts semantic RAG search across verified compliance files.",
      "Instantly drafts proposal response citing exact source documents."
    ],
    widgets: [
      "Deals Supported ($ Value)",
      "Questions Answered",
      "AI Responses Generated",
      "Sales Content Utilization",
      "Top Grounding Articles"
    ],
    analytics: "Detailed breakdowns of query categories, search accuracy, proposal completion metrics, and total hours saved per representative.",
    integrations: ["Salesforce", "HubSpot", "Microsoft Dynamics 365"],
    ctaText: "Empower your sales representatives to bypass questionnaire bottlenecks and secure enterprise deals today."
  },
  marketing: {
    title: "Marketing Teams",
    tagline: "Centralize Campaign Assets & Unify Brand Voice",
    objective: "Help marketing teams maintain absolute brand messaging consistency and scale marketing content generation using verified organizational facts.",
    problems: [
      "Messaging scattered across multiple local systems and slack threads",
      "Brand inconsistency in proposal content and product capabilities",
      "Slow production of technical campaign assets and customer case studies",
      "Duplicate work drafting the same messaging blocks repeatedly"
    ],
    howSolves: "Create an intelligent, central content hub that structures your campaigns and case studies into searchable, semantic chunks for consistent message retrieval.",
    features: [
      {
        title: "Central Content Intelligence Hub",
        desc: "Consolidate campaign summaries, case studies, brand stylesheets, and customer stories.",
        icon: "📚"
      },
      {
        title: "AI Marketing Assistant",
        desc: "Generate copy, Campaign briefs, customer success narratives, and solution briefs dynamically.",
        icon: "✏️"
      },
      {
        title: "One-Clickapproved Discovery",
        desc: "Allow content writers to locate legally approved campaign copy instantly using semantic keyword search.",
        icon: "✨"
      }
    ],
    workflows: [
      "Marketing team uploads approved campaign briefs and case studies.",
      "Copywriters select the Case Study or Campaign Brief generator template.",
      "AI retrieves verified technical features and metrics from the Hub.",
      "Assembles high-converting marketing materials aligning to brand values."
    ],
    widgets: [
      "Content Asset Utilization",
      "Most Viewed Hub Assets",
      "Campaign Support Metrics",
      "AI Marketing Copy Generated"
    ],
    analytics: "Evaluate asset utilization rates, detect outdated case study warnings, and monitor AI content generation output levels.",
    integrations: ["Adobe Experience Manager", "WordPress", "Contentful", "HubSpot Content Hub"],
    ctaText: "Centralize your campaign messaging and scale content creation while ensuring absolute brand consistency."
  },
  revops: {
    title: "Revenue Operations",
    tagline: "Drive Operational Visibility & Eliminate Sales Friction",
    objective: "Provide complete operations visibility across revenue enablement channels and optimize team questionnaire completion times.",
    problems: [
      "Siloed organizational information delaying deal operations",
      "Inconsistent compliance and proposal processes between divisions",
      "Poor analytics visibility into team proposal bottlenecks",
      "Manual assignment and approval tracking slowing down sales velocity"
    ],
    howSolves: "Unify all operational, product, and legal compliance materials into a single workflow engine to automate reviews and measure productivity.",
    features: [
      {
        title: "Unified Revenue Knowledge",
        desc: "Bridge sales pitches, product roadmap lists, security audits, and DPAs into one query index.",
        icon: "🔄"
      },
      {
        title: "RFP Workflow Automation",
        desc: "Automate question routing, contributor notifications, and draft review steps.",
        icon: "⚙️"
      },
      {
        title: "Revenue Enablement Insights",
        desc: "Quantify how organizational knowledge speed impacts deal outcomes and team workloads.",
        icon: "📈"
      }
    ],
    workflows: [
      "New proposal questionnaire uploaded to platform.",
      "Workflow engine automatically assigns questions to appropriate team contributors.",
      "Contributors draft responses assisted by RAG co-pilot suggestions.",
      "Revenue managers monitor approval completion rates in real-time."
    ],
    widgets: [
      "Revenue Enablement ROI",
      "Team Workload Productivity",
      "Proposal Submission Rate",
      "AI Response Utilization"
    ],
    analytics: "Comprehensive operational analytics tracking win-rate correlations, average response latency, and knowledge base gaps.",
    integrations: ["Jira", "Slack", "Microsoft Teams", "Salesforce RevOps"],
    ctaText: "Align your revenue operations, optimize team workloads, and unlock bottleneck visibility today."
  },
  "it-sec": {
    title: "IT & Information Security",
    tagline: "Automate Security Questionnaires & Safeguard Trust Data",
    objective: "Reduce security auditor workload by automatically answering complex security questionnaires, compliance audits, and vendor DDQs.",
    problems: [
      "Repetitive, time-consuming security questionnaires and reviews",
      "Compliance and audit logs scattered across drives and sheets",
      "Slow response times holding up enterprise contracts",
      "Risks of outdated security policies being shared with clients"
    ],
    howSolves: "Build an AI-secure repository for certifications (SOC 2, ISO 27001, GDPR) that parses security questionnaires and auto-completes standard compliance items.",
    features: [
      {
        title: "Secure Policy Vault",
        desc: "Index SOC 2 audit reports, ISO Annex A controls, GDPR rules, and HIPAA compliance policies.",
        icon: "🛡️"
      },
      {
        title: "Compliance Questionnaire Auto-complete",
        desc: "Automatically map and answer incoming vendor security questionnaires using RAG verification.",
        icon: "🤖"
      },
      {
        title: "Audit Preparation Intelligence",
        desc: "Instantly locate compliance logs, evidence notes, and policy reviews for auditors.",
        icon: "📋"
      }
    ],
    workflows: [
      "Vendor security questionnaire (DOCX/PDF) received from prospective client.",
      "Security analyst uploads questionnaire to TenderFlow board.",
      "System maps questions against SOC 2, ISO 27001, and GDPR vault.",
      "AI auto-fills security responses, citing exact control logs with high match scores."
    ],
    widgets: [
      "Security Questions Auto-filled",
      "Indexed Compliance Logs",
      "Response Accuracy Metrics",
      "Audit Readiness Score"
    ],
    analytics: "Verify compliance match accuracy, audit checklist progress, and track questionnaire turnaround time histories.",
    integrations: ["Vanta", "Drata", "AWS Artifact", "Google Cloud Security Command Center"],
    ctaText: "Stop letting security questionnaires slow down sales pipelines. Automate InfoSec verification securely."
  },
  bids: {
    title: "Bids & Proposal Teams",
    tagline: "Dominate RFP Turnarounds & Scale Bid Win Rates",
    objective: "Automate RFP, RFI, RFQ, and DDQ proposal workflows end-to-end to help proposal teams meet tight deadlines.",
    problems: [
      "Manual proposal compilation and document structuring",
      "Extremely tight response deadlines for complex public bids",
      "Drafting identical answers to repetitive proposal queries",
      "Low collaboration efficiency across multiple remote bid contributors"
    ],
    howSolves: "Combine automated document text extraction, collaborative assignments, version control, and RAG answer generation into one unified RFP workflow.",
    features: [
      {
        title: "RFP Layout Text Ingestion",
        desc: "Upload Word, PDF, or Excel templates and automatically extract questionnaires, tables, and meta tags.",
        icon: "📁"
      },
      {
        title: "Grounded AI Proposal Drafting",
        desc: "Draft complex proposals using historical proposal answers and product FAQs from the Knowledge Vault.",
        icon: "🖋️"
      },
      {
        title: "Collaborative Proposal Review",
        desc: "Assign items to subject experts, leave inline comment mentions, and approve with robust edit histories.",
        icon: "👥"
      }
    ],
    workflows: [
      "Proposal manager uploads incoming client RFP document.",
      "AI parses sections, categorizes questions, and retrieves best historical proposal answers.",
      "Subject experts review draft answers, adjust pricing details, and approve proposal items.",
      "Export final formatted proposal to Word (DOCX), PDF, or Excel (XLSX)."
    ],
    widgets: [
      "Active RFP Projects",
      "Project Completion Rate",
      "Proposal Turnaround Win Rate",
      "AI Generated Drafts Approved"
    ],
    analytics: "Track bid pipeline values, team assignment completion speeds, answer source usage rates, and proposal win outcomes.",
    integrations: ["Microsoft Word", "Microsoft Excel", "Google Docs", "Google Sheets", "SharePoint"],
    ctaText: "Unshackle your proposal team from manual drafting. Automate your RFP response workflow today."
  }
};

export default function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const { activateFullWorkflow } = useDemo();

  const solution = SOLUTIONS_DATA[slug];

  if (!solution) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen pt-36 pb-20 bg-[#f8fafc] text-center flex flex-col items-center justify-center px-4">
          <div className="text-[#0D7377] text-5xl mb-4">⚠️</div>
          <h1 className="text-2xl font-bold text-slate-800">Solution Profile Not Found</h1>
          <p className="text-slate-500 mt-2">The requested solutions page could not be located in our system.</p>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      
      <main className="pt-[68px] bg-[#f8fafc] text-slate-800 min-h-screen">
        
        {/* ─── Hero Section ─── */}
        <section className="bg-slate-950 text-white py-20 md:py-28 px-6 relative overflow-hidden">
          {/* Decorative gradients */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-teal-500/10 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute top-0 right-10 w-72 h-72 bg-[#14FFEC]/5 rounded-full blur-[100px] pointer-events-none" />

          <div className="max-w-5xl mx-auto text-center relative z-10 space-y-6">
            <span className="text-[0.72rem] md:text-[0.78rem] bg-teal-500/15 text-teal-400 font-extrabold px-3.5 py-1.5 rounded-full uppercase tracking-wider border border-teal-500/20 inline-block">
              TenderFlow Solutions
            </span>
            
            <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-[1.1] max-w-4xl mx-auto">
              TenderFlow for <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#14FFEC] to-teal-400">{solution.title}</span>
            </h1>
            
            <p className="text-[0.95rem] md:text-[1.15rem] text-slate-300 font-normal max-w-3xl mx-auto leading-relaxed">
              {solution.tagline}
            </p>

            <div className="pt-4 flex justify-center gap-4 flex-wrap">
              <button
                onClick={activateFullWorkflow}
                className="px-6 py-3 bg-[#0D7377] text-white text-[0.88rem] font-bold rounded-xl shadow-[0_4px_16px_rgba(13,115,119,0.3)] hover:bg-[#0a5f62] hover:shadow-[0_6px_24px_rgba(13,115,119,0.4)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
              >
                Book a Demo
              </button>
              <a
                href="#features"
                className="px-6 py-3 border border-slate-700 hover:border-teal-500 text-slate-300 hover:text-white text-[0.88rem] font-bold rounded-xl transition-all hover:bg-slate-900/40"
              >
                Explore Features ↓
              </a>
            </div>
          </div>
        </section>

        {/* ─── Business Challenges & Solves Grid ─── */}
        <section className="py-16 md:py-20 px-6 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center border-b border-slate-200/60">
          
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
              <h3 className="text-[0.72rem] font-extrabold uppercase tracking-widest text-slate-400">Department Challenges</h3>
            </div>
            
            <h2 className="text-[1.45rem] md:text-[1.8rem] font-extrabold text-slate-800 leading-tight">
              Problems {solution.title} Experience Daily
            </h2>
            
            <ul className="space-y-3.5">
              {solution.problems.map((prob, idx) => (
                <li key={idx} className="flex items-start gap-3 text-[0.85rem] md:text-[0.9rem] text-slate-600 font-normal leading-relaxed">
                  <span className="text-red-500 mt-1 flex-shrink-0">⚠️</span>
                  <span>{prob}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-slate-900 text-white rounded-3xl p-6 md:p-8 border border-slate-800 shadow-xl relative overflow-hidden">
            {/* Ambient light */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-teal-500/10 rounded-full blur-[80px]" />
            
            <div className="space-y-5 relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 text-xl shadow-xs">
                💡
              </div>
              <h3 className="text-[0.72rem] font-extrabold uppercase tracking-widest text-teal-400">The TenderFlow Solution</h3>
              <h4 className="text-[1.2rem] md:text-[1.35rem] font-bold text-white leading-snug">
                Instantly Unify & Automate Response Cycles
              </h4>
              <p className="text-[0.85rem] md:text-[0.9rem] text-slate-400 leading-relaxed font-normal">
                {solution.howSolves}
              </p>
              <div className="pt-2">
                <button
                  onClick={activateFullWorkflow}
                  className="px-5 py-2.5 bg-[#0D7377] hover:bg-[#0a5f62] text-white text-[0.82rem] font-bold rounded-lg transition-colors cursor-pointer"
                >
                  Book a Demo Platform Switch
                </button>
              </div>
            </div>
          </div>

        </section>

        {/* ─── Key Features Section ─── */}
        <section id="features" className="py-16 md:py-20 px-6 max-w-6xl mx-auto border-b border-slate-200/60">
          <div className="text-center space-y-3 mb-12">
            <h3 className="text-[0.72rem] font-extrabold uppercase tracking-widest text-[#0D7377]">Engineered Capabilities</h3>
            <h2 className="text-[1.45rem] md:text-[1.8rem] font-extrabold text-slate-800">
              Key Features Built For {solution.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {solution.features.map((feat, idx) => (
              <div key={idx} className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm hover:border-[#0D7377]/60 hover:shadow-md transition-all text-left space-y-3">
                <div className="text-2xl">{feat.icon}</div>
                <h4 className="font-bold text-[0.98rem] text-slate-800">{feat.title}</h4>
                <p className="text-[0.82rem] text-slate-500 leading-relaxed font-normal">{feat.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ─── Visual AI Automation Workflow ─── */}
        <section className="py-16 md:py-20 px-6 max-w-5xl mx-auto text-center border-b border-slate-200/60">
          <div className="space-y-3 mb-12">
            <h3 className="text-[0.72rem] font-extrabold uppercase tracking-widest text-[#0D7377]">Automated Pipelines</h3>
            <h2 className="text-[1.45rem] md:text-[1.8rem] font-extrabold text-slate-800">
              AI Ingestion & Generation RAG Workflow
            </h2>
          </div>

          <div className="flex flex-col md:flex-row items-stretch justify-center gap-6 relative">
            {solution.workflows.map((flow, idx) => (
              <div key={idx} className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs flex-1 flex flex-col items-center justify-between text-center relative gap-4">
                <span className="w-8 h-8 rounded-full bg-slate-900 text-white font-mono font-bold text-[0.82rem] flex items-center justify-center border border-slate-800">
                  0{idx + 1}
                </span>
                <p className="text-[0.8rem] text-slate-600 font-bold leading-relaxed flex-1 flex items-center">
                  {flow}
                </p>
                {idx < solution.workflows.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-slate-200 z-10" />
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ─── Dashboard & Analytics Capabilities ─── */}
        <section className="py-16 md:py-20 px-6 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center border-b border-slate-200/60">
          
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#0D7377]" />
              <h3 className="text-[0.72rem] font-extrabold uppercase tracking-widest text-[#0D7377]">Dashboard Widgets</h3>
            </div>
            
            <h2 className="text-[1.45rem] md:text-[1.8rem] font-extrabold text-slate-800 leading-tight">
              Prebuilt KPI Console Widgets
            </h2>
            
            <p className="text-[0.85rem] md:text-[0.9rem] text-slate-500 leading-relaxed font-normal">
              Monitor project progress, response accuracy, and team workloads out of the box with custom KPI analytics widgets.
            </p>

            <div className="grid grid-cols-2 gap-3">
              {solution.widgets.map((wid, idx) => (
                <div key={idx} className="bg-white border border-slate-200/60 rounded-xl p-3 shadow-xs text-left font-bold text-[0.78rem] text-slate-600 flex items-center gap-2">
                  <span className="text-[#0D7377] text-sm">📊</span>
                  <span className="truncate">{wid}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Analytics Representation */}
          <div className="bg-slate-900 text-white rounded-3xl p-6 md:p-8 border border-slate-800 shadow-xl relative space-y-5">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-teal-400" />
              <span className="text-[0.68rem] uppercase tracking-wider text-teal-400 font-extrabold">Analytics & Reporting Engine</span>
            </div>
            <h4 className="font-bold text-[1.1rem] md:text-[1.2rem] text-white">
              Grounded AI Utilization & Accuracy Performance
            </h4>
            <p className="text-[0.82rem] text-slate-400 leading-relaxed font-normal">
              {solution.analytics}
            </p>
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 flex flex-col gap-2.5 font-mono text-[0.68rem] text-slate-400">
              <div className="flex justify-between border-b border-slate-800/60 pb-1.5">
                <span>RAG_COMPLETION_SPEED</span>
                <span className="text-teal-400 font-bold">144ms</span>
              </div>
              <div className="flex justify-between border-b border-slate-800/60 pb-1.5">
                <span>REDUCE_TIME_SPENT_AVG</span>
                <span className="text-teal-400 font-bold">-76.4%</span>
              </div>
              <div className="flex justify-between">
                <span>ACCURACY_COMPLIANCE_SCORE</span>
                <span className="text-teal-400 font-bold">98.9%</span>
              </div>
            </div>
          </div>

        </section>

        {/* ─── Integrations Section ─── */}
        <section className="py-16 md:py-20 px-6 max-w-6xl mx-auto text-center border-b border-slate-200/60">
          <div className="space-y-3 mb-12">
            <h3 className="text-[0.72rem] font-extrabold uppercase tracking-widest text-[#0D7377]">Connected Ecosystem</h3>
            <h2 className="text-[1.45rem] md:text-[1.8rem] font-extrabold text-slate-800">
              Native Integrations & Connectors
            </h2>
          </div>

          <div className="flex justify-center gap-3.5 flex-wrap">
            {solution.integrations.map((int, idx) => (
              <span key={idx} className="bg-white border border-slate-200 rounded-xl px-5 py-3 text-[0.85rem] font-bold text-slate-700 shadow-xs">
                💼 {int}
              </span>
            ))}
          </div>
        </section>

        {/* ─── Bottom CTA Panel ─── */}
        <section className="py-20 px-6 max-w-5xl mx-auto text-center">
          <div className="bg-slate-950 text-white rounded-3xl p-8 md:p-14 border border-slate-800 shadow-2xl relative overflow-hidden space-y-6">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-teal-500/5 via-transparent to-transparent pointer-events-none" />
            
            <h2 className="text-2xl md:text-3.5xl font-black tracking-tight leading-tight max-w-3xl mx-auto">
              {solution.ctaText}
            </h2>
            <p className="text-[0.88rem] md:text-[0.98rem] text-slate-400 font-normal max-w-2xl mx-auto leading-relaxed">
              Launch TenderFlow simulation console with a preloaded enterprise compliance dataset.
            </p>
            <div className="pt-2 flex justify-center gap-3.5 flex-wrap">
              <button
                onClick={activateFullWorkflow}
                className="px-6 py-3 bg-[#0D7377] text-white text-[0.88rem] font-bold rounded-xl shadow-md hover:bg-[#0a5f62] transition-colors cursor-pointer"
              >
                Book a Demo
              </button>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
