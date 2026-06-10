"use client";

import { useState } from "react";
import Link from "next/link";

const plans = [
  {
    id: "plan-starter",
    name: "Starter",
    monthlyPrice: "$49",
    annualPrice: "$39",
    desc: "Perfect for small teams responding to occasional tenders",
    features: [
      "Up to 5 RFP imports/month",
      "AI drafting (up to 50% coverage)",
      "3 team members",
      "Basic knowledge hub",
      "Email export",
    ],
    cta: "Get Started",
    ctaStyle: "outline" as const,
    featured: false,
  },
  {
    id: "plan-pro",
    name: "Professional",
    monthlyPrice: "$149",
    annualPrice: "$119",
    desc: "For growing sales teams winning competitive tenders",
    features: [
      "Unlimited RFP imports",
      "AI drafting (up to 80% coverage)",
      "15 team members",
      "Full Knowledge Hub",
      "All export formats",
      "Collaboration & approvals",
      "Analytics dashboard",
    ],
    cta: "Book a Demo",
    ctaStyle: "primary" as const,
    featured: true,
  },
  {
    id: "plan-enterprise",
    name: "Enterprise",
    monthlyPrice: "Custom",
    annualPrice: "Custom",
    desc: "For large organisations with complex compliance needs",
    features: [
      "Everything in Professional",
      "Unlimited team members",
      "Custom AI training",
      "SSO & advanced security",
      "Dedicated success manager",
      "SLA guarantees",
    ],
    cta: "Contact Sales",
    ctaStyle: "outline" as const,
    featured: false,
  },
];

export function Pricing() {
  const [period, setPeriod] = useState<"monthly" | "annual">("monthly");

  return (
    <section id="pricing" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-[clamp(1.8rem,3.5vw,2.4rem)] font-extrabold text-[#2d2d2d] text-center tracking-tight mb-3">
          Simple, transparent pricing
        </h2>
        <p className="text-[0.95rem] text-[#4a4a5a] text-center mb-10">
          Choose the plan that scales with your team
        </p>

        {/* Toggle */}
        <div className="flex justify-center mb-12">
          <div className="flex items-center bg-gray-200 rounded-xl p-1 gap-1">
            <button
              id="toggle-monthly"
              onClick={() => setPeriod("monthly")}
              className={`px-6 py-2.5 rounded-[9px] text-[0.88rem] font-medium transition-all duration-200 cursor-pointer ${
                period === "monthly"
                  ? "bg-white text-[#2d2d2d] font-semibold shadow-sm"
                  : "text-gray-400 hover:text-[#2d2d2d]"
              }`}
            >
              Monthly
            </button>
            <button
              id="toggle-annual"
              onClick={() => setPeriod("annual")}
              className={`px-6 py-2.5 rounded-[9px] text-[0.88rem] font-medium transition-all duration-200 cursor-pointer flex items-center gap-2 ${
                period === "annual"
                  ? "bg-white text-[#2d2d2d] font-semibold shadow-sm"
                  : "text-gray-400 hover:text-[#2d2d2d]"
              }`}
            >
              Annual
              <span className="bg-[rgba(13,115,119,0.12)] text-[#0D7377] text-[0.7rem] font-bold px-2 py-0.5 rounded-md">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6 items-start">
          {plans.map((plan) => {
            const price =
              plan.monthlyPrice === "Custom"
                ? "Custom"
                : period === "monthly"
                ? plan.monthlyPrice
                : plan.annualPrice;

            return (
              <div
                key={plan.id}
                id={plan.id}
                className={`bg-white rounded-2xl p-9 relative transition-all duration-200 hover:-translate-y-1 hover:shadow-xl ${
                  plan.featured
                    ? "border-2 border-[#0D7377] shadow-[0_0_0_3px_rgba(13,115,119,0.1)] scale-[1.02]"
                    : "border border-gray-100"
                }`}
              >
                {plan.featured && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#0D7377] text-white text-[0.7rem] font-bold px-4 py-1 rounded-full tracking-wide whitespace-nowrap">
                    Most Popular
                  </div>
                )}

                <p className="text-[0.82rem] font-bold text-gray-400 uppercase tracking-widest mb-3">
                  {plan.name}
                </p>
                <div className="flex items-baseline gap-1 mb-3">
                  <span className="text-[2.4rem] font-black text-[#2d2d2d] tracking-[-2px]">
                    {price}
                  </span>
                  {price !== "Custom" && (
                    <span className="text-[0.85rem] text-gray-400">/month</span>
                  )}
                </div>
                <p className="text-[0.85rem] text-[#4a4a5a] mb-6 leading-[1.6]">
                  {plan.desc}
                </p>
                <ul className="flex flex-col gap-2.5 mb-7">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-[0.85rem] text-[#4a4a5a]">
                      <span className="text-[#0D7377] font-bold flex-shrink-0">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>

                <Link
                  href="#demo"
                  id={`btn-${plan.id}`}
                  className={`block w-full text-center py-3 rounded-xl text-[0.9rem] font-semibold transition-all duration-200 ${
                    plan.ctaStyle === "primary"
                      ? "bg-[#0D7377] text-white shadow-[0_2px_12px_rgba(13,115,119,0.25)] hover:bg-[#0a5f62] hover:-translate-y-0.5"
                      : "border-2 border-gray-200 text-[#2d2d2d] hover:border-[#0D7377] hover:text-[#0D7377]"
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
