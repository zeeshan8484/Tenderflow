"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useDemo } from "@/context/DemoContext";

const SECURITY_FEATURES = [
  { icon: "🔐", title: "End-to-End Encryption", desc: "All data encrypted in transit (TLS 1.3) and at rest (AES-256). Zero-knowledge architecture ensures your proposal data remains private." },
  { icon: "🛡️", title: "Secure Authentication", desc: "SSO/SAML 2.0 integration, multi-factor authentication (MFA), and passwordless login options for enterprise teams." },
  { icon: "👥", title: "Role-Based Access Control", desc: "Granular permissions across organizations, projects, and documents. Define who can view, edit, approve, or export." },
  { icon: "📋", title: "Audit Logs", desc: "Complete activity audit trails with tamper-proof logging. Track every access, edit, and export across your organization." },
  { icon: "💾", title: "Data Backup", desc: "Automated daily backups with 30-day retention. Point-in-time recovery and geo-redundant storage across multiple regions." },
  { icon: "📡", title: "Real-Time Monitoring", desc: "24/7 infrastructure monitoring, automated threat detection, and instant incident response with SOC team coverage." },
];

const COMPLIANCE = [
  { badge: "SOC 2", title: "SOC 2 Type II", status: "Certified", desc: "Annual SOC 2 Type II audit completed. Report available under NDA.", color: "bg-emerald-500" },
  { badge: "ISO", title: "ISO 27001 Alignment", status: "Aligned", desc: "Information security management system aligned to ISO 27001 controls.", color: "bg-blue-500" },
  { badge: "GDPR", title: "GDPR Compliance", status: "Compliant", desc: "Full GDPR compliance with DPA agreements, data residency options, and right-to-erasure support.", color: "bg-purple-500" },
  { badge: "HIPAA", title: "HIPAA Readiness", status: "Ready", desc: "BAA available for healthcare customers. PHI handling protocols implemented.", color: "bg-orange-500" },
];

const SECURITY_FAQS = [
  { q: "Where is my data stored?", a: "TenderFlow uses SOC 2-certified cloud infrastructure with data centers in US, EU, and APAC regions. You choose your data residency." },
  { q: "Can TenderFlow access my proposal data?", a: "No. TenderFlow operates on a zero-knowledge architecture. Your proposal content is encrypted and inaccessible to our engineering team." },
  { q: "How does AI processing handle sensitive data?", a: "All AI inference runs within your dedicated tenant environment. No proposal data is used for model training. Outputs are grounded exclusively in your Knowledge Hub." },
  { q: "Do you support SSO and SCIM provisioning?", a: "Yes. We support SAML 2.0 SSO, OIDC, and SCIM 2.0 for automated user provisioning and deprovisioning." },
  { q: "What happens during a security incident?", a: "Our incident response plan includes automated detection, 1-hour acknowledgment SLA, and customer notification within 24 hours for any data-affecting events." },
];

const TRUST_RESOURCES = [
  { icon: "📄", title: "SOC 2 Type II Report", desc: "Request our latest audit report under NDA" },
  { icon: "📑", title: "Data Processing Agreement", desc: "Standard DPA for GDPR compliance" },
  { icon: "📃", title: "Security Whitepaper", desc: "Architecture and security controls overview" },
  { icon: "🔒", title: "Penetration Test Summary", desc: "Latest third-party pen test results" },
  { icon: "📋", title: "Vendor Security Questionnaire", desc: "Pre-filled SIG Lite and CAIQ responses" },
  { icon: "🏛️", title: "Privacy Policy", desc: "Complete data handling and privacy practices" },
];

export default function SecurityPage() {
  const { activateFullWorkflow } = useDemo();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      <Navbar />
      <main className="pt-[68px] bg-[#f8fafc] text-slate-800 min-h-screen">

        {/* ─── Hero ─── */}
        <section className="bg-slate-950 text-white py-20 md:py-28 px-6 relative overflow-hidden">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-teal-500/10 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute top-0 right-10 w-72 h-72 bg-[#14FFEC]/5 rounded-full blur-[100px] pointer-events-none" />

          <div className="max-w-5xl mx-auto text-center relative z-10 space-y-6">
            <span className="text-[0.72rem] md:text-[0.78rem] bg-teal-500/15 text-teal-400 font-extrabold px-3.5 py-1.5 rounded-full uppercase tracking-wider border border-teal-500/20 inline-block">
              Security & Compliance
            </span>
            <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-[1.1] max-w-4xl mx-auto">
              Enterprise Security{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#14FFEC] to-teal-400">& Compliance</span>
            </h1>
            <p className="text-[0.95rem] md:text-[1.15rem] text-slate-300 font-normal max-w-3xl mx-auto leading-relaxed">
              TenderFlow is built with enterprise-grade security at every layer. Your proposal data is encrypted, audited, and protected by industry-leading standards.
            </p>
            <div className="pt-4 flex justify-center gap-4 flex-wrap">
              <button onClick={activateFullWorkflow} className="px-6 py-3 bg-[#0D7377] text-white text-[0.88rem] font-bold rounded-xl shadow-[0_4px_16px_rgba(13,115,119,0.3)] hover:bg-[#0a5f62] transition-all cursor-pointer">
                Talk to Security Team
              </button>
              <a href="#compliance" className="px-6 py-3 border border-slate-700 hover:border-teal-500 text-slate-300 hover:text-white text-[0.88rem] font-bold rounded-xl transition-all hover:bg-slate-900/40">
                View Compliance ↓
              </a>
            </div>
          </div>
        </section>

        {/* ─── Security Features ─── */}
        <section className="py-16 md:py-20 px-6 max-w-6xl mx-auto border-b border-slate-200/60">
          <div className="text-center space-y-3 mb-12">
            <h3 className="text-[0.72rem] font-extrabold uppercase tracking-widest text-[#0D7377]">Security Infrastructure</h3>
            <h2 className="text-[1.45rem] md:text-[1.8rem] font-extrabold text-slate-800">Built-In Security Features</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SECURITY_FEATURES.map((feat, idx) => (
              <div key={idx} className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm hover:border-[#0D7377]/60 hover:shadow-md transition-all text-left space-y-3">
                <div className="text-2xl">{feat.icon}</div>
                <h4 className="font-bold text-[0.92rem] text-slate-800">{feat.title}</h4>
                <p className="text-[0.82rem] text-slate-500 leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ─── Compliance Center ─── */}
        <section id="compliance" className="py-16 md:py-20 px-6 max-w-6xl mx-auto border-b border-slate-200/60">
          <div className="text-center space-y-3 mb-12">
            <h3 className="text-[0.72rem] font-extrabold uppercase tracking-widest text-[#0D7377]">Compliance Center</h3>
            <h2 className="text-[1.45rem] md:text-[1.8rem] font-extrabold text-slate-800">Certifications & Standards</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {COMPLIANCE.map((comp, idx) => (
              <div key={idx} className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex items-start gap-4">
                <div className={`w-12 h-12 rounded-2xl ${comp.color} flex items-center justify-center text-white text-[0.72rem] font-black flex-shrink-0`}>
                  {comp.badge}
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-[0.92rem] text-slate-800">{comp.title}</h4>
                    <span className="text-[0.68rem] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">{comp.status}</span>
                  </div>
                  <p className="text-[0.82rem] text-slate-500 leading-relaxed">{comp.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ─── Security FAQs ─── */}
        <section className="py-16 md:py-20 px-6 max-w-4xl mx-auto border-b border-slate-200/60">
          <div className="text-center space-y-3 mb-12">
            <h3 className="text-[0.72rem] font-extrabold uppercase tracking-widest text-[#0D7377]">Security Knowledge Hub</h3>
            <h2 className="text-[1.45rem] md:text-[1.8rem] font-extrabold text-slate-800">Security FAQs</h2>
          </div>
          <div className="space-y-3">
            {SECURITY_FAQS.map((faq, idx) => (
              <div key={idx} className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <span className="font-bold text-[0.88rem] text-slate-800">{faq.q}</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className={`transition-transform flex-shrink-0 ml-3 ${openFaq === idx ? "rotate-180" : ""}`}>
                    <path d="M6 9l6 6 6-6" stroke="#0D7377" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
                {openFaq === idx && (
                  <div className="px-5 pb-5 text-[0.85rem] text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ─── Trust Center ─── */}
        <section className="py-16 md:py-20 px-6 max-w-6xl mx-auto border-b border-slate-200/60">
          <div className="text-center space-y-3 mb-12">
            <h3 className="text-[0.72rem] font-extrabold uppercase tracking-widest text-[#0D7377]">Trust Center</h3>
            <h2 className="text-[1.45rem] md:text-[1.8rem] font-extrabold text-slate-800">Downloadable Security Resources</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {TRUST_RESOURCES.map((res, idx) => (
              <button
                key={idx}
                onClick={activateFullWorkflow}
                className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm hover:border-[#0D7377]/60 hover:shadow-md transition-all text-left flex items-start gap-3 cursor-pointer group"
              >
                <div className="text-xl flex-shrink-0 mt-0.5">{res.icon}</div>
                <div>
                  <h4 className="font-bold text-[0.85rem] text-slate-800 group-hover:text-[#0D7377] transition-colors">{res.title}</h4>
                  <p className="text-[0.78rem] text-slate-500 mt-1">{res.desc}</p>
                </div>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="flex-shrink-0 mt-0.5 opacity-40 group-hover:opacity-100 transition-opacity">
                  <path d="M12 5v14M5 12l7 7 7-7" stroke="#0D7377" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            ))}
          </div>
        </section>

        {/* ─── CTA ─── */}
        <section className="py-20 px-6 max-w-5xl mx-auto text-center">
          <div className="bg-slate-950 text-white rounded-3xl p-8 md:p-14 border border-slate-800 shadow-2xl relative overflow-hidden space-y-6">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-teal-500/5 via-transparent to-transparent pointer-events-none" />
            <h2 className="text-2xl md:text-4xl font-black tracking-tight leading-tight max-w-3xl mx-auto relative z-10">
              Have Security Questions?
            </h2>
            <p className="text-[0.88rem] md:text-[0.98rem] text-slate-400 font-normal max-w-2xl mx-auto leading-relaxed relative z-10">
              Our security team is ready to walk you through our architecture, certifications, and data handling practices.
            </p>
            <div className="pt-2 flex justify-center gap-3.5 flex-wrap relative z-10">
              <button onClick={activateFullWorkflow} className="px-6 py-3 bg-[#0D7377] text-white text-[0.88rem] font-bold rounded-xl shadow-md hover:bg-[#0a5f62] transition-colors cursor-pointer">
                Talk to Security Team
              </button>
              <button onClick={activateFullWorkflow} className="px-6 py-3 border border-slate-700 hover:border-teal-500 text-slate-300 hover:text-white text-[0.88rem] font-bold rounded-xl transition-all">
                Request SOC 2 Report
              </button>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
