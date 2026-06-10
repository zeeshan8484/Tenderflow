"use client";

import { useState } from "react";
import { useDemo, RFP, RFPQuestion } from "@/context/DemoContext";

export function RfxBoard() {
  const {
    rfps,
    uploadRfpFile,
    updateQuestionAnswer,
    approveQuestion,
    deleteRfp,
    kbArticles,
    isFullWorkflow,
    currentUser,
    assignQuestion,
    addQuestionComment,
    teamMembers
  } = useDemo();

  const [selectedRfpId, setSelectedRfpId] = useState<string>(rfps[0]?.id || "");
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>("All");
  const [mobileSubView, setMobileSubView] = useState<"list" | "editor">("list");
  
  // Upload states
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadingName, setUploadingName] = useState("");

  // Source drawer states
  const [activeSourceText, setActiveSourceText] = useState<string | null>(null);
  const [activeSourceTitle, setActiveSourceTitle] = useState<string | null>(null);

  // Export states
  const [isExporting, setIsExporting] = useState(false);
  const [exportType, setExportType] = useState<"Word" | "PDF" | null>(null);

  // New Comment state by question ID
  const [newCommentTexts, setNewCommentTexts] = useState<Record<string, string>>({});

  const selectedRfp = rfps.find((r) => r.id === selectedRfpId) || rfps[0];

  // RBAC permissions check
  const isViewer = currentUser?.role === "Viewer";
  const isContributor = currentUser?.role === "Contributor";
  const isAdmin = currentUser?.role === "Organization Admin" || currentUser?.role === "Super Admin";

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isViewer) return;
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragging(true);
    } else if (e.type === "dragleave") {
      setIsDragging(false);
    }
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (isViewer) return;

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      await triggerUpload(file);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isViewer) return;
    if (e.target.files && e.target.files[0]) {
      await triggerUpload(e.target.files[0]);
    }
  };

  const triggerUpload = async (file: File) => {
    const name = file.name;
    const ext = name.split('.').pop()?.toLowerCase();
    const allowed = ["docx", "pdf", "xlsx", "xls", "txt", "md", "json", "csv"];
    if (!ext || !allowed.includes(ext)) {
      alert("Please upload a .docx, .pdf, .xlsx, .txt, .md, or .json file.");
      return;
    }
    
    setUploadingName(name);
    setIsUploading(true);
    setUploadProgress(10);

    const interval = setInterval(() => {
      setUploadProgress((p) => {
        if (p >= 90) {
          clearInterval(interval);
          return 90;
        }
        return p + 20;
      });
    }, 300);

    const newRfpObj = await uploadRfpFile(file);
    
    clearInterval(interval);
    setUploadProgress(100);
    setTimeout(() => {
      setIsUploading(false);
      setUploadProgress(0);
      setUploadingName("");
      if (newRfpObj) {
        setSelectedRfpId(newRfpObj.id);
        setMobileSubView("editor");
      } else if (rfps.length > 0) {
        setSelectedRfpId(rfps[0].id);
        setMobileSubView("editor");
      }
    }, 500);
  };

  const handleExport = (type: "Word" | "PDF") => {
    if (!selectedRfp) return;
    setExportType(type);
    setIsExporting(true);
    
    setTimeout(() => {
      setIsExporting(false);
      setExportType(null);
      
      const element = document.createElement("a");
      const fileContent = JSON.stringify(selectedRfp, null, 2);
      const file = new Blob([fileContent], { type: "text/plain" });
      element.href = URL.createObjectURL(file);
      element.download = `${selectedRfp.title.replace(/\.[^/.]+$/, "")}_completed.${type === "Word" ? "docx" : "pdf"}`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    }, 2000);
  };

  const openSourceReference = (sourceName: string) => {
    const cleanName = sourceName.replace("KB: ", "").trim().toLowerCase();
    const article = kbArticles.find(a => a.title.toLowerCase().includes(cleanName));
    if (article) {
      setActiveSourceTitle(article.title);
      setActiveSourceText(article.content);
    } else {
      setActiveSourceTitle(sourceName);
      setActiveSourceText("No full text document details could be retrieved for this source in Demo Mode. Activate Full Workflow to index all organizational documentation.");
    }
  };

  const submitComment = (qId: string) => {
    const commentText = newCommentTexts[qId] || "";
    if (!commentText.trim()) return;
    addQuestionComment(selectedRfp.id, qId, commentText);
    setNewCommentTexts(prev => ({ ...prev, [qId]: "" }));
  };

  const filteredQuestions = selectedRfp?.questions.filter((q) => {
    if (activeCategoryFilter === "All") return true;
    return q.category.toLowerCase() === activeCategoryFilter.toLowerCase();
  }) || [];

  return (
    <div className="h-full w-full flex overflow-hidden">
      
      {/* ─── Sidebar: RFP List & Uploader ──────────────────────────────────────── */}
      <section className={`${
        mobileSubView === "list" ? "flex" : "hidden"
      } md:flex w-full md:w-[310px] bg-white border-r border-slate-200/80 flex-col flex-shrink-0 h-full`}>
        
        {/* Document Upload Zone */}
        <div className="p-4 border-b border-slate-100 bg-slate-50/50">
          {isViewer ? (
            <div className="border border-slate-200 bg-slate-100 rounded-xl p-4 text-center">
              <svg className="w-6 h-6 text-slate-400 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <p className="text-[0.74rem] font-bold text-slate-500">Read-Only Workspace</p>
              <p className="text-[0.65rem] text-slate-400 mt-0.5">Uploading new documents is disabled for Viewers</p>
            </div>
          ) : (
            <div
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-xl p-5 flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
                isDragging
                  ? "border-teal-500 bg-teal-500/5"
                  : "border-slate-200 hover:border-teal-500 hover:bg-slate-50"
              }`}
            >
              <input
                type="file"
                id="rfp-file-input"
                className="hidden"
                accept=".docx,.pdf,.xlsx,.xls,.txt,.md,.json,.csv"
                onChange={handleFileChange}
                disabled={isUploading}
              />
              <label htmlFor="rfp-file-input" className="cursor-pointer w-full flex flex-col items-center justify-center">
                <svg className="w-8 h-8 text-slate-400 mb-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                <p className="text-[0.78rem] font-bold text-slate-700">Upload RFP Document</p>
                <p className="text-[0.68rem] text-slate-400 mt-1">Supports DOCX, PDF, XLSX, TXT</p>
              </label>
            </div>
          )}
          
          {/* Progress loader */}
          {isUploading && (
            <div className="mt-3 bg-white border border-slate-200 rounded-xl p-3 shadow-sm">
              <div className="flex items-center justify-between text-[0.72rem] font-semibold text-slate-600 mb-1.5">
                <span className="truncate max-w-[150px]">{uploadingName}</span>
                <span>{uploadProgress}%</span>
              </div>
              <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="bg-[#0D7377] h-full transition-all duration-300 rounded-full"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
              <span className="text-[0.62rem] text-slate-400 mt-1 block animate-pulse">
                Extracting layouts & resolving RAG models...
              </span>
            </div>
          )}
        </div>

        {/* Loaded Document List */}
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-2">
          <h3 className="text-[0.7rem] font-extrabold uppercase tracking-widest text-slate-400 mb-1 px-1">
            Active Questionnaires ({rfps.length})
          </h3>
          
          {rfps.map((rfp) => {
            const isSelected = rfp.id === (selectedRfp?.id || "");
            const percent = rfp.questionsCount > 0 
              ? Math.round((rfp.completedCount / rfp.questionsCount) * 100)
              : 0;

            return (
              <div
                key={rfp.id}
                onClick={() => {
                  setSelectedRfpId(rfp.id);
                  setMobileSubView("editor");
                }}
                className={`group border rounded-xl p-3.5 cursor-pointer text-left transition-all ${
                  isSelected
                    ? "bg-white border-teal-500/80 shadow-[0_4px_12px_rgba(13,115,119,0.08)]"
                    : "bg-white border-slate-200 hover:border-slate-300"
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <h4 className="text-[0.82rem] font-bold text-slate-700 leading-tight truncate flex-1 group-hover:text-teal-600 transition-colors">
                    {rfp.title}
                  </h4>
                  {rfps.length > 1 && !isViewer && !isContributor && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteRfp(rfp.id);
                        if (isSelected && rfps.length > 1) {
                          const remaining = rfps.filter(r => r.id !== rfp.id);
                          setSelectedRfpId(remaining[0].id);
                        }
                      }}
                      className="opacity-0 group-hover:opacity-100 text-slate-300 hover:text-red-500 transition-all p-0.5"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  )}
                </div>
                <div className="flex items-center justify-between text-[0.7rem] text-slate-400">
                  <span>Client: <strong className="text-slate-500 font-semibold">{rfp.client}</strong></span>
                  <span>{rfp.completedCount}/{rfp.questionsCount} Approved</span>
                </div>
                
                <div className="mt-2.5 w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-teal-500 rounded-full transition-all duration-300"
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ─── Main Content Area: Questions Editor ─────────────────────────────────── */}
      <section className={`${
        mobileSubView === "editor" ? "flex" : "hidden"
      } md:flex flex-1 flex-col h-full bg-[#f8fafc] overflow-hidden`}>
        
        {/* Document Header & Exporter */}
        {selectedRfp && (
          <div className="bg-white border-b border-slate-200/80 px-4 md:px-6 py-4 flex items-center justify-between flex-shrink-0 gap-3">
            <div className="flex items-center gap-2.5 overflow-hidden">
              <button
                onClick={() => setMobileSubView("list")}
                className="md:hidden p-1.5 hover:bg-slate-100 rounded-lg text-slate-500 cursor-pointer flex-shrink-0"
                aria-label="Back to document list"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
              </button>

              <div className="truncate">
                <h2 className="text-[0.85rem] md:text-[0.95rem] font-bold text-slate-800 flex items-center gap-1.5 truncate">
                  <span className="truncate">{selectedRfp.title}</span>
                  <span className="text-[0.62rem] md:text-[0.7rem] bg-slate-100 text-slate-600 font-medium px-1.5 py-0.5 rounded-full flex-shrink-0">
                    {selectedRfp.client}
                  </span>
                </h2>
                <p className="text-[0.68rem] md:text-[0.75rem] text-slate-400 mt-0.5">
                  Questions: {selectedRfp.questionsCount} &bull; Completed: {selectedRfp.completedCount}
                </p>
              </div>
            </div>
            
            <div className="flex gap-1.5 md:gap-2.5 flex-shrink-0">
              <button
                onClick={() => handleExport("Word")}
                disabled={isExporting}
                className="flex items-center gap-1.5 px-3 py-2 border border-slate-200 hover:border-[#0D7377] hover:text-[#0D7377] text-slate-600 text-[0.72rem] md:text-[0.82rem] font-bold rounded-lg transition-colors cursor-pointer disabled:opacity-50"
              >
                <svg className="w-4 h-4 text-blue-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span className="hidden sm:inline">Export Word</span>
              </button>
              <button
                onClick={() => handleExport("PDF")}
                disabled={isExporting}
                className="flex items-center gap-1.5 px-3 py-2 border border-slate-200 hover:border-[#0D7377] hover:text-[#0D7377] text-slate-600 text-[0.72rem] md:text-[0.82rem] font-bold rounded-lg transition-colors cursor-pointer disabled:opacity-50"
              >
                <svg className="w-4 h-4 text-red-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span className="hidden sm:inline">Export PDF</span>
              </button>
            </div>
          </div>
        )}

        {/* Role Helper Banner */}
        {currentUser && (
          <div className="bg-slate-900 text-white px-6 py-2.5 text-[0.76rem] font-medium flex items-center justify-between flex-shrink-0 border-b border-slate-800">
            <span className="flex items-center gap-1.5">
              {isViewer && "👁️ Viewer Persona Mode: You have read-only access to all proposals."}
              {isContributor && "✏️ Contributor Persona Mode: You can edit draft responses and write comments, but approvals are locked."}
              {isAdmin && "🏢 Administrator Mode: You have full read, edit, write, and audit approval permissions."}
            </span>
            <span className="font-mono opacity-50 hidden sm:inline">RBAC_LEVEL_{currentUser.role.toUpperCase().replace(" ", "_")}</span>
          </div>
        )}

        {/* Category Filters */}
        <div className="bg-white border-b border-slate-200/80 px-6 py-2.5 flex items-center gap-2 flex-shrink-0">
          <span className="text-[0.7rem] font-bold text-slate-400 uppercase tracking-wider mr-2">Filters:</span>
          {["All", "Technical", "Security", "Legal", "Compliance", "Pricing"].map((cat) => {
            const isFilterActive = activeCategoryFilter === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategoryFilter(cat)}
                className={`px-3 py-1 rounded-full text-[0.75rem] font-bold transition-colors cursor-pointer ${
                  isFilterActive
                    ? "bg-[#0D7377]/10 text-[#0D7377]"
                    : "text-slate-500 hover:bg-slate-100 hover:text-slate-700"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Questions Cards List */}
        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
          {filteredQuestions.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center shadow-sm">
              <svg className="w-12 h-12 text-slate-300 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="font-bold text-slate-600 text-[0.9rem]">No questions matched your filter</p>
              <p className="text-[0.78rem] text-slate-400 mt-1">Try switching to another category or upload a new RFP.</p>
            </div>
          ) : (
            filteredQuestions.map((q) => {
              const isApproved = q.status === "Approved";
              
              const scoreColor = q.confidence >= 90
                ? "text-emerald-500 bg-emerald-50 border-emerald-100"
                : q.confidence >= 80
                ? "text-amber-500 bg-amber-50 border-amber-100"
                : "text-rose-500 bg-rose-50 border-rose-100";

              return (
                <div
                  key={q.id}
                  className={`bg-white border rounded-2xl p-5 shadow-sm transition-all ${
                    isApproved ? "border-emerald-500/40 shadow-emerald-500/5" : "border-slate-200/80"
                  }`}
                >
                  {/* Card Header: Category, Assignee & Status */}
                  <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[0.68rem] bg-slate-100 text-slate-600 font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                        {q.category}
                      </span>
                      
                      <div className={`flex items-center gap-1 px-2 py-0.5 rounded border text-[0.68rem] font-bold ${scoreColor}`}>
                        <span>⚡ {q.confidence}% Match Confidence</span>
                      </div>

                      {/* Assignee Selection Selector */}
                      <div className="flex items-center gap-1 text-[0.72rem] text-slate-500 border border-slate-200 rounded px-2 py-0.5 bg-slate-50">
                        <span className="font-semibold">Assignee:</span>
                        {isViewer ? (
                          <span className="font-bold text-slate-700">{q.assignedTo || "Unassigned"}</span>
                        ) : (
                          <select
                            value={q.assignedTo || ""}
                            onChange={(e) => assignQuestion(selectedRfp.id, q.id, e.target.value)}
                            className="bg-transparent border-none outline-none font-bold text-[#0D7377] p-0 text-[0.72rem] cursor-pointer"
                          >
                            <option value="">Unassigned</option>
                            {teamMembers.map(m => (
                              <option key={m} value={m}>{m}</option>
                            ))}
                          </select>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {isApproved ? (
                        <span className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 text-[0.72rem] font-bold rounded-full">
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                          </svg>
                          Approved
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 bg-slate-50 text-slate-500 border border-slate-200 text-[0.72rem] font-bold rounded-full">
                          Draft
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Question Text */}
                  <h3 className="text-[0.88rem] font-bold text-slate-800 leading-normal mb-3">
                    {q.question}
                  </h3>

                  {/* Answer Textarea */}
                  <div className="relative mb-4">
                    <textarea
                      rows={3}
                      value={q.answer}
                      onChange={(e) => updateQuestionAnswer(selectedRfp.id, q.id, e.target.value)}
                      disabled={isApproved || isViewer}
                      className={`w-full p-3.5 rounded-xl border text-[0.82rem] leading-relaxed outline-none transition-all ${
                        isApproved || isViewer
                          ? "bg-slate-50 text-slate-500 border-slate-200 cursor-not-allowed"
                          : "bg-white text-slate-700 border-slate-200 hover:border-slate-300 focus:border-[#0D7377]"
                      }`}
                      placeholder="Write answer or edit AI suggested answer here..."
                    />
                  </div>

                  {/* Meta: Source references and actions */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3.5 border-t border-slate-100 text-[0.75rem]">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-slate-400">AI Grounded Source:</span>
                      {q.source && q.source !== "No verified source matched" ? (
                        <button
                          onClick={() => openSourceReference(q.source)}
                          className="text-[#0D7377] hover:text-[#0a5f62] hover:underline font-semibold flex items-center gap-1 cursor-pointer"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                          </svg>
                          {q.source}
                        </button>
                      ) : (
                        <span className="text-slate-500 italic">No direct vector source matched</span>
                      )}
                    </div>

                    <div className="flex items-center gap-3">
                      {/* Version Log History Toggle */}
                      {q.history.length > 0 && (
                        <div className="relative group/history">
                          <button className="text-slate-400 hover:text-slate-600 flex items-center gap-1 cursor-pointer font-medium">
                            📁 Version History ({q.history.length})
                          </button>
                          {/* Tooltip log dropdown */}
                          <div className="absolute bottom-full right-0 mb-2 hidden group-hover/history:block bg-slate-900 text-white p-3 rounded-lg w-64 shadow-xl z-20 text-[0.68rem] leading-normal border border-slate-700">
                            <p className="font-bold border-b border-slate-700 pb-1 mb-1.5 uppercase text-slate-400">Edit Log Trails</p>
                            <ul className="flex flex-col gap-1 list-disc list-inside">
                              {q.history.map((log, index) => (
                                <li key={index} className="text-slate-300 truncate" title={log}>{log}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      )}

                      {/* Approve button (Only Admins / Super Admins can click) */}
                      {!isViewer && (
                        <button
                          onClick={() => approveQuestion(selectedRfp.id, q.id)}
                          disabled={isContributor}
                          className={`px-3 py-1.5 rounded-lg text-[0.75rem] font-bold transition-all cursor-pointer ${
                            isApproved
                              ? "bg-slate-100 hover:bg-slate-200 text-slate-600"
                              : "bg-[#0D7377] hover:bg-[#0a5f62] text-white shadow-sm shadow-teal-500/10"
                          } disabled:opacity-50 disabled:cursor-not-allowed`}
                          title={isContributor ? "Only workspace administrators can approve responses" : ""}
                        >
                          {isApproved ? "Revoke Approval" : "Approve Answer"}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* ─── Comments & Mentions Panel Section ─── */}
                  <div className="mt-4 pt-3.5 border-t border-slate-100">
                    <span className="text-[0.7rem] font-extrabold uppercase tracking-wider text-slate-400 block mb-2">
                      Comments & Mentions ({q.comments?.length || 0})
                    </span>
                    
                    {/* Comments Thread */}
                    {q.comments && q.comments.length > 0 && (
                      <div className="flex flex-col gap-2 mb-3 max-h-[160px] overflow-y-auto pr-1">
                        {q.comments.map((comment) => (
                          <div key={comment.id} className="bg-slate-50/70 border border-slate-100 rounded-xl p-2.5 text-[0.74rem]">
                            <div className="flex items-center justify-between font-bold text-slate-600 mb-1">
                              <span>{comment.sender}</span>
                              <span className="text-slate-400 font-normal text-[0.65rem]">{comment.timestamp}</span>
                            </div>
                            <p className="text-slate-500 font-normal leading-relaxed">{comment.text}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Add Comment Input */}
                    {!isViewer && (
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={newCommentTexts[q.id] || ""}
                          onChange={(e) => setNewCommentTexts(prev => ({ ...prev, [q.id]: e.target.value }))}
                          onKeyDown={(e) => { if (e.key === "Enter") submitComment(q.id); }}
                          placeholder="Type comment or mention team member (@Sarah)..."
                          className="flex-1 px-3 py-1.5 border border-slate-200 rounded-lg text-[0.76rem] outline-none focus:border-[#0D7377] text-slate-700 bg-white"
                        />
                        <button
                          onClick={() => submitComment(q.id)}
                          className="px-3 bg-slate-100 hover:bg-slate-200 text-slate-600 border border-slate-200 text-[0.74rem] font-bold rounded-lg transition-colors cursor-pointer"
                        >
                          Send
                        </button>
                      </div>
                    )}
                  </div>

                </div>
              );
            })
          )}
        </div>
      </section>

      {/* ─── Sidebar Panel Overlay: Source Details Drawer ────────────────────────── */}
      {activeSourceText && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-xs">
          <div className="w-[500px] h-full bg-white shadow-2xl flex flex-col p-6 overflow-y-auto animate-[slideIn_0.25s_ease-out]">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4 mb-4">
              <h3 className="font-bold text-[0.95rem] text-slate-800 flex items-center gap-2">
                <svg className="w-5 h-5 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                Grounding Document Source
              </h3>
              <button
                onClick={() => { setActiveSourceText(null); setActiveSourceTitle(null); }}
                className="text-slate-400 hover:text-slate-600 transition-colors p-1"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <h4 className="font-bold text-[0.88rem] text-slate-700 mb-2">
              {activeSourceTitle}
            </h4>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-[0.82rem] text-slate-600 leading-relaxed font-normal whitespace-pre-wrap">
              {activeSourceText}
            </div>
            
            <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col gap-2">
              <span className="text-[0.7rem] uppercase font-bold text-slate-400 tracking-wider">Audit Metadata</span>
              <div className="grid grid-cols-2 gap-3 text-[0.72rem] bg-slate-50/50 p-3 rounded-lg border border-slate-100">
                <div>
                  <span className="text-slate-400 block">Status:</span>
                  <span className="font-semibold text-emerald-600">✓ Verified Source</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Security Isolation:</span>
                  <span className="font-semibold text-slate-600">Private Tenant Index</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ─── Overlay Loader: Exporting Spinner ───────────────────────────────────── */}
      {isExporting && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center">
          <div className="bg-white rounded-2xl p-8 max-w-sm w-full text-center shadow-2xl flex flex-col items-center">
            <div className="w-12 h-12 border-4 border-teal-500/20 border-t-[#0D7377] rounded-full animate-spin mb-4" />
            <h3 className="font-bold text-slate-800 text-[0.95rem]">
              Exporting to {exportType}...
            </h3>
            <p className="text-[0.78rem] text-slate-400 mt-1.5 leading-normal">
              Compiling approved answers, parsing styling layout structures, and assembling download files.
            </p>
          </div>
        </div>
      )}

    </div>
  );
}
