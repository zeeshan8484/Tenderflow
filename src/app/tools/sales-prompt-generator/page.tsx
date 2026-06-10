"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useDemo } from "@/context/DemoContext";

const PROMPT_CATEGORIES = [
  { id: "prospecting", label: "Prospecting", icon: "🎯" },
  { id: "discovery", label: "Discovery Calls", icon: "🔍" },
  { id: "followup", label: "Follow-Up Emails", icon: "📧" },
  { id: "proposal", label: "Proposal Creation", icon: "📝" },
  { id: "objection", label: "Objection Handling", icon: "🛡️" },
  { id: "competitive", label: "Competitive Positioning", icon: "⚔️" },
];

const PROMPT_TEMPLATES: Record<string, (industry: string, product: string, customerType: string, goal: string) => { chatgpt: string; claude: string; gemini: string; salesCopy: string }> = {
  prospecting: (industry, product, customerType, goal) => ({
    chatgpt: `You are an expert B2B sales development representative targeting ${customerType} buyers in the ${industry} industry.\n\nI sell ${product}. My goal is to ${goal}.\n\nGenerate a personalized cold outreach email that:\n1. Opens with a specific, researched insight about the prospect's industry\n2. Identifies a pain point ${customerType} buyers commonly face\n3. Positions ${product} as the solution without being pushy\n4. Ends with a soft CTA for a 15-minute discovery call\n\nTone: Professional, consultative, concise (under 150 words).\nInclude a compelling subject line.`,
    claude: `I need help crafting a prospecting email for ${customerType} prospects in ${industry}.\n\nContext:\n- Product: ${product}\n- Goal: ${goal}\n- Target: ${customerType} decision makers\n\nPlease write:\n1. An attention-grabbing subject line\n2. A 3-paragraph email that leads with value, not features\n3. A clear but non-aggressive call to action\n4. Two alternative subject line options\n\nConstraints: Keep it under 150 words. Use a warm, peer-to-peer tone. Avoid jargon and clichés like "reaching out" or "hoping to connect."`,
    gemini: `Act as a senior sales strategist specializing in ${industry}.\n\nCreate a prospecting outreach sequence for ${product} targeting ${customerType}.\n\nGoal: ${goal}\n\nGenerate:\n1. Initial cold email (subject + body, under 150 words)\n2. Follow-up email for non-responders (3 days later)\n3. LinkedIn connection request message\n4. Brief phone script opening (30 seconds)\n\nEach touchpoint should reference a different value proposition and maintain a consultative, insight-led tone.`,
    salesCopy: `🎯 Prospecting Copy for ${product}\n\nTarget: ${customerType} in ${industry}\nGoal: ${goal}\n\nHeadline: "How ${industry} Leaders Are Solving [Pain Point] with ${product}"\n\nBody: "${customerType} teams spend an average of [X hours] on [pain]. ${product} eliminates this friction by [key benefit]. Companies like [reference] have achieved [result] within [timeframe]."\n\nCTA: "See how it works in 15 minutes →"`
  }),
  discovery: (industry, product, customerType, goal) => ({
    chatgpt: `You are a sales consultant preparing for a discovery call with a ${customerType} buyer in ${industry}.\n\nProduct: ${product}\nGoal: ${goal}\n\nGenerate:\n1. 10 open-ended discovery questions organized by category (Current State, Pain Points, Decision Process, Success Criteria)\n2. A talk track for the first 2 minutes of the call\n3. 3 "aha moment" statements that connect their pain to our solution\n\nPrioritize questions that uncover budget, authority, need, and timeline (BANT).`,
    claude: `Help me prepare for a discovery call.\n\nContext:\n- Prospect: ${customerType} in ${industry}\n- Selling: ${product}\n- Objective: ${goal}\n\nProvide:\n1. Pre-call research checklist (what to look up before the call)\n2. 8 strategic discovery questions with the rationale behind each\n3. Active listening prompts — what to listen for in their answers\n4. Transition phrases to move from discovery to value proposition\n5. Red flags that indicate a poor fit`,
    gemini: `Create a comprehensive discovery call guide for selling ${product} to ${customerType} in ${industry}.\n\nGoal: ${goal}\n\nStructure the guide as:\n1. Opening (build rapport, set agenda) — 2 minutes\n2. Situation questions — current tools, processes, team\n3. Problem questions — pain points, bottlenecks, costs\n4. Implication questions — impact of not solving\n5. Need-payoff questions — value of solving\n6. Summary and next steps script`,
    salesCopy: `📋 Discovery Call Prep Sheet\n\nProspect Type: ${customerType} | Industry: ${industry}\nProduct: ${product} | Goal: ${goal}\n\nKey Questions:\n• "What's your current process for [relevant workflow]?"\n• "How much time does your team spend on [pain area]?"\n• "What would success look like in 6 months?"\n• "Who else is involved in evaluating solutions like this?"\n\nValue Hook: "${product} helps ${customerType} teams in ${industry} achieve ${goal} — typically within [timeframe]."`
  }),
  followup: (industry, product, customerType, goal) => ({
    chatgpt: `Write 3 follow-up email variations for a ${customerType} prospect in ${industry} who attended a demo of ${product} but hasn't responded.\n\nGoal: ${goal}\n\nVariation 1: Value-add (share a relevant case study or stat)\nVariation 2: Social proof (reference similar customers)\nVariation 3: Breakup email (respectful last touch)\n\nEach email should be under 100 words with a clear, specific CTA.`,
    claude: `I need follow-up emails for a ${customerType} prospect in ${industry}.\n\nSituation: They saw a demo of ${product} and expressed interest but went silent.\nGoal: ${goal}\n\nWrite:\n1. Day 3 follow-up — reference something specific from the demo\n2. Day 7 follow-up — share a relevant ROI stat or case study\n3. Day 14 follow-up — gentle breakup email with door open\n\nEach should feel personalized, not templated. Under 100 words each.`,
    gemini: `Create a post-demo follow-up email sequence for ${product}.\n\nProspect: ${customerType} in ${industry}\nGoal: ${goal}\n\nGenerate a 5-touch sequence over 3 weeks:\n1. Thank you + recap key takeaways (Day 1)\n2. Share relevant case study (Day 3)\n3. Address common objection proactively (Day 7)\n4. Time-sensitive offer or exclusive content (Day 14)\n5. Professional breakup email (Day 21)\n\nInclude subject lines for each.`,
    salesCopy: `📧 Follow-Up Templates for ${product}\n\nSubject Line Options:\n• "Quick thought on [specific pain discussed]"\n• "How [Similar Company] solved the same challenge"\n• "Should I close your file?"\n\nKey Stat to Include: "${industry} teams using ${product} report [X%] improvement in [metric]."\n\nCTA: "Worth a 10-minute call this week to discuss?"`
  }),
  proposal: (industry, product, customerType, goal) => ({
    chatgpt: `Help me create a proposal outline for ${product} targeting a ${customerType} buyer in ${industry}.\n\nGoal: ${goal}\n\nGenerate:\n1. Executive summary (2 paragraphs)\n2. Problem statement specific to ${industry}\n3. Proposed solution with 5 key deliverables\n4. Implementation timeline (phased approach)\n5. Investment summary with ROI projections\n6. Why choose us — 3 differentiators\n\nTone: Confident, professional, outcome-focused.`,
    claude: `I'm creating a proposal for a ${customerType} organization in ${industry}.\n\nProduct: ${product}\nObjective: ${goal}\n\nDraft these proposal sections:\n1. Cover letter (personalized, 1 paragraph)\n2. Understanding of their needs (show we listened)\n3. Our approach and methodology\n4. Success metrics and KPIs we'll track\n5. Team and support structure\n6. Pricing options (Good / Better / Best tiers)\n\nMake it consultative, not salesy.`,
    gemini: `Generate a winning proposal framework for selling ${product} to ${customerType} in ${industry}.\n\nGoal: ${goal}\n\nStructure:\n1. Executive Summary — why this matters now\n2. Current State Assessment — their challenges\n3. Future State Vision — what success looks like\n4. Solution Architecture — how ${product} delivers\n5. Implementation Roadmap — 90-day plan\n6. Investment & ROI — financial justification\n7. Case Studies — proof points from similar ${industry} customers\n8. Next Steps — clear path forward`,
    salesCopy: `📑 Proposal Framework for ${product}\n\nClient: ${customerType} in ${industry}\nObjective: ${goal}\n\nKey Messages:\n• "We understand ${industry}'s unique challenges around [pain]."\n• "${product} delivers [specific outcome] within [timeframe]."\n• "Our ${industry} customers achieve an average [X]% ROI."\n\nDifferentiators:\n1. [Unique capability]\n2. [Industry expertise]\n3. [Support model]`
  }),
  objection: (industry, product, customerType, goal) => ({
    chatgpt: `I sell ${product} to ${customerType} in ${industry}. My goal is ${goal}.\n\nGenerate responses to these common objections:\n1. "It's too expensive"\n2. "We're already using [competitor]"\n3. "We need to think about it"\n4. "We don't have budget right now"\n5. "I need to get buy-in from my team"\n\nFor each objection provide:\n- Empathetic acknowledgment\n- Reframe statement\n- Proof point or question to advance the conversation`,
    claude: `Help me handle sales objections for ${product} in the ${industry} market.\n\nTarget: ${customerType}\nGoal: ${goal}\n\nFor each of these objections, provide a response framework:\n1. Price objection — shift to value/ROI\n2. Competitor objection — differentiate without bashing\n3. Timing objection — create urgency\n4. Authority objection — enable the champion\n5. Need objection — resurface pain\n\nUse the "Feel, Felt, Found" method where appropriate.`,
    gemini: `Create an objection handling playbook for ${product} sales reps targeting ${customerType} in ${industry}.\n\nGoal: ${goal}\n\nFor the top 6 objections:\n1. Provide the objection verbatim\n2. Identify the underlying concern\n3. Write a talk track response (under 60 words)\n4. Include a follow-up question to advance the deal\n5. Suggest a supporting resource to share\n\nCover: Price, Competitor, Timing, Authority, Need, and Risk objections.`,
    salesCopy: `🛡️ Objection Handling Cheat Sheet\n\nProduct: ${product} | Market: ${industry}\n\n"Too expensive"\n→ "Compared to the cost of [current pain], ${product} pays for itself in [timeframe]."\n\n"We use [competitor]"\n→ "Great — many of our customers switched from [competitor] because of [differentiator]."\n\n"Not a priority now"\n→ "I understand. What would need to change for this to become urgent?"`
  }),
  competitive: (industry, product, customerType, goal) => ({
    chatgpt: `I need competitive positioning content for ${product} vs competitors in the ${industry} market.\n\nTarget buyer: ${customerType}\nGoal: ${goal}\n\nCreate:\n1. Competitive battle card with positioning statements\n2. 5 "Why us" talking points\n3. 3 trap-setting discovery questions that highlight competitor weaknesses\n4. Win/loss analysis framework\n5. One-paragraph competitive positioning statement\n\nBe factual and professional — never disparage competitors directly.`,
    claude: `Help me position ${product} against competitors for ${customerType} buyers in ${industry}.\n\nGoal: ${goal}\n\nProvide:\n1. Positioning matrix — where we win vs. competitors on key criteria\n2. Competitive differentiators — 4 unique advantages\n3. Landmine questions — questions that expose competitor limitations\n4. Social proof scripts — how to reference customer switches\n5. "If they say X, we say Y" response guide`,
    gemini: `Create a competitive positioning strategy for ${product} in ${industry}.\n\nTarget: ${customerType}\nGoal: ${goal}\n\nDeliver:\n1. Market positioning statement (2 sentences)\n2. Competitive comparison framework (features, support, pricing, innovation)\n3. Battle card — key wins, losses, and differentiators\n4. Analyst-style quadrant description of our position\n5. Customer switch stories — templates for "why we moved" narratives`,
    salesCopy: `⚔️ Competitive Positioning for ${product}\n\nMarket: ${industry} | Buyer: ${customerType}\n\nPositioning: "${product} is the only [category] solution built specifically for ${customerType} teams that [unique differentiator]."\n\nKey Differentiators:\n1. [Technical advantage]\n2. [Customer experience advantage]\n3. [Industry specialization]\n4. [ROI/Speed advantage]\n\nVs. Competitor A: We win on [X]\nVs. Competitor B: We win on [Y]"`
  }),
};

export default function SalesPromptGeneratorPage() {
  const { activateFullWorkflow } = useDemo();
  const [category, setCategory] = useState("prospecting");
  const [inputs, setInputs] = useState({ industry: "", product: "", customerType: "", goal: "" });
  const [generated, setGenerated] = useState<{ chatgpt: string; claude: string; gemini: string; salesCopy: string } | null>(null);
  const [activeTab, setActiveTab] = useState<"chatgpt" | "claude" | "gemini" | "salesCopy">("chatgpt");
  const [copied, setCopied] = useState(false);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    const gen = PROMPT_TEMPLATES[category];
    if (gen) {
      setGenerated(gen(inputs.industry || "SaaS", inputs.product || "our product", inputs.customerType || "enterprise", inputs.goal || "increase pipeline"));
      setActiveTab("chatgpt");
    }
  };

  const handleCopy = () => {
    if (generated) {
      navigator.clipboard.writeText(generated[activeTab]);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const tabs = [
    { key: "chatgpt" as const, label: "ChatGPT" },
    { key: "claude" as const, label: "Claude" },
    { key: "gemini" as const, label: "Gemini" },
    { key: "salesCopy" as const, label: "Sales Copy" },
  ];

  return (
    <>
      <Navbar />
      <main className="pt-[68px] bg-[#f8fafc] text-slate-800 min-h-screen">

        {/* ─── Hero ─── */}
        <section className="bg-slate-950 text-white py-20 md:py-28 px-6 relative overflow-hidden">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-teal-500/10 rounded-full blur-[120px] pointer-events-none" />
          <div className="max-w-5xl mx-auto text-center relative z-10 space-y-6">
            <span className="text-[0.72rem] md:text-[0.78rem] bg-teal-500/15 text-teal-400 font-extrabold px-3.5 py-1.5 rounded-full uppercase tracking-wider border border-teal-500/20 inline-block">
              Free Tool
            </span>
            <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-[1.1]">
              Sales{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#14FFEC] to-teal-400">Prompt Generator</span>
            </h1>
            <p className="text-[0.95rem] md:text-[1.15rem] text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Generate ready-to-use AI prompts for every stage of your sales cycle. Optimized for ChatGPT, Claude, and Gemini.
            </p>
          </div>
        </section>

        {/* ─── Category Selection ─── */}
        <section className="py-8 px-6 max-w-6xl mx-auto">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2.5 h-2.5 rounded-full bg-[#0D7377]" />
            <h3 className="text-[0.72rem] font-extrabold uppercase tracking-widest text-[#0D7377]">Prompt Category</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {PROMPT_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => { setCategory(cat.id); setGenerated(null); }}
                className={`p-3 rounded-xl text-center transition-all cursor-pointer ${
                  category === cat.id
                    ? "bg-[#0D7377] text-white shadow-md"
                    : "bg-white border border-slate-200 text-slate-600 hover:border-[#0D7377]/40"
                }`}
              >
                <div className="text-xl mb-1">{cat.icon}</div>
                <div className="text-[0.75rem] font-bold">{cat.label}</div>
              </button>
            ))}
          </div>
        </section>

        {/* ─── Generator ─── */}
        <section className="py-8 px-6 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

            {/* Inputs */}
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-400" />
                <h3 className="text-[0.72rem] font-extrabold uppercase tracking-widest text-slate-400">Context</h3>
              </div>
              <form onSubmit={handleGenerate} className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[0.78rem] font-bold text-slate-600">Industry *</label>
                  <select required value={inputs.industry} onChange={(e) => setInputs({ ...inputs, industry: e.target.value })} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-[0.85rem] focus:outline-none focus:border-[#0D7377] bg-white">
                    <option value="">Select industry</option>
                    <option>SaaS / Technology</option><option>Financial Services</option><option>Healthcare</option><option>Government</option><option>Manufacturing</option><option>Professional Services</option><option>Retail / E-Commerce</option><option>Education</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[0.78rem] font-bold text-slate-600">Product / Service *</label>
                  <input required value={inputs.product} onChange={(e) => setInputs({ ...inputs, product: e.target.value })} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-[0.85rem] focus:outline-none focus:border-[#0D7377] focus:ring-2 focus:ring-[#0D7377]/10" placeholder="e.g., AI-powered CRM" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[0.78rem] font-bold text-slate-600">Customer Type *</label>
                  <select required value={inputs.customerType} onChange={(e) => setInputs({ ...inputs, customerType: e.target.value })} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-[0.85rem] focus:outline-none focus:border-[#0D7377] bg-white">
                    <option value="">Select type</option>
                    <option>Enterprise (1000+ employees)</option><option>Mid-Market (100-999)</option><option>SMB (under 100)</option><option>Startup</option><option>Government / Public Sector</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[0.78rem] font-bold text-slate-600">Goal *</label>
                  <input required value={inputs.goal} onChange={(e) => setInputs({ ...inputs, goal: e.target.value })} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-[0.85rem] focus:outline-none focus:border-[#0D7377] focus:ring-2 focus:ring-[#0D7377]/10" placeholder="e.g., book discovery meetings" />
                </div>
                <button type="submit" className="w-full px-6 py-3 bg-[#0D7377] text-white text-[0.88rem] font-bold rounded-xl shadow-md hover:bg-[#0a5f62] transition-colors cursor-pointer">
                  Generate Prompts
                </button>
              </form>
            </div>

            {/* Output */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-teal-400" />
                  <h3 className="text-[0.72rem] font-extrabold uppercase tracking-widest text-[#0D7377]">Generated Prompts</h3>
                </div>
              </div>

              {!generated ? (
                <div className="bg-white border border-slate-200/80 rounded-2xl p-8 shadow-sm text-center space-y-3 min-h-[400px] flex flex-col items-center justify-center">
                  <div className="text-4xl">💬</div>
                  <h4 className="font-bold text-slate-700">Your prompts will appear here</h4>
                  <p className="text-[0.82rem] text-slate-500">Select a category, fill in the context, and generate AI-ready prompts.</p>
                </div>
              ) : (
                <div className="bg-white border border-slate-200/80 rounded-2xl shadow-sm overflow-hidden">
                  {/* Tabs */}
                  <div className="flex border-b border-slate-100">
                    {tabs.map((tab) => (
                      <button
                        key={tab.key}
                        onClick={() => setActiveTab(tab.key)}
                        className={`flex-1 px-4 py-3 text-[0.78rem] font-bold transition-all cursor-pointer ${
                          activeTab === tab.key
                            ? "text-[#0D7377] border-b-2 border-[#0D7377] bg-[#0D7377]/5"
                            : "text-slate-500 hover:text-slate-700"
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <pre className="text-[0.82rem] text-slate-700 leading-relaxed whitespace-pre-wrap font-sans max-h-[400px] overflow-y-auto">
                      {generated[activeTab]}
                    </pre>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 p-4 border-t border-slate-100">
                    <button
                      onClick={handleCopy}
                      className="flex-1 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-[0.82rem] font-bold text-slate-600 hover:border-[#0D7377] transition-colors cursor-pointer"
                    >
                      {copied ? "✓ Copied!" : "📋 Copy Prompt"}
                    </button>
                    <button
                      onClick={() => {
                        const blob = new Blob([generated[activeTab]], { type: "text/plain" });
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement("a");
                        a.href = url;
                        a.download = `sales-prompt-${category}-${activeTab}.txt`;
                        a.click();
                        URL.revokeObjectURL(url);
                      }}
                      className="flex-1 px-4 py-2.5 bg-[#0D7377] text-white rounded-xl text-[0.82rem] font-bold hover:bg-[#0a5f62] transition-colors cursor-pointer"
                    >
                      ⬇️ Download
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ─── CTA ─── */}
        <section className="py-20 px-6 max-w-5xl mx-auto text-center">
          <div className="bg-slate-950 text-white rounded-3xl p-8 md:p-14 border border-slate-800 shadow-2xl relative overflow-hidden space-y-6">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-teal-500/5 via-transparent to-transparent pointer-events-none" />
            <h2 className="text-2xl md:text-4xl font-black tracking-tight leading-tight max-w-3xl mx-auto relative z-10">
              Want AI That Answers From Your Own Data?
            </h2>
            <p className="text-[0.88rem] text-slate-400 max-w-2xl mx-auto relative z-10">
              TenderFlow&apos;s Ask Genie AI generates responses grounded in your verified Knowledge Hub — not generic templates.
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
