"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useDemo } from "@/context/DemoContext";

export default function ROICalculatorPage() {
  const { activateFullWorkflow } = useDemo();
  const [inputs, setInputs] = useState({
    rfpsPerMonth: 10,
    avgDealValue: 50000,
    teamSize: 5,
    hoursPerProposal: 40,
    winRate: 25,
  });
  const [calculated, setCalculated] = useState(false);

  const hourlyRate = 75;
  const tenderflowTimeReduction = 0.8;
  const tenderflowWinRateBoost = 1.35;

  const currentMonthlyHours = inputs.rfpsPerMonth * inputs.hoursPerProposal;
  const savedHoursPerMonth = Math.round(currentMonthlyHours * tenderflowTimeReduction);
  const costSavingsPerMonth = savedHoursPerMonth * hourlyRate;
  const costSavingsPerYear = costSavingsPerMonth * 12;
  const currentRevenue = inputs.rfpsPerMonth * inputs.avgDealValue * (inputs.winRate / 100) * 12;
  const improvedRevenue = inputs.rfpsPerMonth * inputs.avgDealValue * ((inputs.winRate / 100) * tenderflowWinRateBoost) * 12;
  const revenueImpact = improvedRevenue - currentRevenue;
  const totalAnnualValue = costSavingsPerYear + revenueImpact;
  const annualCost = inputs.teamSize * 249 * 12;
  const roiPercentage = Math.round(((totalAnnualValue - annualCost) / annualCost) * 100);

  const handleCalculate = () => setCalculated(true);

  const fmt = (n: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

  return (
    <>
      <Navbar />
      <main className="pt-[68px] bg-[#f8fafc] text-slate-800 min-h-screen">

        {/* ─── Hero ─── */}
        <section className="bg-slate-950 text-white py-20 md:py-28 px-6 relative overflow-hidden">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-teal-500/10 rounded-full blur-[120px] pointer-events-none" />
          <div className="max-w-5xl mx-auto text-center relative z-10 space-y-6">
            <span className="text-[0.72rem] md:text-[0.78rem] bg-teal-500/15 text-teal-400 font-extrabold px-3.5 py-1.5 rounded-full uppercase tracking-wider border border-teal-500/20 inline-block">
              Free Tool
            </span>
            <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-[1.1]">
              TenderFlow{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#14FFEC] to-teal-400">ROI Calculator</span>
            </h1>
            <p className="text-[0.95rem] md:text-[1.15rem] text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Calculate how much time, money, and revenue TenderFlow can unlock for your proposal team.
            </p>
          </div>
        </section>

        {/* ─── Calculator ─── */}
        <section className="py-16 md:py-20 px-6 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

            {/* Inputs */}
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#0D7377]" />
                <h3 className="text-[0.72rem] font-extrabold uppercase tracking-widest text-[#0D7377]">Your Current Metrics</h3>
              </div>

              <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm space-y-5">
                {[
                  { label: "RFPs / Month", key: "rfpsPerMonth" as const, min: 1, max: 100, suffix: "proposals" },
                  { label: "Average Deal Value", key: "avgDealValue" as const, min: 5000, max: 500000, suffix: "$", step: 5000 },
                  { label: "Team Size", key: "teamSize" as const, min: 1, max: 50, suffix: "people" },
                  { label: "Hours per Proposal", key: "hoursPerProposal" as const, min: 5, max: 120, suffix: "hours" },
                  { label: "Current Win Rate", key: "winRate" as const, min: 5, max: 80, suffix: "%" },
                ].map((field) => (
                  <div key={field.key} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="text-[0.82rem] font-bold text-slate-700">{field.label}</label>
                      <span className="text-[0.82rem] font-mono font-bold text-[#0D7377]">
                        {field.suffix === "$" ? fmt(inputs[field.key]) : `${inputs[field.key]} ${field.suffix}`}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={field.min}
                      max={field.max}
                      step={field.step || 1}
                      value={inputs[field.key]}
                      onChange={(e) => {
                        setInputs({ ...inputs, [field.key]: Number(e.target.value) });
                        setCalculated(false);
                      }}
                      className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#0D7377]"
                    />
                    <div className="flex justify-between text-[0.68rem] text-slate-400">
                      <span>{field.suffix === "$" ? fmt(field.min) : field.min}</span>
                      <span>{field.suffix === "$" ? fmt(field.max) : field.max}</span>
                    </div>
                  </div>
                ))}

                <button
                  onClick={handleCalculate}
                  className="w-full px-6 py-3 bg-[#0D7377] text-white text-[0.88rem] font-bold rounded-xl shadow-md hover:bg-[#0a5f62] transition-colors cursor-pointer mt-2"
                >
                  Calculate My ROI
                </button>
              </div>
            </div>

            {/* Results */}
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-teal-400" />
                <h3 className="text-[0.72rem] font-extrabold uppercase tracking-widest text-[#0D7377]">Your Projected ROI</h3>
              </div>

              <div className={`transition-all duration-500 ${calculated ? "opacity-100 translate-y-0" : "opacity-50"}`}>
                {/* ROI Badge */}
                <div className="bg-slate-900 text-white rounded-3xl p-6 md:p-8 border border-slate-800 shadow-xl relative overflow-hidden mb-6">
                  <div className="absolute top-0 right-0 w-48 h-48 bg-teal-500/10 rounded-full blur-[80px]" />
                  <div className="text-center space-y-3 relative z-10">
                    <h4 className="text-[0.72rem] font-extrabold uppercase tracking-widest text-teal-400">Annual ROI</h4>
                    <div className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#14FFEC] to-teal-400">
                      {roiPercentage}%
                    </div>
                    <p className="text-[0.82rem] text-slate-400">Return on Investment</p>
                  </div>
                </div>

                {/* Metric Cards */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm text-center space-y-1">
                    <div className="text-xl">⏱️</div>
                    <div className="text-2xl font-black text-slate-800">{savedHoursPerMonth.toLocaleString()}</div>
                    <div className="text-[0.72rem] text-slate-500 font-medium">Hours Saved / Month</div>
                  </div>
                  <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm text-center space-y-1">
                    <div className="text-xl">💰</div>
                    <div className="text-2xl font-black text-slate-800">{fmt(costSavingsPerYear)}</div>
                    <div className="text-[0.72rem] text-slate-500 font-medium">Annual Cost Savings</div>
                  </div>
                  <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm text-center space-y-1">
                    <div className="text-xl">📈</div>
                    <div className="text-2xl font-black text-slate-800">{fmt(revenueImpact)}</div>
                    <div className="text-[0.72rem] text-slate-500 font-medium">Revenue Impact</div>
                  </div>
                  <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm text-center space-y-1">
                    <div className="text-xl">🎯</div>
                    <div className="text-2xl font-black text-emerald-600">{fmt(totalAnnualValue)}</div>
                    <div className="text-[0.72rem] text-slate-500 font-medium">Total Annual Value</div>
                  </div>
                </div>

                {/* Breakdown */}
                <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm mt-4">
                  <h4 className="font-bold text-[0.85rem] text-slate-800 mb-3">Calculation Breakdown</h4>
                  <div className="space-y-2 text-[0.78rem]">
                    <div className="flex justify-between text-slate-600"><span>Current monthly hours on proposals</span><span className="font-bold">{currentMonthlyHours} hrs</span></div>
                    <div className="flex justify-between text-slate-600"><span>TenderFlow time reduction</span><span className="font-bold text-emerald-600">80%</span></div>
                    <div className="flex justify-between text-slate-600"><span>Win rate improvement</span><span className="font-bold text-emerald-600">+35%</span></div>
                    <div className="flex justify-between text-slate-600 border-t border-slate-100 pt-2"><span>Estimated platform cost</span><span className="font-bold">{fmt(annualCost)}/yr</span></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── CTA ─── */}
        <section className="py-20 px-6 max-w-5xl mx-auto text-center">
          <div className="bg-slate-950 text-white rounded-3xl p-8 md:p-14 border border-slate-800 shadow-2xl relative overflow-hidden space-y-6">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-teal-500/5 via-transparent to-transparent pointer-events-none" />
            <h2 className="text-2xl md:text-4xl font-black tracking-tight leading-tight max-w-3xl mx-auto relative z-10">
              Ready to Unlock This ROI?
            </h2>
            <p className="text-[0.88rem] text-slate-400 max-w-2xl mx-auto relative z-10">
              See TenderFlow in action with a personalized demo for your team.
            </p>
            <div className="pt-2 flex justify-center gap-3.5 flex-wrap relative z-10">
              <button onClick={activateFullWorkflow} className="px-6 py-3 bg-[#0D7377] text-white text-[0.88rem] font-bold rounded-xl shadow-md hover:bg-[#0a5f62] transition-colors cursor-pointer">
                Book a Demo
              </button>
              <button onClick={activateFullWorkflow} className="px-6 py-3 border border-slate-700 hover:border-teal-500 text-slate-300 hover:text-white text-[0.88rem] font-bold rounded-xl transition-all">
                Start Free Trial
              </button>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
