"use client";

import { useState } from "react";
import { useDemo, KBArticle } from "@/context/DemoContext";

export function KnowledgeHubBoard() {
  const {
    kbArticles,
    uploadKbDocument,
    uploadKbFile,
    isFullWorkflow,
    currentUser
  } = useDemo();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedArticleId, setSelectedArticleId] = useState<string>(kbArticles[0]?.id || "");
  const [mobileSubView, setMobileSubView] = useState<"list" | "details">("list");
  
  // Doc adder inputs (manual)
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");
  const [customCategory, setCustomCategory] = useState("Security");
  const [isAddingDoc, setIsAddingDoc] = useState(false);
  const [showAdderModal, setShowAdderModal] = useState(false);

  // Modal tab ("upload" | "manual")
  const [modalTab, setModalTab] = useState<"upload" | "manual">("upload");
  const [kbFile, setKbFile] = useState<File | null>(null);
  const [isUploadingKbFile, setIsUploadingKbFile] = useState(false);

  const isViewer = currentUser?.role === "Viewer";

  const selectedArticle = kbArticles.find(a => a.id === selectedArticleId) || kbArticles[0];

  const handleAddDocument = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    setIsAddingDoc(true);
    await uploadKbDocument(newTitle.trim(), newContent.trim(), customCategory);
    setIsAddingDoc(false);
    setShowAdderModal(false);
    setNewTitle("");
    setNewContent("");
    
    // Select the new article and show details
    if (kbArticles.length > 0) {
      setSelectedArticleId(kbArticles[0].id);
      setMobileSubView("details");
    }
  };

  const handleKbFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setKbFile(e.target.files[0]);
    }
  };

  const handleKbFileUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!kbFile) return;

    setIsUploadingKbFile(true);
    await uploadKbFile(kbFile);
    setIsUploadingKbFile(false);
    setKbFile(null);
    setShowAdderModal(false);

    // Select the new article and show details
    if (kbArticles.length > 0) {
      setSelectedArticleId(kbArticles[0].id);
      setMobileSubView("details");
    }
  };

  // Filter articles based on search
  const filteredArticles = kbArticles.filter((art) => {
    return art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
           art.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
           art.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
  });

  // Calculate search summary answer if search query is active
  let searchAnswer: string | null = null;
  let searchSources: string[] = [];

  if (searchQuery.trim().length > 2) {
    const matched = kbArticles.find((art) => {
      const q = searchQuery.toLowerCase();
      return art.title.toLowerCase().includes(q) || 
             art.content.toLowerCase().includes(q) || 
             art.tags.some(t => q.includes(t.toLowerCase()));
    });

    if (matched) {
      searchAnswer = matched.content;
      searchSources = [matched.title];
    } else {
      searchAnswer = "No verified information was found in the knowledge base.";
    }
  }

  // Categories count helper
  const categoryCounts = kbArticles.reduce((acc, art) => {
    acc[art.category] = (acc[art.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="h-full w-full flex overflow-hidden bg-[#f8fafc]">
      
      {/* ─── Left Panel: Document List & Search ──────────────────────────────── */}
      <section className={`${
        mobileSubView === "list" ? "flex" : "hidden"
      } md:flex w-full md:w-[380px] bg-white border-r border-slate-200/80 flex-col flex-shrink-0 h-full`}>
        
        {/* Search Bar */}
        <div className="p-4 border-b border-slate-100 flex flex-col gap-3">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (e.target.value.trim().length > 2) {
                  setMobileSubView("details");
                }
              }}
              placeholder="Semantic search documents..."
              className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl text-[0.82rem] outline-none focus:border-[#0D7377] transition-all bg-slate-50/50 focus:bg-white"
            />
            <svg className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          {!isViewer ? (
            <button
              onClick={() => setShowAdderModal(true)}
              className="w-full py-2 bg-[#0D7377] hover:bg-[#0a5f62] text-white text-[0.78rem] font-bold rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-sm shadow-teal-500/5"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M12 4v16m8-8H4" />
              </svg>
              Add New Document
            </button>
          ) : (
            <div className="w-full text-center py-2 border border-slate-100 bg-slate-50 text-[0.72rem] font-bold text-slate-400 rounded-lg">
              👁️ Viewer Mode: Vault is locked
            </div>
          )}
        </div>

        {/* Categories Ticker */}
        <div className="px-4 py-2 border-b border-slate-100/60 bg-slate-50/20 flex gap-2 overflow-x-auto text-[0.68rem] text-slate-400 font-bold uppercase tracking-wider scrollbar-none whitespace-nowrap">
          <span className="text-slate-400 flex-shrink-0">Categories:</span>
          {Object.entries(categoryCounts).map(([cat, count]) => (
            <span key={cat} className="text-slate-600 bg-slate-100 rounded px-1.5 py-0.5 flex-shrink-0">
              {cat} ({count})
            </span>
          ))}
        </div>

        {/* Document Vault Grid */}
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-2">
          <h3 className="text-[0.7rem] font-extrabold uppercase tracking-widest text-slate-400 mb-1 px-1">
            Knowledge Vault Documents ({filteredArticles.length})
          </h3>

          {filteredArticles.map((art) => {
            const isSelected = art.id === (selectedArticle?.id || "");
            
            return (
              <div
                key={art.id}
                onClick={() => {
                  setSelectedArticleId(art.id);
                  setMobileSubView("details");
                }}
                className={`border rounded-xl p-3.5 cursor-pointer text-left transition-all ${
                  isSelected
                    ? "bg-white border-teal-500/80 shadow-[0_4px_12px_rgba(13,115,119,0.06)]"
                    : "bg-white border-slate-200 hover:border-slate-300"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <h4 className="text-[0.82rem] font-bold text-slate-700 leading-tight truncate flex-1">
                    {art.title}
                  </h4>
                  <span className="text-[0.62rem] bg-slate-100 text-slate-500 font-bold px-1.5 py-0.5 rounded uppercase tracking-wider flex-shrink-0">
                    {art.category}
                  </span>
                </div>
                
                <p className="text-[0.72rem] text-slate-400 leading-snug line-clamp-2 mb-2 font-normal">
                  {art.content}
                </p>

                <div className="flex flex-wrap gap-1">
                  {art.tags.map(t => (
                    <span key={t} className="text-[0.62rem] text-[#0D7377] bg-teal-50 border border-teal-100/60 rounded px-1.5 py-0.2">
                      #{t}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ─── Right Panel: Semantic Search Chunks & Embeddings Visualizer ───────── */}
      <section className={`${
        mobileSubView === "details" ? "flex" : "hidden"
      } md:flex flex-1 flex-col h-full overflow-hidden bg-[#f8fafc]`}>
        
        {/* Semantic Search Result */}
        {searchQuery.trim().length > 2 && (
          <div className="p-4 md:p-6 border-b border-slate-200 bg-white flex-shrink-0">
            <div className="flex items-center gap-2 mb-2">
              <button
                onClick={() => setMobileSubView("list")}
                className="md:hidden p-1.5 hover:bg-slate-100 rounded-lg text-slate-500 cursor-pointer flex-shrink-0"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
              </button>
              <h3 className="text-[0.72rem] font-extrabold uppercase tracking-widest text-[#0D7377] flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#14FFEC] animate-ping" />
                AI Semantic Answer Generation
              </h3>
            </div>
            
            <div className="bg-teal-500/5 border border-teal-500/20 rounded-2xl p-4 shadow-sm">
              <p className="text-[0.82rem] text-slate-700 leading-relaxed font-normal">
                {searchAnswer}
              </p>
              
              {searchSources.length > 0 && (
                <div className="mt-3 pt-3 border-t border-slate-200/50 flex items-center gap-1 text-[0.72rem] text-slate-400">
                  <span>Cited Grounding Source:</span>
                  <span className="font-bold text-teal-600">📖 {searchSources[0]}</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Selected Article Detailed Embeddings View */}
        {selectedArticle ? (
          <div className="flex-1 overflow-y-auto p-4 md:p-6 flex flex-col gap-6">
            
            <div className="bg-white border border-slate-200/80 rounded-2xl p-4 md:p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <button
                  onClick={() => setMobileSubView("list")}
                  className="md:hidden p-1.5 hover:bg-slate-100 rounded-lg text-slate-500 cursor-pointer flex-shrink-0"
                  aria-label="Back to document vault"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                </button>

                <span className="text-[0.68rem] bg-[#0D7377]/10 text-[#0D7377] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  {selectedArticle.category}
                </span>
                <span className="text-[0.7rem] text-slate-400">
                  ID: <span className="font-mono">{selectedArticle.id}</span>
                </span>
              </div>
              <h2 className="text-[0.98rem] font-bold text-slate-800 mb-3">{selectedArticle.title}</h2>
              <p className="text-[0.82rem] text-slate-600 leading-relaxed font-normal whitespace-pre-wrap">
                {selectedArticle.content}
              </p>
            </div>

            {/* Chunk & Vector Embedding visualizer */}
            <div className="space-y-4">
              <div>
                <h3 className="font-extrabold text-[0.7rem] uppercase tracking-widest text-slate-400 mb-1 px-1">
                  Vector Chunks & Embeddings (RAG Pipeline Visualizer)
                </h3>
                <p className="text-[0.72rem] text-slate-500 px-1 leading-normal">
                  Below are the isolated index segments (chunks) converted into float array embeddings.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {selectedArticle.chunks.map((chk, idx) => {
                  const vector = [
                    (Math.sin(idx + 1) * 0.45).toFixed(3),
                    (Math.cos(idx + 2) * 0.82).toFixed(3),
                    (Math.sin(idx + 3) * -0.55).toFixed(3),
                    (Math.cos(idx + 4) * 0.12).toFixed(3),
                    (Math.sin(idx + 5) * 0.98).toFixed(3)
                  ];

                  return (
                    <div key={idx} className="bg-white border border-slate-200/80 rounded-xl p-4 shadow-sm flex flex-col justify-between gap-3">
                      <div>
                        <div className="flex items-center justify-between text-[0.68rem] font-bold text-slate-400 mb-2">
                          <span>CHUNK {idx + 1}</span>
                          <span className="text-[#0D7377] bg-teal-50 px-1.5 py-0.5 rounded">Tag: Auto</span>
                        </div>
                        <p className="text-[0.76rem] text-slate-600 leading-relaxed font-normal">
                          &ldquo;{chk}&rdquo;
                        </p>
                      </div>

                      {/* Vector Representation Visual bar */}
                      <div className="pt-3 border-t border-slate-100 flex flex-col gap-1.5">
                        <span className="text-[0.62rem] font-bold uppercase tracking-wider text-slate-400">Embedding Vector Coordinates</span>
                        <div className="flex items-center gap-1.5 overflow-hidden">
                          {vector.map((val, i) => {
                            const isPositive = parseFloat(val) >= 0;
                            const flexGrow = Math.round(Math.abs(parseFloat(val)) * 100);
                            return (
                              <div
                                key={i}
                                className="h-4.5 rounded text-[0.56rem] font-mono font-bold text-white flex items-center justify-center transition-all truncate"
                                style={{
                                  backgroundColor: isPositive ? "#0D7377" : "#6b7280",
                                  flexGrow: flexGrow + 10
                                }}
                                title={`Vector Coord ${i + 1}: ${val}`}
                              >
                                {val}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center text-center p-12">
            <p className="text-slate-400 text-[0.82rem]">No articles loaded in this session.</p>
          </div>
        )}
      </section>

      {/* ─── Modal: Add/Upload Document Form Overlay ─────────────────────────────── */}
      {showAdderModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center">
          <div className="bg-white rounded-2xl p-6 shadow-2xl max-w-lg w-full flex flex-col animate-[slideIn_0.25s_ease-out] border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-4">
              <h3 className="font-bold text-[0.92rem] text-slate-800 flex items-center gap-2">
                📄 Add Knowledge Document
              </h3>
              <button
                onClick={() => setShowAdderModal(false)}
                className="text-slate-400 hover:text-slate-600 transition-colors p-1"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Modal Tabs */}
            <div className="flex border-b border-slate-200 mb-5 flex-shrink-0">
              <button
                type="button"
                onClick={() => setModalTab("upload")}
                className={`flex-1 pb-2.5 text-[0.82rem] font-bold text-center border-b-2 transition-all cursor-pointer ${
                  modalTab === "upload"
                    ? "border-[#0D7377] text-[#0D7377]"
                    : "border-transparent text-slate-400 hover:text-slate-600"
                }`}
              >
                📁 Upload Document File
              </button>
              <button
                type="button"
                onClick={() => setModalTab("manual")}
                className={`flex-1 pb-2.5 text-[0.82rem] font-bold text-center border-b-2 transition-all cursor-pointer ${
                  modalTab === "manual"
                    ? "border-[#0D7377] text-[#0D7377]"
                    : "border-transparent text-slate-400 hover:text-slate-600"
                }`}
              >
                ✏️ Paste Manual Text
              </button>
            </div>

            {modalTab === "upload" ? (
              /* TAB 1: FILE UPLOAD FORM */
              <form onSubmit={handleKbFileUploadSubmit} className="space-y-5">
                <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:border-[#0D7377] transition-all relative">
                  <input
                    type="file"
                    required
                    id="kb-file-input"
                    className="absolute inset-0 opacity-0 cursor-pointer"
                    accept=".pdf,.docx,.xlsx,.xls,.txt,.md,.json,.csv"
                    onChange={handleKbFileChange}
                    disabled={isUploadingKbFile}
                  />
                  <svg className="w-10 h-10 text-slate-400 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <p className="text-[0.82rem] font-bold text-slate-700">
                    {kbFile ? kbFile.name : "Select or drag file here"}
                  </p>
                  <p className="text-[0.68rem] text-slate-400 mt-1">
                    Supports PDF, DOCX, XLSX, TXT up to 50MB
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => setShowAdderModal(false)}
                    className="px-4.5 py-2.5 border border-slate-200 hover:bg-slate-50 text-slate-600 text-[0.82rem] font-bold rounded-xl transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isUploadingKbFile || !kbFile}
                    className="px-5 py-2.5 bg-[#0D7377] hover:bg-[#0a5f62] text-white text-[0.82rem] font-bold rounded-xl transition-all shadow-sm shadow-teal-500/10 flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    {isUploadingKbFile && (
                      <div className="w-3.5 h-3.5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                    )}
                    {isUploadingKbFile ? "Parsing Content..." : "Extract & Index File"}
                  </button>
                </div>
              </form>
            ) : (
              /* TAB 2: MANUAL TEXT FORM */
              <form onSubmit={handleAddDocument} className="space-y-4">
                <div>
                  <label className="text-[0.72rem] font-bold text-slate-500 uppercase tracking-wide block mb-1">
                    Document Title
                  </label>
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g., SOC 2 Security Control Policy"
                    className="w-full px-4.5 py-2.5 border border-slate-200 rounded-xl text-[0.82rem] outline-none focus:border-[#0D7377] transition-all bg-slate-50/50 focus:bg-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[0.72rem] font-bold text-slate-500 uppercase tracking-wide block mb-1">
                      Category
                    </label>
                    <select
                      value={customCategory}
                      onChange={(e) => setCustomCategory(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-[0.82rem] outline-none focus:border-[#0D7377]"
                    >
                      <option value="Security">Security</option>
                      <option value="Compliance">Compliance</option>
                      <option value="Architecture">Architecture</option>
                      <option value="Legal">Legal</option>
                      <option value="Product">Product</option>
                      <option value="Pricing">Pricing</option>
                      <option value="Sales">Sales</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-[0.72rem] font-bold text-slate-500 uppercase tracking-wide block mb-1">
                    Document Text Body Content
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={newContent}
                    onChange={(e) => setNewContent(e.target.value)}
                    placeholder="Copy and paste your policy guidelines or answers here. The pipeline will automatically split sentences into vector chunks..."
                    className="w-full p-4 border border-slate-200 rounded-xl text-[0.82rem] leading-relaxed outline-none focus:border-[#0D7377] transition-all bg-slate-50/50 focus:bg-white resize-none"
                  />
                </div>

                <div className="pt-2 border-t border-slate-100 flex justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => setShowAdderModal(false)}
                    className="px-4.5 py-2.5 border border-slate-200 hover:bg-slate-50 text-slate-600 text-[0.82rem] font-bold rounded-xl transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isAddingDoc}
                    className="px-5 py-2.5 bg-[#0D7377] hover:bg-[#0a5f62] text-white text-[0.82rem] font-bold rounded-xl transition-all shadow-sm shadow-teal-500/10 flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    {isAddingDoc && (
                      <div className="w-3.5 h-3.5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                    )}
                    {isAddingDoc ? "Embedding..." : "Chunk & Embed"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
