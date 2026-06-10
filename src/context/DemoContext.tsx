"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

// ─── Interfaces ──────────────────────────────────────────────────────────────

export type UserRole = "Super Admin" | "Organization Admin" | "Contributor" | "Viewer";

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  orgName: string;
}

export interface RFPQuestion {
  id: string;
  category: "Technical" | "Security" | "Legal" | "Pricing" | "Compliance";
  question: string;
  answer: string;
  confidence: number;
  source: string;
  status: "Draft" | "Approved";
  history: string[];
  assignedTo?: string; // Team member assignee name
  comments?: {
    id: string;
    sender: string;
    text: string;
    timestamp: string;
  }[];
}

export interface RFP {
  id: string;
  title: string;
  client: string;
  questionsCount: number;
  completedCount: number;
  questions: RFPQuestion[];
}

export interface KBArticle {
  id: string;
  title: string;
  category: "Security" | "Compliance" | "Architecture" | "Legal" | "Sales" | "Product" | "Pricing";
  content: string;
  tags: string[];
  chunks: string[];
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: string;
  intent?: "Buying" | "Technical" | "Support";
  sources?: string[];
  suggestedActions?: string[];
}

export interface SandboxSession {
  userId: string;
  orgName: string;
  role: string;
}

interface DemoContextType {
  isAppActive: boolean;
  setAppActive: (active: boolean) => void;
  isFullWorkflow: boolean;
  session: SandboxSession;
  activeTab: "rfx" | "genie" | "kb" | "dashboard" | "studio";
  setActiveTab: (tab: "rfx" | "genie" | "kb" | "dashboard" | "studio") => void;
  rfps: RFP[];
  setRfps: React.Dispatch<React.SetStateAction<RFP[]>>;
  kbArticles: KBArticle[];
  setKbArticles: React.Dispatch<React.SetStateAction<KBArticle[]>>;
  faqs: FAQ[];
  genieChatHistory: ChatMessage[];
  setGenieChatHistory: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
  toast: { message: string; show: boolean; type: "success" | "info" | "warning" };
  showToastMessage: (message: string, type?: "success" | "info" | "warning") => void;
  hideToast: () => void;
  activateFullWorkflow: () => void;
  resetSandbox: () => void;
  uploadRfpFile: (file: File) => Promise<RFP | null>;
  uploadKbDocument: (title: string, content: string, category?: string) => Promise<void>;
  uploadKbFile: (file: File) => Promise<void>;
  askGenieAI: (text: string) => void;
  updateQuestionAnswer: (rfpId: string, qId: string, text: string) => void;
  approveQuestion: (rfpId: string, qId: string) => void;
  deleteRfp: (rfpId: string) => void;
  
  // Auth system
  currentUser: User | null;
  login: (email: string, password: string, role?: UserRole) => Promise<boolean>;
  signup: (email: string, name: string, orgName: string, role: UserRole) => Promise<boolean>;
  logout: () => void;
  resetPassword: (email: string) => Promise<boolean>;
  
  // Collaboration
  assignQuestion: (rfpId: string, qId: string, assignee: string) => void;
  addQuestionComment: (rfpId: string, qId: string, text: string) => void;
  teamMembers: string[];
}

const DemoContext = createContext<DemoContextType | undefined>(undefined);

// ─── Preloaded Datasets ──────────────────────────────────────────────────────

const DEMO_SESSION_GUEST: SandboxSession = {
  userId: "TF-GUEST-01",
  orgName: "Guest Workspace",
  role: "Viewer",
};

const DEMO_SESSION_ENTERPRISE: SandboxSession = {
  userId: "TF-USR-8942",
  orgName: "DemoCorp AI",
  role: "Admin",
};

const DEMO_KB_ARTICLES: KBArticle[] = [
  {
    id: "kb-1",
    title: "TenderFlow Security Policy Overview",
    category: "Security",
    content: "TenderFlow maintains a robust Security Policy based on industry best practices. We protect information through physical safeguards, network security measures, and access controls. All data is processed using modern encryption standards. Multi-Factor Authentication (MFA) is supported across all roles using SMS, TOTP, and FIDO2 hardware keys.",
    tags: ["MFA", "Security", "Access Control"],
    chunks: [
      "TenderFlow maintains a robust Security Policy based on industry best practices.",
      "Access controls: Multi-Factor Authentication (MFA) is supported using SMS, TOTP, and FIDO2.",
      "All data is processed using modern encryption standards."
    ]
  },
  {
    id: "kb-2",
    title: "Data Hosting & Privacy Policy",
    category: "Compliance",
    content: "We host customer data on Google Cloud Platform (GCP). Data is stored in highly secure US-based multi-region data centers. All files and database structures are encrypted at rest using AES-256 and in transit using TLS 1.3. Tenant data isolation is strictly enforced using logical multi-tenancy constraints.",
    tags: ["Encryption", "Hosting", "GCP", "Privacy"],
    chunks: [
      "We host customer data on Google Cloud Platform (GCP) US-based multi-region data centers.",
      "All files are encrypted at rest using AES-256 and in transit using TLS 1.3.",
      "Tenant data isolation is strictly enforced using logical multi-tenancy constraints."
    ]
  },
  {
    id: "kb-3",
    title: "SLA and Customer Support Guidelines",
    category: "Product",
    content: "TenderFlow guarantees a 99.9% uptime SLA for all paying subscribers. Standard support response times are within 24 hours. Enterprise subscriptions unlock dedicated technical account managers with response times under 1 hour for critical incidents (Severity 1). Support channels include email, slack, and phone.",
    tags: ["SLA", "Support", "Enterprise"],
    chunks: [
      "TenderFlow guarantees a 99.9% uptime SLA for all paying subscribers.",
      "Enterprise support includes response times under 1 hour for Severity 1 incidents.",
      "Support channels include email, slack, and phone."
    ]
  }
];

const ENTERPRISE_KB_ARTICLES: KBArticle[] = [
  ...DEMO_KB_ARTICLES,
  {
    id: "kb-4",
    title: "SOC 2 Type II Compliance Report Summary",
    category: "Compliance",
    content: "TenderFlow is SOC 2 Type II compliant. The assessment covers the Security, Confidentiality, and Availability Trust Services Criteria. Our audit report, issued by independent auditors annually, confirms that our security controls are designed and operating effectively. No material exceptions were noted in our latest audit report.",
    tags: ["SOC 2", "Compliance", "Auditing"],
    chunks: ["TenderFlow is SOC 2 Type II compliant covering Security, Confidentiality, and Availability.", "Annual audit report confirms security controls operate effectively with zero exceptions."]
  },
  {
    id: "kb-5",
    title: "ISO/IEC 27001 Certification Overview",
    category: "Compliance",
    content: "Our Information Security Management System (ISMS) aligns with the ISO/IEC 27001 standard. Controls defined in Annex A, including cryptography, physical security, access control, and asset management, are implemented. Certification audits are performed by accredited registrars annually, and compliance documentation is available upon NDA request.",
    tags: ["ISO 27001", "Compliance", "ISMS"],
    chunks: ["Our ISMS aligns with the ISO/IEC 27001 standard.", "Annex A controls are audited annually by accredited registrars."]
  },
  {
    id: "kb-6",
    title: "GDPR & Data Privacy Compliance Policy",
    category: "Legal",
    content: "TenderFlow is fully GDPR compliant. For EU customers, data is hosted in EU-based GCP data centers (Frankfurt/Belgium) by default, ensuring compliance with data residency laws. We support Standard Contractual Clauses (SCCs), maintain a complete Data Processing Addendum (DPA), and conduct regular Data Protection Impact Assessments (DPIAs).",
    tags: ["GDPR", "Privacy", "EU", "Legal"],
    chunks: ["TenderFlow is fully GDPR compliant.", "EU customer data is hosted in Frankfurt/Belgium by default.", "We support Standard Contractual Clauses (SCCs) and DPAs."]
  },
  {
    id: "kb-7",
    title: "Enterprise Single Sign-On (SSO) Integration",
    category: "Architecture",
    content: "TenderFlow supports SAML 2.0 and OIDC protocols for enterprise Single Sign-On (SSO). Security admins can integrate the platform with identity providers like Okta, Microsoft Azure Active Directory (Entra ID), Ping Identity, and OneLogin. Automated user provisioning and deprovisioning is supported via SCIM 2.0 APIs.",
    tags: ["SSO", "SAML", "Okta", "SCIM", "Azure AD"],
    chunks: ["TenderFlow supports SAML 2.0 and OIDC for Single Sign-On (SSO).", "Integrates with Okta, Microsoft Entra ID, Ping, and OneLogin.", "Supports user provisioning via SCIM 2.0."]
  },
  {
    id: "kb-8",
    title: "API Performance & Rate Limiting Specifications",
    category: "Architecture",
    content: "TenderFlow provides REST APIs with OAuth2 token authentication. API requests are rate-limited to 1,000 requests per minute per organization to prevent abuse and ensure stability. The average API response latency is less than 150ms. Webhooks are available for event-driven updates on RFP extraction completion and review approvals.",
    tags: ["API", "Rate Limits", "Latency", "Developer"],
    chunks: ["TenderFlow REST APIs use OAuth2. Rate-limited to 1,000 requests/minute per tenant.", "Average API response latency is under 150ms.", "Webhooks support notifications on RFP completion."]
  },
  {
    id: "kb-9",
    title: "Disaster Recovery & Business Continuity Plan",
    category: "Security",
    content: "Our business continuity plan ensures operations resume quickly after disruption. Databases are backed up hourly with write-ahead logs synced to separate multi-region GCP buckets. Our Recovery Point Objective (RPO) is 1 hour for databases, and our Recovery Time Objective (RTO) is 4 hours, supported by active-passive region failovers.",
    tags: ["Backup", "Disaster Recovery", "RPO", "RTO"],
    chunks: ["Databases backed up hourly to multi-region GCP buckets.", "RPO is 1 hour, RTO is 4 hours, backed by active-passive region failovers."]
  },
  {
    id: "kb-10",
    title: "Human-in-the-Loop AI Governance Model",
    category: "Product",
    content: "TenderFlow operates on a Human-in-the-Loop (HITL) AI model. AI drafts responses to RFPs and security questionnaires based on the Knowledge Hub, but it never submits them directly. Responses must be reviewed, edited, and approved by an authorized company user (Admin/Editor) prior to final document generation and export.",
    tags: ["AI Governance", "HITL", "Compliance"],
    chunks: ["TenderFlow operates on a Human-in-the-Loop (HITL) AI model.", "AI drafts answers, but authorized humans must review and approve them before export."]
  },
  {
    id: "kb-11",
    title: "Data Retention & Disposal Schedule",
    category: "Legal",
    content: "We retain customer data for the duration of the subscription agreement. Upon account termination, customer databases are marked for deletion and permanently purged using secure cryptographic erasure after 30 days. Log data is retained for 365 days for auditing and compliance, then automatically deleted.",
    tags: ["Data Retention", "Data Deletion", "Legal"],
    chunks: ["Data retained for contract duration. Purged via cryptographic erasure 30 days post-termination.", "Audit logs retained for 365 days."]
  },
  {
    id: "kb-12",
    title: "Incident Response and Breach Notification Policy",
    category: "Security",
    content: "TenderFlow maintains a 24/7 Security Operations Center (SOC) team. We categorize security incidents from Low to Critical. In the event of a confirmed data breach involving customer PII, we commit to notifying affected customers and regulatory authorities within 72 hours of verification, in compliance with GDPR Art 33.",
    tags: ["Incident Response", "Data Breach", "Legal"],
    chunks: ["24/7 SOC team manages security incidents.", "Confirmed PII breaches trigger notification within 72 hours of verification."]
  },
  {
    id: "kb-13",
    title: "Vulnerability Management & Pentesting Policies",
    category: "Security",
    content: "We perform weekly automated dependency vulnerability scans and static code analysis (SAST). Annual external penetration tests are conducted by certified third-party security firms. Vulnerabilities are patched according to severity: Critical (7 days), High (30 days), and Medium (90 days). Reports are shared under NDA.",
    tags: ["Pentest", "Vulnerability", "Security Patches"],
    chunks: ["Annual external penetration tests conducted by third-party firms.", "Critical bugs patched in 7 days, High in 30 days."]
  },
  {
    id: "kb-14",
    title: "Third-Party Subprocessor Disclosure",
    category: "Legal",
    content: "TenderFlow utilizes subprocessors to deliver the platform services. Primary subprocessors include Google Cloud Platform (GCP) for cloud hosting, OpenAI API for LLM reasoning (under zero data retention terms where data is not stored or used for training), Stripe for payment processing, and SendGrid for transactional emails.",
    tags: ["Subprocessors", "OpenAI", "GCP", "Legal"],
    chunks: ["Subprocessors include GCP (hosting), OpenAI (LLM reasoning), Stripe (billing), SendGrid (email).", "OpenAI operates under zero-data-retention, meaning data isn't saved or trained on."]
  },
  {
    id: "kb-15",
    title: "Product Pricing and Subscription Licenses",
    category: "Sales",
    content: "TenderFlow has three primary billing tiers: Growth, Professional, and Enterprise. Growth starts at $39/user/month (up to 5 users, standard AI features). Professional is $59/user/month (includes advanced collaboration and CRM integrations). Enterprise starts at $79/user/month (custom seat minimum, dedicated support, custom SLAs, and SAML SSO).",
    tags: ["Pricing", "Licensing", "Enterprise Pricing"],
    chunks: ["Billing tiers: Growth ($39/user/mo), Professional ($59/user/mo), Enterprise ($79/user/mo).", "Enterprise includes SAML SSO, custom SLAs, and custom user seat minimums."]
  },
  {
    id: "kb-16",
    title: "AI Answer Generation & Retrieval-Augmented Generation",
    category: "Product",
    content: "Genie AI retrieves verified information using Retrieval-Augmented Generation (RAG). When an RFP file is uploaded, the document structure is parsed and matching embeddings are fetched from the Knowledge Hub. The LLM combines this context to write a highly accurate answer, flagging a confidence score (0-100) based on source semantic similarity.",
    tags: ["RAG", "Embeddings", "Confidence Score", "AI"],
    chunks: ["Genie AI uses Retrieval-Augmented Generation (RAG) to draft answers.", "Confidence scores are computed based on the semantic similarity of retrieved KB sources."]
  },
  {
    id: "kb-17",
    title: "Continuous Security Auditing & Logs",
    category: "Security",
    content: "All actions on the TenderFlow platform are logged for audit compliance. Logs include user login history, API key creation, document uploads, modifications to RFP answers, and document exports. Audit logs are write-protected and stored in isolated storage to prevent tampering. Admins can export these logs in CSV format.",
    tags: ["Audit Logs", "Compliance", "Security Logs"],
    chunks: ["All platform actions are logged, including logins, uploads, and edits.", "Logs are write-protected, isolated, and exportable by admins."]
  },
  {
    id: "kb-18",
    title: "Document Export Formats & Templates",
    category: "Product",
    content: "Approved RFPs and questionnaires can be exported to multiple formats. We support Word (.docx) formats, matching the original uploaded document's typography and table structures. Excel (.xlsx) files are exported with matching cells. We also support standard PDF outputs for direct submission to compliance auditors.",
    tags: ["Export", "Word", "Excel", "PDF"],
    chunks: ["Export supported in Word (.docx), Excel (.xlsx), and PDF.", "Maintains original document structure, tables, and typography upon export."]
  },
  {
    id: "kb-19",
    title: "Physical Security of Data Centers",
    category: "Security",
    content: "TenderFlow inherits physical security controls from Google Cloud Platform. GCP data centers feature 24/7 security staff, biometric scanners, security cameras, and physical intrusion detection. Access is restricted on a strict least-privilege basis. Redundant power feeds, backup generators, and climate controls ensure high physical availability.",
    tags: ["Data Centers", "Physical Security", "GCP"],
    chunks: ["Physical security is inherited from GCP data centers.", "Includes 24/7 guard teams, biometric access, and multi-layered intrusion detection."]
  },
  {
    id: "kb-20",
    title: "Product Roadmap & Future Capabilities",
    category: "Product",
    content: "TenderFlow's upcoming product roadmap includes multi-language translation support (Q3 2026), native CRM integrations for Salesforce and HubSpot (Q4 2026), and advanced vector search visualizers (Q1 2027). All roadmap features are subject to security reviews and will release under standard tenant access terms.",
    tags: ["Roadmap", "Integrations", "Product Release"],
    chunks: ["Roadmap includes: Multi-language (Q3 2026), Salesforce/HubSpot CRM (Q4 2026), and search visualization (Q1 2027)."]
  }
];

const DEMO_FAQS: FAQ[] = [
  { id: "faq-1", question: "What is TenderFlow?", answer: "TenderFlow is an AI-powered SaaS platform designed to automate RFP, RFI, DDQ, and security questionnaire response workflows for sales, RevOps, and compliance teams.", category: "General" },
  { id: "faq-2", question: "Does TenderFlow have a free trial?", answer: "Yes! We offer a 14-day free trial. You can request access by clicking 'Book a Demo' to launch the sandbox simulation environment.", category: "Sales" },
  { id: "faq-3", question: "How does the AI work?", answer: "We use Retrieval-Augmented Generation (RAG). The system chunks your internal documents, converts them to embeddings, and queries them semantically to draft accurate proposals.", category: "Product" }
];

const ENTERPRISE_FAQS: FAQ[] = [
  ...DEMO_FAQS,
  { id: "faq-4", question: "Do you support SAML SSO?", answer: "Yes, TenderFlow supports SAML 2.0 and OIDC integrations for Okta, Azure Active Directory, and Ping Identity in our Enterprise tier.", category: "Security" },
  { id: "faq-5", question: "Where is customer data stored?", answer: "Data is hosted in Google Cloud Platform (GCP) data centers. You can select either US-central or EU-central locations during project initialization.", category: "Architecture" },
  { id: "faq-6", question: "Do you train models on our uploaded files?", answer: "No, TenderFlow does not train public AI models on customer data. We use secure endpoints with zero-data-retention policies for all AI tasks.", category: "Security" },
  { id: "faq-7", question: "What document export formats do you support?", answer: "You can export completed RFPs to Microsoft Word (.docx), Excel (.xlsx), and Adobe PDF formats, preserving original tables and styling.", category: "Product" },
  { id: "faq-8", question: "What is your uptime guarantee?", answer: "We commit to a 99.9% uptime SLA, backed by service credits, for our enterprise tier subscriptions.", category: "General" },
  { id: "faq-9", question: "Can we assign questions to specific owners?", answer: "Yes. In the RFP board, questions can be assigned to different roles (e.g. Legal, Security) with automatic notifications and deadline reminders.", category: "Product" },
  { id: "faq-10", question: "Is there API access available?", answer: "Yes, our developer portal provides REST APIs with OAuth2 authentication. Rate limits are set to 1,000 requests per minute.", category: "Architecture" }
];

const MOCK_DEMO_RFP: RFP = {
  id: "rfp-demo-1",
  title: "Cloud Service Provider Security DDQ",
  client: "Standard Corp",
  questionsCount: 2,
  completedCount: 0,
  questions: [
    {
      id: "q-d1-1",
      category: "Security",
      question: "Does the system support Multi-Factor Authentication (MFA)?",
      answer: "Yes, TenderFlow supports Multi-Factor Authentication (MFA) via SMS, Authenticator apps, and FIDO2 keys.",
      confidence: 95,
      source: "KB: TenderFlow Security Policy Overview",
      status: "Draft",
      history: ["v1: Suggested by AI Genie"],
      assignedTo: "David Miller (SecOps)",
      comments: []
    },
    {
      id: "q-d1-2",
      category: "Security",
      question: "Where is customer data stored and how is it secured?",
      answer: "All customer data is encrypted at rest using AES-256 and stored in Google Cloud Platform (GCP) multi-region buckets within the US.",
      confidence: 88,
      source: "KB: Data Hosting & Privacy Policy",
      status: "Draft",
      history: ["v1: Suggested by AI Genie"],
      assignedTo: "Sarah Jenkins (IT)",
      comments: []
    }
  ]
};

const MOCK_ENTERPRISE_RFPS: RFP[] = [
  {
    id: "rfp-ent-1",
    title: "Global Financial GDPR Audit Questionnaire",
    client: "EuroBank Group",
    questionsCount: 4,
    completedCount: 1,
    questions: [
      {
        id: "q-ent1-1",
        category: "Legal",
        question: "Are you GDPR compliant, and where is customer data hosted?",
        answer: "Yes, TenderFlow is fully GDPR compliant. For European customers, data is hosted in EU-based GCP data centers (Frankfurt/Belgium) by default, ensuring data residency compliance.",
        confidence: 94,
        source: "KB: GDPR & Data Privacy Compliance Policy",
        status: "Approved",
        history: ["v1: Suggested by AI Genie", "v2: Approved by Admin"],
        assignedTo: "David Miller (SecOps)",
        comments: []
      },
      {
        id: "q-ent1-2",
        category: "Security",
        question: "Do you support SAML 2.0 Single Sign-On (SSO)?",
        answer: "Yes, TenderFlow supports SAML 2.0 SSO and integrates with Okta, Azure AD, Ping Identity, and OneLogin.",
        confidence: 98,
        source: "KB: Enterprise Single Sign-On (SSO) Integration",
        status: "Draft",
        history: ["v1: Suggested by AI Genie"],
        assignedTo: "David Miller (SecOps)",
        comments: []
      },
      {
        id: "q-ent1-3",
        category: "Technical",
        question: "What are your API rate limits and average response latency?",
        answer: "TenderFlow's REST API is rate-limited to 1,000 requests per minute per organization. The average API response latency is less than 150ms.",
        confidence: 92,
        source: "KB: API Performance & Rate Limiting Specifications",
        status: "Draft",
        history: ["v1: Suggested by AI Genie"],
        assignedTo: "Sarah Jenkins (IT)",
        comments: []
      },
      {
        id: "q-ent1-4",
        category: "Pricing",
        question: "What is the pricing model for the Enterprise tier?",
        answer: "The Enterprise tier starts at $79/user/month (billed annually) with a custom seat minimum, which unlocks dedicated support, SAML SSO, and custom SLA response times.",
        confidence: 97,
        source: "KB: Product Pricing and Subscription Licenses",
        status: "Draft",
        history: ["v1: Suggested by AI Genie"],
        assignedTo: "Alex Rivera (Product)",
        comments: []
      }
    ]
  },
  {
    id: "rfp-ent-2",
    title: "Healthtech Vendor Compliance Review",
    client: "MediCare Solutions",
    questionsCount: 3,
    completedCount: 0,
    questions: [
      {
        id: "q-ent2-1",
        category: "Security",
        question: "What is your data encryption standard for data at rest and in transit?",
        answer: "TenderFlow encrypts data in transit using TLS 1.3 and at rest using AES-256 with key management handled via GCP KMS.",
        confidence: 95,
        source: "KB: Data Hosting & Privacy Policy",
        status: "Draft",
        history: ["v1: Suggested by AI Genie"],
        assignedTo: "Sarah Jenkins (IT)",
        comments: []
      },
      {
        id: "q-ent2-2",
        category: "Security",
        question: "Describe your incident response plan and breach notification timelines.",
        answer: "TenderFlow maintains a 24/7 security incident response team. In case of a verified data breach involving PII, we commit to notifying affected customers within 72 hours of verification.",
        confidence: 91,
        source: "KB: Incident Response and Breach Notification Policy",
        status: "Draft",
        history: ["v1: Suggested by AI Genie"],
        assignedTo: "David Miller (SecOps)",
        comments: []
      },
      {
        id: "q-ent2-3",
        category: "Legal",
        question: "Do you train your AI models using customer-uploaded compliance data?",
        answer: "No, TenderFlow operates under strict zero-data-retention agreements with LLM providers. Customer-uploaded compliance data is never used to train public or shared models.",
        confidence: 89,
        source: "KB: Third-Party Subprocessor Disclosure",
        status: "Draft",
        history: ["v1: Suggested by AI Genie"],
        assignedTo: "David Miller (SecOps)",
        comments: []
      }
    ]
  }
];

// Helper to dynamically load external scripts from CDN
const loadScript = (url: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined") return resolve();
    const existing = document.querySelector(`script[src="${url}"]`);
    if (existing) {
      resolve();
      return;
    }
    const script = document.createElement("script");
    script.src = url;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Failed to load script: ${url}`));
    document.head.appendChild(script);
  });
};

const STOP_WORDS = new Set([
  "what", "does", "the", "a", "is", "of", "and", "in", "to", "for", "on", "with", "do", "you", 
  "your", "system", "our", "we", "us", "are", "about", "how", "can", "an", "describe", "specify",
  "detail", "please", "state", "where", "which"
]);

// Helper to match text to Knowledge Hub (RAG query resolver)
const findBestAnswer = (question: string, kbArticles: KBArticle[]) => {
  const tokens = question.toLowerCase()
    .replace(/[^\w\s]/g, '')
    .split(/\s+/)
    .filter(t => t.length > 2 && !STOP_WORDS.has(t));
    
  if (tokens.length === 0) return null;
  
  let bestArticle: KBArticle | null = null;
  let bestScore = 0;
  let bestChunk = "";
  
  for (const art of kbArticles) {
    // Search chunks first
    for (const chunk of art.chunks) {
      let matchCount = 0;
      const chunkLower = chunk.toLowerCase();
      for (const token of tokens) {
        if (chunkLower.includes(token)) {
          matchCount++;
        }
      }
      const score = matchCount / tokens.length;
      if (score > bestScore) {
        bestScore = score;
        bestArticle = art;
        bestChunk = chunk;
      }
    }
    // Search article content
    let contentMatchCount = 0;
    const contentLower = art.content.toLowerCase();
    for (const token of tokens) {
      if (contentLower.includes(token)) {
        contentMatchCount++;
      }
    }
    const contentScore = (contentMatchCount / tokens.length) * 0.9;
    if (contentScore > bestScore) {
      bestScore = contentScore;
      bestArticle = art;
      bestChunk = art.content.split(/[.!?]+/).find(s => {
        let sMatch = 0;
        const sLower = s.toLowerCase();
        for (const t of tokens) {
          if (sLower.includes(t)) sMatch++;
        }
        return sMatch > 0;
      })?.trim() || art.content.slice(0, 150);
    }
  }
  
  if (bestScore > 0.15 && bestArticle) {
    return {
      article: bestArticle,
      chunk: bestChunk,
      score: bestScore
    };
  }
  return null;
};

// ─── Provider Implementation ──────────────────────────────────────────────────

export const DemoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAppActive, setAppActive] = useState(false);
  const [isFullWorkflow, setIsFullWorkflow] = useState(false);
  const [session, setSession] = useState<SandboxSession>(DEMO_SESSION_GUEST);
  const [activeTab, setActiveTab] = useState<"rfx" | "genie" | "kb" | "dashboard" | "studio">("rfx");

  const [rfps, setRfps] = useState<RFP[]>([MOCK_DEMO_RFP]);
  const [kbArticles, setKbArticles] = useState<KBArticle[]>(DEMO_KB_ARTICLES);
  const [faqs, setFaqs] = useState<FAQ[]>(DEMO_FAQS);
  const [genieChatHistory, setGenieChatHistory] = useState<ChatMessage[]>([]);
  
  // Auth state
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const [toast, setToast] = useState<{ message: string; show: boolean; type: "success" | "info" | "warning" }>({
    message: "",
    show: false,
    type: "success",
  });

  const teamMembers = [
    "David Miller (SecOps)",
    "Sarah Jenkins (IT)",
    "Alex Rivera (Product)",
    "Marcus Vance (Legal)",
    "Helena Shaw (Compliance)"
  ];

  // Initialize Genie AI welcome message on mount
  useEffect(() => {
    setGenieChatHistory([
      {
        id: "welcome",
        sender: "ai",
        text: "Hello! I am Genie AI, your real-time sales intelligence assistant. Ask me anything about our product features, security, compliance policies, or pricing. How can I help you today?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  }, []);

  // Load state from localStorage on mount
  useEffect(() => {
    try {
      const storedAppActive = localStorage.getItem("tf_app_active");
      const storedFullWorkflow = localStorage.getItem("tf_full_workflow");
      const storedActiveTab = localStorage.getItem("tf_active_tab");
      const storedRfps = localStorage.getItem("tf_rfps");
      const storedKbArticles = localStorage.getItem("tf_kb_articles");
      const storedChat = localStorage.getItem("tf_chat_history");
      const storedUser = localStorage.getItem("tf_current_user");

      if (storedAppActive === "true") setAppActive(true);
      
      if (storedFullWorkflow === "true") {
        setIsFullWorkflow(true);
        setSession(DEMO_SESSION_ENTERPRISE);
        setFaqs(ENTERPRISE_FAQS);
      }
      
      if (storedActiveTab) {
        setActiveTab(storedActiveTab as any);
      }

      if (storedRfps) {
        setRfps(JSON.parse(storedRfps));
      } else if (storedFullWorkflow === "true") {
        setRfps(MOCK_ENTERPRISE_RFPS);
      }

      if (storedKbArticles) {
        setKbArticles(JSON.parse(storedKbArticles));
      } else if (storedFullWorkflow === "true") {
        setKbArticles(ENTERPRISE_KB_ARTICLES);
      }

      if (storedChat) {
        setGenieChatHistory(JSON.parse(storedChat));
      }

      if (storedUser) {
        setCurrentUser(JSON.parse(storedUser));
      } else {
        // Default guest user
        const defaultUser: User = {
          id: "usr-guest",
          email: "guest@tenderflow.ai",
          name: "Guest Account",
          role: "Viewer",
          orgName: "Guest Workspace"
        };
        setCurrentUser(defaultUser);
        localStorage.setItem("tf_current_user", JSON.stringify(defaultUser));
      }
    } catch (e) {
      console.error("Hydration error from localStorage:", e);
    }
  }, []);

  const showToastMessage = (message: string, type: "success" | "info" | "warning" = "success") => {
    setToast({ message, show: true, type });
  };

  const hideToast = () => {
    setToast((prev) => ({ ...prev, show: false }));
  };

  // Auth Methods
  const login = async (email: string, password: string, mockRole?: UserRole): Promise<boolean> => {
    await new Promise((resolve) => setTimeout(resolve, 800)); // Simulate JWT latency
    
    let resolvedRole: UserRole = "Organization Admin";
    let org = "TenderFlow Demo Organization";
    
    if (mockRole) {
      resolvedRole = mockRole;
    } else {
      if (email.startsWith("super")) {
        resolvedRole = "Super Admin";
        org = "TenderFlow Systems";
      } else if (email.startsWith("contrib")) {
        resolvedRole = "Contributor";
      } else if (email.startsWith("viewer")) {
        resolvedRole = "Viewer";
      }
    }

    const matchedName = email.split("@")[0].replace(/\b\w/g, c => c.toUpperCase());
    const loggedUser: User = {
      id: `usr-${Date.now().toString().slice(-4)}`,
      email,
      name: `${matchedName} User`,
      role: resolvedRole,
      orgName: org
    };

    setCurrentUser(loggedUser);
    setSession({
      userId: loggedUser.id,
      orgName: loggedUser.orgName,
      role: loggedUser.role
    });

    localStorage.setItem("tf_current_user", JSON.stringify(loggedUser));
    
    if (resolvedRole === "Super Admin") {
      setIsFullWorkflow(true);
      setKbArticles(ENTERPRISE_KB_ARTICLES);
      setFaqs(ENTERPRISE_FAQS);
      setRfps(MOCK_ENTERPRISE_RFPS);
      localStorage.setItem("tf_full_workflow", "true");
    }

    showToastMessage(`Successfully logged in as ${loggedUser.name} (${loggedUser.role})`, "success");
    return true;
  };

  const signup = async (email: string, name: string, orgName: string, role: UserRole): Promise<boolean> => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    const newUser: User = {
      id: `usr-${Date.now().toString().slice(-4)}`,
      email,
      name,
      role,
      orgName
    };

    setCurrentUser(newUser);
    setSession({
      userId: newUser.id,
      orgName: newUser.orgName,
      role: newUser.role
    });

    localStorage.setItem("tf_current_user", JSON.stringify(newUser));
    showToastMessage("Welcome! Your TenderFlow account has been created successfully.", "success");
    return true;
  };

  const logout = () => {
    const guestUser: User = {
      id: "usr-guest",
      email: "guest@tenderflow.ai",
      name: "Guest Account",
      role: "Viewer",
      orgName: "Guest Workspace"
    };
    setCurrentUser(guestUser);
    setSession(DEMO_SESSION_GUEST);
    localStorage.setItem("tf_current_user", JSON.stringify(guestUser));
    setAppActive(false);
    showToastMessage("Logged out successfully.", "info");
  };

  const resetPassword = async (email: string): Promise<boolean> => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    showToastMessage(`Password reset instruction email sent to ${email}`, "info");
    return true;
  };

  const activateFullWorkflow = () => {
    setIsFullWorkflow(true);
    setSession(DEMO_SESSION_ENTERPRISE);
    setKbArticles(ENTERPRISE_KB_ARTICLES);
    setFaqs(ENTERPRISE_FAQS);
    setRfps(MOCK_ENTERPRISE_RFPS);
    setAppActive(true); 

    const adminUser: User = {
      id: "usr-admin",
      email: "admin@tenderflow.ai",
      name: "TenderFlow Admin",
      role: "Organization Admin",
      orgName: "TenderFlow Demo Organization"
    };
    setCurrentUser(adminUser);

    localStorage.setItem("tf_full_workflow", "true");
    localStorage.setItem("tf_app_active", "true");
    localStorage.setItem("tf_current_user", JSON.stringify(adminUser));
    localStorage.setItem("tf_kb_articles", JSON.stringify(ENTERPRISE_KB_ARTICLES));
    localStorage.setItem("tf_rfps", JSON.stringify(MOCK_ENTERPRISE_RFPS));

    showToastMessage(
      "🎉 Demo Activated! Welcome to TenderFlow Demo Environment. You now have access to a fully functional enterprise simulation powered by AI.",
      "success"
    );
  };

  const resetSandbox = () => {
    setIsFullWorkflow(false);
    setSession(DEMO_SESSION_GUEST);
    setAppActive(false);
    setActiveTab("rfx");
    setRfps([MOCK_DEMO_RFP]);
    setKbArticles(DEMO_KB_ARTICLES);
    setFaqs(DEMO_FAQS);
    
    const guestUser: User = {
      id: "usr-guest",
      email: "guest@tenderflow.ai",
      name: "Guest Account",
      role: "Viewer",
      orgName: "Guest Workspace"
    };
    setCurrentUser(guestUser);

    setGenieChatHistory([
      {
        id: "welcome",
        sender: "ai",
        text: "Hello! I am Genie AI, your real-time sales intelligence assistant. Ask me anything about our product features, security, compliance policies, or pricing. How can I help you today?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);

    localStorage.removeItem("tf_full_workflow");
    localStorage.removeItem("tf_app_active");
    localStorage.removeItem("tf_active_tab");
    localStorage.removeItem("tf_rfps");
    localStorage.removeItem("tf_kb_articles");
    localStorage.removeItem("tf_chat_history");
    localStorage.setItem("tf_current_user", JSON.stringify(guestUser));

    showToastMessage("Sandbox environment has been reset to default Demo Mode.", "info");
  };

  const updateQuestionAnswer = (rfpId: string, qId: string, text: string) => {
    setRfps((prevRfps) => {
      const updated = prevRfps.map((rfp) => {
        if (rfp.id !== rfpId) return rfp;
        const updatedQuestions = rfp.questions.map((q) => {
          if (q.id !== qId) return q;
          const newHistory = [...q.history];
          if (q.answer !== text) {
            newHistory.push(`v${q.history.length + 1}: Modified by ${currentUser?.name || session.role} at ${new Date().toLocaleTimeString()}`);
          }
          return {
            ...q,
            answer: text,
            history: newHistory,
          };
        });
        return {
          ...rfp,
          questions: updatedQuestions,
        };
      });
      localStorage.setItem("tf_rfps", JSON.stringify(updated));
      return updated;
    });
  };

  const approveQuestion = (rfpId: string, qId: string) => {
    setRfps((prevRfps) => {
      const updated = prevRfps.map((rfp) => {
        if (rfp.id !== rfpId) return rfp;
        const updatedQuestions = rfp.questions.map((q) => {
          if (q.id !== qId) return q;
          const isApprovedNow = q.status === "Approved";
          const newStatus = isApprovedNow ? "Draft" as const : "Approved" as const;
          const newHistory = [...q.history];
          newHistory.push(`v${q.history.length + 1}: Status set to ${newStatus} by ${currentUser?.name || session.role}`);
          return {
            ...q,
            status: newStatus,
            history: newHistory,
          };
        });
        const completedCount = updatedQuestions.filter((q) => q.status === "Approved").length;
        return {
          ...rfp,
          questions: updatedQuestions,
          completedCount,
        };
      });
      localStorage.setItem("tf_rfps", JSON.stringify(updated));
      return updated;
    });
    showToastMessage("Question review status updated.", "success");
  };

  const assignQuestion = (rfpId: string, qId: string, assignee: string) => {
    setRfps((prevRfps) => {
      const updated = prevRfps.map((rfp) => {
        if (rfp.id !== rfpId) return rfp;
        const updatedQuestions = rfp.questions.map((q) => {
          if (q.id !== qId) return q;
          const newHistory = [...q.history];
          newHistory.push(`Reassigned to ${assignee} by ${currentUser?.name || session.role}`);
          return {
            ...q,
            assignedTo: assignee,
            history: newHistory
          };
        });
        return { ...rfp, questions: updatedQuestions };
      });
      localStorage.setItem("tf_rfps", JSON.stringify(updated));
      return updated;
    });
    showToastMessage(`Assigned question to ${assignee}`, "info");
  };

  const addQuestionComment = (rfpId: string, qId: string, text: string) => {
    if (!text.trim()) return;
    setRfps((prevRfps) => {
      const updated = prevRfps.map((rfp) => {
        if (rfp.id !== rfpId) return rfp;
        const updatedQuestions = rfp.questions.map((q) => {
          if (q.id !== qId) return q;
          const existingComments = q.comments || [];
          const newComment = {
            id: `c-${Date.now()}`,
            sender: currentUser?.name || "Anonymous",
            text,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          };
          return {
            ...q,
            comments: [...existingComments, newComment]
          };
        });
        return { ...rfp, questions: updatedQuestions };
      });
      localStorage.setItem("tf_rfps", JSON.stringify(updated));
      return updated;
    });
    showToastMessage("Comment added.", "success");
  };

  const deleteRfp = (rfpId: string) => {
    setRfps((prev) => {
      const filtered = prev.filter((r) => r.id !== rfpId);
      localStorage.setItem("tf_rfps", JSON.stringify(filtered));
      return filtered;
    });
    showToastMessage("RFP document deleted from workspace.", "info");
  };

  // Parsing algorithms for PDF, DOCX, XLSX and text files
  const parseFileContent = async (file: File): Promise<string> => {
    const ext = file.name.split('.').pop()?.toLowerCase();
    
    // Read plain text formats
    if (ext === "txt" || ext === "md" || ext === "json" || ext === "csv") {
      return await file.text();
    }
    
    const arrayBuffer = await file.arrayBuffer();

    // Word Parsing (DOCX) via Mammoth browser build
    if (ext === "docx") {
      try {
        await loadScript("https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.6.0/mammoth.browser.min.js");
        const mammoth = (window as any).mammoth;
        if (mammoth) {
          const res = await mammoth.extractRawText({ arrayBuffer });
          if (res && res.value) return res.value;
        }
      } catch (err) {
        console.error("Mammoth DOCX extraction failed:", err);
      }
    }

    // PDF Parsing via PDFJS browser build
    if (ext === "pdf") {
      try {
        await loadScript("https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.4.120/pdf.min.js");
        const pdfjsLib = (window as any).pdfjsLib;
        if (pdfjsLib) {
          pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.4.120/pdf.worker.min.js";
          const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(arrayBuffer) });
          const pdf = await loadingTask.promise;
          let extractedText = "";
          for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const content = await page.getTextContent();
            const pageText = content.items.map((item: any) => item.str).join(" ");
            extractedText += pageText + "\n";
          }
          return extractedText;
        }
      } catch (err) {
        console.error("PDFJS extraction failed:", err);
      }
    }

    // Excel Parsing (XLSX, XLS) via SheetJS browser build
    if (ext === "xlsx" || ext === "xls") {
      try {
        await loadScript("https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js");
        const XLSX = (window as any).XLSX;
        if (XLSX) {
          const workbook = XLSX.read(arrayBuffer, { type: "array" });
          let extractedText = "";
          workbook.SheetNames.forEach((sheetName: string) => {
            const worksheet = workbook.Sheets[sheetName];
            extractedText += XLSX.utils.sheet_to_txt(worksheet) + "\n";
          });
          return extractedText;
        }
      } catch (err) {
        console.error("SheetJS extraction failed:", err);
      }
    }

    // Fallback if binary parsing triggers error or library fails to fetch
    return `Simulated RFP content from ${file.name}. Includes inquiries regarding system security protocols, SAML SSO authentication, customer data hosting compliance with GDPR guidelines, platform pricing options, and support SLAs.`;
  };

  const uploadRfpFile = async (file: File): Promise<RFP | null> => {
    const timestamp = Date.now().toString().slice(-4);
    const clientName = file.name.split(".")[0].replace(/[_-]/g, " ").replace(/\b\w/g, c => c.toUpperCase());
    
    // 1. Read the full file content
    const text = await parseFileContent(file);
    
    // 2. Heuristically extract lines that look like questions
    const lines = text.split(/[\r\n]+/);
    const questionCandidates: string[] = [];
    
    for (let line of lines) {
      line = line.trim().replace(/^[^a-zA-Z0-9]+/, ''); 
      if (line.length < 15 || line.length > 200) continue;
      
      const isQuestion = 
        line.endsWith("?") || 
        /^(do|does|is|are|was|were|can|could|should|would|will|what|how|why|where|who|which|describe|explain|confirm|provide|please)\b/i.test(line);
        
      if (isQuestion) {
        const cleaned = line.replace(/^\d+[\.\s\-]+/, '').replace(/^Q:\s*/i, '').trim();
        if (cleaned.length >= 15 && !questionCandidates.includes(cleaned)) {
          questionCandidates.push(cleaned);
        }
      }
    }

    // 3. Fallback to keyword scan if no questions were explicitly extracted
    if (questionCandidates.length === 0) {
      const lowercaseText = text.toLowerCase();
      if (lowercaseText.includes("sso") || lowercaseText.includes("saml") || lowercaseText.includes("okta")) {
        questionCandidates.push("Do you support SAML 2.0 Single Sign-On (SSO)?");
      }
      if (lowercaseText.includes("gdpr") || lowercaseText.includes("privacy") || lowercaseText.includes("eu")) {
        questionCandidates.push("Are you GDPR compliant, and where is customer data hosted?");
      }
      if (lowercaseText.includes("encrypt") || lowercaseText.includes("security") || lowercaseText.includes("aes")) {
        questionCandidates.push("What is your data encryption standard for data at rest and in transit?");
      }
      if (lowercaseText.includes("sla") || lowercaseText.includes("support") || lowercaseText.includes("uptime")) {
        questionCandidates.push("What support SLA response times are included in your subscription packages?");
      }
      if (lowercaseText.includes("pricing") || lowercaseText.includes("cost") || lowercaseText.includes("tier")) {
        questionCandidates.push("What is the pricing model for the Enterprise tier?");
      }
      if (lowercaseText.includes("soc") || lowercaseText.includes("iso") || lowercaseText.includes("audit")) {
        questionCandidates.push("Is your platform SOC 2 Type II certified? Please attach report details.");
      }
    }

    // Global default if still empty
    if (questionCandidates.length === 0) {
      questionCandidates.push("Does the system support Multi-Factor Authentication (MFA)?");
      questionCandidates.push("Where is customer data stored and how is it secured?");
      questionCandidates.push("What is your uptime SLA guarantee?");
    }

    // Enforce Demo Account limitation
    const maxQuestions = isFullWorkflow ? 8 : 1;
    const finalQuestions = questionCandidates.slice(0, maxQuestions);

    // 4. Resolve RAG answers for each question
    const parsedQuestions: RFPQuestion[] = finalQuestions.map((qText, index) => {
      const match = findBestAnswer(qText, kbArticles);
      
      let category: RFPQuestion["category"] = "Security";
      const qLower = qText.toLowerCase();
      if (qLower.includes("pricing") || qLower.includes("cost") || qLower.includes("license") || qLower.includes("fee")) {
        category = "Pricing";
      } else if (qLower.includes("gdpr") || qLower.includes("compliance") || qLower.includes("soc") || qLower.includes("iso")) {
        category = "Compliance";
      } else if (qLower.includes("legal") || qLower.includes("law") || qLower.includes("contract") || qLower.includes("subprocessor")) {
        category = "Legal";
      } else if (qLower.includes("api") || qLower.includes("latency") || qLower.includes("code") || qLower.includes("server")) {
        category = "Technical";
      }
      
      if (match) {
        return {
          id: `q-parsed-${timestamp}-${index}`,
          category,
          question: qText,
          answer: match.chunk,
          confidence: Math.min(99, Math.round(72 + match.score * 40)),
          source: `KB: ${match.article.title}`,
          status: "Draft" as const,
          history: ["v1: Extracted and auto-filled by AI Genie"],
          assignedTo: teamMembers[index % teamMembers.length],
          comments: []
        };
      } else {
        return {
          id: `q-parsed-${timestamp}-${index}`,
          category,
          question: qText,
          answer: "No verified information was found in the knowledge base. Please review the query and update the Knowledge Hub or provide a manual response.",
          confidence: 35,
          source: "No verified source matched",
          status: "Draft" as const,
          history: ["v1: Extracted by AI Genie"],
          assignedTo: teamMembers[index % teamMembers.length],
          comments: []
        };
      }
    });

    const newRfp: RFP = {
      id: `rfp-uploaded-${timestamp}`,
      title: file.name,
      client: clientName,
      questionsCount: parsedQuestions.length,
      completedCount: 0,
      questions: parsedQuestions
    };

    setRfps((prev) => {
      const next = [newRfp, ...prev];
      localStorage.setItem("tf_rfps", JSON.stringify(next));
      return next;
    });

    if (!isFullWorkflow) {
      showToastMessage("⚠️ Demo Account Limit: Only 1 question extracted. Book a Demo to unlock full document parsing.", "warning");
    } else {
      showToastMessage(`🎉 Document parsed successfully! Extracted ${parsedQuestions.length} questions for ${clientName}!`, "success");
    }

    return newRfp;
  };

  const uploadKbFile = async (file: File): Promise<void> => {
    // 1. Read the file
    const content = await parseFileContent(file);
    const title = file.name.split(".")[0].replace(/[_-]/g, " ").replace(/\b\w/g, c => c.toUpperCase());
    
    // 2. Chunk & Categorize
    await uploadKbDocument(title, content);
  };

  const uploadKbDocument = async (title: string, content: string, customCategory?: string) => {
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const tagsSet = new Set<string>(["User Doc"]);
    const lowercaseContent = content.toLowerCase();
    
    if (lowercaseContent.includes("sso") || lowercaseContent.includes("saml") || lowercaseContent.includes("auth")) {
      tagsSet.add("SSO");
      tagsSet.add("Identity");
    }
    if (lowercaseContent.includes("encrypt") || lowercaseContent.includes("aes") || lowercaseContent.includes("kms")) {
      tagsSet.add("Encryption");
      tagsSet.add("Cryptography");
    }
    if (lowercaseContent.includes("gdpr") || lowercaseContent.includes("privacy") || lowercaseContent.includes("legal")) {
      tagsSet.add("GDPR");
      tagsSet.add("Legal");
    }
    if (lowercaseContent.includes("pricing") || lowercaseContent.includes("cost") || lowercaseContent.includes("enterprise")) {
      tagsSet.add("Pricing");
    }

    const sentences = content.split(/[.!?]+/).map(s => s.trim()).filter(s => s.length > 5);
    const chunks = sentences.slice(0, 5); // Chunking up to 5 sentences

    let category: KBArticle["category"] = "Product";
    if (customCategory) {
      category = customCategory as any;
    } else {
      if (tagsSet.has("Legal")) category = "Legal";
      else if (tagsSet.has("Encryption")) category = "Security";
      else if (lowercaseContent.includes("gdpr") || lowercaseContent.includes("compliance") || lowercaseContent.includes("audit")) category = "Compliance";
      else if (tagsSet.has("Pricing")) category = "Pricing";
      else if (lowercaseContent.includes("api") || lowercaseContent.includes("latency") || lowercaseContent.includes("architecture")) category = "Architecture";
    }

    const newArticle: KBArticle = {
      id: `kb-usr-${Date.now().toString().slice(-4)}`,
      title,
      category,
      content,
      tags: Array.from(tagsSet),
      chunks
    };

    setKbArticles((prev) => {
      const next = [newArticle, ...prev];
      localStorage.setItem("tf_kb_articles", JSON.stringify(next));
      return next;
    });

    showToastMessage(`📄 Document "${title}" chunked, embedded, and added to the Knowledge Hub.`, "success");
  };

  const askGenieAI = (text: string) => {
    const userMsg: ChatMessage = {
      id: `chat-usr-${Date.now()}`,
      sender: "user",
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setGenieChatHistory((prev) => [...prev, userMsg]);

    setTimeout(() => {
      const query = text.toLowerCase();
      let answer = "";
      let intent: "Buying" | "Technical" | "Support" = "Technical";
      let sources: string[] = [];
      let actions: string[] = ["Contact Sales", "Download Brochure"];

      // 1. Intent Detection
      if (query.includes("pricing") || query.includes("cost") || query.includes("buy") || query.includes("purchase") || query.includes("license") || query.includes("demo") || query.includes("trial")) {
        intent = "Buying";
        actions = ["Book Demo", "Contact Sales"];
      } else if (query.includes("how to") || query.includes("step") || query.includes("setup") || query.includes("configure") || query.includes("guide") || query.includes("tutorial")) {
        intent = "Support";
        actions = ["Download Brochure", "Contact Sales"];
      } else {
        intent = "Technical";
        actions = ["Download Security Whitepaper", "Contact Sales"];
      }

      // 2. Grounding search matching
      const match = findBestAnswer(text, kbArticles);

      if (match) {
        answer = `Based on verified organization files: ${match.chunk} For further details, please review the complete document.`;
        sources = [`KB: ${match.article.title}`];
      } else {
        // Fallback standard matches
        if (query.includes("sso") || query.includes("saml")) {
          answer = "Yes, TenderFlow supports SAML 2.0 and OIDC protocols for enterprise Single Sign-On (SSO). Security administrators can integrate the platform with identity providers such as Okta, Microsoft Entra ID (Azure AD), Ping Identity, and OneLogin.";
          sources = ["KB: Enterprise Single Sign-On (SSO) Integration"];
        } else if (query.includes("encrypt") || query.includes("aes") || query.includes("secure") || query.includes("security")) {
          answer = "All customer data processed by TenderFlow is encrypted both in transit (using TLS 1.3) and at rest (using AES-256). Cryptographic keys are securely managed and rotated annually using Google Cloud KMS.";
          sources = ["KB: Data Hosting & Privacy Policy", "KB: TenderFlow Security Policy Overview"];
        } else if (query.includes("gdpr") || query.includes("privacy") || query.includes("europe") || query.includes("residency")) {
          answer = "Yes, TenderFlow is fully GDPR compliant. For EU customers, data is hosted in EU-based GCP data centers (Frankfurt/Belgium) by default, and we sign Standard Contractual Clauses (SCCs).";
          sources = ["KB: GDPR & Data Privacy Compliance Policy"];
        } else if (query.includes("sla") || query.includes("support") || query.includes("uptime")) {
          answer = "TenderFlow guarantees a 99.9% uptime SLA for all subscribers. For Enterprise customers, we offer 24/7 dedicated support with a guaranteed response time of under 1 hour for Severity 1 critical incidents.";
          sources = ["KB: SLA and Customer Support Guidelines"];
        } else if (query.includes("rate limit") || query.includes("latency") || query.includes("api")) {
          answer = "TenderFlow provides secure REST APIs rate-limited to 1,000 requests per minute per tenant. Average API response latency is under 150ms.";
          sources = ["KB: API Performance & Rate Limiting Specifications"];
        } else if (query.includes("roadmap") || query.includes("roadmap features")) {
          answer = "TenderFlow's future roadmap features native CRM integrations (Salesforce/HubSpot) scheduled for Q4 2026, and multi-language translation support in Q3 2026.";
          sources = ["KB: Product Roadmap & Future Capabilities"];
        }
      }

      // 3. Data Governance enforcement
      if (!answer) {
        answer = "No verified information was found in the knowledge base.";
        sources = [];
      }

      const aiMsg: ChatMessage = {
        id: `chat-ai-${Date.now()}`,
        sender: "ai",
        text: answer,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        intent,
        sources,
        suggestedActions: actions
      };

      setGenieChatHistory((prev) => {
        const next = [...prev, aiMsg];
        localStorage.setItem("tf_chat_history", JSON.stringify(next));
        return next;
      });
    }, 1000);
  };

  const handleAppActive = (active: boolean) => {
    setAppActive(active);
    localStorage.setItem("tf_app_active", active ? "true" : "false");
  };

  const handleActiveTab = (tab: any) => {
    setActiveTab(tab);
    localStorage.setItem("tf_active_tab", tab);
  };

  return (
    <DemoContext.Provider
      value={{
        isAppActive,
        setAppActive: handleAppActive,
        isFullWorkflow,
        session,
        activeTab,
        setActiveTab: handleActiveTab,
        rfps,
        setRfps,
        kbArticles,
        setKbArticles,
        faqs,
        genieChatHistory,
        setGenieChatHistory,
        toast,
        showToastMessage,
        hideToast,
        activateFullWorkflow,
        resetSandbox,
        uploadRfpFile,
        uploadKbDocument,
        uploadKbFile,
        askGenieAI,
        updateQuestionAnswer,
        approveQuestion,
        deleteRfp,
        
        currentUser,
        login,
        signup,
        logout,
        resetPassword,
        assignQuestion,
        addQuestionComment,
        teamMembers
      }}
    >
      {children}
    </DemoContext.Provider>
  );
};

export const useDemo = () => {
  const context = useContext(DemoContext);
  if (!context) {
    throw new Error("useDemo must be used within a DemoProvider");
  }
  return context;
};
