import React, { useState, useMemo, useRef, useEffect } from "react";

// ============================================================================
// CONFIGURATION (Backend ONLY used for AI Chat & Submit Interest)
// ============================================================================
const BACKEND_BASE_URL = ""; // e.g., "https://pragyanai-rag-api.onrender.com"
const LOGO_LOCAL = "./PragyanAI_Transperent.png";
const LOGO_GITHUB =
  "https://raw.githubusercontent.com/pragyanaischool/PragyanAI_Super_ELITE_PROGRAM_6Month_6Month/main/PragyanAI_Transperent.png";
const PDF_PITCH_URL = "./Passed%20Out%20Student%20Program%20-%20Pitch.pdf";
const PDF_ECOSYSTEM_URL =
  "./PragyanAI%20-%206%20Month%20Plus%206%20Months%20-%20Unique%20Programs.pdf";

const CONTACT = {
  founder: "Sateesh Ambesange",
  role: "Founder & CEO, PragyanAI (NITK, 25+ Yrs Product IT Exp)",
  phone: "+91-9741007422",
  waLink:
    "https://wa.me/919741007422?text=Hi%20Sateesh%2C%20I%20am%20interested%20in%20the%20PragyanAI%206%2B6%20Month%20AI%20Engineering%20Program.",
  emailPrimary: "sateesh.ambesange@pragyanai.com",
  emailSecondary: "pragyan.ai.school@gmail.com",
  address: "Pragyan SmartAI Technology LLP, Akshayanagar, Bengaluru, India",
};

const NAV_ITEMS = [
  { id: "overview", label: "Overview" },
  { id: "media", label: "Video & PDFs" },
  { id: "syllabus", label: "Syllabus" },
  { id: "ecosystem", label: "6×100+ & Tracks" },
  { id: "careers", label: "8 Job Roles" },
  { id: "roi", label: "ROI Calculator" },
  { id: "rag", label: "Ask RAG AI" },
  { id: "pricing", label: "Fees & Apply" },
];

const SYLLABUS_MODULES = [
  {
    id: "phase-0",
    phase: "Phase 0 • Foundation",
    title: "Python Full Stack & Engineering Core",
    duration: "Months 1–2",
    badge: "Common for All",
    color: "from-blue-600 to-cyan-500",
    topics: [
      {
        code: "PF-101",
        name: "Python & Modern Software Engineering",
        hours: "60h",
        details: "OOP, async Python, type hints, unit testing, Git workflows, clean architecture.",
      },
      {
        code: "PF-102",
        name: "Frontend & REST API Engineering",
        hours: "65h",
        details: "HTML5, Tailwind/CSS, JavaScript, React components, FastAPI, Flask & Django APIs.",
      },
      {
        code: "PF-103",
        name: "Databases & Vector Infrastructure",
        hours: "50h",
        details: "SQL, PostgreSQL, MongoDB, Redis caching, indexing, embeddings & vector DB basics.",
      },
      {
        code: "PF-104",
        name: "Math for AI & 200+ DSA Problems",
        hours: "75h",
        details: "Linear algebra, calculus, probability, optimization, complexity & interview rounds.",
      },
    ],
  },
  {
    id: "track-1",
    phase: "Track 01 • Parallel",
    title: "Data Science & Business Intelligence",
    duration: "Months 3–6",
    badge: "Analytics & BI",
    color: "from-emerald-600 to-teal-500",
    topics: [
      {
        code: "DS-201",
        name: "Statistical Inference & EDA",
        hours: "55h",
        details: "Hypothesis testing, distributions, Pandas/NumPy pipelines, anomaly & cohort analysis.",
      },
      {
        code: "BI-202",
        name: "BI Storytelling & Data Pipelines",
        hours: "50h",
        details: "Executive dashboards, ETL orchestration, Spark fundamentals & KPI governance.",
      },
    ],
  },
  {
    id: "track-2",
    phase: "Track 02 • Parallel",
    title: "Machine Learning & Advanced ML",
    duration: "Months 3–6",
    badge: "Predictive AI",
    color: "from-indigo-600 to-blue-500",
    topics: [
      {
        code: "ML-301",
        name: "Supervised, Unsupervised & Ensembles",
        hours: "65h",
        details: "Linear/logistic models, XGBoost, LightGBM, clustering, feature engineering & tuning.",
      },
      {
        code: "ML-302",
        name: "Time Series, Recommenders & XAI",
        hours: "60h",
        details: "Forecasting, association rules, AutoML, SHAP/LIME explainability & drift detection.",
      },
    ],
  },
  {
    id: "track-3",
    phase: "Track 03 • Parallel",
    title: "Deep Learning & Computer Vision",
    duration: "Months 4–7",
    badge: "Vision & Edge",
    color: "from-purple-600 to-fuchsia-500",
    topics: [
      {
        code: "CV-401",
        name: "CNNs, YOLO Detection & Segmentation",
        hours: "70h",
        details: "Transfer learning, OpenCV, medical imaging triage, semiconductor wafer defect detection.",
      },
      {
        code: "CV-402",
        name: "Vision Transformers & Multimodal AI",
        hours: "55h",
        details: "ViT, CLIP, OCR/document vision, Jetson/Edge AI quantization & inference optimization.",
      },
    ],
  },
  {
    id: "track-4",
    phase: "Track 04 • Parallel",
    title: "NLP & Conversational AI",
    duration: "Months 5–8",
    badge: "Language & Voice",
    color: "from-pink-600 to-rose-500",
    topics: [
      {
        code: "NL-501",
        name: "Embeddings, Semantic Search & RAG",
        hours: "60h",
        details: "Chunking strategies, hybrid retrieval, rerankers, citation grounding & evaluation.",
      },
      {
        code: "NL-502",
        name: "Speech Pipelines & Enterprise Bots",
        hours: "50h",
        details: "ASR/TTS integration, intent routing, guardrails, latency tuning & multi-turn memory.",
      },
    ],
  },
  {
    id: "track-5",
    phase: "Track 05 • Frontier",
    title: "Generative AI & Agentic AI Systems",
    duration: "Months 6–12",
    badge: "Autonomous AI",
    color: "from-orange-500 to-amber-500",
    topics: [
      {
        code: "AG-601",
        name: "LLM Fine-Tuning, Evals & LLMOps",
        hours: "70h",
        details: "LoRA/QLoRA, hallucination testing, prompt versioning, observability, cost & FinOps.",
      },
      {
        code: "AG-602",
        name: "Multi-Agent Orchestration & MCP",
        hours: "85h",
        details: "Tool-calling agents, planner-executor graphs, Model Context Protocol, memory & MVPs.",
      },
    ],
  },
];

const SERIES_6X100 = [
  { num: "01", title: "100+ Key Concepts", outcome: "Technical Mastery", desc: "CSE & AI fundamentals with math intuition, code demos, MCQs, and peer teaching." },
  { num: "02", title: "100+ Hackathon Problems", outcome: "Problem-Solving", desc: "6-step challenge breakdown, dataset feasibility, architecture design & jury pitches." },
  { num: "03", title: "100+ Startup Ideas", outcome: "Entrepreneurship", desc: "Customer personas, AI opportunity maps, USP, pricing, monetization & validation." },
  { num: "04", title: "100+ Research Concepts", outcome: "Research Rigor", desc: "5–10 papers per topic, gap analysis, baseline reproduction & IEEE paper drafting." },
  { num: "05", title: "100+ Real-World Projects", outcome: "Engineering Proof", desc: "End-to-end builds across 8 skills & 10+ domains with GitHub & cloud URLs." },
  { num: "06", title: "100+ AI Tools & Libs", outcome: "Adaptability", desc: "Hands-on benchmarks, licensing/cost checks, and monthly peer AI Explorer demos." },
];

const DELIVERABLES_6 = [
  { count: "6", title: "Hackathons", desc: "Team prototypes, architecture defenses & jury rubrics." },
  { count: "6", title: "Technical Seminars", desc: "Industry briefings & emerging tech presentations." },
  { count: "6", title: "Research Papers", desc: "Literature reviews, experiments & paper drafts." },
  { count: "6", title: "MVPs / Real Projects", desc: "Tested, deployed products with live URLs." },
  { count: "6", title: "Startup Pitches", desc: "Problem, novelty, buyer & business model decks." },
  { count: "6", title: "Industry References", desc: "BD practice with goodies/cash rewards per reference." },
];

const JOB_ROLES = [
  { role: "Agentic AI Engineer", salary: "₹10 – ₹25 LPA", zone: "The Autonomous Frontier", desc: "Architect multi-agent workflows, MCP tool servers, memory layers, and autonomous enterprise automation.", stack: ["Multi-Agent", "MCP", "Tool Calling", "RAG", "FastAPI", "Evals"] },
  { role: "Generative AI Engineer", salary: "₹8 – ₹18 LPA", zone: "The Autonomous Frontier", desc: "Build grounded LLM applications, hybrid RAG pipelines, fine-tuned models, and multimodal assistants.", stack: ["LLMs", "LoRA/QLoRA", "Vector DBs", "Guardrails", "Python", "React"] },
  { role: "Full Stack AI Developer", salary: "₹6 – ₹15 LPA", zone: "Builders & Catalysts", desc: "Ship end-to-end AI SaaS products with React frontends, FastAPI backends, SQL/Auth, and cloud CI/CD.", stack: ["React", "TypeScript/JS", "FastAPI", "PostgreSQL", "Docker", "Cloud"] },
  { role: "AI Solutions & MLOps Engineer", salary: "₹8 – ₹20 LPA", zone: "Builders & Catalysts", desc: "Scale, monitor, secure, and optimize production ML/LLM systems with Kubernetes, telemetry, and FinOps.", stack: ["Kubernetes", "LLMOps", "CI/CD", "Observability", "System Design", "AWS/GCP"] },
  { role: "Computer Vision Engineer", salary: "₹8 – ₹18 LPA", zone: "The Intelligence Core", desc: "Develop object detection, segmentation, medical triage, and semiconductor defect inspection systems.", stack: ["PyTorch", "YOLO", "OpenCV", "Vision Transformers", "Edge AI"] },
  { role: "NLP & Conversational AI Engineer", salary: "₹8 – ₹18 LPA", zone: "The Intelligence Core", desc: "Engineer intelligent document processors, voice agents, semantic search, and multilingual assistants.", stack: ["Transformers", "Embeddings", "Speech AI", "Semantic Search", "APIs"] },
  { role: "Machine Learning Engineer", salary: "₹8 – ₹16 LPA", zone: "The Intelligence Core", desc: "Train, benchmark, and deploy tabular, time-series, anomaly detection, and recommendation models.", stack: ["XGBoost", "Time Series", "AutoML", "Feature Stores", "SHAP/XAI"] },
  { role: "Data Scientist", salary: "₹6 – ₹15 LPA", zone: "The Data Foundation", desc: "Turn complex business data into statistical insights, BI dashboards, and decision-grade forecasts.", stack: ["Statistics", "SQL", "Pandas", "BI Dashboards", "Experimentation"] },
];

const DOMAINS_10 = [
  { name: "Healthcare & Life Sciences", useCase: "Medical imaging triage & patient analytics" },
  { name: "FinTech & Banking", useCase: "Fraud anomaly detection & credit risk agents" },
  { name: "Semiconductor & Electronics", useCase: "Visual chip defect & yield optimization" },
  { name: "EV & Renewable Energy", useCase: "Battery health & charging demand forecasting" },
  { name: "Agriculture", useCase: "Crop disease CV & precision advisory" },
  { name: "Cybersecurity", useCase: "Threat detection & automated SOC agents" },
  { name: "Manufacturing 4.0", useCase: "Predictive maintenance & robotics vision" },
  { name: "Retail & E-Commerce", useCase: "Recommendation engines & shopping agents" },
  { name: "Education & EdTech", useCase: "Agentic AI tutors & adaptive assessments" },
  { name: "Smart Cities & Real Estate", useCase: "Traffic intelligence & urban automation" },
];

const NOTEBOOKLM_GUIDES = [
  { tag: "Guide 01", title: "Vision & 6×100+ Ecosystem", url: "https://notebooklm.link.google/hlhFJHcr65ik", desc: "Explore the 6-way learning cycle, differentiation, and deliverables." },
  { tag: "Guide 02", title: "Syllabus, Tracks & Levels", url: "https://notebooklm.link.google/uOVDgT4DMVra", desc: "Inspect 8 skill pillars, 5 parallel tracks, and 6 project levels." },
  { tag: "Guide 03", title: "Career Outcomes & ROI", url: "https://notebooklm.link.google/kti5k3xR6CvR", desc: "Review job roles, industry domains, and founding batch value." },
  { tag: "Guide 04", title: "Interactive FAQ Studio", url: "https://notebooklm.link.google/1jIxfDmwLrT8", desc: "Deep-dive audio briefings and structured program Q&A." },
];

const RAG_CHUNKS = [
  { title: "How PragyanAI Differs (10X vs 1X)", doc: "Unique Programs PDF • Pages 1–3", keywords: ["different", "traditional", "10x", "unique", "compare", "ecosystem"], text: "PragyanAI combines technical education, engineering practice, research exploration, product development, entrepreneurship, and career readiness across 6 dimensions: LEARN, EXPLORE, BUILD, RESEARCH, INNOVATE, and EXCEL." },
  { title: "6+6 Month Architecture & 5 Tracks", doc: "Pitch Deck PDF • Pages 6 & 33–36", keywords: ["6+6", "month", "phase", "tracks", "parallel", "duration", "syllabus"], text: "Phase 1 (Months 1–6) builds Python Full Stack foundations + 5 parallel tracks (Data Science & BI, ML & Adv ML, DL & CV, NLP, GenAI & Agentic AI). Phase 2 (Months 7–12) delivers domain capstones, MVPs, research papers, and career acceleration." },
  { title: "30:70 Theory-to-Practice Model", doc: "Pitch Deck PDF • Page 56", keywords: ["30:70", "theory", "practice", "faculty", "mentors", "labs"], text: "30% expert-led theory (Senior faculty with 10+ yrs exp / PhDs + Junior faculty) paired with 70% hands-on practice using AI partners, peer reviews, and mentor feedback." },
  { title: "Founding Batch Fee & Salary ROI", doc: "Pitch Deck PDF • Page 60", keywords: ["fee", "fees", "cost", "price", "salary", "lpa", "roi", "founding"], text: "Founding Batch (First 100): ₹50,000 Initial Training Fee + ₹50,000 Success Fee after placement (Total ₹1,00,000 vs ₹1,50,000 standard). Salary potential: ₹6–15 LPA (AI), ₹8–18 LPA (GenAI), ₹10–25 LPA (Agentic AI)." },
  { title: "Founder Credentials & Recognition", doc: "Pitch Deck PDF • Pages 48–55", keywords: ["founder", "sateesh", "ambesange", "nitk", "stanford", "intel", "iit"], text: "Founded by Sateesh Ambesange (NITK Alumni, 25+ yrs at Intel, Samsung, Philips, SanDisk; Stanford Ignite/Seed Spark & IIMA Strategy Fellow; IIT Guwahati E&ICT & JNTU Hyderabad resource person). DPIIT Startup India DIPP86007." },
];

function retrieveLocalChunks(query) {
  const q = query.toLowerCase();
  const scored = RAG_CHUNKS.map((c) => {
    let score = 0;
    c.keywords.forEach((k) => {
      if (q.includes(k)) score += 5;
    });
    q.split(/\W+/).forEach((t) => {
      if (t.length > 2 && (c.title + " " + c.text).toLowerCase().includes(t)) score += 1;
    });
    return { chunk: c, score };
  });
  scored.sort((a, b) => b.score - a.score);
  const top = scored.filter((s) => s.score > 0).slice(0, 3);
  return (top.length ? top : scored.slice(0, 2)).map((s) => s.chunk);
}

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoSrc, setLogoSrc] = useState(LOGO_LOCAL);
  const [logoFallback, setLogoFallback] = useState(false);

  const [activeSyllabusId, setActiveSyllabusId] = useState(SYLLABUS_MODULES[0].id);
  const [syllabusQuery, setSyllabusQuery] = useState("");
  const [activeSeriesIdx, setActiveSeriesIdx] = useState(0);
  const [activeRoleIdx, setActiveRoleIdx] = useState(0);
  const [targetLpa, setTargetLpa] = useState(14);
  const [roiMonths] = useState(12);

  const [ragInput, setRagInput] = useState("");
  const [ragLoading, setRagLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      mode: "Local RAG Index Ready",
      text: "Ask anything about the PragyanAI 6+6 Month AI Engineering & Innovation Program—syllabus, 5 parallel tracks, 6×100+ series, founding batch fee, or founder credentials.",
      citations: [],
    },
  ]);
  const chatEndRef = useRef(null);

  const [formState, setFormState] = useState({
    full_name: "",
    phone: "",
    email: "",
    profile: "Passed Out Graduate",
    track: "Agentic AI & Generative AI Engineer",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, ragLoading]);

  const activeSyllabus = useMemo(() => {
    const mod = SYLLABUS_MODULES.find((m) => m.id === activeSyllabusId) || SYLLABUS_MODULES[0];
    if (!syllabusQuery.trim()) return mod;
    const q = syllabusQuery.toLowerCase();
    const filtered = mod.topics.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.details.toLowerCase().includes(q) ||
        t.code.toLowerCase().includes(q)
    );
    return { ...mod, topics: filtered };
  }, [activeSyllabusId, syllabusQuery]);

  async function handleAskRAG(questionText) {
    const q = (questionText ?? ragInput).trim();
    if (!q || ragLoading) return;

    setMessages((prev) => [...prev, { role: "user", text: q }]);
    if (!questionText) setRagInput("");
    setRagLoading(true);

    const localCitations = retrieveLocalChunks(q);
    let replyText = "";
    let modeLabel = "Backend Offline • Local Guide + Direct Contact";
    let citations = localCitations;

    if (BACKEND_BASE_URL) {
      try {
        const res = await fetch(`${BACKEND_BASE_URL}/api/chat`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question: q, user_name: "React Web Visitor" }),
        });
        if (res.ok) {
          const data = await res.json();
          replyText = data.answer || "";
          modeLabel = `${data.model || "Groq + LangChain RAG"} • ${data.log_id || "Logged"}`;
          if (Array.isArray(data.citations) && data.citations.length) {
            citations = data.citations.map((c) => ({
              title: c.document,
              doc: `Source ${c.source_id}`,
              text: c.excerpt,
            }));
          }
        }
      } catch {
        // Fallback below
      }
    }

    if (!replyText) {
      replyText =
        localCitations.map((c, idx) => `[Source ${idx + 1}: ${c.title}] ${c.text}`).join("\n\n") +
        `\n\nLive AI backend is currently offline. Contact us directly: ${CONTACT.phone} | ${CONTACT.emailPrimary}`;
    }

    setMessages((prev) => [
      ...prev,
      { role: "assistant", mode: modeLabel, text: replyText, citations },
    ]);
    setRagLoading(false);
  }

  async function handleInterestSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setSubmitResult(null);

    if (BACKEND_BASE_URL) {
      try {
        const res = await fetch(`${BACKEND_BASE_URL}/api/interest`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formState),
        });
        if (res.ok) {
          const data = await res.json();
          setSubmitResult({ ok: true, leadId: data.lead_id });
          setFormState({
            full_name: "",
            phone: "",
            email: "",
            profile: "Passed Out Graduate",
            track: "Agentic AI & Generative AI Engineer",
            message: "",
          });
          setSubmitting(false);
          return;
        }
      } catch {
        // Offline fallback
      }
    }

    setSubmitResult({ ok: false, offline: true });
    setSubmitting(false);
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased">
      <header className="sticky top-0 z-50 bg-slate-950/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-4">
          <a href="#overview" className="flex items-center gap-3 shrink-0">
            <div className="bg-white rounded-xl px-2.5 py-1.5 flex items-center shadow-sm">
              {!logoFallback ? (
                <img
                  src={logoSrc}
                  alt="PragyanAI - Grow with Gyan"
                  className="h-8 w-auto object-contain"
                  onError={() => {
                    if (logoSrc === LOGO_LOCAL) setLogoSrc(LOGO_GITHUB);
                    else setLogoFallback(true);
                  }}
                />
              ) : (
                <span className="font-black text-slate-950 tracking-wider text-sm">
                  PRAGYAN <span className="text-orange-600">AI</span>
                </span>
              )}
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-1 text-sm font-medium">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <a
              href="#apply"
              className="bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white text-sm font-bold px-4 py-2.5 rounded-xl shadow-lg shadow-orange-500/20 transition"
            >
              Submit Interest
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation"
            className="lg:hidden p-2.5 rounded-xl text-slate-200 hover:bg-white/10"
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>

        {mobileOpen && (
          <div className="lg:hidden bg-slate-950 border-t border-white/10 px-4 py-4 space-y-1.5">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-white/10"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#apply"
              onClick={() => setMobileOpen(false)}
              className="block text-center mt-2 bg-orange-500 text-white font-bold py-3 rounded-xl text-sm"
            >
              Submit Interest
            </a>
          </div>
        )}
      </header>

      <section
        id="overview"
        className="relative bg-[#070B14] text-white py-20 lg:py-28 overflow-hidden"
      >
        {/* Subtle Architectural Grid & Ambient Glow */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #94a3b8 1px, transparent 1px), linear-gradient(to bottom, #94a3b8 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="pointer-events-none absolute -top-32 left-1/4 w-[32rem] h-[32rem] bg-orange-500/20 rounded-full blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-32 right-1/4 w-[32rem] h-[32rem] bg-cyan-500/15 rounded-full blur-[120px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-7">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.06] border border-white/15 backdrop-blur-md text-orange-300 text-xs font-bold uppercase tracking-wider shadow-lg">
              <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
              Founding Batch • 6+6 Month AI Engineering &amp; Innovation Program
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-black tracking-tight leading-[1.05]">
              Build Production AI.{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-300 to-cyan-300">
                Launch MVPs &amp; Research.
              </span>
            </h1>

            <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
              An intensive 12-month career accelerator powered by our{" "}
              <strong className="text-white">30:70 Theory-to-Practice</strong> model,{" "}
              <strong className="text-orange-300">6×100+ Activities</strong>, and{" "}
              <strong className="text-cyan-300">6 Mandatory Deliverables</strong> across 5 parallel tracks.
            </p>

            <div className="flex flex-wrap gap-3.5 pt-1">
              <a
                href="#apply"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-slate-950 font-extrabold px-7 py-3.5 rounded-2xl shadow-lg shadow-orange-500/30 transition transform hover:-translate-y-0.5 text-sm sm:text-base"
              >
                Reserve Founding Seat →
              </a>
              <a
                href="#syllabus"
                className="inline-flex items-center gap-2 bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 text-white font-semibold px-6 py-3.5 rounded-2xl backdrop-blur-md transition text-sm sm:text-base"
              >
                Explore Syllabus
              </a>
              <a
                href="#rag"
                className="inline-flex items-center gap-2 bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/30 text-cyan-200 font-semibold px-6 py-3.5 rounded-2xl transition text-sm sm:text-base"
              >
                Ask RAG AI
              </a>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 pt-4">
              {[
                { k: "1,000+", v: "Learning Hours", accent: "text-orange-400" },
                { k: "600+", v: "6×100+ Series", accent: "text-cyan-300" },
                { k: "6 × 6", v: "Deliverables", accent: "text-emerald-300" },
                { k: "₹6–25L", v: "Salary Band", accent: "text-amber-300" },
              ].map((s) => (
                <div
                  key={s.v}
                  className="bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-white/25 rounded-2xl p-4 backdrop-blur-sm transition"
                >
                  <div className={`text-2xl font-black tracking-tight ${s.accent}`}>{s.k}</div>
                  <div className="text-xs text-slate-400 mt-1 font-medium">{s.v}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-gradient-to-b from-white/[0.08] to-white/[0.02] backdrop-blur-2xl border border-white/15 rounded-[2rem] p-6 shadow-2xl space-y-5">
              <div className="relative h-56 rounded-2xl overflow-hidden bg-slate-900 border border-white/10 group">
                <img
                  src="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80"
                  alt="AI Engineering & Neural Architecture"
                  className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-[#070B14]/40 to-transparent flex items-end p-5">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-widest text-orange-400">
                      Founding Batch • First 100 Seats
                    </span>
                    <div className="text-lg font-extrabold text-white mt-0.5">
                      Agentic AI, GenAI, CV, ML &amp; Full Stack
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5 text-sm">
                <div className="flex items-center justify-between bg-white/[0.05] px-4 py-3 rounded-xl border border-white/10">
                  <span className="text-slate-300">Phase 1 (Months 1–6)</span>
                  <span className="font-bold text-cyan-300">Core + 5 Parallel Tracks</span>
                </div>
                <div className="flex items-center justify-between bg-white/[0.05] px-4 py-3 rounded-xl border border-white/10">
                  <span className="text-slate-300">Phase 2 (Months 7–12)</span>
                  <span className="font-bold text-orange-300">MVPs, Papers &amp; Careers</span>
                </div>
                <div className="flex items-center justify-between bg-white/[0.05] px-4 py-3 rounded-xl border border-white/10">
                  <span className="text-slate-300">Founder &amp; Mentor</span>
                  <span className="font-bold text-emerald-300">Sateesh Ambesange (NITK)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="media" className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-orange-600 bg-orange-50 px-3 py-1 rounded-full">
                Media &amp; Brochures
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-3">
                Video Walkthrough, Audio Deep-Dive &amp; PDFs
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md">
              Both PDFs are served from your public/dist folder on Netlify.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 bg-slate-950 rounded-3xl overflow-hidden border border-slate-800 shadow-lg">
              <div className="aspect-video w-full">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/Kk7CxtadiCQ?rel=0"
                  title="PragyanAI Program Video Overview"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="p-4 px-6 flex items-center justify-between text-white text-sm">
                <span className="font-bold">Official Program Walkthrough</span>
                <a href="https://youtu.be/Kk7CxtadiCQ" target="_blank" rel="noopener noreferrer" className="text-orange-400 hover:text-orange-300 font-semibold text-xs">
                  Open on YouTube ↗
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 bg-slate-900 text-white rounded-3xl overflow-hidden border border-slate-800 shadow-lg flex flex-col justify-between">
              <div className="aspect-video w-full bg-black">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/IG-xto0ob44?rel=0"
                  title="PragyanAI Audio Deep-Dive"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">Audio Briefing</span>
                  <h3 className="text-lg font-bold mt-1">How Our Program Is Different</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a href={PDF_PITCH_URL} download="PragyanAI-Passed-Out-Student-Program-Pitch.pdf" className="text-center bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold py-2.5 px-3 rounded-xl transition">
                    Download Pitch PDF (64p)
                  </a>
                  <a href={PDF_ECOSYSTEM_URL} download="PragyanAI-How-We-Are-Different-Ecosystem.pdf" className="text-center bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-2.5 px-3 rounded-xl transition">
                    Download Ecosystem PDF (21p)
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {NOTEBOOKLM_GUIDES.map((g) => (
              <a key={g.url} href={g.url} target="_blank" rel="noopener noreferrer" className="group bg-slate-50 hover:bg-white border border-slate-200 hover:border-orange-400 rounded-2xl p-5 transition shadow-sm hover:shadow-md">
                <span className="text-[11px] font-bold uppercase tracking-wider text-orange-600">{g.tag} • NotebookLM</span>
                <h3 className="font-bold text-slate-900 mt-1 group-hover:text-orange-600 transition">{g.title}</h3>
                <p className="text-xs text-slate-600 mt-1.5">{g.desc}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="syllabus" className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full">Curriculum Blueprint</span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-3">Interactive Program Syllabus</h2>
            </div>
            <input
              type="text"
              value={syllabusQuery}
              onChange={(e) => setSyllabusQuery(e.target.value)}
              placeholder="Filter topics (e.g., RAG, MCP, YOLO, SQL, LoRA)..."
              className="w-full lg:w-80 bg-white border border-slate-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 rounded-xl px-4 py-2.5 text-sm outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {SYLLABUS_MODULES.map((m) => {
              const active = m.id === activeSyllabusId;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setActiveSyllabusId(m.id)}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
                    active ? "bg-slate-950 text-white shadow ring-2 ring-orange-500" : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {m.title}
                </button>
              );
            })}
          </div>

          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-orange-600">{activeSyllabus.phase} • {activeSyllabus.duration}</span>
                <h3 className="text-2xl font-black text-slate-900 mt-1">{activeSyllabus.title}</h3>
              </div>
              <span className={`px-3.5 py-1.5 rounded-xl text-white text-xs font-bold bg-gradient-to-r ${activeSyllabus.color}`}>{activeSyllabus.badge}</span>
            </div>

            {activeSyllabus.topics.length === 0 ? (
              <p className="text-sm text-slate-500 py-6 text-center">No topics match &ldquo;{syllabusQuery}&rdquo; in this module.</p>
            ) : (
              <div className="grid md:grid-cols-2 gap-4">
                {activeSyllabus.topics.map((t) => (
                  <div key={t.code} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-slate-300 transition">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-blue-700 bg-blue-100 px-2.5 py-0.5 rounded-md">{t.code}</span>
                      <span className="text-xs font-bold text-slate-500">{t.hours}</span>
                    </div>
                    <h4 className="text-base font-bold text-slate-900 mt-2.5">{t.name}</h4>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">{t.details}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <section id="ecosystem" className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-orange-600 bg-orange-50 px-3 py-1 rounded-full">600+ Activities</span>
              <h2 className="text-3xl font-black text-slate-900">The 6 × 100+ Learning Framework</h2>
              <div className="grid grid-cols-2 gap-2.5 pt-2">
                {SERIES_6X100.map((s, idx) => (
                  <button
                    key={s.num}
                    type="button"
                    onClick={() => setActiveSeriesIdx(idx)}
                    className={`text-left p-3.5 rounded-2xl border text-xs font-bold transition ${
                      idx === activeSeriesIdx ? "bg-slate-950 text-white border-orange-500 shadow" : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    <div className="text-orange-400">Series {s.num}</div>
                    <div className="mt-0.5 line-clamp-1">{s.title}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 bg-slate-950 text-white rounded-3xl p-8 shadow-xl space-y-5">
              <div className="flex items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-lg bg-orange-500/20 text-orange-300 text-xs font-bold">Series {SERIES_6X100[activeSeriesIdx].num}</span>
                <span className="text-xs font-bold text-emerald-400">Outcome: {SERIES_6X100[activeSeriesIdx].outcome}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black">{SERIES_6X100[activeSeriesIdx].title}</h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">{SERIES_6X100[activeSeriesIdx].desc}</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {DELIVERABLES_6.map((d) => (
              <div key={d.title} className="bg-slate-50 border border-slate-200 rounded-2xl p-5 flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-slate-950 text-orange-400 font-black text-lg flex items-center justify-center shrink-0">{d.count}</div>
                <div>
                  <h4 className="font-bold text-slate-900">{d.title}</h4>
                  <p className="text-xs text-slate-600 mt-1">{d.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div>
            <h3 className="text-xl font-black text-slate-900 mb-4">10 Industry Domains for Applied AI</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {DOMAINS_10.map((dom) => (
                <div key={dom.name} className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
                  <div className="text-sm font-bold text-slate-900">{dom.name}</div>
                  <div className="text-xs text-slate-500 mt-1">{dom.useCase}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="careers" className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">Career Pathways</span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-3">8 High-Impact AI Job Roles</h2>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-2">
              {JOB_ROLES.map((r, idx) => (
                <button
                  key={r.role}
                  type="button"
                  onClick={() => setActiveRoleIdx(idx)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-bold flex items-center justify-between transition ${
                    idx === activeRoleIdx ? "bg-slate-950 text-white shadow ring-2 ring-orange-500" : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  <span>0{idx + 1}. {r.role}</span>
                  <span className="text-xs text-orange-400">{r.salary}</span>
                </button>
              ))}
            </div>

            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-7 sm:p-8 shadow-sm space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-lg bg-blue-50 text-blue-700 text-xs font-bold">{JOB_ROLES[activeRoleIdx].zone}</span>
                <span className="px-3 py-1 rounded-lg bg-orange-50 text-orange-700 text-xs font-bold">Benchmark: {JOB_ROLES[activeRoleIdx].salary}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900">{JOB_ROLES[activeRoleIdx].role}</h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">{JOB_ROLES[activeRoleIdx].desc}</p>
              <div className="flex flex-wrap gap-2 pt-2">
                {JOB_ROLES[activeRoleIdx].stack.map((tag) => (
                  <span key={tag} className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-800 text-xs font-semibold">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive ROI & Salary Calculator */}
      <section id="roi" className="py-20 bg-gradient-to-br from-indigo-950 via-slate-950 to-slate-900 text-white border-b border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-300 bg-cyan-500/15 border border-cyan-400/30 px-3 py-1 rounded-full">
              Interactive Estimator
            </span>
            <h2 className="text-3xl sm:text-4xl font-black mt-3">Program Investment &amp; ROI Calculator</h2>
            <p className="text-sm text-slate-300 mt-2">
              Slide to your target starting package (₹6 LPA – ₹25 LPA) to estimate your Founding Batch payback period.
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-xl border border-white/15 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <label htmlFor="lpa-slider" className="text-sm font-bold text-slate-200">
                Target Annual CTC (LPA)
              </label>
              <span className="text-3xl font-black text-orange-400">₹{targetLpa} LPA</span>
            </div>

            <input
              id="lpa-slider"
              type="range"
              min={6}
              max={25}
              step={1}
              value={targetLpa}
              onChange={(e) => setTargetLpa(Number(e.target.value))}
              className="w-full accent-orange-500 cursor-pointer h-2.5 bg-white/15 rounded-lg"
            />
            <div className="flex justify-between text-xs text-slate-400">
              <span>₹6 LPA</span>
              <span>₹15 LPA</span>
              <span>₹25 LPA</span>
            </div>

            <div className="grid sm:grid-cols-3 gap-4 pt-2">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center">
                <div className="text-xs text-slate-400 uppercase font-bold">Total Founding Fee</div>
                <div className="text-2xl font-black text-white mt-1">₹1.00 Lakh</div>
                <div className="text-[11px] text-slate-400 mt-0.5">₹50K + ₹50K after placement</div>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center">
                <div className="text-xs text-slate-400 uppercase font-bold">Approx. Monthly Gross</div>
                <div className="text-2xl font-black text-cyan-400 mt-1">
                  ₹{((targetLpa * 100000) / roiMonths / 1000).toFixed(0)}K
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">Before taxes/deductions</div>
              </div>
              <div className="bg-gradient-to-br from-emerald-500/20 to-teal-500/10 border border-emerald-400/30 rounded-2xl p-4 text-center">
                <div className="text-xs text-emerald-300 uppercase font-bold">Est. Fee Payback</div>
                <div className="text-2xl font-black text-emerald-400 mt-1">
                  ~{Math.max(1, (1 / (targetLpa / 12))).toFixed(1)} mo
                </div>
                <div className="text-[11px] text-slate-300 mt-0.5">First-year value: {targetLpa}x</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="rag" className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-orange-600 bg-orange-50 px-3 py-1 rounded-full">Document Q&amp;A</span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-3">PragyanAI RAG Assistant</h2>
          </div>

          <div className="bg-slate-950 text-white rounded-3xl border border-slate-800 shadow-2xl overflow-hidden">
            <div className="px-5 py-3.5 bg-white/5 border-b border-white/10 flex flex-wrap gap-2">
              {["How is PragyanAI different?", "Founding batch fee & ROI?", "Explain 30:70 model & 5 tracks", "Founder credentials"].map((chip) => (
                <button key={chip} type="button" onClick={() => handleAskRAG(chip)} className="text-xs bg-white/10 hover:bg-orange-500/20 border border-white/10 px-3 py-1.5 rounded-full text-slate-200 transition">
                  {chip}
                </button>
              ))}
            </div>

            <div className="p-5 space-y-4 h-96 overflow-y-auto">
              {messages.map((m, idx) => (
                <div key={idx} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-2xl rounded-2xl px-4 py-3 text-sm whitespace-pre-line leading-relaxed ${m.role === "user" ? "bg-gradient-to-r from-orange-500 to-amber-600 text-white rounded-tr-none" : "bg-white/10 border border-white/10 text-slate-200 rounded-tl-none"}`}>
                    {m.mode && <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 mb-1">{m.mode}</div>}
                    <div>{m.text}</div>
                  </div>
                </div>
              ))}
              {ragLoading && <div className="text-xs text-slate-400 italic">Retrieving PDF context...</div>}
              <div ref={chatEndRef} />
            </div>

            <form onSubmit={(e) => { e.preventDefault(); handleAskRAG(); }} className="p-4 bg-white/5 border-t border-white/10 flex gap-3">
              <input
                type="text"
                value={ragInput}
                onChange={(e) => setRagInput(e.target.value)}
                placeholder="Ask about syllabus, tracks, fees, MVPs, or contact..."
                className="flex-1 bg-slate-900 border border-white/15 focus:border-orange-500 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-400 outline-none"
              />
              <button type="submit" disabled={ragLoading} className="bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white font-bold px-5 py-3 rounded-xl text-sm transition disabled:opacity-50">
                Ask
              </button>
            </form>
          </div>
        </div>
      </section>

      <section id="pricing" className="py-20 bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white/5 border border-orange-500/30 rounded-3xl p-7 space-y-4">
              <span className="inline-block bg-orange-500 text-white text-xs font-extrabold px-3 py-1 rounded-full uppercase">Founding Batch • First 100</span>
              <h2 className="text-3xl font-black">₹1,00,000 Total Value</h2>
              <p className="text-xs text-slate-300">Discounted from standard <span className="line-through">₹1,50,000</span></p>
              <div className="space-y-2.5 text-sm pt-2">
                <div className="flex justify-between bg-white/5 p-3.5 rounded-xl"><span>Initial Training Fee</span><strong className="text-orange-400">₹50,000</strong></div>
                <div className="flex justify-between bg-white/5 p-3.5 rounded-xl"><span>Success Fee (After Placement)</span><strong className="text-cyan-400">₹50,000</strong></div>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 space-y-2 text-sm">
              <div className="font-bold text-orange-400">{CONTACT.founder}</div>
              <div className="text-xs text-slate-400">{CONTACT.role}</div>
              <div className="pt-2 space-y-1 text-slate-200">
                <div>Phone / WhatsApp: <a href="tel:+919741007422" className="underline text-cyan-300">{CONTACT.phone}</a></div>
                <div className="break-all">Email: {CONTACT.emailPrimary}</div>
                <div className="break-all">Alt: {CONTACT.emailSecondary}</div>
              </div>
            </div>
          </div>

          <div id="apply" className="lg:col-span-7 bg-white text-slate-900 rounded-3xl p-7 sm:p-8 shadow-2xl">
            <h3 className="text-2xl font-black">Submit Interest</h3>
            <p className="text-sm text-slate-500 mt-1">Schedule counseling and receive the full 6+6 month roadmap.</p>

            <form onSubmit={handleInterestSubmit} className="mt-6 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <input type="text" required value={formState.full_name} onChange={(e) => setFormState({ ...formState, full_name: e.target.value })} placeholder="Full Name *" className="px-4 py-3 rounded-xl border border-slate-300 text-sm outline-none focus:ring-2 focus:ring-orange-500" />
                <input type="tel" required value={formState.phone} onChange={(e) => setFormState({ ...formState, phone: e.target.value })} placeholder="Phone / WhatsApp *" className="px-4 py-3 rounded-xl border border-slate-300 text-sm outline-none focus:ring-2 focus:ring-orange-500" />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <input type="email" required value={formState.email} onChange={(e) => setFormState({ ...formState, email: e.target.value })} placeholder="Email Address *" className="px-4 py-3 rounded-xl border border-slate-300 text-sm outline-none focus:ring-2 focus:ring-orange-500" />
                <select value={formState.profile} onChange={(e) => setFormState({ ...formState, profile: e.target.value })} className="px-4 py-3 rounded-xl border border-slate-300 text-sm bg-white outline-none focus:ring-2 focus:ring-orange-500">
                  <option>Passed Out Graduate</option>
                  <option>Final Year Student</option>
                  <option>Working Professional</option>
                  <option>College / Institution</option>
                </select>
              </div>
              <select value={formState.track} onChange={(e) => setFormState({ ...formState, track: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm bg-white outline-none focus:ring-2 focus:ring-orange-500">
                <option>Agentic AI &amp; Generative AI Engineer</option>
                <option>Full Stack AI Developer</option>
                <option>AI Solutions &amp; MLOps Engineer</option>
                <option>Computer Vision &amp; Deep Learning Engineer</option>
                <option>Data Science &amp; Business Intelligence</option>
              </select>
              <textarea rows={3} value={formState.message} onChange={(e) => setFormState({ ...formState, message: e.target.value })} placeholder="Goals or questions (optional)..." className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm outline-none focus:ring-2 focus:ring-orange-500" />
              <button type="submit" disabled={submitting} className="w-full bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white font-bold py-4 rounded-2xl shadow-lg transition disabled:opacity-60">
                {submitting ? "Submitting..." : "Submit Interest"}
              </button>
            </form>

            {submitResult?.ok && (
              <div className="mt-5 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm">
                Logged successfully (Ref: <strong>{submitResult.leadId}</strong>). Direct contact: <strong>{CONTACT.phone}</strong>.
              </div>
            )}

            {submitResult?.offline && (
              <div className="mt-5 p-4 rounded-2xl bg-amber-50 border border-amber-300 text-slate-900 text-sm space-y-2">
                <div className="font-bold">Backend Offline — Contact Us Directly</div>
                <div className="flex flex-wrap gap-2">
                  <a href="tel:+919741007422" className="bg-slate-950 text-white text-xs font-bold px-3.5 py-2 rounded-xl">Call {CONTACT.phone}</a>
                  <a href={CONTACT.waLink} target="_blank" rel="noopener noreferrer" className="bg-emerald-600 text-white text-xs font-bold px-3.5 py-2 rounded-xl">WhatsApp</a>
                  <a href={`mailto:${CONTACT.emailPrimary},${CONTACT.emailSecondary}`} className="bg-orange-500 text-white text-xs font-bold px-3.5 py-2 rounded-xl">Email Team</a>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
