import Link from "next/link";

export function RfxMapping() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        {/* Left: Text */}
        <div>
          <p className="text-[0.78rem] font-semibold text-[#0D7377] uppercase tracking-widest mb-3">
            RFx Mapping
          </p>
          <h2 className="text-[clamp(1.8rem,3vw,2.2rem)] font-extrabold text-[#2d2d2d] leading-[1.2] tracking-tight mb-5">
            Map with AI or take guided control
          </h2>
          <p className="text-[0.93rem] text-[#4a4a5a] leading-[1.7] mb-8 max-w-[460px]">
            Use AI Mapping to auto-detect sections, categories, and answer types, or choose Contextual Mapping for hands-on control. Anything unclear routes to the Diagnosis Queue.
          </p>
          <Link
            href="#demo"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#0D7377] text-white font-semibold text-[0.9rem] rounded-xl hover:bg-[#0a5f62] hover:-translate-y-0.5 shadow-lg transition-all duration-200"
          >
            Request A Demo
          </Link>
        </div>

        {/* Right: Spreadsheet-like mapping UI */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-xl overflow-hidden max-w-[430px] ml-auto">
          {/* Header */}
          <div className="bg-gray-50 border-b border-gray-200">
            <div className="grid grid-cols-[40px_1fr_120px] text-[0.72rem] font-bold text-gray-400 uppercase tracking-wider">
              <div className="py-2.5 px-3 border-r border-gray-200" />
              <div className="py-2.5 px-3 border-r border-gray-200">Question</div>
              <div className="py-2.5 px-3">Responses</div>
            </div>
          </div>

          {/* Rows */}
          {[
            { num: "2", text: "Company Information", type: "section", color: "bg-red-400" },
            { num: "3", text: "Company Name", type: null, color: null },
            { num: "4", text: "Corporate Address", type: "highlight", color: null },
            { num: "5", text: "Remittance Address", type: null, color: null },
            { num: "6", text: "Name, Title, Phone Number, Email", type: null, color: null },
            { num: "7", text: "Software Capabilities", type: "faded", color: null },
          ].map((row) => (
            <div
              key={row.num}
              className={`grid grid-cols-[40px_1fr_120px] border-b border-gray-100 ${
                row.type === "highlight" ? "bg-[#0D7377]/5" : ""
              } ${row.type === "faded" ? "opacity-40" : ""}`}
            >
              <div className="py-2.5 px-3 text-[0.75rem] text-gray-400 font-medium border-r border-gray-100">
                {row.num}
              </div>
              <div className="py-2.5 px-3 text-[0.8rem] text-[#2d2d2d] border-r border-gray-100 flex items-center gap-2">
                {row.color && (
                  <span className={`w-2 h-2 rounded-full ${row.color} flex-shrink-0`} />
                )}
                {row.text}
              </div>
              <div className="py-2.5 px-3" />
            </div>
          ))}

          {/* Floating type selector */}
          <div className="bg-white border border-gray-200 rounded-xl shadow-xl p-4 mx-5 my-4">
            <div className="flex flex-col gap-2 mb-4">
              {[
                { dot: "bg-blue-500", label: "Instruction" },
                { dot: "bg-red-500", label: "Section" },
                { dot: "bg-yellow-500", label: "Subsection" },
                { dot: "bg-green-500", label: "Question" },
              ].map(({ dot, label }) => (
                <div key={label} className="flex items-center gap-2.5">
                  <span className={`w-2.5 h-2.5 rounded-full ${dot} flex-shrink-0`} />
                  <span className="text-[0.8rem] text-[#2d2d2d]">{label}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-100 pt-3 mb-3">
              <p className="text-[0.7rem] font-bold text-gray-400 uppercase tracking-wider mb-2">
                ANSWER TYPE
              </p>
              <div className="flex flex-col gap-2">
                {[
                  { icon: "💬", label: "Text Input", active: true },
                  { icon: "☐", label: "Dropdown / Choices", active: false },
                  { icon: "▦", label: "Multi Column", active: false },
                ].map(({ icon, label, active }) => (
                  <div key={label} className="flex items-center gap-2.5">
                    <span className={`w-3 h-3 rounded-full border-2 flex-shrink-0 ${
                      active ? "border-blue-500 bg-blue-500" : "border-gray-300"
                    }`} />
                    <span className="text-[0.8rem] text-[#2d2d2d]">{icon} {label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-gray-100">
              <span className="text-[0.78rem] text-[#2d2d2d] flex items-center gap-1.5">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3" stroke="#0D7377" strokeWidth="1.8"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" stroke="#0D7377" strokeWidth="1.5"/></svg>
                Auto-map similar cells
              </span>
              <div className="w-10 h-6 bg-[#0D7377] rounded-full relative cursor-pointer">
                <div className="absolute right-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow-sm" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
