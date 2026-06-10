import Link from "next/link";
import { TenderFlowLogo } from "./TenderFlowLogo";

const footerLinks = {
  Platform: [
    { label: "AI RFx Management", href: "#platform", id: "fl-rfx" },
    { label: "AI Sales Assistant", href: "#platform", id: "fl-assistant" },
    { label: "Knowledge Hub", href: "#platform", id: "fl-knowledge" },
    { label: "Collaboration", href: "#platform", id: "fl-collab" },
    { label: "Proposal Generation", href: "#platform", id: "fl-proposals" },
  ],
  Solutions: [
    { label: "Enterprise Sales", href: "#solutions", id: "fl-enterprise" },
    { label: "RevOps Teams", href: "#solutions", id: "fl-revops" },
    { label: "Compliance", href: "#solutions", id: "fl-compliance" },
    { label: "Government Tenders", href: "#solutions", id: "fl-govt" },
  ],
  Resources: [
    { label: "Blog", href: "#resources", id: "fl-blog" },
    { label: "Case Studies", href: "#resources", id: "fl-case-studies" },
    { label: "Documentation", href: "#resources", id: "fl-docs" },
    { label: "Webinars", href: "#resources", id: "fl-webinars" },
  ],
  Company: [
    { label: "About Us", href: "#", id: "fl-about" },
    { label: "Careers", href: "#", id: "fl-careers" },
    { label: "Press", href: "#", id: "fl-press" },
    { label: "Contact", href: "#", id: "fl-contact" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-[#2d2d2d] text-white/60 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        {/* Top grid */}
        <div className="grid md:grid-cols-[280px_1fr] gap-16 mb-12">
          {/* Brand */}
          <div>
            <Link href="/" id="footer-logo" className="flex items-center gap-2.5 mb-4">
              <TenderFlowLogo size={28} />
              <span className="text-[1.1rem] font-bold text-white tracking-tight">
                TenderFlow
              </span>
            </Link>
            <p className="text-[0.85rem] leading-[1.7] max-w-[240px] mb-6">
              AI-powered tender &amp; proposal automation for enterprise sales teams.
            </p>
            <div className="flex gap-2">
              {[
                { id: "social-linkedin", label: "in", ariaLabel: "LinkedIn" },
                { id: "social-twitter", label: "𝕏", ariaLabel: "Twitter/X" },
                { id: "social-youtube", label: "▶", ariaLabel: "YouTube" },
              ].map((s) => (
                <Link
                  key={s.id}
                  href="#"
                  id={s.id}
                  aria-label={s.ariaLabel}
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-[0.78rem] font-bold hover:bg-[#0D7377] hover:text-white transition-colors"
                >
                  {s.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Links grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h4 className="text-[0.8rem] font-bold text-white uppercase tracking-widest mb-4">
                  {category}
                </h4>
                <ul className="flex flex-col gap-2.5">
                  {links.map((link) => (
                    <li key={link.id}>
                      <Link
                        href={link.href}
                        id={link.id}
                        className="text-[0.85rem] text-white/55 hover:text-white transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[0.82rem]">
          <p>© 2025 TenderFlow. All rights reserved.</p>
          <div className="flex gap-5">
            {[
              { id: "fl-privacy", label: "Privacy Policy" },
              { id: "fl-terms", label: "Terms of Service" },
              { id: "fl-security", label: "Security" },
            ].map((l) => (
              <Link key={l.id} href="#" id={l.id} className="text-white/40 hover:text-white transition-colors">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
