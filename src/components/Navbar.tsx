"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { TenderFlowLogo } from "./TenderFlowLogo";
import { useDemo } from "@/context/DemoContext";
import { AuthModal } from "./AuthModal";

// ─── Dropdown data ──────────────────────────────────────────────────────────

const platformDropdown = {
  left: {
    heading: "Why sales teams use TenderFlow",
    body: "An AI-secure response management platform to automate RFP, RFI, DDQ, and security questionnaire workflows end to end.",
    cta: { label: "Book a Demo", href: "#demo" },
  },
  items: [
    {
      id: "dd-rfx",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <rect x="3" y="3" width="18" height="18" rx="3" stroke="#0D7377" strokeWidth="1.8"/>
          <path d="M8 8h8M8 12h8M8 16h5" stroke="#0D7377" strokeWidth="1.8" strokeLinecap="round"/>
          <circle cx="19" cy="5" r="3" fill="#14FFEC"/>
          <path d="M18 5l.8.8L20.5 4" stroke="#0D7377" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      title: "RFx Response Management",
      desc: "Automate RFPs, RFIs, DDQs, and Security Questionnaires with AI-driven precision",
      href: "/platform/rfx-response-management",
    },
    {
      id: "dd-ai",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" stroke="#0D7377" strokeWidth="1.8"/>
          <path d="M12 8v4l3 2" stroke="#0D7377" strokeWidth="1.8" strokeLinecap="round"/>
          <circle cx="12" cy="12" r="2" fill="#14FFEC" opacity="0.6"/>
        </svg>
      ),
      title: "Ask TenderFlow AI",
      desc: "Sales Assistant delivers instant, verified answers, from product knowledge",
      href: "/platform/rfx-response-management",
    },
    {
      id: "dd-knowledge",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" stroke="#0D7377" strokeWidth="1.8" strokeLinecap="round"/>
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" stroke="#0D7377" strokeWidth="1.8"/>
        </svg>
      ),
      title: "Knowledge Hub",
      desc: "Centralise every piece of organisational content in one intelligent system",
      href: "/platform/rfx-response-management",
    },
  ],
  bottomLink: { label: "Platform Overview →", href: "#platform", id: "dd-platform-overview" },
};

const solutionsDropdown = {
  left: {
    heading: "Why sales teams use TenderFlow",
    body: "An AI-secure response platform to automate RFPs, security questionnaires, and sales queries, so your team wins faster and sells more.",
    cta: { label: "Book a Demo", href: "#demo" },
  },
  rolesSection: {
    id: "dd-roles",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="8" r="4" stroke="#0D7377" strokeWidth="1.8"/>
        <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="#0D7377" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
    title: "Roles",
    subtitle: "TenderFlow that accelerates workflows across the entire team.",
    roles: [
      {
        id: "dd-sales", label: "Sales",
        icon: (<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" fill="#0D7377" opacity="0.2"/><rect x="3" y="7" width="18" height="13" rx="2" stroke="#0D7377" strokeWidth="1.8"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" stroke="#0D7377" strokeWidth="1.8" strokeLinecap="round"/><path d="M12 12v2m0-2a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" stroke="#0D7377" strokeWidth="1.6" strokeLinecap="round"/></svg>),
        href: "/solutions/sales"
      },
      {
        id: "dd-marketing", label: "Marketing",
        icon: (<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M22 12c0 5.52-4.48 10-10 10S2 17.52 2 12 6.48 2 12 2s10 4.48 10 10z" stroke="#0D7377" strokeWidth="1.8"/><path d="M8 12l2 2 4-4" stroke="#0D7377" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M12 6v1m0 10v1M6 12H5m14 0h-1" stroke="#0D7377" strokeWidth="1.6" strokeLinecap="round"/></svg>),
        href: "/solutions/marketing"
      },
      {
        id: "dd-revops", label: "RevOps",
        icon: (<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3" stroke="#0D7377" strokeWidth="1.8"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" stroke="#0D7377" strokeWidth="1.8"/></svg>),
        href: "/solutions/revops"
      },
      {
        id: "dd-it", label: "IT & InfoSec",
        icon: (<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="3" y="11" width="18" height="11" rx="2" stroke="#0D7377" strokeWidth="1.8"/><path d="M7 11V7a5 5 0 0 1 10 0v4" stroke="#0D7377" strokeWidth="1.8" strokeLinecap="round"/><circle cx="12" cy="16" r="1.5" fill="#0D7377"/></svg>),
        href: "/solutions/it-sec"
      },
      {
        id: "dd-bids", label: "Bids & Proposal Teams",
        icon: (<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z" stroke="#0D7377" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><polyline points="14 2 14 8 20 8" stroke="#0D7377" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><line x1="16" y1="13" x2="8" y2="13" stroke="#0D7377" strokeWidth="1.6" strokeLinecap="round"/><line x1="16" y1="17" x2="8" y2="17" stroke="#0D7377" strokeWidth="1.6" strokeLinecap="round"/></svg>),
        href: "/solutions/bids"
      },
    ],
  },
};

const resourcesDropdown = {
  support: {
    title: "Resources & Support",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke="#0D7377" strokeWidth="1.8"/>
        <path d="M12 8v4l2 2" stroke="#0D7377" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
    items: [
      {
        id: "dd-about",
        icon: (<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" stroke="#0D7377" strokeWidth="1.8"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="#0D7377" strokeWidth="1.8" strokeLinecap="round"/></svg>),
        title: "About Us", desc: "Discover TenderFlow, its purpose, and the story behind it",
      },
      {
        id: "dd-security",
        icon: (<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 2l8 4v6c0 4.4-3.4 8.5-8 10-4.6-1.5-8-5.6-8-10V6l8-4z" stroke="#0D7377" strokeWidth="1.8" strokeLinejoin="round"/><path d="M9 12l2 2 4-4" stroke="#0D7377" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>),
        title: "Security", desc: "Learn more about Enterprise-Grade Security & Compliance",
      },
      {
        id: "dd-blog",
        icon: (<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M4 4h16v12H4z" stroke="#0D7377" strokeWidth="1.8" strokeLinejoin="round"/><path d="M8 8h8M8 11h5" stroke="#0D7377" strokeWidth="1.6" strokeLinecap="round"/><path d="M4 16l4 4h8l4-4" stroke="#0D7377" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>),
        title: "Blog", desc: "Everything you need for RFPs, AI proposals, and sales automation.",
      },
      {
        id: "dd-partner",
        icon: (<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="#0D7377" strokeWidth="1.8" strokeLinecap="round"/><circle cx="9" cy="7" r="4" stroke="#0D7377" strokeWidth="1.8"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="#0D7377" strokeWidth="1.8" strokeLinecap="round"/></svg>),
        title: "Partner Program", desc: "Collaborate with TenderFlow to grow your business",
      },
      {
        id: "dd-affiliate",
        icon: (<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3" stroke="#0D7377" strokeWidth="1.8"/><circle cx="4" cy="6" r="2" stroke="#0D7377" strokeWidth="1.6"/><circle cx="20" cy="6" r="2" stroke="#0D7377" strokeWidth="1.6"/><circle cx="4" cy="18" r="2" stroke="#0D7377" strokeWidth="1.6"/><circle cx="20" cy="18" r="2" stroke="#0D7377" strokeWidth="1.6"/><path d="M6 6.5l4.5 4M17.5 6.5 13 10.5M6 17.5l4.5-4M17.5 17.5 13 13.5" stroke="#0D7377" strokeWidth="1.4" strokeLinecap="round"/></svg>),
        title: "SaaS Affiliate Programs", desc: "Grow revenue and pipeline with trusted affiliate partners.",
      },
      {
        id: "dd-faq",
        icon: (<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="#0D7377" strokeWidth="1.8"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" stroke="#0D7377" strokeWidth="1.8" strokeLinecap="round"/><line x1="12" y1="17" x2="12.01" y2="17" stroke="#0D7377" strokeWidth="2" strokeLinecap="round"/></svg>),
        title: "FAQs", desc: "Learn more about our platform and find quick answers",
      },
    ],
  },
  freeTools: {
    title: "Free Tools",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.77 3.77z" stroke="#0D7377" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    items: [
      {
        id: "dd-roi",
        icon: (<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" stroke="#0D7377" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>),
        title: "ROI Calculator", desc: "Calculate your ROI & discover your hidden revenue",
      },
      {
        id: "dd-rfp-gen",
        icon: (<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9l-7-7z" stroke="#0D7377" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><polyline points="13 2 13 9 20 9" stroke="#0D7377" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M9 13h6M9 17h4" stroke="#0D7377" strokeWidth="1.6" strokeLinecap="round"/><circle cx="16" cy="16" r="3" fill="#14FFEC" opacity="0.6" stroke="#0D7377" strokeWidth="1.4"/><path d="M15 16l.8.8L17.5 15" stroke="#0D7377" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>),
        title: "Free RFP Generator", desc: "Instantly generate your RFP from a simple description",
      },
      {
        id: "dd-prompt",
        icon: (<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="#0D7377" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8 10h8M8 14h5" stroke="#0D7377" strokeWidth="1.6" strokeLinecap="round"/></svg>),
        title: "Sales Prompt Generator", desc: "Generate a professionally designed RFP templates",
      },
    ],
  },
};

// ─── Dropdown Panel Components ───────────────────────────────────────────────

function PlatformMenu({ onClose }: { onClose: () => void }) {
  const { activateFullWorkflow, setAppActive, setActiveTab } = useDemo();
  return (
    <div className="flex gap-0 min-w-[700px]">
      {/* Left panel */}
      <div className="w-[260px] flex-shrink-0 bg-gray-50 rounded-l-2xl p-7 flex flex-col justify-between border-r border-gray-100">
        <div>
          <h3 className="text-[1.05rem] font-bold text-[#2d2d2d] leading-[1.3] mb-3">
            {platformDropdown.left.heading}
          </h3>
          <p className="text-[0.82rem] text-[#4a4a5a] leading-[1.6]">
            {platformDropdown.left.body}
          </p>
        </div>
        <button
          onClick={(e) => {
            e.preventDefault();
            onClose();
            activateFullWorkflow();
          }}
          className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 bg-[#0D7377] text-white text-[0.85rem] font-semibold rounded-lg hover:bg-[#0a5f62] transition-colors w-fit cursor-pointer"
        >
          {platformDropdown.left.cta.label} →
        </button>
      </div>

      {/* Right items */}
      <div className="flex-1 p-6 flex flex-col gap-1">
        {platformDropdown.items.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            id={item.id}
            onClick={() => {
              onClose();
              setAppActive(true);
              if (item.id === "dd-rfx") setActiveTab("rfx");
              else if (item.id === "dd-ai") setActiveTab("genie");
              else if (item.id === "dd-knowledge") setActiveTab("kb");
            }}
            className="flex items-start gap-4 p-3.5 rounded-xl hover:bg-gray-50 transition-colors group"
          >
            <div className="w-10 h-10 rounded-xl bg-[rgba(13,115,119,0.08)] flex items-center justify-center flex-shrink-0 group-hover:bg-[rgba(13,115,119,0.14)] transition-colors">
              {item.icon}
            </div>
            <div>
              <p className="font-semibold text-[0.88rem] text-[#2d2d2d] mb-0.5">{item.title}</p>
              <p className="text-[0.78rem] text-[#4a4a5a] leading-[1.5]">{item.desc}</p>
            </div>
          </Link>
        ))}
        <div className="mt-2 pt-3 border-t border-gray-100">
          <Link
            href={platformDropdown.bottomLink.href}
            id={platformDropdown.bottomLink.id}
            onClick={onClose}
            className="text-[0.85rem] font-semibold text-[#0D7377] hover:text-[#0a5f62] transition-colors px-3.5"
          >
            {platformDropdown.bottomLink.label}
          </Link>
        </div>
      </div>
    </div>
  );
}

function SolutionsMenu({ onClose }: { onClose: () => void }) {
  const { activateFullWorkflow } = useDemo();
  return (
    <div className="flex gap-0 min-w-[680px]">
      {/* Left panel */}
      <div className="w-[260px] flex-shrink-0 bg-gray-50 rounded-l-2xl p-7 flex flex-col justify-between border-r border-gray-100">
        <div>
          <h3 className="text-[1.05rem] font-bold text-[#2d2d2d] leading-[1.3] mb-3">
            {solutionsDropdown.left.heading}
          </h3>
          <p className="text-[0.82rem] text-[#4a4a5a] leading-[1.6]">
            {solutionsDropdown.left.body}
          </p>
        </div>
        <button
          onClick={(e) => {
            e.preventDefault();
            onClose();
            activateFullWorkflow();
          }}
          className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 bg-[#0D7377] text-white text-[0.85rem] font-semibold rounded-lg hover:bg-[#0a5f62] transition-colors w-fit cursor-pointer"
        >
          {solutionsDropdown.left.cta.label} →
        </button>
      </div>

      {/* Right: Roles */}
      <div className="flex-1 p-6">
        <div className="flex items-start gap-3 mb-5 p-3.5 bg-[rgba(13,115,119,0.04)] rounded-xl">
          <div className="w-10 h-10 rounded-xl bg-[rgba(13,115,119,0.1)] flex items-center justify-center flex-shrink-0">
            {solutionsDropdown.rolesSection.icon}
          </div>
          <div>
            <p className="font-bold text-[0.88rem] text-[#2d2d2d]">{solutionsDropdown.rolesSection.title}</p>
            <p className="text-[0.76rem] text-[#4a4a5a] leading-[1.5] mt-0.5">{solutionsDropdown.rolesSection.subtitle}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-1">
          {solutionsDropdown.rolesSection.roles.map((role) => (
            <Link
              key={role.id}
              href={role.href}
              id={role.id}
              onClick={onClose}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-50 transition-colors group"
            >
              <div className="w-8 h-8 rounded-lg bg-[rgba(13,115,119,0.07)] flex items-center justify-center flex-shrink-0 group-hover:bg-[rgba(13,115,119,0.14)] transition-colors">
                {role.icon}
              </div>
              <span className="text-[0.85rem] font-medium text-[#4a4a5a] group-hover:text-[#2d2d2d] transition-colors">
                {role.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function ResourcesMenu({ onClose }: { onClose: () => void }) {
  return (
    <div className="flex gap-0 min-w-[760px]">
      {/* Resources & Support */}
      <div className="flex-1 p-6 border-r border-gray-100">
        <div className="flex items-center gap-2 mb-4 px-1">
          <div className="w-7 h-7 rounded-lg bg-[rgba(13,115,119,0.1)] flex items-center justify-center">
            {resourcesDropdown.support.icon}
          </div>
          <p className="font-bold text-[0.82rem] text-[#2d2d2d] uppercase tracking-wide">
            {resourcesDropdown.support.title}
          </p>
        </div>
        <div className="flex flex-col gap-0.5">
          {resourcesDropdown.support.items.map((item) => {
            const hrefMap: Record<string, string> = {
              "dd-about": "/about",
              "dd-security": "/security",
              "dd-blog": "/blog",
              "dd-partner": "/partners",
              "dd-affiliate": "/affiliate",
              "dd-faq": "/faq",
            };
            return (
            <Link
              key={item.id}
              href={hrefMap[item.id] || "#resources"}
              id={item.id}
              onClick={onClose}
              className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-gray-50 transition-colors group"
            >
              <div className="w-8 h-8 rounded-lg bg-[rgba(13,115,119,0.07)] flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-[rgba(13,115,119,0.14)] transition-colors">
                {item.icon}
              </div>
              <div>
                <p className="font-semibold text-[0.83rem] text-[#2d2d2d]">{item.title}</p>
                <p className="text-[0.74rem] text-[#7a7a8a] leading-[1.4] mt-0.5">{item.desc}</p>
              </div>
            </Link>
            );
          })}
        </div>
      </div>

      {/* Free Tools */}
      <div className="w-[240px] p-6 flex-shrink-0">
        <div className="flex items-center gap-2 mb-4 px-1">
          <div className="w-7 h-7 rounded-lg bg-[rgba(13,115,119,0.1)] flex items-center justify-center">
            {resourcesDropdown.freeTools.icon}
          </div>
          <p className="font-bold text-[0.82rem] text-[#2d2d2d] uppercase tracking-wide">
            {resourcesDropdown.freeTools.title}
          </p>
        </div>
        <div className="flex flex-col gap-0.5">
          {resourcesDropdown.freeTools.items.map((item) => {
            const toolHrefMap: Record<string, string> = {
              "dd-roi": "/tools/roi-calculator",
              "dd-rfp-gen": "/tools/rfp-generator",
              "dd-prompt": "/tools/sales-prompt-generator",
            };
            return (
            <Link
              key={item.id}
              href={toolHrefMap[item.id] || "#"}
              id={item.id}
              onClick={onClose}
              className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-gray-50 transition-colors group"
            >
              <div className="w-8 h-8 rounded-lg bg-[rgba(13,115,119,0.07)] flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-[rgba(13,115,119,0.14)] transition-colors">
                {item.icon}
              </div>
              <div>
                <p className="font-semibold text-[0.83rem] text-[#2d2d2d]">{item.title}</p>
                <p className="text-[0.74rem] text-[#7a7a8a] leading-[1.4] mt-0.5">{item.desc}</p>
              </div>
            </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── Main Navbar ─────────────────────────────────────────────────────────────

type DropdownKey = "platform" | "solutions" | "resources" | null;

export function Navbar() {
  const { activateFullWorkflow, setAppActive, setActiveTab } = useDemo();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [activeSection, setActiveSection] = useState("");
  const [authOpen, setAuthOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
      const sections = ["platform", "solutions", "resources", "pricing"];
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < 120) {
          setActiveSection(id);
          return;
        }
      }
      setActiveSection("");
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  // Close dropdown on Escape
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenDropdown(null);
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  const toggleDropdown = (key: DropdownKey) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  const closeDropdown = () => setOpenDropdown(null);

  const navItems: { key: DropdownKey | "pricing"; label: string; href?: string; hasDropdown: boolean; align: string }[] = [
    { key: "platform",  label: "Platform",  hasDropdown: true,  align: "left-0" },
    { key: "solutions", label: "Solutions", hasDropdown: true,  align: "left-1/2 -translate-x-1/2" },
    { key: "resources", label: "Resources", hasDropdown: true,  align: "right-0" },
    { key: "pricing",   label: "Pricing",   href: "#pricing", hasDropdown: false, align: "" },
  ];

  return (
    <header
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm"
          : "bg-white/90 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center h-[68px] gap-8">
        {/* Logo */}
        <Link href="/" onClick={closeDropdown} className="flex items-center gap-2.5 flex-shrink-0">
          <TenderFlowLogo size={32} />
          <span className="text-[1.1rem] font-bold text-[#2d2d2d] tracking-tight">TenderFlow</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1 flex-1 justify-center">
          {navItems.map((item) => {
            const isOpen = openDropdown === item.key;
            const sectionId = item.key as string;
            const isActive = activeSection === sectionId;

            if (!item.hasDropdown) {
              return (
                <Link
                  key={item.key}
                  href={item.href!}
                  id={`nav-${item.key}`}
                  className={`px-4 py-2 rounded-lg text-[0.93rem] font-medium transition-all duration-200 ${
                    isActive
                      ? "text-[#0D7377] bg-teal-50"
                      : "text-[#4a4a5a] hover:text-[#0D7377] hover:bg-gray-50"
                  }`}
                >
                  {item.label}
                </Link>
              );
            }

            return (
              <div key={item.key} className="relative">
                <button
                  id={`nav-${item.key}`}
                  onClick={() => toggleDropdown(item.key as DropdownKey)}
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-[0.93rem] font-medium transition-all duration-200 cursor-pointer ${
                    isOpen || isActive
                      ? "text-[#0D7377] bg-teal-50"
                      : "text-[#4a4a5a] hover:text-[#0D7377] hover:bg-gray-50"
                  }`}
                >
                  {item.label}
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                  >
                    <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>

                {/* Dropdown panel */}
                {isOpen && (
                  <div className={`absolute top-[calc(100%+8px)] ${item.align} bg-white rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.12),0_0_0_1px_rgba(0,0,0,0.04)] overflow-hidden z-50 animate-dropdown`}>
                    {item.key === "platform" && <PlatformMenu onClose={closeDropdown} />}
                    {item.key === "solutions" && <SolutionsMenu onClose={closeDropdown} />}
                    {item.key === "resources" && <ResourcesMenu onClose={closeDropdown} />}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* CTA + Hamburger */}
        <div className="flex items-center gap-3 ml-auto">
          <button
            onClick={() => {
              closeDropdown();
              setAuthOpen(true);
            }}
            className="hidden md:inline-flex px-4 py-2 border border-slate-200 hover:border-teal-500 hover:text-teal-600 text-slate-600 text-[0.88rem] font-semibold rounded-[9px] transition-colors cursor-pointer"
          >
            Sign In
          </button>

          <button
            id="btn-book-demo"
            onClick={() => {
              closeDropdown();
              activateFullWorkflow();
            }}
            className="hidden md:inline-flex px-5 py-2.5 bg-[#0D7377] text-white text-[0.9rem] font-semibold rounded-[9px] shadow-[0_2px_8px_rgba(13,115,119,0.3)] hover:bg-[#0a5f62] hover:shadow-[0_4px_16px_rgba(13,115,119,0.4)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
          >
            Book a Demo
          </button>

          <button
            id="hamburger-btn"
            aria-label="Toggle menu"
            onClick={() => { setMobileOpen(!mobileOpen); closeDropdown(); }}
            className="md:hidden flex flex-col gap-[5px] p-1"
          >
            <span className={`w-[22px] h-[2px] bg-[#2d2d2d] rounded-sm transition-transform duration-200 ${mobileOpen ? "translate-y-[7px] rotate-45" : ""}`} />
            <span className={`w-[22px] h-[2px] bg-[#2d2d2d] rounded-sm transition-opacity duration-200 ${mobileOpen ? "opacity-0" : ""}`} />
            <span className={`w-[22px] h-[2px] bg-[#2d2d2d] rounded-sm transition-transform duration-200 ${mobileOpen ? "-translate-y-[7px] -rotate-45" : ""}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <nav className="md:hidden border-t border-gray-100 bg-white px-6 py-4 flex flex-col gap-1 max-h-[80vh] overflow-y-auto">
          {navItems.map((item) => (
            <div key={item.key}>
              {item.hasDropdown ? (
                <button
                  onClick={() => toggleDropdown(item.key as DropdownKey)}
                  className="w-full flex items-center justify-between px-4 py-3 text-[0.93rem] font-medium text-[#4a4a5a] hover:text-[#0D7377] hover:bg-gray-50 rounded-lg transition-colors cursor-pointer"
                >
                  {item.label}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className={`transition-transform ${openDropdown === item.key ? "rotate-180" : ""}`}>
                    <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              ) : (
                <Link
                  href={item.href!}
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-3 text-[0.93rem] font-medium text-[#4a4a5a] hover:text-[#0D7377] hover:bg-gray-50 rounded-lg transition-colors"
                >
                  {item.label}
                </Link>
              )}

              {/* Mobile Platform sub-items */}
              {openDropdown === item.key && item.key === "platform" && (
                <div className="pl-4 mt-1 flex flex-col gap-0.5">
                  {platformDropdown.items.map((sub) => (
                    <Link
                      key={sub.id}
                      href={sub.href}
                      id={`mob-${sub.id}`}
                      onClick={() => {
                        setMobileOpen(false);
                        closeDropdown();
                        setAppActive(true);
                        if (sub.id === "dd-rfx") setActiveTab("rfx");
                        else if (sub.id === "dd-ai") setActiveTab("genie");
                        else if (sub.id === "dd-knowledge") setActiveTab("kb");
                      }}
                      className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg hover:bg-gray-50 text-[0.85rem] text-[#4a4a5a]"
                    >
                      <span className="font-medium">{sub.title}</span>
                    </Link>
                  ))}
                </div>
              )}

              {/* Mobile Solutions sub-items */}
              {openDropdown === item.key && item.key === "solutions" && (
                <div className="pl-4 mt-1 flex flex-col gap-0.5">
                  {solutionsDropdown.rolesSection.roles.map((role) => (
                    <Link key={role.id} href={role.href} id={`mob-${role.id}`} onClick={() => { setMobileOpen(false); closeDropdown(); }} className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg hover:bg-gray-50 text-[0.85rem] text-[#4a4a5a]">
                      <span>{role.icon}</span><span className="font-medium">{role.label}</span>
                    </Link>
                  ))}
                </div>
              )}

              {/* Mobile Resources sub-items */}
              {openDropdown === item.key && item.key === "resources" && (
                <div className="pl-4 mt-1 flex flex-col gap-0.5">
                  {[...resourcesDropdown.support.items, ...resourcesDropdown.freeTools.items].map((sub) => {
                    const mobileHrefMap: Record<string, string> = {
                      "dd-about": "/about", "dd-security": "/security", "dd-blog": "/blog",
                      "dd-partner": "/partners", "dd-affiliate": "/affiliate", "dd-faq": "/faq",
                      "dd-roi": "/tools/roi-calculator", "dd-rfp-gen": "/tools/rfp-generator",
                      "dd-prompt": "/tools/sales-prompt-generator",
                    };
                    return (
                    <Link key={sub.id} href={mobileHrefMap[sub.id] || "#resources"} id={`mob-${sub.id}`} onClick={() => { setMobileOpen(false); closeDropdown(); }} className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg hover:bg-gray-50 text-[0.85rem] text-[#4a4a5a]">
                      <span>{sub.icon}</span><span className="font-medium">{sub.title}</span>
                    </Link>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
          <button
            onClick={() => {
              setMobileOpen(false);
              setAuthOpen(true);
            }}
            className="mt-1 px-4 py-3 border border-slate-200 text-slate-700 hover:bg-slate-50 text-center text-[0.9rem] font-semibold rounded-[9px] cursor-pointer"
          >
            Sign In
          </button>
          <button
            onClick={() => {
              setMobileOpen(false);
              activateFullWorkflow();
            }}
            className="mt-2 px-4 py-3 bg-[#0D7377] text-white text-center text-[0.9rem] font-semibold rounded-[9px] cursor-pointer"
          >
            Book a Demo
          </button>
        </nav>
      )}
      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
    </header>
  );
}
