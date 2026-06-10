"use client";

import React, { useState } from "react";
import { useDemo, UserRole } from "@/context/DemoContext";
import { TenderFlowLogo } from "./TenderFlowLogo";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: "login" | "signup";
}

export function AuthModal({ isOpen, onClose, initialMode = "login" }: AuthModalProps) {
  const { login, signup, resetPassword } = useDemo();
  const [mode, setMode] = useState<"login" | "signup" | "forgot">(initialMode);
  
  // Input fields
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [orgName, setOrgName] = useState("");
  const [role, setRole] = useState<UserRole>("Organization Admin");
  const [loading, setLoading] = useState(false);
  const [forgotSubmitted, setForgotSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (mode === "login") {
        await login(email || "admin@tenderflow.ai", password || "password");
        onClose();
      } else if (mode === "signup") {
        await signup(email, name, orgName || "My Organization", role);
        onClose();
      } else {
        await resetPassword(email);
        setForgotSubmitted(true);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const selectPreseededPersona = async (presetEmail: string, presetRole: UserRole) => {
    setLoading(true);
    try {
      await login(presetEmail, "password", presetRole);
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-4 animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-[480px] overflow-hidden shadow-2xl relative flex flex-col max-h-[90vh]">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          aria-label="Close authentication modal"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Logo and Headings */}
        <div className="pt-8 px-8 pb-4 text-center">
          <div className="flex justify-center mb-3">
            <TenderFlowLogo size={36} />
          </div>
          <h2 className="text-[1.2rem] font-bold text-slate-800 dark:text-white">
            {mode === "login" && "Sign In to TenderFlow"}
            {mode === "signup" && "Create an Account"}
            {mode === "forgot" && "Reset Password"}
          </h2>
          <p className="text-[0.78rem] text-slate-400 mt-1 leading-normal">
            {mode === "login" && "Access your AI-powered RFP responses & knowledge vault"}
            {mode === "signup" && "Join enterprise teams automating compliance questionnaires"}
            {mode === "forgot" && "Enter your email to receive recovery instructions"}
          </p>
        </div>

        {/* Modal Content Scrollable Area */}
        <div className="flex-1 overflow-y-auto px-8 pb-8">
          {mode === "forgot" && forgotSubmitted ? (
            <div className="text-center py-6">
              <div className="w-12 h-12 rounded-full bg-teal-50 dark:bg-teal-500/10 flex items-center justify-center text-teal-600 dark:text-teal-400 mx-auto mb-3">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M3 19v-8.93a2 2 0 01.89-1.664l8-5.333a2 2 0 012.22 0l8 5.333A2 2 0 0121 10.07V19M3 19a2 2 0 002 2h14a2 2 0 002-2M3 19l6.75-4.5M21 19l-6.75-4.5M3 10l6.75 4.5M21 10l-6.75 4.5m0 0l-2.25-1.5a2 2 0 00-2.22 0l-2.25 1.5" />
                </svg>
              </div>
              <p className="text-[0.82rem] font-semibold text-slate-700 dark:text-slate-200">Email Instructions Sent!</p>
              <p className="text-[0.74rem] text-slate-400 mt-1 leading-normal">Check your inbox for password recovery code details.</p>
              <button
                onClick={() => { setForgotSubmitted(false); setMode("login"); }}
                className="mt-5 text-[0.82rem] font-bold text-[#0D7377] hover:underline cursor-pointer"
              >
                Return to Login
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              
              {/* Form Input fields */}
              {mode === "signup" && (
                <>
                  <div>
                    <label className="block text-[0.72rem] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1.5">Full Name</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. John Doe"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900 focus:bg-white dark:focus:bg-slate-950 text-[0.82rem] outline-none focus:border-[#0D7377] text-slate-700 dark:text-slate-200 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[0.72rem] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1.5">Organization Name</label>
                    <input
                      type="text"
                      required
                      value={orgName}
                      onChange={(e) => setOrgName(e.target.value)}
                      placeholder="e.g. Acme Industries"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900 focus:bg-white dark:focus:bg-slate-950 text-[0.82rem] outline-none focus:border-[#0D7377] text-slate-700 dark:text-slate-200 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[0.72rem] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1.5">Select Role Permission</label>
                    <select
                      value={role}
                      onChange={(e) => setRole(e.target.value as UserRole)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900 focus:bg-white dark:focus:bg-slate-950 text-[0.82rem] outline-none focus:border-[#0D7377] text-slate-700 dark:text-slate-200 transition-all"
                    >
                      <option value="Organization Admin">Organization Admin (Full Access)</option>
                      <option value="Contributor">Contributor (Edit Drafts Only)</option>
                      <option value="Viewer">Viewer (Read-Only Access)</option>
                    </select>
                  </div>
                </>
              )}

              <div>
                <label className="block text-[0.72rem] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1.5">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900 focus:bg-white dark:focus:bg-slate-950 text-[0.82rem] outline-none focus:border-[#0D7377] text-slate-700 dark:text-slate-200 transition-all"
                />
              </div>

              {mode !== "forgot" && (
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="block text-[0.72rem] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">Password</label>
                    {mode === "login" && (
                      <button
                        type="button"
                        onClick={() => setMode("forgot")}
                        className="text-[0.68rem] text-slate-400 hover:text-[#0D7377] hover:underline cursor-pointer"
                      >
                        Forgot Password?
                      </button>
                    )}
                  </div>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900 focus:bg-white dark:focus:bg-slate-950 text-[0.82rem] outline-none focus:border-[#0D7377] text-slate-700 dark:text-slate-200 transition-all"
                  />
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 mt-2 bg-[#0D7377] hover:bg-[#0a5f62] text-white text-[0.85rem] font-bold rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md disabled:opacity-50"
              >
                {loading ? (
                  <span className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    {mode === "login" && "Sign In"}
                    {mode === "signup" && "Create Account"}
                    {mode === "forgot" && "Send Reset Link"}
                  </>
                )}
              </button>
            </form>
          )}

          {/* Persona quick switch for Sandbox testing */}
          {mode === "login" && (
            <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800">
              <span className="block text-[0.65rem] font-extrabold uppercase tracking-widest text-slate-400 text-center mb-3">
                Sandbox Persona Profiles (Quick Launch)
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => selectPreseededPersona("super@tenderflow.ai", "Super Admin")}
                  disabled={loading}
                  className="flex flex-col items-start p-2.5 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-teal-500/50 bg-slate-50/50 dark:bg-slate-950 text-left transition-all hover:shadow-sm cursor-pointer disabled:opacity-50"
                >
                  <span className="text-[0.74rem] font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
                    👑 Super Admin
                  </span>
                  <span className="text-[0.62rem] text-slate-400 mt-0.5 truncate w-full">Manage all systems & orgs</span>
                </button>

                <button
                  onClick={() => selectPreseededPersona("admin@tenderflow.ai", "Organization Admin")}
                  disabled={loading}
                  className="flex flex-col items-start p-2.5 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-teal-500/50 bg-slate-50/50 dark:bg-slate-950 text-left transition-all hover:shadow-sm cursor-pointer disabled:opacity-50"
                >
                  <span className="text-[0.74rem] font-bold text-slate-700 dark:text-slate-200">
                    🏢 Org Admin
                  </span>
                  <span className="text-[0.62rem] text-slate-400 mt-0.5 truncate w-full">Manage workspace & files</span>
                </button>

                <button
                  onClick={() => selectPreseededPersona("contrib@tenderflow.ai", "Contributor")}
                  disabled={loading}
                  className="flex flex-col items-start p-2.5 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-teal-500/50 bg-slate-50/50 dark:bg-slate-950 text-left transition-all hover:shadow-sm cursor-pointer disabled:opacity-50"
                >
                  <span className="text-[0.74rem] font-bold text-slate-700 dark:text-slate-200">
                    ✏️ Contributor
                  </span>
                  <span className="text-[0.62rem] text-slate-400 mt-0.5 truncate w-full">Edit drafts & comment</span>
                </button>

                <button
                  onClick={() => selectPreseededPersona("viewer@tenderflow.ai", "Viewer")}
                  disabled={loading}
                  className="flex flex-col items-start p-2.5 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-teal-500/50 bg-slate-50/50 dark:bg-slate-950 text-left transition-all hover:shadow-sm cursor-pointer disabled:opacity-50"
                >
                  <span className="text-[0.74rem] font-bold text-slate-700 dark:text-slate-200">
                    👁️ Viewer
                  </span>
                  <span className="text-[0.62rem] text-slate-400 mt-0.5 truncate w-full">Read-only platform views</span>
                </button>
              </div>
            </div>
          )}

          {/* Toggle Modes footer */}
          <div className="mt-5 text-center text-[0.76rem]">
            {mode === "login" && (
              <p className="text-slate-500">
                Don't have an account?{" "}
                <button onClick={() => setMode("signup")} className="font-bold text-[#0D7377] hover:underline cursor-pointer">
                  Sign Up
                </button>
              </p>
            )}
            {mode === "signup" && (
              <p className="text-slate-500">
                Already have an account?{" "}
                <button onClick={() => setMode("login")} className="font-bold text-[#0D7377] hover:underline cursor-pointer">
                  Sign In
                </button>
              </p>
            )}
            {mode === "forgot" && (
              <button onClick={() => setMode("login")} className="font-bold text-slate-500 hover:text-[#0D7377] hover:underline cursor-pointer">
                Back to Sign In
              </button>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
