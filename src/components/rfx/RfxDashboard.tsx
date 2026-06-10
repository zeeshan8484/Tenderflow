"use client";

import React from "react";
import { useDemo } from "@/context/DemoContext";

export function RfxDashboard() {
  const { rfps, kbArticles, genieChatHistory, isFullWorkflow, currentUser } = useDemo();

  // 1. Dynamic Calculations
  const activeProjectsCount = rfps.length;
  const knowledgeArticlesCount = kbArticles.length;
  const uploadedDocsCount = activeProjectsCount + knowledgeArticlesCount;
  
  // Questions Answered (completedCount represents approved questions)
  const totalQuestions = rfps.reduce((acc, r) => acc + r.questionsCount, 0);
  const questionsAnswered = rfps.reduce((acc, r) => acc + r.completedCount, 0);
  
  const completionRate = totalQuestions > 0 
    ? Math.round((questionsAnswered / totalQuestions) * 100) 
    : 0;

  // AI responses count: total questions (which are all auto-filled by AI on upload) + Genie chat user queries answered
  const aiResponsesCount = totalQuestions + genieChatHistory.filter(m => m.sender === "ai").length;
  
  const teamCount = isFullWorkflow ? 12 : 5;
  const approvalRate = completionRate; // Approved is equivalent to completed in this sandbox flow

  // 2. Mock Chart Data (adapted slightly depending on if full workflow is loaded)
  const accuracyHistory = isFullWorkflow ? [88, 91, 93, 94, 96, 97] : [82, 85, 88, 88, 91, 92];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

  const contributorStats = [
    { name: "David Miller", approved: isFullWorkflow ? 8 : 2, color: "#0D7377" },
    { name: "Sarah Jenkins", approved: isFullWorkflow ? 6 : 1, color: "#14FFEC" },
    { name: "Alex Rivera", approved: isFullWorkflow ? 5 : 1, color: "#38bdf8" },
    { name: "Marcus Vance", approved: isFullWorkflow ? 3 : 0, color: "#818cf8" },
  ];

  return (
    <div className="h-full w-full overflow-y-auto bg-[#f8fafc] p-6 md:p-8 flex flex-col gap-6 md:gap-8">
      
      {/* ─── Role Welcome Alert ─── */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-[1.05rem] font-bold text-slate-800">
            Welcome back, <span className="text-[#0D7377]">{currentUser?.name || "Viewer Guest"}</span>!
          </h2>
          <p className="text-[0.78rem] text-slate-400 mt-0.5 leading-normal">
            You are logged in as <strong className="text-slate-600 font-semibold">{currentUser?.role || "Viewer"}</strong> in the <span className="font-semibold text-slate-500">{currentUser?.orgName || "Guest Workspace"}</span>.
          </p>
        </div>
        <div className="flex items-center gap-2 bg-slate-50 border border-slate-100 rounded-lg px-3 py-1.5 text-[0.7rem] font-mono text-slate-500">
          <span>TOKEN STATUS: VALID_JWT</span>
        </div>
      </div>

      {/* ─── Grid: KPI Summary Cards ────────────────────────────────────────── */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {[
          {
            title: "Active Projects",
            value: activeProjectsCount,
            icon: (
              <svg className="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
              </svg>
            ),
            bg: "bg-blue-50/50 border-blue-100"
          },
          {
            title: "Uploaded Documents",
            value: uploadedDocsCount,
            icon: (
              <svg className="w-5 h-5 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            ),
            bg: "bg-indigo-50/50 border-indigo-100"
          },
          {
            title: "AI Responses Generated",
            value: aiResponsesCount,
            icon: (
              <svg className="w-5 h-5 text-teal-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            ),
            bg: "bg-teal-50/50 border-teal-100"
          },
          {
            title: "Questions Answered",
            value: `${questionsAnswered}/${totalQuestions}`,
            icon: (
              <svg className="w-5 h-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            ),
            bg: "bg-emerald-50/50 border-emerald-100"
          },
          {
            title: "Knowledge Vault Articles",
            value: knowledgeArticlesCount,
            icon: (
              <svg className="w-5 h-5 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            ),
            bg: "bg-purple-50/50 border-purple-100"
          },
          {
            title: "Team Members",
            value: teamCount,
            icon: (
              <svg className="w-5 h-5 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ),
            bg: "bg-orange-50/50 border-orange-100"
          },
          {
            title: "Approval Rate",
            value: `${approvalRate}%`,
            icon: (
              <svg className="w-5 h-5 text-pink-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            ),
            bg: "bg-pink-50/50 border-pink-100"
          },
          {
            title: "Project Completion Rate",
            value: `${completionRate}%`,
            icon: (
              <svg className="w-5 h-5 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
              </svg>
            ),
            bg: "bg-[#0D7377]/5 border-[#0D7377]/10"
          }
        ].map((card, i) => (
          <div key={i} className={`bg-white border rounded-2xl p-5 shadow-xs flex items-center gap-4 ${card.bg}`}>
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center border border-slate-100 shadow-xs flex-shrink-0">
              {card.icon}
            </div>
            <div className="overflow-hidden">
              <span className="text-[0.68rem] text-slate-400 font-bold uppercase tracking-wider block truncate">{card.title}</span>
              <span className="text-[1.2rem] font-bold text-slate-800 block mt-0.5">{card.value}</span>
            </div>
          </div>
        ))}
      </section>

      {/* ─── Grid: SVG Charts ────────────────────────────────────────────────── */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
        
        {/* Chart 1: AI Response Accuracy Timeline (Area Chart) */}
        <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-xs">
          <h3 className="text-[0.82rem] font-extrabold uppercase tracking-widest text-[#0D7377] mb-5">
            AI Response Grounded Accuracy (6 Months)
          </h3>
          
          <div className="relative w-full h-[220px]">
            {/* SVG line and area */}
            <svg viewBox="0 0 500 200" className="w-full h-full overflow-visible">
              <defs>
                <linearGradient id="accuracyGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0D7377" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#0D7377" stopOpacity="0" />
                </linearGradient>
              </defs>
              
              {/* Grid lines */}
              <line x1="40" y1="20" x2="480" y2="20" stroke="#f1f5f9" strokeWidth="1" />
              <line x1="40" y1="70" x2="480" y2="70" stroke="#f1f5f9" strokeWidth="1" />
              <line x1="40" y1="120" x2="480" y2="120" stroke="#f1f5f9" strokeWidth="1" />
              <line x1="40" y1="170" x2="480" y2="170" stroke="#f1f5f9" strokeWidth="1.5" />

              {/* Y Axis Labels */}
              <text x="15" y="25" fill="#94a3b8" fontSize="10" textAnchor="middle">100%</text>
              <text x="15" y="75" fill="#94a3b8" fontSize="10" textAnchor="middle">90%</text>
              <text x="15" y="125" fill="#94a3b8" fontSize="10" textAnchor="middle">80%</text>
              <text x="15" y="175" fill="#94a3b8" fontSize="10" textAnchor="middle">70%</text>

              {/* Compute coordinates */}
              {/* mapping accuracy from [70, 100] to [170, 20] Y positions */}
              {/* X position mapped from [0, 5] intervals across [40, 480] */}
              {(() => {
                const points = accuracyHistory.map((val, idx) => {
                  const x = 40 + idx * (440 / 5);
                  const y = 170 - ((val - 70) * (150 / 30));
                  return { x, y, val };
                });

                const pathD = `M ${points[0].x} ${points[0].y} ` + points.slice(1).map(p => `L ${p.x} ${p.y}`).join(" ");
                const areaD = `${pathD} L ${points[points.length - 1].x} 170 L ${points[0].x} 170 Z`;

                return (
                  <>
                    <path d={areaD} fill="url(#accuracyGrad)" />
                    <path d={pathD} fill="none" stroke="#0D7377" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    {points.map((p, i) => (
                      <g key={i}>
                        <circle cx={p.x} cy={p.y} r="5" fill="#14FFEC" stroke="#0D7377" strokeWidth="2.5" />
                        <rect x={p.x - 14} y={p.y - 22} width="28" height="15" rx="3" fill="#0f172a" />
                        <text x={p.x} y={p.y - 12} fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle">
                          {p.val}%
                        </text>
                      </g>
                    ))}
                  </>
                );
              })()}

              {/* X Axis Labels */}
              {months.map((m, i) => (
                <text key={i} x={40 + i * (440 / 5)} y="195" fill="#94a3b8" fontSize="10" textAnchor="middle" fontWeight="600">
                  {m}
                </text>
              ))}
            </svg>
          </div>
        </div>

        {/* Chart 2: Project Progress (Vertical Bar Chart) */}
        <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-xs">
          <h3 className="text-[0.82rem] font-extrabold uppercase tracking-widest text-[#0D7377] mb-5">
            Project Completion Progress By Client
          </h3>
          
          <div className="flex flex-col gap-4 h-[220px] justify-center">
            {rfps.map((rfp) => {
              const percent = rfp.questionsCount > 0 
                ? Math.round((rfp.completedCount / rfp.questionsCount) * 100)
                : 0;

              return (
                <div key={rfp.id} className="space-y-1.5">
                  <div className="flex justify-between items-center text-[0.78rem] font-bold text-slate-700">
                    <span className="truncate max-w-[280px]">{rfp.title} <span className="font-normal text-slate-400">({rfp.client})</span></span>
                    <span className="text-[#0D7377]">{percent}%</span>
                  </div>
                  <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden relative border border-slate-200/30">
                    <div 
                      className="h-full bg-teal-500 rounded-full transition-all duration-700"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                  <div className="flex justify-between items-center text-[0.65rem] text-slate-400">
                    <span>{rfp.completedCount} of {rfp.questionsCount} Answers Approved</span>
                    <span>Status: {percent === 100 ? "Completed" : "In Progress"}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Chart 3: Team Performance (Horizontal Contributors) */}
        <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-xs">
          <h3 className="text-[0.82rem] font-extrabold uppercase tracking-widest text-[#0D7377] mb-5">
            Contributor Response Verification Activity
          </h3>
          
          <div className="flex flex-col gap-4 h-[220px] justify-center">
            {contributorStats.map((item, i) => {
              const maxApproved = isFullWorkflow ? 8 : 2;
              const barPercent = maxApproved > 0 ? Math.min(100, Math.round((item.approved / maxApproved) * 100)) : 0;

              return (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-[0.78rem] font-bold text-slate-600 w-28 truncate">{item.name}</span>
                  <div className="flex-1 h-2.5 bg-slate-100 rounded-full overflow-hidden relative">
                    <div 
                      className="h-full rounded-full transition-all duration-700"
                      style={{ 
                        width: `${Math.max(5, barPercent)}%`,
                        backgroundColor: item.color
                      }}
                    />
                  </div>
                  <span className="text-[0.78rem] font-bold text-slate-700 w-12 text-right">
                    {item.approved} approved
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Chart 4: AI Utilization & Auto-Fill Stats (Radial Indicator) */}
        <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-xs">
          <h3 className="text-[0.82rem] font-extrabold uppercase tracking-widest text-[#0D7377] mb-5">
            Genie AI Auto-Completion Index
          </h3>
          
          <div className="flex items-center justify-around h-[220px] gap-6">
            <div className="relative w-32 h-32 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="64"
                  cy="64"
                  r="50"
                  fill="transparent"
                  stroke="#f1f5f9"
                  strokeWidth="8"
                />
                <circle
                  cx="64"
                  cy="64"
                  r="50"
                  fill="transparent"
                  stroke="#0D7377"
                  strokeWidth="8"
                  strokeDasharray={2 * Math.PI * 50}
                  strokeDashoffset={2 * Math.PI * 50 * (1 - 0.88)}
                  strokeLinecap="round"
                  className="transition-all duration-1000"
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-[1.35rem] font-black text-slate-800">88%</span>
                <span className="text-[0.62rem] text-slate-400 font-bold uppercase tracking-wider">Indexed</span>
              </div>
            </div>

            <div className="flex-1 flex flex-col gap-2 max-w-[180px]">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#0D7377]" />
                <span className="text-[0.75rem] font-semibold text-slate-600">88% Auto-Filled by RAG</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-slate-200" />
                <span className="text-[0.75rem] font-semibold text-slate-600">12% Manual Drafting</span>
              </div>
              <p className="text-[0.68rem] text-slate-400 leading-normal mt-2">
                TenderFlow's RAG system answers on average 8.8 out of 10 compliance items automatically upon file parser ingestion.
              </p>
            </div>
          </div>
        </div>

      </section>

    </div>
  );
}
