const testimonials = [
  {
    id: "test-1",
    initials: "SM",
    avatarBg: "bg-[#d4e8ff]",
    avatarText: "text-[#1e4e7a]",
    name: "Sarah Mitchell",
    role: "VP of Sales, TechCorp",
    quote:
      '"TenderFlow cut our RFP response time from 3 weeks to 3 days. The AI understands our products better than most of our new hires."',
  },
  {
    id: "test-2",
    initials: "JR",
    avatarBg: "bg-[#ffd5e0]",
    avatarText: "text-[#9b1c4e]",
    name: "James Reeves",
    role: "Head of RevOps, DataStream",
    quote:
      '"We went from winning 12% of tenders to 27%. The collaboration features mean legal, sales and tech are finally working from the same page."',
  },
  {
    id: "test-3",
    initials: "PK",
    avatarBg: "bg-[#d4f5e2]",
    avatarText: "text-[#1a5c3a]",
    name: "Priya Kapoor",
    role: "Compliance Manager, FinEdge",
    quote:
      '"The knowledge hub is a game changer. No more chasing SMEs across Slack. The answers are there, verified, and always up to date."',
  },
];

export function Testimonials() {
  return (
    <section id="resources" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-[clamp(1.8rem,3.5vw,2.4rem)] font-extrabold text-[#2d2d2d] text-center tracking-tight mb-3">
          Trusted by sales leaders
        </h2>
        <p className="text-[0.95rem] text-[#4a4a5a] text-center mb-14">
          See why enterprise teams choose TenderFlow
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.id}
              id={t.id}
              className="bg-gray-50 rounded-2xl p-8 border border-gray-100 hover:-translate-y-1 hover:shadow-lg transition-all duration-200"
            >
              <div className="text-amber-400 text-[0.88rem] tracking-[2px] mb-4">★★★★★</div>
              <p className="text-[0.92rem] text-[#2d2d2d] leading-[1.7] italic mb-5">
                {t.quote}
              </p>
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full ${t.avatarBg} ${t.avatarText} flex items-center justify-center text-[0.75rem] font-bold flex-shrink-0`}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="font-semibold text-[0.88rem] text-[#2d2d2d]">{t.name}</p>
                  <p className="text-[0.78rem] text-gray-400">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
