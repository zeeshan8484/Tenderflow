import Link from "next/link";

export function RfxProjects() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        {/* Left: Text */}
        <div>
          <p className="text-[0.78rem] font-semibold text-[#0D7377] uppercase tracking-widest mb-3">
            Projects
          </p>
          <h2 className="text-[clamp(1.8rem,3vw,2.2rem)] font-extrabold text-[#2d2d2d] leading-[1.2] tracking-tight mb-5">
            Collaborate, Assign, Deliver. All in One Place
          </h2>
          <p className="text-[0.93rem] text-[#4a4a5a] leading-[1.7] mb-8 max-w-[460px]">
            Manage the full RFx lifecycle. Assign questions to SMEs, track progress, set deadlines, and ensure nothing falls through the cracks.
          </p>
          <Link
            href="#demo"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#0D7377] text-white font-semibold text-[0.9rem] rounded-xl hover:bg-[#0a5f62] hover:-translate-y-0.5 shadow-lg transition-all duration-200"
          >
            Request A Demo
          </Link>
        </div>

        {/* Right: Team assignment card */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-xl overflow-hidden max-w-[400px] ml-auto">
          {/* Search bar */}
          <div className="px-5 pt-5 pb-3">
            <div className="flex items-center gap-2.5 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="opacity-40"><circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2"/><path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
              <span className="text-[0.85rem] text-gray-400">Invite participants by name or email</span>
            </div>
          </div>

          {/* Team members */}
          <div className="flex flex-col">
            {[
              { name: "Kai Chang", role: "Owner", roleBg: "bg-orange-50 text-orange-500", initials: "KC", avatarBg: "bg-[#fde8cc]", avatarText: "text-[#b97a2a]", hasVerified: true },
              { name: "John Mayor", role: "Manager", roleBg: "bg-blue-50 text-blue-500", initials: "JM", avatarBg: "bg-[#d4edff]", avatarText: "text-[#1e4e7a]", hasVerified: false },
              { name: "Sarah Lin", role: "Reviewer", roleBg: "bg-purple-50 text-purple-500", initials: "SL", avatarBg: "bg-[#e8d5ff]", avatarText: "text-[#6b21a8]", hasVerified: false },
              { name: "Mike Torres", role: "Contributor", roleBg: "bg-green-50 text-green-600", initials: "MT", avatarBg: "bg-[#d4f5e2]", avatarText: "text-[#1a5c3a]", hasVerified: false },
            ].map((member) => (
              <div key={member.name} className="flex items-center gap-3.5 px-5 py-3.5 hover:bg-gray-50 transition-colors border-t border-gray-50">
                <div className={`w-9 h-9 rounded-full ${member.avatarBg} ${member.avatarText} flex items-center justify-center text-[0.68rem] font-bold flex-shrink-0`}>
                  {member.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[0.85rem] font-semibold text-[#2d2d2d] flex items-center gap-1.5">
                    {member.name}
                    {member.hasVerified && (
                      <span className="text-orange-400 text-[0.7rem]">@</span>
                    )}
                  </p>
                </div>
                <span className={`text-[0.72rem] font-medium px-2.5 py-1 rounded-md ${member.roleBg}`}>
                  {member.role}
                </span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="opacity-25 flex-shrink-0"><path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
