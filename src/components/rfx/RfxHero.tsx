import Link from "next/link";

export function RfxHero() {
  return (
    <section className="bg-white pt-16 pb-0 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center min-h-[520px]">
        {/* Left */}
        <div className="py-12">
          <div className="inline-flex items-center gap-2 text-[#0D7377] text-[0.78rem] font-semibold mb-4">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="3" stroke="#0D7377" strokeWidth="1.8"/>
              <path d="M8 8h8M8 12h8M8 16h5" stroke="#0D7377" strokeWidth="1.8" strokeLinecap="round"/>
              <circle cx="19" cy="5" r="3" fill="#14FFEC"/>
            </svg>
            RFx Response Management
          </div>

          <h1 className="text-[clamp(2.2rem,4vw,3rem)] font-extrabold text-[#2d2d2d] leading-[1.12] tracking-[-1.5px] mb-5">
            AI-Powered RFx Management for Modern Sales Teams
          </h1>

          <p className="text-[1rem] text-[#4a4a5a] leading-[1.7] mb-8 max-w-[480px]">
            Automate RFPs, RFIs, DDQs, and Security Questionnaires with AI-driven precision,
            enterprise-grade compliance, and built-in collaboration.
          </p>

          <Link
            href="#demo"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#1a1a2e] text-white font-semibold text-[0.95rem] rounded-xl hover:bg-[#0D7377] hover:-translate-y-0.5 shadow-lg hover:shadow-[0_8px_24px_rgba(13,115,119,0.35)] transition-all duration-200"
          >
            Schedule A Demo
          </Link>
        </div>

        {/* Right: UI mockup */}
        <div className="relative flex justify-end items-end h-[460px]">
          {/* Main card */}
          <div className="absolute right-0 bottom-8 w-[380px] bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
            {/* Header */}
            <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 border-b border-gray-100">
              <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z" fill="#22c55e" opacity="0.3" stroke="#22c55e" strokeWidth="1.5"/><polyline points="14 2 14 8 20 8" stroke="#22c55e" strokeWidth="1.5"/></svg>
              </div>
              <div>
                <p className="font-semibold text-[0.83rem] text-[#2d2d2d]">Acme Corp - RFP.xlsx</p>
                <p className="text-[0.71rem] text-gray-400">163 questions</p>
              </div>
              <div className="ml-auto flex -space-x-2">
                {["bg-[#d4a574]","bg-[#7c9bff]","bg-[#f97316]"].map((c,i)=>(
                  <div key={i} className={`w-6 h-6 rounded-full ${c} border-2 border-white`}/>
                ))}
              </div>
            </div>

            {/* Questions list */}
            <div className="px-4 py-3 flex flex-col gap-2">
              {[
                { num: "01", q: "How does your solution meet our business needs?", active: true },
                { num: "02", q: "What is the typical implementation timeline for your solution?", active: false },
                { num: "03", q: "What is the typical implementation timeline for your solution?", active: false },
              ].map(({ num, q, active }) => (
                <div key={num} className={`flex gap-3 items-start py-2.5 px-2 rounded-lg ${active ? "bg-[rgba(13,115,119,0.04)]" : ""}`}>
                  <span className="text-[0.72rem] font-bold text-[#0D7377] flex-shrink-0 mt-0.5">{num}</span>
                  <p className={`text-[0.78rem] leading-[1.45] ${active ? "text-[#2d2d2d] font-medium" : "text-gray-400"}`}>{q}</p>
                </div>
              ))}
            </div>
          </div>

          {/* AI writing bubble */}
          <div className="absolute top-8 right-8 w-[260px] bg-[#1a1a2e] text-white rounded-2xl p-4 shadow-2xl z-10">
            <div className="flex items-center gap-2 mb-3">
              <svg width="14" height="14" viewBox="0 0 32 32" fill="none"><rect width="32" height="32" rx="7" fill="#0D7377"/><path d="M8 10h10a2 2 0 0 1 2 2v0a2 2 0 0 1-2 2H8v-4z" fill="white"/><path d="M8 16h14a2 2 0 0 1 2 2v0a2 2 0 0 1-2 2H8v-4z" fill="white"/></svg>
              <span className="text-[0.72rem] font-semibold text-[#14FFEC]">AI is writing for you…</span>
            </div>
            <div className="bg-[#14FFEC]/10 border border-[#14FFEC]/20 rounded-xl p-3 mb-2">
              <p className="text-[0.75rem] font-medium mb-1">How does your solution meet our business needs?</p>
              <p className="text-[0.71rem] text-[#14FFEC] font-medium">Our solution is designed to</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[0.68rem] text-white/50">Confidence:</span>
              <span className="text-[0.68rem] font-bold text-[#4ade80] bg-[#4ade80]/10 px-2 py-0.5 rounded-md">High</span>
            </div>

            <div className="mt-3 pt-3 border-t border-white/10">
              <div className="flex gap-2 items-start">
                <span className="text-[#14FFEC] text-[0.72rem] mt-0.5 flex-shrink-0">→</span>
                <p className="text-[0.71rem] text-white/60 leading-[1.4]">What is the typical implementation timeline for your solution?</p>
              </div>
              <p className="text-[0.68rem] text-[#14FFEC] mt-1 ml-4 font-medium">Implementation takes approximately</p>
            </div>
          </div>

          {/* Avatar decorations */}
          <div className="absolute top-4 right-[320px] w-16 h-16 rounded-2xl overflow-hidden shadow-xl bg-[#fde8cc]">
            <div className="w-full h-full flex items-center justify-center text-2xl">👩</div>
          </div>
          <div className="absolute bottom-[160px] right-[320px] w-14 h-14 rounded-xl overflow-hidden shadow-xl bg-[#d4edff]">
            <div className="w-full h-full flex items-center justify-center text-2xl">👨</div>
          </div>
        </div>
      </div>
    </section>
  );
}
