"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useDemo } from "@/context/DemoContext";

interface RFPSection {
  title: string;
  content: string;
}

export default function RFPGeneratorPage() {
  const { activateFullWorkflow } = useDemo();
  const [inputs, setInputs] = useState({
    companyName: "",
    projectName: "",
    industry: "",
    objectives: "",
    requirements: "",
    budget: "",
    timeline: "",
  });
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState<RFPSection[] | null>(null);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    setGenerating(true);

    // Simulated AI generation
    setTimeout(() => {
      setGenerated([
        {
          title: "1. Executive Summary",
          content: `${inputs.companyName} is seeking qualified vendors to provide ${inputs.projectName} solutions for our organization in the ${inputs.industry} sector.\n\nThis Request for Proposal (RFP) outlines our requirements, evaluation criteria, and timeline for vendor selection. We invite proposals from experienced providers who can demonstrate proven expertise in delivering similar solutions.\n\nProject Objectives:\n${inputs.objectives || "• Improve operational efficiency\n• Reduce manual processes\n• Enhance data-driven decision making"}`
        },
        {
          title: "2. Scope of Work",
          content: `The selected vendor will be responsible for:\n\n• Solution design, development, and deployment\n• Integration with existing systems and infrastructure\n• Data migration and validation\n• User training and change management\n• Post-implementation support and maintenance\n• Documentation and knowledge transfer\n\nThe scope encompasses all activities necessary to deliver a fully operational solution that meets the requirements outlined in this RFP.`
        },
        {
          title: "3. Functional Requirements",
          content: `The proposed solution must satisfy the following functional requirements:\n\n${inputs.requirements || "• User authentication and role-based access control\n• Real-time data processing and analytics\n• Reporting and dashboard capabilities\n• API integration support\n• Mobile-responsive design\n• Audit trail and compliance logging"}\n\nVendors should clearly indicate which requirements are met natively, through configuration, or via customization.`
        },
        {
          title: "4. Technical Requirements",
          content: `The solution must meet the following technical specifications:\n\n• Cloud-hosted infrastructure (AWS, Azure, or GCP)\n• 99.9% uptime SLA\n• SOC 2 Type II certification or equivalent\n• GDPR and data privacy compliance\n• REST API for third-party integrations\n• SSO/SAML 2.0 authentication support\n• Automated backup and disaster recovery\n• Scalability to support 10x current user base`
        },
        {
          title: "5. Evaluation Criteria",
          content: `Proposals will be evaluated based on the following weighted criteria:\n\n| Criteria | Weight |\n|---|---|\n| Technical Capability | 30% |\n| Implementation Approach | 25% |\n| Pricing & Total Cost of Ownership | 20% |\n| Vendor Experience & References | 15% |\n| Support & SLA Commitments | 10% |\n\nVendors scoring below 70% in any individual category may be eliminated from consideration.`
        },
        {
          title: "6. Timeline",
          content: `${inputs.timeline || "• RFP Distribution: Week 1\n• Vendor Q&A Period: Weeks 2-3\n• Proposal Submission Deadline: Week 4\n• Proposal Review & Shortlisting: Weeks 5-6\n• Vendor Presentations: Week 7\n• Final Selection & Negotiation: Week 8\n• Contract Execution: Week 9\n• Project Kickoff: Week 10"}`
        },
        {
          title: "7. Budget",
          content: `${inputs.budget ? `The total budget allocation for this project is ${inputs.budget}. This budget encompasses all implementation, licensing, training, and first-year support costs.` : "The organization has allocated a competitive budget for this initiative. Vendors are encouraged to provide transparent pricing breakdowns including:\n\n• One-time implementation costs\n• Annual licensing/subscription fees\n• Training and change management costs\n• Ongoing support and maintenance fees\n• Any additional costs or assumptions"}\n\nVendors should provide pricing for a 3-year total cost of ownership (TCO) model.`
        },
      ]);
      setGenerating(false);
    }, 2500);
  };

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
              Free{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#14FFEC] to-teal-400">RFP Generator</span>
            </h1>
            <p className="text-[0.95rem] md:text-[1.15rem] text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Generate a complete, professional RFP document from a simple project description. Powered by AI.
            </p>
          </div>
        </section>

        {/* ─── Workflow Steps ─── */}
        <section className="py-10 px-6 max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row items-stretch gap-4">
            {[
              { step: "01", title: "Describe Your Project", icon: "📝" },
              { step: "02", title: "AI Analyzes Requirements", icon: "🤖" },
              { step: "03", title: "RFP Structure Created", icon: "📋" },
              { step: "04", title: "Complete Draft Generated", icon: "✅" },
            ].map((s, idx) => (
              <div key={idx} className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm flex-1 flex items-center gap-3 relative">
                <span className="w-8 h-8 rounded-full bg-slate-900 text-white font-mono font-bold text-[0.72rem] flex items-center justify-center flex-shrink-0">{s.step}</span>
                <div>
                  <div className="text-lg">{s.icon}</div>
                  <p className="text-[0.78rem] font-bold text-slate-700">{s.title}</p>
                </div>
                {idx < 3 && <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-slate-200 z-10" />}
              </div>
            ))}
          </div>
        </section>

        {/* ─── Generator ─── */}
        <section className="py-8 px-6 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

            {/* Input Form */}
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#0D7377]" />
                <h3 className="text-[0.72rem] font-extrabold uppercase tracking-widest text-[#0D7377]">Project Details</h3>
              </div>

              <form onSubmit={handleGenerate} className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[0.78rem] font-bold text-slate-600">Company Name *</label>
                    <input required value={inputs.companyName} onChange={(e) => setInputs({ ...inputs, companyName: e.target.value })} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-[0.85rem] focus:outline-none focus:border-[#0D7377] focus:ring-2 focus:ring-[#0D7377]/10" placeholder="Acme Corp" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[0.78rem] font-bold text-slate-600">Project Name *</label>
                    <input required value={inputs.projectName} onChange={(e) => setInputs({ ...inputs, projectName: e.target.value })} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-[0.85rem] focus:outline-none focus:border-[#0D7377] focus:ring-2 focus:ring-[#0D7377]/10" placeholder="CRM Migration" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[0.78rem] font-bold text-slate-600">Industry *</label>
                  <select required value={inputs.industry} onChange={(e) => setInputs({ ...inputs, industry: e.target.value })} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-[0.85rem] focus:outline-none focus:border-[#0D7377] bg-white">
                    <option value="">Select industry</option>
                    <option>Technology</option><option>Financial Services</option><option>Healthcare</option><option>Government</option><option>Manufacturing</option><option>Education</option><option>Retail</option><option>Professional Services</option><option>Other</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[0.78rem] font-bold text-slate-600">Objectives</label>
                  <textarea value={inputs.objectives} onChange={(e) => setInputs({ ...inputs, objectives: e.target.value })} rows={3} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-[0.85rem] focus:outline-none focus:border-[#0D7377] focus:ring-2 focus:ring-[#0D7377]/10 resize-none" placeholder="What do you want to achieve?" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[0.78rem] font-bold text-slate-600">Key Requirements</label>
                  <textarea value={inputs.requirements} onChange={(e) => setInputs({ ...inputs, requirements: e.target.value })} rows={3} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-[0.85rem] focus:outline-none focus:border-[#0D7377] focus:ring-2 focus:ring-[#0D7377]/10 resize-none" placeholder="List your must-have features..." />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[0.78rem] font-bold text-slate-600">Budget Range</label>
                    <input value={inputs.budget} onChange={(e) => setInputs({ ...inputs, budget: e.target.value })} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-[0.85rem] focus:outline-none focus:border-[#0D7377] focus:ring-2 focus:ring-[#0D7377]/10" placeholder="$100,000 - $250,000" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[0.78rem] font-bold text-slate-600">Timeline</label>
                    <input value={inputs.timeline} onChange={(e) => setInputs({ ...inputs, timeline: e.target.value })} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-[0.85rem] focus:outline-none focus:border-[#0D7377] focus:ring-2 focus:ring-[#0D7377]/10" placeholder="Q3 2025" />
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={generating}
                  className="w-full px-6 py-3 bg-[#0D7377] text-white text-[0.88rem] font-bold rounded-xl shadow-md hover:bg-[#0a5f62] transition-colors cursor-pointer disabled:opacity-60"
                >
                  {generating ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" strokeDasharray="30 70" /></svg>
                      Generating RFP...
                    </span>
                  ) : "Generate RFP Document"}
                </button>
              </form>
            </div>

            {/* Output */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-teal-400" />
                  <h3 className="text-[0.72rem] font-extrabold uppercase tracking-widest text-[#0D7377]">Generated RFP</h3>
                </div>
                {generated && (
                  <div className="flex gap-2">
                    <button onClick={() => navigator.clipboard.writeText(generated.map(s => `${s.title}\n\n${s.content}`).join("\n\n---\n\n"))} className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-[0.72rem] font-bold text-slate-600 hover:border-[#0D7377] transition-colors cursor-pointer">
                      📋 Copy
                    </button>
                    <button onClick={activateFullWorkflow} className="px-3 py-1.5 bg-[#0D7377] text-white rounded-lg text-[0.72rem] font-bold hover:bg-[#0a5f62] transition-colors cursor-pointer">
                      Import to TenderFlow
                    </button>
                  </div>
                )}
              </div>

              {!generated ? (
                <div className="bg-white border border-slate-200/80 rounded-2xl p-8 shadow-sm text-center space-y-3 min-h-[400px] flex flex-col items-center justify-center">
                  <div className="text-4xl">📄</div>
                  <h4 className="font-bold text-slate-700">Your RFP will appear here</h4>
                  <p className="text-[0.82rem] text-slate-500">Fill in the project details and click Generate to create a complete RFP document.</p>
                </div>
              ) : (
                <div className="bg-white border border-slate-200/80 rounded-2xl shadow-sm overflow-hidden max-h-[700px] overflow-y-auto">
                  <div className="bg-slate-900 text-white px-6 py-4 sticky top-0 z-10">
                    <h4 className="font-bold text-[0.92rem]">RFP: {inputs.projectName || "Project"}</h4>
                    <p className="text-[0.72rem] text-slate-400">Generated for {inputs.companyName || "Company"} • {inputs.industry || "Industry"}</p>
                  </div>
                  <div className="p-6 space-y-6">
                    {generated.map((section, idx) => (
                      <div key={idx} className="space-y-2">
                        <h4 className="font-bold text-[0.92rem] text-[#0D7377]">{section.title}</h4>
                        <div className="text-[0.82rem] text-slate-600 leading-relaxed whitespace-pre-line">{section.content}</div>
                        {idx < generated.length - 1 && <hr className="border-slate-100 mt-4" />}
                      </div>
                    ))}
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
              Need More Than a Template?
            </h2>
            <p className="text-[0.88rem] text-slate-400 max-w-2xl mx-auto relative z-10">
              TenderFlow&apos;s full platform automates entire RFP response workflows with AI-powered knowledge retrieval.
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
