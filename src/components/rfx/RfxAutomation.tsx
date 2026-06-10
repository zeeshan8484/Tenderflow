export function RfxAutomation() {
  return (
    <section className="py-24 bg-[#1a1a2e] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-[clamp(1.8rem,3.5vw,2.6rem)] font-extrabold leading-[1.15] tracking-tight mb-4">
            <em className="font-[var(--font-lora)] text-[#14FFEC] not-italic" style={{ fontStyle: "italic" }}>
              Intelligent RFx Automation,
            </em>{" "}
            Built<br />for Enterprise Deals.
          </h2>
          <p className="text-[0.95rem] text-white/50 max-w-[440px] mx-auto">
            Faster responses, cleaner approvals, and stronger outcomes.
          </p>
        </div>

        {/* Two-column content */}
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left: Knowledge Hub visual */}
          <div className="relative flex items-center justify-center min-h-[420px]">
            {/* Connection lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 500 420" fill="none" aria-hidden="true">
              <path d="M140 80 L250 210" stroke="white" strokeWidth="0.5" opacity="0.2"/>
              <path d="M140 220 L250 210" stroke="white" strokeWidth="0.5" opacity="0.2"/>
              <path d="M140 340 L250 210" stroke="white" strokeWidth="0.5" opacity="0.2"/>
            </svg>

            {/* Central hub */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10">
              <div className="w-20 h-20 rounded-full bg-[#2d2d4a] border border-white/10 flex items-center justify-center shadow-[0_0_40px_rgba(20,255,236,0.1)]">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none"><rect width="32" height="32" rx="7" fill="#0D7377"/><path d="M8 10h10a2 2 0 0 1 2 2v0a2 2 0 0 1-2 2H8v-4z" fill="white"/><path d="M8 16h14a2 2 0 0 1 2 2v0a2 2 0 0 1-2 2H8v-4z" fill="white"/></svg>
              </div>
              <div className="mt-3 px-4 py-2 bg-[#2d2d4a] border border-white/10 rounded-xl">
                <div className="flex items-center gap-1.5 text-[0.75rem] text-white/70">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" stroke="#14FFEC" strokeWidth="2" strokeLinecap="round"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" stroke="#14FFEC" strokeWidth="2"/></svg>
                  Knowledge Hub
                </div>
              </div>
            </div>

            {/* Source cards */}
            {[
              { label: "Team Stack", icons: ["#", "N", "△"], top: "top-4", left: "left-0" },
              { label: "Past Deals & CRM Data", icons: ["📞", "✉", "CRM"], top: "top-1/2 -translate-y-1/2", left: "left-0" },
              { label: "Tribal Knowledge", icons: null, top: "bottom-4", left: "left-0" },
            ].map((src) => (
              <div key={src.label} className={`absolute ${src.top} ${src.left}`}>
                <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl px-4 py-2.5 mb-2">
                  <p className="text-[0.75rem] font-semibold text-white">{src.label}</p>
                </div>
                {src.icons && (
                  <div className="flex gap-2 ml-2">
                    {src.icons.map((ic, i) => (
                      <div key={i} className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-[0.72rem] font-bold text-white/60">
                        {ic}
                      </div>
                    ))}
                  </div>
                )}
                {!src.icons && (
                  <div className="flex gap-1.5 ml-2">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="w-9 h-9 rounded-full bg-white/10 border border-white/5" />
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right: Q&A card */}
          <div className="flex flex-col gap-6">
            <div className="bg-white rounded-2xl p-6 shadow-xl">
              <p className="text-[#2d2d2d] text-[0.9rem] font-medium leading-[1.5] mb-5">
                Can your platform track changes for audit and compliance?
              </p>

              <div className="flex items-center gap-3 mb-4">
                <div className="flex-1">
                  <p className="text-[0.72rem] text-gray-400 mb-1">Yes/No</p>
                  <div className="h-9 bg-gray-50 border border-gray-200 rounded-lg flex items-center px-3">
                    <span className="text-[0.82rem] text-[#2d2d2d]">Yes</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="ml-auto opacity-40"><path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
                  </div>
                </div>
                <div className="flex-1">
                  <p className="text-[0.72rem] text-gray-400 mb-1">If no, can you develop?</p>
                  <div className="h-9 bg-gray-50 border border-gray-200 rounded-lg flex items-center px-3">
                    <span className="text-[0.82rem] text-gray-400">No</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="ml-auto opacity-40"><path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-[0.72rem] text-gray-400 mb-1.5">Response:</p>
                <p className="text-[0.85rem] text-[#0D7377] leading-[1.6] italic">
                  Yes, the system maintains a complete audit trail of edits, approvals, and updates.
                </p>
              </div>

              <div className="flex items-center gap-2 mt-5">
                <span className="text-[0.72rem] text-[#4ade80] font-medium flex items-center gap-1">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.27 5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2z" fill="#4ade80"/></svg>
                  Filled by TenderFlow with <span className="text-[#14FFEC] font-semibold underline">high confidence</span> from 2 sources
                </span>
              </div>

              <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-100">
                <div className="w-8 h-8 rounded-full bg-[#fde8cc] flex items-center justify-center text-[0.65rem] font-bold text-[#b97a2a] flex-shrink-0">AK</div>
                <span className="text-[0.82rem] font-semibold text-[#2d2d2d]">Verified by Adam</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" fill="#4ade80"/><path d="M8 12l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
