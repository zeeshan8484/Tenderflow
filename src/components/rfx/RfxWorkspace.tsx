"use client";

import { useDemo } from "@/context/DemoContext";
import { RfxBoard } from "./RfxBoard";
import { GenieChat } from "./GenieChat";
import { KnowledgeHubBoard } from "./KnowledgeHubBoard";
import { RfxDashboard } from "./RfxDashboard";
import { RfxResponseStudio } from "./RfxResponseStudio";
import { AuthModal } from "../AuthModal";
import { TenderFlowLogo } from "../TenderFlowLogo";
import { useState } from "react";

export function RfxWorkspace() {
  const {
    isFullWorkflow,
    session,
    activeTab,
    setActiveTab,
    setAppActive,
    resetSandbox,
    activateFullWorkflow,
    currentUser,
    logout
  } = useDemo();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);

  return (
    <div className="flex h-screen w-screen bg-[#f8fafc] text-slate-800 font-sans overflow-hidden relative">
      
      {/* ─── Sidebar Navigation ────────────────────────────────────────────────── */}
      {/* Mobile Sidebar Backdrop Overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-slate-950/60 z-40 md:hidden transition-opacity duration-300"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 w-[270px] bg-[#0c1e2b] text-slate-300 flex flex-col justify-between border-r border-slate-800/80 z-50 transition-transform duration-300 md:relative md:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } flex-shrink-0`}
      >
        <div>
          {/* Brand Logo */}
          <div className="px-6 py-5 border-b border-slate-800/60 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <TenderFlowLogo size={28} />
              <span className="text-[1.05rem] font-bold text-white tracking-tight">TenderFlow</span>
              <span className="text-[0.62rem] bg-teal-500/20 text-teal-400 font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">
                Console
              </span>
            </div>
            {/* Close button for mobile sidebar */}
            <button
              onClick={() => setSidebarOpen(false)}
              className="md:hidden p-1 text-slate-400 hover:text-white cursor-pointer"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* User Profile Summary inside Sidebar */}
          {currentUser && (
            <div className="mx-4 my-4 p-3 bg-slate-900/40 border border-slate-800/50 rounded-xl flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-teal-500/10 border border-teal-500/20 flex items-center justify-center font-bold text-teal-400 text-[0.82rem]">
                {currentUser.name.charAt(0)}
              </div>
              <div className="overflow-hidden flex-1">
                <p className="text-[0.78rem] font-bold text-white truncate leading-snug">{currentUser.name}</p>
                <p className="text-[0.68rem] text-slate-400 truncate mt-0.5">{currentUser.role}</p>
              </div>
            </div>
          )}

          {/* Navigation Links */}
          <nav className="px-4 flex flex-col gap-1.5">
            {[
              {
                id: "dashboard",
                label: "Dashboard & Analytics",
                icon: (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
                  </svg>
                )
              },
              {
                id: "rfx",
                label: "RFx Responses",
                icon: (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                ),
              },
              {
                id: "genie",
                label: "Ask Genie AI",
                icon: (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                ),
              },
              {
                id: "kb",
                label: "Knowledge Hub",
                icon: (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
                  </svg>
                ),
              },
              {
                id: "studio",
                label: "AI Response Studio",
                icon: (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                  </svg>
                ),
              },
            ].map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id as any);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-[0.88rem] font-medium transition-all cursor-pointer ${
                    isActive
                      ? "bg-teal-500/10 text-teal-400 border border-teal-500/20"
                      : "text-slate-400 hover:text-white hover:bg-slate-800/40 border border-transparent"
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom panel */}
        <div className="p-4 border-t border-slate-800/60 flex flex-col gap-2">
          {/* Mock Login / Logout Switcher */}
          {currentUser && currentUser.email !== "guest@tenderflow.ai" ? (
            <button
              onClick={logout}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-slate-800 hover:border-red-500/30 hover:bg-red-500/10 hover:text-red-400 text-slate-400 text-[0.82rem] font-semibold rounded-lg transition-colors cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Sign Out
            </button>
          ) : (
            <button
              onClick={() => setAuthOpen(true)}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-slate-800 hover:border-teal-500/50 hover:bg-teal-500/10 hover:text-teal-400 text-slate-400 text-[0.82rem] font-semibold rounded-lg transition-colors cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Sign In / Switch Role
            </button>
          )}

          {/* Reset Sandbox */}
          <button
            onClick={() => {
              resetSandbox();
              setSidebarOpen(false);
            }}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-slate-800 hover:border-red-500/30 hover:bg-red-500/10 hover:text-red-400 text-slate-400 text-[0.82rem] font-semibold rounded-lg transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Reset Sandbox
          </button>

          {/* Exit Workspace */}
          <button
            onClick={() => {
              setAppActive(false);
              setSidebarOpen(false);
            }}
            className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-white text-[0.82rem] font-bold rounded-lg transition-colors text-center cursor-pointer"
          >
            ← Public Website
          </button>
        </div>
      </aside>

      {/* ─── Main Content Container ────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        
        {/* ─── Header Status Bar ──────────────────────────────────────────────── */}
        <header className="h-[68px] bg-white border-b border-slate-200/80 px-4 md:px-8 flex items-center justify-between flex-shrink-0 z-10 shadow-sm shadow-slate-100">
          <div className="flex items-center gap-3 overflow-hidden">
            {/* Hamburger Button for mobile */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="md:hidden p-1.5 hover:bg-slate-100 rounded-lg text-slate-500 cursor-pointer flex-shrink-0"
              aria-label="Open sidebar menu"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            <h1 className="text-[0.92rem] md:text-[1.05rem] font-bold text-slate-800 truncate flex-shrink-0">
              {activeTab === "dashboard" && "Dashboard & Analytics"}
              {activeTab === "rfx" && "RFx responses"}
              {activeTab === "genie" && "Ask Genie AI"}
              {activeTab === "kb" && "Knowledge Hub"}
              {activeTab === "studio" && "AI Response Studio"}
            </h1>

            {/* Session organization badge */}
            <div className="hidden lg:flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-full px-3 py-1 text-[0.72rem] truncate">
              <span className="font-semibold text-slate-500">Workspace:</span>
              <span className="font-bold text-slate-700">{session.orgName}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-slate-300 mx-0.5" />
              <span className="font-semibold text-slate-500">Role:</span>
              <span className="font-bold text-[#0D7377]">{session.role}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Simulation mode status badge */}
            {isFullWorkflow ? (
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[0.75rem] bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold shadow-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Enterprise Mode Active
              </span>
            ) : (
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[0.75rem] bg-amber-50 text-amber-700 border border-amber-200 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  Limited Demo Mode
                </span>
                <button
                  onClick={activateFullWorkflow}
                  className="px-3.5 py-1.5 bg-[#0D7377] hover:bg-[#0a5f62] text-white text-[0.75rem] font-bold rounded-lg transition-colors cursor-pointer shadow-sm shadow-teal-500/10"
                >
                  🚀 Activate Full Workflow
                </button>
              </div>
            )}
          </div>
        </header>

        {/* ─── Sandbox Module Display ─────────────────────────────────────────── */}
        <main className="flex-1 overflow-hidden relative bg-[#f8fafc]">
          {activeTab === "dashboard" && <RfxDashboard />}
          {activeTab === "rfx" && <RfxBoard />}
          {activeTab === "genie" && <GenieChat />}
          {activeTab === "kb" && <KnowledgeHubBoard />}
          {activeTab === "studio" && <RfxResponseStudio />}
        </main>
      </div>

      {/* Global Auth Modal */}
      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
    </div>
  );
}
