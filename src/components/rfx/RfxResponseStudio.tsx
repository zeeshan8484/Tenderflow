"use client";

import React, { useState } from "react";
import { useDemo, KBArticle } from "@/context/DemoContext";

interface GeneratorTemplate {
  name: string;
  description: string;
  defaultPrompt: string;
}

const TEMPLATES: Record<string, GeneratorTemplate[]> = {
  Sales: [
    { name: "Sales Proposal Generator", description: "Draft pitch summaries aligning to custom product requirements.", defaultPrompt: "Write a proposal summarizing how we support SAML SSO and Multi-Factor Authentication (MFA)." },
    { name: "Product Response Generator", description: "Answer custom feature questions regarding API limits and speed.", defaultPrompt: "Detail our API performance rates and response latencies." },
    { name: "Customer Follow-Up Generator", description: "Professional follow-up email outlining SLA response policies.", defaultPrompt: "Create a follow-up email confirming our support SLAs and critical incident response times." },
    { name: "Executive Summary", description: "Draft sales deal summaries.", defaultPrompt: "Summarize our overall security policy and hosting environment." },
    { name: "Competitive Positioning Response", description: "Draft competitive battlecard content.", defaultPrompt: "Explain our main security differentiators compared to public cloud defaults." }
  ],
  Marketing: [
    { name: "Case Study Generator", description: "Convert technical articles into high-converting customer success briefs.", defaultPrompt: "Draft a case study on our GDPR and data privacy compliance successes." },
    { name: "Product Overview Generator", description: "Summarize product specifications into readable summaries.", defaultPrompt: "Explain how our RAG pipeline automates document indexing." },
    { name: "Campaign Summary Generator", description: "Generate campaign scripts for product launches.", defaultPrompt: "Summarize upcoming roadmap features like CRM integration." },
    { name: "Solution Brief Generator", description: "Summarize technical architecture.", defaultPrompt: "Draft a solution brief outlining our GCP multi-region hosting." },
    { name: "Customer Success Story Generator", description: "Draft customer quotes.", defaultPrompt: "Create a success testimonial snippet focused on our SOC 2 Type II audit." }
  ],
  RevOps: [
    { name: "Revenue Report Generator", description: "Draft summary updates for deal operations.", defaultPrompt: "Provide a summary of our pricing tiers: Growth, Professional, and Enterprise." },
    { name: "Executive Summary Generator", description: "Draft deal progress summaries.", defaultPrompt: "Summarize team productivity indicators and compliance workflows." },
    { name: "Opportunity Analysis Generator", description: "Draft enablement gap reports.", defaultPrompt: "Evaluate knowledge base gaps regarding physical security features." },
    { name: "Customer Response Packages", description: "Compile standard reply emails.", defaultPrompt: "Create an onboarding package summary covering security controls." }
  ],
  "IT & Security": [
    { name: "Security Questionnaire Generator", description: "Auto-fill vendor security reviews.", defaultPrompt: "Provide standard security answers regarding data encryption at rest and in transit." },
    { name: "DDQ Generator", description: "Answer standard Due Diligence Questionnaire items.", defaultPrompt: "Answer whether the company maintains SOC 2 Type II and ISO 27001 certifications." },
    { name: "Compliance Report Generator", description: "Generate GDPR policy summaries.", defaultPrompt: "Provide a compliance statement regarding EU data residency and SCC policies." },
    { name: "Risk Assessment Summary", description: "Draft disaster recovery plans.", defaultPrompt: "Detail our Recovery Point Objective (RPO) and Recovery Time Objective (RTO)." },
    { name: "Audit Response Package", description: "Compile evidence packages.", defaultPrompt: "Summarize weekly vulnerability patching times and SAST audit policies." }
  ],
  "Bids & Proposals": [
    { name: "RFP Response Generator", description: "Draft answers for standard RFP questionnaire tables.", defaultPrompt: "Provide RFP copy answering who owns approved drafts prior to final generation." },
    { name: "Technical Proposal Generator", description: "Detail technical integrations and SSO.", defaultPrompt: "Draft a technical proposal detailing SAML 2.0 and OIDC integrations." },
    { name: "Executive Summary Generator", description: "Write cover letters.", defaultPrompt: "Write a proposal cover letter summarizing why the client should choose TenderFlow." },
    { name: "Bid Response Generator", description: "Format bid narratives.", defaultPrompt: "Write a bid response detailing customer support availability SLA rules." }
  ]
};

const STOP_WORDS = new Set([
  "what", "does", "the", "a", "is", "of", "and", "in", "to", "for", "on", "with", "do", "you", 
  "your", "system", "our", "we", "us", "are", "about", "how", "can", "an", "describe", "specify",
  "detail", "please", "state", "where", "which"
]);

export function RfxResponseStudio() {
  const { kbArticles, currentUser } = useDemo();

  const [activeDept, setActiveDept] = useState<string>("Sales");
  const [selectedTemplateName, setSelectedTemplateName] = useState<string>(TEMPLATES["Sales"][0].name);
  const [prompt, setPrompt] = useState<string>(TEMPLATES["Sales"][0].defaultPrompt);

  const [isGenerating, setIsGenerating] = useState(false);
  const [resultText, setResultText] = useState<string | null>(null);
  const [confidence, setConfidence] = useState<number | null>(null);
  const [sources, setSources] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const isViewer = currentUser?.role === "Viewer";

  const handleDeptChange = (dept: string) => {
    setActiveDept(dept);
    const templates = TEMPLATES[dept] || [];
    if (templates.length > 0) {
      setSelectedTemplateName(templates[0].name);
      setPrompt(templates[0].defaultPrompt);
    }
  };

  const handleTemplateChange = (tmplName: string) => {
    setSelectedTemplateName(tmplName);
    const templates = TEMPLATES[activeDept] || [];
    const matched = templates.find(t => t.name === tmplName);
    if (matched) {
      setPrompt(matched.defaultPrompt);
    }
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setIsGenerating(true);
    setResultText(null);
    setConfidence(null);
    setSources([]);

    // Simulate RAG extraction delay
    await new Promise((resolve) => setTimeout(resolve, 1800));

    // Token overlap search (RAG Pipeline)
    const tokens = prompt.toLowerCase()
      .replace(/[^\w\s]/g, '')
      .split(/\s+/)
      .filter(t => t.length > 2 && !STOP_WORDS.has(t));

    let bestArticle: KBArticle | null = null;
    let bestScore = 0;
    let bestChunk = "";

    if (tokens.length > 0) {
      for (const art of kbArticles) {
        for (const chunk of art.chunks) {
          let matchCount = 0;
          const chunkLower = chunk.toLowerCase();
          for (const token of tokens) {
            if (chunkLower.includes(token)) matchCount++;
          }
          const score = matchCount / tokens.length;
          if (score > bestScore) {
            bestScore = score;
            bestArticle = art;
            bestChunk = chunk;
          }
        }
        let contentMatchCount = 0;
        const contentLower = art.content.toLowerCase();
        for (const token of tokens) {
          if (contentLower.includes(token)) contentMatchCount++;
        }
        const contentScore = (contentMatchCount / tokens.length) * 0.9;
        if (contentScore > bestScore) {
          bestScore = contentScore;
          bestArticle = art;
          bestChunk = art.content.split(/[.!?]+/).find(s => {
            let sMatch = 0;
            const sLower = s.toLowerCase();
            for (const t of tokens) {
              if (sLower.includes(t)) sMatch++;
            }
            return sMatch > 0;
          })?.trim() || art.content.slice(0, 180);
        }
      }
    }

    // Grounding Rules
    if (bestScore > 0.12 && bestArticle) {
      const confidenceCalc = Math.min(99, Math.round(75 + bestScore * 40));
      setConfidence(confidenceCalc);
      setSources([`KB: ${bestArticle.title}`]);
      
      // Assemble response based on template type
      setResultText(
        `[${selectedTemplateName} - RAG Generated Response]\n\n` +
        `Summary Description:\n${bestChunk}\n\n` +
        `Verification Statement:\nTenderFlow hereby verifies this information matches our active organizational controls. Ref: ${bestArticle.title}.`
      );
    } else {
      setConfidence(35);
      setSources([]);
      setResultText("No verified information was found in the knowledge base.");
    }
    
    setIsGenerating(false);
  };

  const copyToClipboard = () => {
    if (!resultText) return;
    navigator.clipboard.writeText(resultText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExportText = () => {
    if (!resultText) return;
    const element = document.createElement("a");
    const file = new Blob([resultText], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = `${selectedTemplateName.replace(/\s+/g, "_")}_output.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const deptTemplates = TEMPLATES[activeDept] || [];

  return (
    <div className="h-full w-full overflow-y-auto bg-[#f8fafc] p-6 md:p-8 flex flex-col gap-6 md:gap-8">
      
      {/* Module Title Banner */}
      <div className="bg-slate-950 text-white rounded-3xl p-6 md:p-8 border border-slate-800 shadow-xl relative overflow-hidden flex-shrink-0">
        <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 rounded-full blur-[90px]" />
        <div className="relative z-10 space-y-2">
          <span className="text-[0.68rem] bg-teal-500/20 text-teal-400 font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider border border-teal-500/10 inline-block">
            Console Module
          </span>
          <h2 className="text-[1.25rem] font-bold tracking-tight text-white">
            AI Response Studio
          </h2>
          <p className="text-[0.78rem] text-slate-400 max-w-2xl leading-normal">
            Generate department-specific response materials grounded directly in our indexed compliance documents. 
            TenderFlow automatically references the Knowledge Hub, preventing hallucinations.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* ─── Left Configuration Panel (5 cols) ─── */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm space-y-5">
            <h3 className="text-[0.7rem] font-extrabold uppercase tracking-widest text-slate-400 border-b border-slate-100 pb-2">
              Studio Configuration
            </h3>

            {/* Department Selection Selector */}
            <div className="space-y-1.5">
              <label className="text-[0.72rem] font-bold text-slate-500 uppercase tracking-wide block">
                Target Department
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {Object.keys(TEMPLATES).map((dept) => {
                  const isActive = activeDept === dept;
                  return (
                    <button
                      key={dept}
                      type="button"
                      onClick={() => handleDeptChange(dept)}
                      className={`px-2 py-2 rounded-lg text-[0.74rem] font-bold border transition-colors cursor-pointer text-center truncate ${
                        isActive
                          ? "bg-[#0D7377]/10 text-[#0D7377] border-[#0D7377]"
                          : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
                      }`}
                      title={dept}
                    >
                      {dept}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Generator Template Selector */}
            <div className="space-y-1.5">
              <label className="text-[0.72rem] font-bold text-slate-500 uppercase tracking-wide block">
                Response Template
              </label>
              <select
                value={selectedTemplateName}
                onChange={(e) => handleTemplateChange(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-[0.82rem] outline-none focus:border-[#0D7377] font-semibold text-slate-700 cursor-pointer"
              >
                {deptTemplates.map((t) => (
                  <option key={t.name} value={t.name}>{t.name}</option>
                ))}
              </select>
              <p className="text-[0.66rem] text-slate-400 italic">
                {deptTemplates.find(t => t.name === selectedTemplateName)?.description}
              </p>
            </div>

            {/* Query / Prompt Input */}
            <form onSubmit={handleGenerate} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[0.72rem] font-bold text-slate-500 uppercase tracking-wide block">
                  Prompt Instructions / Topic Inquiries
                </label>
                <textarea
                  rows={4}
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  disabled={isGenerating || isViewer}
                  placeholder="Enter details on what response copy you require..."
                  className="w-full p-3.5 border border-slate-200 rounded-xl text-[0.82rem] leading-relaxed outline-none focus:border-[#0D7377] transition-all bg-slate-50/50 focus:bg-white resize-none"
                />
              </div>

              {isViewer ? (
                <div className="w-full text-center py-2.5 bg-slate-100 text-slate-400 border border-slate-200 text-[0.74rem] font-bold rounded-xl">
                  👁️ Read-Only Viewer Mode Locked
                </div>
              ) : (
                <button
                  type="submit"
                  disabled={isGenerating || !prompt.trim()}
                  className="w-full py-3 bg-[#0D7377] hover:bg-[#0a5f62] text-white text-[0.82rem] font-bold rounded-xl transition-all shadow-md shadow-teal-500/10 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isGenerating ? (
                    <span className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                  ) : (
                    "✨ Generate Grounded Response"
                  )}
                </button>
              )}
            </form>
          </div>
        </div>

        {/* ─── Right Output Display (7 cols) ─── */}
        <div className="lg:col-span-7 bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm min-h-[360px] flex flex-col">
          <h3 className="text-[0.7rem] font-extrabold uppercase tracking-widest text-slate-400 border-b border-slate-100 pb-2 flex-shrink-0">
            Studio Generation Output
          </h3>

          <div className="flex-1 flex flex-col justify-center items-center py-8">
            {isGenerating ? (
              /* Loading Spinner state */
              <div className="text-center space-y-3">
                <div className="w-10 h-10 border-4 border-teal-500/20 border-t-[#0D7377] rounded-full animate-spin mx-auto" />
                <p className="text-[0.78rem] font-semibold text-slate-500 animate-pulse">
                  Querying Knowledge Hub index vectors & compiling RAG draft...
                </p>
              </div>
            ) : resultText ? (
              /* Display Generated Result state */
              <div className="w-full flex flex-col h-full gap-4 text-left">
                {/* Result header metadata */}
                <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3 flex-wrap">
                  <div className="flex items-center gap-2">
                    <span className="text-[0.68rem] bg-teal-50 text-[#0D7377] font-bold px-2 py-0.5 rounded">
                      RAG Verified
                    </span>
                    
                    {confidence !== null && (
                      <span className={`text-[0.68rem] font-bold border px-2 py-0.5 rounded ${
                        confidence >= 80 ? "text-emerald-500 bg-emerald-50 border-emerald-100" : "text-rose-500 bg-rose-50 border-rose-100"
                      }`}>
                        ⚡ {confidence}% Confidence
                      </span>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={copyToClipboard}
                      className="px-2.5 py-1 text-[0.72rem] font-bold text-slate-500 hover:text-slate-800 border border-slate-200 hover:border-slate-300 bg-white rounded-lg transition-colors cursor-pointer"
                    >
                      {copied ? "✓ Copied!" : "📋 Copy"}
                    </button>
                    <button
                      onClick={handleExportText}
                      className="px-2.5 py-1 text-[0.72rem] font-bold text-[#0D7377] border border-teal-100 hover:bg-teal-50 rounded-lg transition-colors cursor-pointer"
                    >
                      📁 Export TXT
                    </button>
                  </div>
                </div>

                {/* Generated response text */}
                <div className="flex-1 bg-slate-50 border border-slate-200/50 rounded-xl p-4 font-mono text-[0.76rem] text-slate-700 leading-relaxed whitespace-pre-wrap select-text">
                  {resultText}
                </div>

                {/* Source Citations */}
                <div className="pt-3 border-t border-slate-100 flex items-center gap-1.5 text-[0.72rem] text-slate-400">
                  <span>Grounding source:</span>
                  {sources.length > 0 ? (
                    sources.map((src, i) => (
                      <span key={i} className="font-bold text-teal-600">📖 {src}</span>
                    ))
                  ) : (
                    <span className="text-red-500 font-bold italic">No grounding source verified (Returned safe fallback)</span>
                  )}
                </div>
              </div>
            ) : (
              /* Idle state placeholder */
              <div className="text-center space-y-3 p-8">
                <div className="text-3xl">🖋️</div>
                <h4 className="font-bold text-[0.88rem] text-slate-600">Select Template & Generate</h4>
                <p className="text-[0.76rem] text-slate-400 max-w-sm leading-normal mx-auto">
                  Click the generate button to start the retrieval pipeline. The system will compile the results using only verified documents.
                </p>
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
