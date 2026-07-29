// ────────────────────────────────────────────────────────────────
// All site copy lives here. Replace placeholder contact links/files before
// deploying — see the README for the full checklist.
// ────────────────────────────────────────────────────────────────

export const siteConfig = {
  name: "Sushant Bansal",
  role: "AI Engineer",
  roleLine: "Building Autonomous AI Systems for Modern Businesses",
  tagline:
    "I build AI employees that automate business operations, reduce manual work, and help companies scale faster.",
  email: "sushantbansal2004@gmail.com",
  github: "https://github.com/SushantBansal-tech",
  linkedin: "https://www.linkedin.com/in/sushant-bansal-a4719525a",
  resumeUrl: "/resume.pdf",
  calendlyUrl: "tel:+919045092887",
  location: "India",
};

export const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Solutions", href: "#solutions" },
  { label: "Process", href: "#process" },
  { label: "Timeline", href: "#timeline" },
  { label: "Writing", href: "#writing" },
  { label: "Contact", href: "#contact" },
];

// Rotating pipeline labels for the hero's signature agent-flow visualization.
// Each row is a real system this portfolio belongs to — not generic filler.
export const heroPipelines = [
  {
    label: "ED Triage Engine",
    nodes: ["ContextCollector", "HybridRetriever", "PromptAssembler", "GuardrailsService"],
  },
  {
    label: "Voyage AI",
    nodes: ["FlightAgent", "HotelAgent", "CabAgent", "TripOrchestrator"],
  },
  {
    label: "Tizen Display Agent",
    nodes: ["Gemini Reasoning", "Decision Tree", "Samsung SLM", "MCP Server"],
  },
];

export const skills = [
  {
    category: "AI Engineering",
    items: [
      "Agentic AI",
      "LangGraph",
      "Multi-Agent Orchestration",
      "MCP (Model Context Protocol)",
      "RAG / Hybrid Retrieval",
      "Prompt Engineering",
      "Gemini API",
      "Claude API",
      "QLoRA Fine-Tuning",
      "ClinicalBERT / XGBoost",
    ],
  },
  {
    category: "Backend Systems",
    items: [
      "Java",
      "Spring Boot",
      "Node.js",
      "Python / FastAPI",
      "Apache Kafka",
      "Redis",
      "Microservices",
    ],
  },
  {
    category: "Data & Storage",
    items: ["PostgreSQL", "pgvector", "MongoDB", "MySQL", "Flyway"],
  },
  {
    category: "Cloud & Infra",
    items: ["Docker", "Kubernetes", "AWS EKS", "CI/CD", "GitHub Actions"],
  },
];

export type Project = {
  slug: string;
  name: string;
  oneLiner: string;
  tags: string[];
  problem: string;
  solution: string;
  impact: string;
  stack: string[];
  github?: string;
  demo?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "ed-triage-platform",
    name: "Emergency Department AI Triage Platform",
    oneLiner:
      "A clinical decision-support backend that gives ED clinicians a structured, model-assisted triage snapshot in seconds instead of minutes.",
    tags: ["Microservices", "Kafka", "RAG", "Clinical LLM", "Context Engine"],
    problem:
      "Emergency department staff triage patients under extreme time pressure, manually piecing together vitals, history, and labs from disconnected systems — delays here directly affect patien[...]",
    solution:
      "A Java 21 / Spring Boot microservices backend with a purpose-built Context Engine pipeline — ContextCollector → HybridRetriever (pgvector) → PromptAssembler → GuardrailsService —[...]",
    impact:
      "Cuts the manual work of assembling patient context, surfaces a structured, explainable triage signal to clinicians, and produces a Kafka-backed audit trail for every model-assisted decisio[...]",
    stack: [
      "Java 21",
      "Spring Boot",
      "Kafka",
      "PostgreSQL",
      "pgvector",
      "Redis",
      "Docker",
      "AWS EKS",
      "ClinicalBERT",
      "XGBoost",
      "Qwen2.5-7B (QLoRA)",
    ],
    github: "https://github.com/your-username/ed-triage-platform",
    featured: true,
  },
  {
    slug: "voyage-ai",
    name: "Voyage AI — Multi-Agent Travel Planner",
    oneLiner:
      "Four coordinated AI agents that plan an entire trip — flights, stays, ground transport, and itinerary — from a single conversational request.",
    tags: ["Multi-Agent AI", "LangGraph", "Gemini", "Workflow Orchestration"],
    problem:
      "Planning a trip means juggling flights, hotels, local transport, and logistics across a dozen disconnected tabs, with no single system reconciling budget, dates, and preferences together.[...]",
    solution:
      "A LangGraph multi-agent architecture — FlightAgent, DestinationAgent, HotelAgent, and CabAgent — coordinated by a TripOrchestrator graph. Gemini API drives reasoning, SerpAPI supplies [...]",
    impact:
      "Turns a multi-day manual planning task into one conversational request, with agents working in parallel and reconciling constraints automatically instead of a human cross-referencing five [...]",
    stack: ["Python", "LangGraph", "Gemini API", "SerpAPI", "FastAPI", "React"],
    github: "https://github.com/your-username/voyage-ai",
    featured: true,
  },
  {
    slug: "tizen-display-agent",
    name: "Samsung Tizen AI Display Assistant",
    oneLiner:
      "A natural-language agent that tunes Smart TV display settings in real time, running at sub-300ms latency on embedded hardware.",
    tags: ["MCP", "Embedded AI", "Decision Tree", "Sub-300ms Latency"],
    problem:
      "Smart TV picture settings — mode, brightness, contrast profile — are buried in menus most people never touch, even though the ideal profile changes by content type.",
    solution:
      "Built during a Samsung R&D Institute India internship: an MCP-based agent for Tizen OS that takes natural-language requests, combines a Decision Tree Classifier with a Samsung SLM for on-d[...]",
    impact:
      "Real-time, natural-language display control shipped on production embedded hardware, not a prototype — proof that agentic AI can run inside latency and resource budgets most LLM demos ig[...]",
    stack: ["C#", "MCP", "Gemini API", "Samsung SLM", "Decision Tree", "Tizen OS"],
    featured: true,
  },
  {
    slug: "interactive-classroom",
    name: "Interactive Classroom",
    oneLiner:
      "A real-time classroom platform with peer video and live interaction events — the same primitives that power live support and onboarding products.",
    tags: ["WebRTC", "Socket.IO", "Realtime"],
    problem:
      "Remote teaching tools often bolt a video call onto a slideshow, with no real-time signal for hands raised, polls, or live engagement.",
    solution:
      "A Node.js backend using WebRTC for peer media streams and Socket.IO for real-time classroom events, built for synchronous remote teaching at low latency.",
    impact:
      "Validated the same real-time event architecture that underpins live support, onboarding, and ops products — not education-specific plumbing.",
    stack: ["Node.js", "WebRTC", "Socket.IO"],
    github: "https://github.com/your-username/interactive-classroom",
  },
];

export type Solution = {
  name: string;
  problem: string;
  solution: string;
  roi: string;
  industries: string[];
};

export const solutions: Solution[] = [
  {
    name: "Customer Support AI Agent",
    problem: "Support teams drown in repetitive, low-complexity tickets.",
    solution:
      "A RAG agent grounded in your knowledge base, connected to your ticketing system via MCP, that resolves routine requests and escalates the rest with full context.",
    roi: "Faster first response, fewer tickets reaching a human.",
    industries: ["SaaS", "E-commerce", "Fintech"],
  },
  {
    name: "Lead Qualification & Sales Agent",
    problem: "Reps spend hours qualifying leads before a real conversation happens.",
    solution:
      "A multi-agent pipeline that enriches inbound leads, scores intent, and drafts personalized outreach — modeled on the same agent-orchestration pattern used in Voyage AI.",
    roi: "More qualified meetings per rep-hour.",
    industries: ["B2B SaaS", "Real Estate", "Agencies"],
  },
  {
    name: "Recruitment Automation Agent",
    problem: "Screening resumes against open roles is slow and inconsistent.",
    solution:
      "A parser → matcher → outreach pipeline that screens and ranks candidates consistently, then drafts initial outreach for review.",
    roi: "Faster shortlist turnaround, more consistent screening criteria.",
    industries: ["Staffing", "HR Tech", "Enterprise"],
  },
  {
    name: "Document & Knowledge Base AI",
    problem: "Critical operational knowledge is scattered across PDFs, docs, and tickets.",
    solution:
      "A hybrid-retrieval RAG pipeline — the same Context Engine pattern built for clinical triage — with guardrails tuned for factual accuracy over your internal documents.",
    roi: "Faster onboarding, fewer 'where do I find this' interruptions.",
    industries: ["Insurance", "Healthcare", "Logistics", "Enterprise Ops"],
  },
  {
    name: "Internal Company Assistant",
    problem: "Employees need answers grounded in internal systems, not the public internet.",
    solution:
      "A secure internal assistant connected via MCP to your CRM, ticketing, and internal docs, with role-based guardrails on what it can see and do.",
    roi: "Less internal support load, faster cross-team execution.",
    industries: ["Any mid-sized company with fragmented internal tools"],
  },
  {
    name: "Compliance & Audit AI",
    problem: "Regulated workflows need an auditable trail for every automated decision.",
    solution:
      "Kafka-backed event logging paired with a guardrails service — the same pattern proven in a healthcare triage system — applied to compliance monitoring.",
    roi: "Audit-ready logs without manual record-keeping.",
    industries: ["Insurance", "Healthcare", "Finance"],
  },
  {
    name: "Ops & Inventory Monitoring AI",
    problem: "Ops teams find out about problems after they've already cost money.",
    solution:
      "Event-driven monitoring agents over Kafka and Redis that watch operational signals and escalate anomalies before they cascade.",
    roi: "Fewer SLA breaches and stockouts caught after the fact.",
    industries: ["Logistics", "Retail", "Manufacturing"],
  },
  {
    name: "Meeting & Email Automation",
    problem: "Founders and ops leads lose hours a week to scheduling and inbox triage.",
    solution:
      "An agent that drafts replies, summarizes long threads, and proposes meeting times across connected calendar and email tools.",
    roi: "Hours back per week for every leader it's connected to.",
    industries: ["Startups", "Agencies", "Professional Services"],
  },
  {
    name: "Voice & Appointment Booking Agent",
    problem: "Missed calls and manual booking cost service businesses real revenue.",
    solution:
      "A conversational agent — same reasoning layer used in the Tizen assistant — that handles booking, rescheduling, and FAQs over voice or chat, 24/7.",
    roi: "Fewer missed bookings, round-the-clock coverage.",
    industries: ["Healthcare Clinics", "Salons & Services", "Real Estate"],
  },
];
