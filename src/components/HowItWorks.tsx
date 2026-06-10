export function HowItWorks() {
  const steps = [
    {
      num: "01",
      icon: (
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z" stroke="#0D7377" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <polyline points="14 2 14 8 20 8" stroke="#0D7377" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <line x1="16" y1="13" x2="8" y2="13" stroke="#0D7377" strokeWidth="2" strokeLinecap="round"/>
          <line x1="16" y1="17" x2="8" y2="17" stroke="#0D7377" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      ),
      title: "Import Your RFP",
      desc: "Upload any RFP, tender, or questionnaire in Excel, Word, or PDF format. TenderFlow automatically parses and structures all questions.",
    },
    {
      num: "02",
      icon: (
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10" stroke="#0D7377" strokeWidth="2"/>
          <path d="M12 6v6l4 2" stroke="#0D7377" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      ),
      title: "AI Drafts Responses",
      desc: "Our AI engine draws from your knowledge base to auto-fill up to 80% of answers with accurate, contextual responses in minutes.",
    },
    {
      num: "03",
      icon: (
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <polyline points="20 6 9 17 4 12" stroke="#0D7377" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      title: "Review & Export",
      desc: "Collaborate with your team to review, edit, and approve. Export the completed response in the original format, ready to submit.",
    },
  ];

  return (
    <section id="solutions" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-[clamp(1.8rem,3.5vw,2.4rem)] font-extrabold text-[#2d2d2d] text-center tracking-tight mb-3">
          How TenderFlow Works
        </h2>
        <p className="text-[0.95rem] text-[#4a4a5a] text-center mb-14">
          Three simple steps to winning more tenders
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((step) => (
            <div
              key={step.num}
              className="bg-white rounded-2xl p-9 border border-gray-100 relative overflow-hidden group hover:-translate-y-1 hover:shadow-xl hover:border-transparent transition-all duration-200"
            >
              {/* Top accent bar on hover */}
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#0D7377] to-[#14FFEC] opacity-0 group-hover:opacity-100 transition-opacity duration-200" />

              <p className="text-[2.4rem] font-black text-gray-100 leading-none mb-5 tracking-[-2px]">
                {step.num}
              </p>
              <div className="w-14 h-14 rounded-[14px] bg-[rgba(13,115,119,0.08)] flex items-center justify-center mb-5">
                {step.icon}
              </div>
              <h3 className="text-[1.05rem] font-bold text-[#2d2d2d] mb-2.5">
                {step.title}
              </h3>
              <p className="text-[0.88rem] text-[#4a4a5a] leading-[1.7]">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
