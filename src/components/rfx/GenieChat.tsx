"use client";

import { useState, useRef, useEffect } from "react";
import { useDemo, ChatMessage } from "@/context/DemoContext";

export function GenieChat() {
  const {
    genieChatHistory,
    askGenieAI,
    activateFullWorkflow,
    showToastMessage,
    isFullWorkflow
  } = useDemo();

  const [inputMessage, setInputMessage] = useState("");
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom when chat updates
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [genieChatHistory]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    askGenieAI(inputMessage.trim());
    setInputMessage("");
  };

  const handleActionClick = (actionName: string) => {
    if (actionName === "Book Demo") {
      activateFullWorkflow();
    } else if (actionName === "Download Brochure" || actionName === "Download Security Whitepaper") {
      showToastMessage(`📥 Document "${actionName}" download triggered successfully.`, "success");
      // Simulate file download
      setTimeout(() => {
        const link = document.createElement("a");
        link.href = "#";
        link.setAttribute("download", `${actionName.replace(/\s+/g, "_")}.pdf`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }, 1000);
    } else {
      showToastMessage(`📧 Sales Request Received: A representative will contact you shortly.`, "success");
    }
  };

  // Quick questions for users to click
  const SUGGESTED_PROMPTS = [
    "Do you support SAML SSO?",
    "Where is customer data stored?",
    "What is your pricing model?",
    "Do you train AI on our uploaded data?"
  ];

  return (
    <div className="h-full w-full flex bg-[#f8fafc] overflow-hidden">
      
      {/* ─── Left Side: Chat Conversation Area ───────────────────────────────── */}
      <div className="flex-1 flex flex-col h-full overflow-hidden border-r border-slate-200/80">
        
        {/* Chat History Panel */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {genieChatHistory.map((msg) => {
            const isAi = msg.sender === "ai";
            
            // Intent colors
            const intentColors = {
              Buying: "text-purple-600 bg-purple-50 border-purple-100",
              Technical: "text-blue-600 bg-blue-50 border-blue-100",
              Support: "text-emerald-600 bg-emerald-50 border-emerald-100"
            };

            return (
              <div
                key={msg.id}
                className={`flex gap-3.5 max-w-[85%] ${isAi ? "mr-auto text-left" : "ml-auto flex-row-reverse text-right"}`}
              >
                {/* Avatar */}
                <div className={`w-9 h-9 rounded-full flex-shrink-0 flex items-center justify-center font-bold text-[0.82rem] shadow-sm ${
                  isAi ? "bg-[#0D7377] text-white" : "bg-teal-500/20 text-[#0D7377]"
                }`}>
                  {isAi ? "G" : "U"}
                </div>

                {/* Bubble Container */}
                <div className="space-y-1.5">
                  
                  {/* AI Intent Badge Tag */}
                  {isAi && msg.intent && (
                    <div className="flex justify-start">
                      <span className={`text-[0.62rem] font-extrabold uppercase tracking-widest px-2 py-0.5 rounded border ${intentColors[msg.intent]}`}>
                        Intent: {msg.intent}
                      </span>
                    </div>
                  )}

                  {/* Message Bubble text */}
                  <div className={`p-4 rounded-2xl text-[0.82rem] leading-relaxed shadow-sm transition-all ${
                    isAi
                      ? "bg-white text-slate-700 border border-slate-200/60 rounded-tl-xs"
                      : "bg-[#0D7377] text-white rounded-tr-xs"
                  }`}>
                    <p className="whitespace-pre-wrap font-normal">{msg.text}</p>
                    
                    {/* Sources reference */}
                    {isAi && msg.sources && msg.sources.length > 0 && (
                      <div className="mt-3 pt-2.5 border-t border-slate-100 text-[0.7rem] text-slate-400">
                        <span className="font-bold uppercase tracking-wider block mb-1 text-slate-400">Verified Evidence Sources:</span>
                        <div className="flex flex-col gap-1 mt-1">
                          {msg.sources.map((src, i) => (
                            <span key={i} className="text-teal-600 font-semibold flex items-center gap-1">
                              📖 {src}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Quick suggestion CTA action buttons */}
                  {isAi && msg.suggestedActions && msg.suggestedActions.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1 justify-start">
                      {msg.suggestedActions.map((act) => {
                        // Highlight Demo Booking
                        const isDemo = act === "Book Demo";
                        return (
                          <button
                            key={act}
                            onClick={() => handleActionClick(act)}
                            className={`px-3 py-1.5 rounded-lg text-[0.72rem] font-bold transition-all cursor-pointer ${
                              isDemo
                                ? "bg-purple-600 text-white shadow-sm shadow-purple-500/10 hover:bg-purple-700"
                                : "bg-white border border-slate-200 text-slate-600 hover:border-teal-500 hover:text-teal-600 hover:bg-teal-500/5"
                            }`}
                          >
                            {isDemo ? "🚀 Activate Demo Mode" : act}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* Timestamp */}
                  <span className="text-[0.62rem] text-slate-400 block px-1">
                    {msg.timestamp}
                  </span>

                </div>
              </div>
            );
          })}
          <div ref={chatEndRef} />
        </div>

        {/* Mobile Quick Suggestions (hidden on desktop) */}
        <div className="lg:hidden px-4 py-2 border-t border-slate-100 bg-white flex gap-2 overflow-x-auto whitespace-nowrap scrollbar-none flex-shrink-0">
          {SUGGESTED_PROMPTS.map((promptText) => (
            <button
              key={promptText}
              onClick={() => setInputMessage(promptText)}
              className="px-3 py-1.5 rounded-full border border-slate-200 hover:border-teal-500 hover:bg-teal-500/5 text-slate-600 hover:text-teal-600 text-[0.72rem] font-medium transition-all cursor-pointer flex-shrink-0"
            >
              {promptText}
            </button>
          ))}
        </div>

        {/* Question Input form Panel */}
        <form onSubmit={handleSend} className="p-4 bg-white border-t border-slate-200/80 flex items-center gap-3 flex-shrink-0">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder="Ask Genie AI about security, OIDC SSO, pricing plans..."
            className="flex-1 px-4 py-3 border border-slate-200 rounded-xl text-[0.82rem] outline-none focus:border-[#0D7377] transition-all bg-slate-50/50 focus:bg-white min-w-0"
          />
          <button
            type="submit"
            className="px-4.5 py-3 bg-[#0D7377] hover:bg-[#0a5f62] text-white text-[0.82rem] font-bold rounded-xl transition-colors shadow-sm shadow-teal-500/10 flex items-center gap-1 cursor-pointer flex-shrink-0"
          >
            Send
            <svg className="w-4 h-4 transform rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </form>

      </div>

      {/* ─── Right Side: Assistant Quick Prompts & Specs panel ───────────────── */}
      <section className="hidden lg:flex w-[280px] bg-white p-5 flex-col justify-between h-full flex-shrink-0 border-l border-slate-200/60">
        <div className="space-y-6">
          <div>
            <h3 className="font-extrabold text-[0.7rem] uppercase tracking-widest text-slate-400 mb-2.5">
              Ask Genie AI Guide
            </h3>
            <p className="text-[0.76rem] text-slate-500 leading-relaxed">
              Ask any question about platform specs. The assistant is constrained by our strict **Data Governance policy** to ensure zero hallucinations.
            </p>
          </div>

          {/* Quick Click Prompts */}
          <div className="space-y-2">
            <span className="text-[0.68rem] font-extrabold uppercase tracking-widest text-slate-400 block">
              Suggested Questions
            </span>
            <div className="flex flex-col gap-2">
              {SUGGESTED_PROMPTS.map((promptText) => (
                <button
                  key={promptText}
                  onClick={() => setInputMessage(promptText)}
                  className="w-full text-left p-2.5 rounded-xl border border-slate-100 hover:border-teal-500/50 hover:bg-teal-500/5 text-slate-600 hover:text-teal-600 text-[0.75rem] font-medium leading-snug transition-all cursor-pointer"
                >
                  {promptText}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Security / Compliance reminder */}
        <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200/60 text-[0.72rem] leading-normal text-slate-400">
          <strong className="text-slate-500 font-bold block mb-1">🔐 Data Governance Active</strong>
          No database records are fabricated. If matching information is missing, Genie answers with a secure boundary error.
        </div>
      </section>


    </div>
  );
}
