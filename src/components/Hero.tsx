import Link from "next/link";

export function Hero() {
  return (
    <section id="hero" className="pt-[120px] pb-0 bg-white overflow-hidden">
      {/* Text content */}
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Badge */}
        <div className="animate-fadeInUp inline-flex items-center gap-2 px-5 py-2 bg-gray-50 border border-gray-200 rounded-full text-[0.82rem] font-medium text-[#4a4a5a] mb-7">
          Built for Enterprise Sales, RevOps &amp; Compliance Teams
        </div>

        {/* Headline */}
        <h1 className="animate-fadeInUp-1 text-[clamp(2.4rem,5vw,3.5rem)] font-extrabold leading-[1.12] text-[#2d2d2d] tracking-[-1.5px] mb-5">
          Respond to Tenders &amp; Proposals
          <br />
          in minutes.{" "}
          <em className="font-[var(--font-lora)] italic font-semibold not-italic text-[#0D7377]" style={{ fontStyle: "italic" }}>
            Win more deals.
          </em>
        </h1>

        {/* Subtitle */}
        <p className="animate-fadeInUp-2 text-[1.05rem] text-[#4a4a5a] max-w-[560px] mx-auto leading-[1.7] mb-9">
          Import any RFP or tender document and draft up to{" "}
          <strong className="text-[#2d2d2d] font-bold">
            80% of the response in minutes
          </strong>
          , ready for review and export in the original format.
        </p>

        {/* CTA */}
        <Link
          href="#demo"
          id="btn-hero-demo"
          className="animate-fadeInUp-3 inline-flex items-center gap-2.5 px-8 py-3.5 bg-[#0D7377] text-white font-bold text-[1rem] rounded-xl shadow-[0_4px_20px_rgba(13,115,119,0.3)] hover:bg-[#0a5f62] hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(13,115,119,0.4)] transition-all duration-200"
        >
          See TenderFlow in Action
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>

      {/* Visual section */}
      <div className="mt-16 relative">
        <div className="relative max-w-4xl mx-auto min-h-[360px]">
          {/* Background glow */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-gradient-to-t from-[#0d7377]/10 to-transparent rounded-[50%_50%_0_0] pointer-events-none" />

          {/* Person silhouette */}
          <div className="flex justify-center items-end h-[340px]">
            <div className="relative w-[220px] h-[320px] bg-gradient-to-b from-[#d4a574] via-[#c9956c] to-[#1a1a2e] rounded-[120px_120px_40px_40px] shadow-[0_20px_60px_rgba(0,0,0,0.2)]">
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-[90px] h-[90px] bg-[#d4a574] rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.15)]" />
            </div>
          </div>

          {/* Feature feasibility card */}
          <div className="float-card absolute top-5 right-[5%] flex items-start gap-3 bg-[#1a1a2e] text-white rounded-2xl px-4 py-3.5 shadow-2xl z-10">
            <span className="text-[#4ade80] text-xl mt-0.5">✓</span>
            <div>
              <p className="font-semibold text-[0.85rem]">Feature feasibility</p>
              <p className="text-[0.78rem] opacity-70">confirmed</p>
            </div>
          </div>

          {/* Clause risk card */}
          <div className="float-card-delay absolute bottom-20 left-[3%] flex flex-col gap-2 bg-[#1a1a2e] text-white rounded-2xl px-4 py-3.5 shadow-2xl z-10">
            <div>
              <p className="font-semibold text-[0.85rem]">Clause risk</p>
              <p className="text-[0.78rem] opacity-70">removed</p>
            </div>
            <div className="flex items-center gap-1.5 text-[#4ade80] text-[0.8rem]">
              <span>✓</span> Approved
            </div>
            <span className="inline-block px-2.5 py-1 bg-[#4ade80] text-[#1a1a1a] text-[0.75rem] font-bold rounded-md">
              Legal Team
            </span>
          </div>

          {/* Team bubbles */}
          <div className="float-bubble-1 absolute top-14 left-[10%] hidden sm:flex items-center gap-2 bg-white rounded-full px-3 py-2 shadow-lg z-10">
            <div className="w-8 h-8 rounded-full bg-[#e8d5ff] text-[#6b21a8] text-[0.65rem] font-bold flex items-center justify-center flex-shrink-0">PT</div>
            <span className="text-[0.8rem] font-medium text-[#2d2d2d]">Product Team</span>
          </div>
          <div className="float-bubble-2 absolute top-32 right-[8%] hidden sm:flex items-center gap-2 bg-white rounded-full px-3 py-2 shadow-lg z-10">
            <div className="w-8 h-8 rounded-full bg-[#ffd5e0] text-[#9b1c4e] text-[0.65rem] font-bold flex items-center justify-center flex-shrink-0">SE</div>
            <span className="text-[0.8rem] font-medium text-[#2d2d2d]">Solution Engineering</span>
          </div>
          <div className="float-bubble-3 absolute bottom-24 right-[12%] hidden sm:flex items-center gap-2 bg-white rounded-full px-3 py-2 shadow-lg z-10">
            <div className="w-8 h-8 rounded-full bg-[#cce8ff] text-[#1e4e7a] text-[0.65rem] font-bold flex items-center justify-center flex-shrink-0">IT</div>
            <span className="text-[0.8rem] font-medium text-[#2d2d2d]">IT Team</span>
          </div>
        </div>

        {/* Logos belt */}
        <div className="mt-10 bg-gray-50 border-t border-gray-100 py-8">
          <p className="text-center text-[0.82rem] text-gray-400 mb-5">
            Backed by industry leaders, trusted by <strong className="text-gray-500">3,000+</strong> companies
          </p>
          <div className="overflow-hidden relative">
            <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-gray-50 to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-gray-50 to-transparent z-10" />
            <div className="logos-scroller flex items-center gap-12 px-6 w-max">
              {[...Array(2)].flatMap((_, i) =>
                ["SIEMENS", "Tally", "Paysafe", "XMPIE", "Serrala", "Questa", "Daman"].map(
                  (name, j) => (
                    <span
                      key={`${i}-${j}`}
                      className="text-[0.95rem] font-bold text-gray-400 uppercase tracking-wide whitespace-nowrap hover:text-[#0D7377] transition-colors"
                    >
                      {name}
                    </span>
                  )
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
