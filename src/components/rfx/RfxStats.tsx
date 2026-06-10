export function RfxStats() {
  const stats = [
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10" stroke="#0D7377" strokeWidth="1.8"/>
          <path d="M12 6v6l4 2" stroke="#0D7377" strokeWidth="1.8" strokeLinecap="round"/>
        </svg>
      ),
      label: "80% Faster RFx Responses",
    },
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M3 3v18h18" stroke="#0D7377" strokeWidth="1.8" strokeLinecap="round"/>
          <path d="M7 14l4-4 3 3 6-6" stroke="#0D7377" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      label: "15% Higher Win Rates",
    },
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="9" cy="7" r="4" stroke="#0D7377" strokeWidth="1.8"/>
          <path d="M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2" stroke="#0D7377" strokeWidth="1.8" strokeLinecap="round"/>
          <path d="M19 8v6m-3-3h6" stroke="#0D7377" strokeWidth="1.8" strokeLinecap="round"/>
        </svg>
      ),
      label: "Aligned Teams, Zero Chaos",
    },
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 2l8 4v6c0 4.4-3.4 8.5-8 10-4.6-1.5-8-5.6-8-10V6l8-4z" stroke="#0D7377" strokeWidth="1.8" strokeLinejoin="round"/>
          <path d="M9 12l2 2 4-4" stroke="#0D7377" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      label: "Enterprise-Grade Security",
    },
  ];

  return (
    <section className="py-12 bg-white border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center text-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[rgba(13,115,119,0.06)] flex items-center justify-center">
                {stat.icon}
              </div>
              <p className="text-[0.88rem] font-semibold text-[#2d2d2d] leading-[1.3]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
