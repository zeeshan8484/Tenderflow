import Link from "next/link";

export function RfxAiCowrite() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        {/* Left: Response mockup */}
        <div className="relative">
          <div className="bg-gray-50 rounded-2xl border border-gray-100 p-6 max-w-[420px]">
            {/* Question */}
            <p className="text-[0.88rem] text-[#2d2d2d] font-medium leading-[1.5] mb-5">
              Can your platform track changes for audit and compliance?
            </p>

            {/* Response card */}
            <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
              <p className="text-[0.72rem] text-gray-400 mb-2 font-semibold uppercase tracking-wide">Response:</p>
              <p className="text-[0.85rem] text-[#0D7377] leading-[1.65] italic mb-4">
                Yes, the system maintains a complete audit trail of edits, approvals, and updates. All activity is logged to meet compliance and review requirements.
              </p>

              <div className="flex items-center gap-2 mb-4">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.27 5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2z" fill="#4ade80"/></svg>
                <span className="text-[0.72rem] text-gray-400">
                  Filled by TenderFlow with <span className="text-[#0D7377] font-semibold">high confidence</span> from <span className="text-[#0D7377] font-semibold underline">2 sources</span>
                </span>
              </div>

              <div className="inline-flex items-center gap-2 bg-[#1a1a2e] text-white rounded-lg px-3.5 py-2">
                <span className="text-[0.78rem] font-semibold">Reviewed by</span>
              </div>
            </div>

            {/* Bottom actions */}
            <div className="flex items-center gap-3 mt-4">
              <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.27 5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2z" stroke="#999" strokeWidth="1.5"/></svg>
              </div>
              <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="#999" strokeWidth="1.5"/><path d="M12 8v4l2 2" stroke="#999" strokeWidth="1.5" strokeLinecap="round"/></svg>
              </div>
              <div className="flex -space-x-1.5 ml-auto">
                <div className="w-7 h-7 rounded-full bg-[#fde8cc] border-2 border-white flex items-center justify-center text-[0.55rem] font-bold text-[#b97a2a]">AK</div>
                <div className="w-7 h-7 rounded-full bg-[#d4edff] border-2 border-white flex items-center justify-center text-[0.55rem] font-bold text-[#1e4e7a]">JM</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Text */}
        <div>
          <p className="text-[0.78rem] font-semibold text-[#0D7377] uppercase tracking-widest mb-3">
            AI-Powered Answer Generation
          </p>
          <h2 className="text-[clamp(1.8rem,3vw,2.2rem)] font-extrabold text-[#2d2d2d] leading-[1.2] tracking-tight mb-5">
            Co-write with AI speed and human oversight
          </h2>
          <p className="text-[0.93rem] text-[#4a4a5a] leading-[1.7] mb-8 max-w-[460px]">
            TenderFlow AI drafts complete, context-fit answers in seconds, cutting hours of manual work. Every answer includes a confidence score to guide efficient review.
          </p>
          <Link
            href="#demo"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#0D7377] text-white font-semibold text-[0.9rem] rounded-xl hover:bg-[#0a5f62] hover:-translate-y-0.5 shadow-lg transition-all duration-200"
          >
            Request A Demo
          </Link>
        </div>
      </div>
    </section>
  );
}
