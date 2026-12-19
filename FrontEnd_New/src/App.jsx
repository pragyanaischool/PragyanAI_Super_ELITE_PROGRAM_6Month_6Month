import React, { useState, useMemo, useRef, useEffect } from "react";

// Backend ONLY used for AI Chat (/api/chat) & Submit Interest (/api/interest)
const BACKEND_BASE_URL = ""; // e.g., "https://pragyanai-rag-api.onrender.com"
const LOGO_LOCAL = "/PragyanAI_Transperent.png";
const LOGO_GITHUB =
  "/PragyanAI_Transperent.png";
const PDF_PITCH_URL = "/Passed%20Out%20Student%20Program%20-%20Pitch.pdf";
const PDF_ECOSYSTEM_URL =
  "/PragyanAI%20-%206%20Month%20Plus%206%20Months%20-%20Unique%20Programs.pdf";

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
  { id: "ecosystem", label: "6×100+" },
  { id: "careers", label: "Job Roles" },
  { id: "roi", label: "ROI" },
  { id: "rag", label: "Ask AI" },
  { id: "faq", label: "FAQs" },
];

const SYLLABUS_MODULES = [
  {
    id: "phase-0",
    phase: "Phase 0 • Foundation",
    title: "Python Full Stack & Core",
    duration: "Months 1–2",
    badge: "Common for All",
    color: "from-blue-600 to-cyan-500",
    topics: [
      { code: "PF-101", name: "Python & Software Engineering", hours: "60h", details: "OOP, async Python, type hints, unit testing, Git workflows, clean architecture." },
      { code: "PF-102", name: "Frontend & REST APIs", hours: "65h", details: "HTML5, Tailwind CSS, JavaScript, React components, FastAPI, Flask & Django APIs." },
      { code: "PF-103", name: "Databases & Vector DBs", hours: "50h", details: "SQL, PostgreSQL, MongoDB, Redis caching, indexing, embeddings & vector DB basics." },
      { code: "PF-104", name: "Math for AI & 200+ DSA", hours: "75h", details: "Linear algebra, calculus, probability, optimization, complexity & interview prep." },
    ],
  },
  {
    id: "track-1",
    phase: "Track 01 • Parallel",
    title: "Data Science & BI",
    duration: "Months 3–6",
    badge: "Analytics & BI",
    color: "from-emerald-600 to-teal-500",
    topics: [
      { code: "DS-201", name: "Statistical Inference & EDA", hours: "55h", details: "Hypothesis testing, distributions, Pandas/NumPy pipelines, anomaly & cohort analysis." },
      { code: "BI-202", name: "BI Storytelling & Pipelines", hours: "50h", details: "Executive dashboards, ETL orchestration, Spark fundamentals & KPI governance." },
    ],
  },
  {
    id: "track-2",
    phase: "Track 02 • Parallel",
    title: "Machine Learning",
    duration: "Months 3–6",
    badge: "Predictive AI",
    color: "from-indigo-600 to-blue-500",
    topics: [
      { code: "ML-301", name: "Supervised & Ensembles", hours: "65h", details: "Linear/logistic models, XGBoost, LightGBM, clustering, feature engineering & tuning." },
      { code: "ML-302", name: "Time Series & XAI", hours: "60h", details: "Forecasting, association rules, AutoML, SHAP/LIME explainability & drift detection." },
    ],
  },
  {
    id: "track-3",
    phase: "Track 03 • Parallel",
    title: "Deep Learning & Vision",
    duration: "Months 4–7",
    badge: "Vision & Edge",
    color: "from-purple-600 to-fuchsia-500",
    topics: [
      { code: "CV-401", name: "CNNs, YOLO & Segmentation", hours: "70h", details: "Transfer learning, OpenCV, medical imaging triage, semiconductor defect detection." },
      { code: "CV-402", name: "Vision Transformers & Edge", hours: "55h", details: "ViT, CLIP, OCR/document vision, Jetson/Edge AI quantization & optimization." },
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
      { code: "NL-501", name: "Embeddings & Hybrid RAG", hours: "60h", details: "Chunking strategies, hybrid retrieval, rerankers, citation grounding & evaluation." },
      { code: "NL-502", name: "Speech & Enterprise Bots", hours: "50h", details: "ASR/TTS integration, intent routing, guardrails, latency tuning & memory." },
    ],
  },
  {
    id: "track-5",
    phase: "Track 05 • Frontier",
    title: "GenAI & Agentic AI",
    duration: "Months 6–12",
    badge: "Autonomous AI",
    color: "from-orange-500 to-amber-500",
    topics: [
      { code: "AG-601", name: "LLM Fine-Tuning & Evals", hours: "70h", details: "LoRA/QLoRA, hallucination testing, prompt versioning, observability & FinOps." },
      { code: "AG-602", name: "Multi-Agent & MCP", hours: "85h", details: "Tool-calling agents, planner-executor graphs, Model Context Protocol & MVPs." },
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
  { role: "Full Stack AI Developer", salary: "₹6 – ₹15 LPA", zone: "Builders & Catalysts", desc: "Ship end-to-end AI SaaS products with React frontends, FastAPI backends, SQL/Auth, and cloud CI/CD.", stack: ["React", "JavaScript", "FastAPI", "PostgreSQL", "Docker", "Cloud"] },
  { role: "AI Solutions & MLOps Engineer", salary: "₹8 – ₹20 LPA", zone: "Builders & Catalysts", desc: "Scale, monitor, secure, and optimize production ML/LLM systems with Kubernetes, telemetry, and FinOps.", stack: ["Kubernetes", "LLMOps", "CI/CD", "Observability", "System Design", "AWS/GCP"] },
  { role: "Computer Vision Engineer", salary: "₹8 – ₹18 LPA", zone: "The Intelligence Core", desc: "Develop object detection, segmentation, medical triage, and semiconductor defect inspection systems.", stack: ["PyTorch", "YOLO", "OpenCV", "Vision Transformers", "Edge AI"] },
  { role: "NLP & Conversational AI", salary: "₹8 – ₹18 LPA", zone: "The Intelligence Core", desc: "Engineer intelligent document processors, voice agents, semantic search, and multilingual assistants.", stack: ["Transformers", "Embeddings", "Speech AI", "Semantic Search", "APIs"] },
  { role: "Machine Learning Engineer", salary: "₹8 – ₹16 LPA", zone: "The Intelligence Core", desc: "Train, benchmark, and deploy tabular, time-series, anomaly detection, and recommendation models.", stack: ["XGBoost", "Time Series", "AutoML", "Feature Stores", "SHAP/XAI"] },
  { role: "Data Scientist", salary: "₹6 – ₹15 LPA", zone: "The Data Foundation", desc: "Turn complex business data into statistical insights, BI dashboards, and decision-grade forecasts.", stack: ["Statistics", "SQL", "Pandas", "BI Dashboards", "Experimentation"] },
];

const DOMAINS_10 = [
  { name: "Healthcare", useCase: "Medical imaging triage & analytics" },
  { name: "FinTech", useCase: "Fraud detection & risk agents" },
  { name: "Semiconductor", useCase: "Chip defect & yield optimization" },
  { name: "EV & Energy", useCase: "Battery health & demand forecasting" },
  { name: "Agriculture", useCase: "Crop disease CV & precision advisory" },
  { name: "Cybersecurity", useCase: "Threat detection & SOC agents" },
  { name: "Manufacturing 4.0", useCase: "Predictive maintenance & robotics" },
  { name: "Retail", useCase: "Recommenders & shopping agents" },
  { name: "EdTech", useCase: "Agentic AI tutors & assessments" },
  { name: "Smart Cities", useCase: "Traffic intelligence & automation" },
];

const NOTEBOOKLM_GUIDES = [
  { tag: "Guide 01", title: "Vision & 6×100+ Ecosystem", url: "https://notebooklm.link.google/hlhFJHcr65ik", desc: "6-way learning cycle, differentiation & deliverables." },
  { tag: "Guide 02", title: "Syllabus, Tracks & Levels", url: "https://notebooklm.link.google/uOVDgT4DMVra", desc: "8 skill pillars, 5 parallel tracks & 6 project levels." },
  { tag: "Guide 03", title: "Career Outcomes & ROI", url: "https://notebooklm.link.google/kti5k3xR6CvR", desc: "Job roles, industry domains & founding batch value." },
  { tag: "Guide 04", title: "Interactive FAQ Studio", url: "https://notebooklm.link.google/1jIxfDmwLrT8", desc: "Deep-dive audio briefings & structured program Q&A." },
];

const FAQS = [
  { q: "Who can apply for the Super ELITE Program?", a: "The program is designed for engineering graduates and passed-out students who want to build practical skills in AI engineering. Final eligibility and cohort selection are confirmed by PragyanAI during the admission interaction." },
  { q: "How is the 6+6 month program structured?", a: "The first six months focus on intensive learning, foundations and advanced AI tracks. The next six months focus on internship, real-world projects, research, MVP development and career acceleration." },
  { q: "Will I work on real-world projects?", a: "The program highlights 100+ real-world project opportunities, hackathons, research activities and MVP development. Project allocation and outcomes depend on participation and performance." },
  { q: "What happens if the AI assistant is offline?", a: "The Ask AI section includes a local information fallback. You can also contact the PragyanAI team directly by phone, WhatsApp or email." },
  { q: "How do I apply or ask for counselling?", a: "Use the Apply Now form, or contact the PragyanAI team using the phone, WhatsApp and email links on this page." },
];

const RAG_CHUNKS = [
  { title: "How PragyanAI Differs (10X vs 1X)", keywords: ["different", "traditional", "10x", "unique", "compare", "ecosystem"], text: "PragyanAI combines technical education, engineering practice, research exploration, product development, entrepreneurship, and career readiness across 6 dimensions: LEARN, EXPLORE, BUILD, RESEARCH, INNOVATE, and EXCEL." },
  { title: "6+6 Month Architecture & 5 Tracks", keywords: ["6+6", "month", "phase", "tracks", "parallel", "duration", "syllabus"], text: "Phase 1 (Months 1–6) builds Python Full Stack foundations + 5 parallel tracks (Data Science & BI, ML, DL & CV, NLP, GenAI & Agentic AI). Phase 2 (Months 7–12) delivers domain capstones, MVPs, research papers, and career acceleration." },
  { title: "30:70 Theory-to-Practice Model", keywords: ["30:70", "theory", "practice", "faculty", "mentors", "labs"], text: "30% expert-led theory (Senior faculty with 10+ yrs exp / PhDs + Junior faculty) paired with 70% hands-on practice using AI partners, peer reviews, and mentor feedback." },
  { title: "Founding Batch Fee & Salary ROI", keywords: ["fee", "fees", "cost", "price", "salary", "lpa", "roi", "founding"], text: "Founding Batch (First 100): ₹50,000 Initial Training Fee + ₹50,000 Success Fee after placement (Total ₹1,00,000 vs ₹1,50,000 standard). Salary potential: ₹6–15 LPA (AI), ₹8–18 LPA (GenAI), ₹10–25 LPA (Agentic AI)." },
  { title: "Founder Credentials & Recognition", keywords: ["founder", "sateesh", "ambesange", "nitk", "stanford", "intel", "iit"], text: "Founded by Sateesh Ambesange (NITK Alumni, 25+ yrs at Intel, Samsung, Philips, SanDisk; Stanford Ignite/Seed Spark & IIMA Strategy Fellow; IIT Guwahati E&ICT & JNTU Hyderabad resource person). DPIIT Startup India DIPP86007." },
];

function retrieveLocalChunks(query) {
  const q = query.toLowerCase();
  const scored = RAG_CHUNKS.map((c) => {
    let score = 0;
    c.keywords.forEach((k) => { if (q.includes(k)) score += 5; });
    q.split(/\W+/).forEach((t) => { if (t.length > 2 && (c.title + " " + c.text).toLowerCase().includes(t)) score += 1; });
    return { chunk: c, score };
  });
  scored.sort((a, b) => b.score - a.score);
  const top = scored.filter((s) => s.score > 0).slice(0, 3);
  return (top.length ? top : scored.slice(0, 2)).map((s) => s.chunk);
}

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("overview");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [logoSrc, setLogoSrc] = useState(LOGO_LOCAL);
  const [logoFallback, setLogoFallback] = useState(false);

  const [activeSyllabusId, setActiveSyllabusId] = useState(SYLLABUS_MODULES[0].id);
  const [syllabusQuery, setSyllabusQuery] = useState("");
  const [activeSeriesIdx, setActiveSeriesIdx] = useState(0);
  const [activeRoleIdx, setActiveRoleIdx] = useState(0);
  const [targetLpa, setTargetLpa] = useState(14);

  const [ragInput, setRagInput] = useState("");
  const [ragLoading, setRagLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      mode: "Local RAG Index Ready",
      text: "Ask anything about the PragyanAI 6+6 Month AI Engineering & Innovation Program—syllabus, 5 parallel tracks, 6×100+ series, founding batch fee, or founder credentials.",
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

  useEffect(() => {
    const updatePagePosition = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0);
      const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
      let current = "overview";
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= 150) current = section.id;
      });
      setActiveNav(current);
    };
    window.addEventListener("scroll", updatePagePosition, { passive: true });
    updatePagePosition();
    return () => window.removeEventListener("scroll", updatePagePosition);
  }, []);

  const activeSyllabus = useMemo(() => {
    const mod = SYLLABUS_MODULES.find((m) => m.id === activeSyllabusId) || SYLLABUS_MODULES[0];
    if (!syllabusQuery.trim()) return mod;
    const q = syllabusQuery.toLowerCase();
    return {
      ...mod,
      topics: mod.topics.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.details.toLowerCase().includes(q) ||
          t.code.toLowerCase().includes(q)
      ),
    };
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

    setMessages((prev) => [...prev, { role: "assistant", mode: modeLabel, text: replyText }]);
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
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 bg-slate-950/95 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-slate-950/10">
        <div className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-orange-500 via-amber-300 to-cyan-400 transition-[width] duration-150" style={{ width: `${scrollProgress}%` }} />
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

          <nav className="hidden lg:flex items-center gap-1 text-sm font-semibold" aria-label="Main navigation">
            {NAV_ITEMS.filter((item) => item.id !== "faq").map((item) => (
              <a key={item.id} href={`#${item.id}`} aria-current={activeNav === item.id ? "location" : undefined}
                className={`nav-link px-3 py-2 rounded-xl transition ${activeNav === item.id ? "text-white bg-white/10 nav-active" : "text-slate-300 hover:text-white hover:bg-white/10"}`}>
                {item.label}
              </a>
            ))}
            <div className="relative group">
              <button type="button" className="px-3 py-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition inline-flex items-center gap-1">Explore <span className="text-xs">▾</span></button>
              <div className="invisible opacity-0 translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0 transition absolute right-0 top-full mt-2 w-60 rounded-2xl border border-white/10 bg-slate-900 p-2 shadow-2xl">
                {[{id:"ecosystem",label:"6×100+ Ecosystem",sub:"Learn • Build • Innovate"},{id:"careers",label:"Career Pathways",sub:"Explore AI job roles"},{id:"roi",label:"ROI Calculator",sub:"Estimate salary scenarios"},{id:"faq",label:"Frequently Asked Questions",sub:"Admissions & program details"}].map(link => <a key={link.id} href={`#${link.id}`} className="block rounded-xl px-3 py-3 hover:bg-white/10"><span className="block text-sm text-white font-bold">{link.label}</span><span className="block text-xs text-slate-400 mt-0.5">{link.sub}</span></a>)}
              </div>
            </div>
          </nav>

          <a
            href="#apply"
            className="hidden md:inline-flex bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white text-sm font-bold px-4 py-2.5 rounded-xl transition shadow-lg"
          >
            Apply Now
          </a>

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
                className={`block px-4 py-3 rounded-xl text-sm font-semibold transition ${activeNav === item.id ? "bg-white/10 text-white" : "text-slate-200 hover:bg-white/10"}`}
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* HERO */}
      <section
        id="overview"
        className="hero-shell relative bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 text-white py-20 lg:py-28 overflow-hidden"
      >
        <div className="hero-glow hero-glow-one" /><div className="hero-glow hero-glow-two" /><div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/15 border border-orange-400/30 text-orange-300 text-xs font-bold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
              Founding Batch • 6+6 Month AI Engineering &amp; Innovation Program
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08]">
              Build Production AI.{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-300 to-cyan-300">
                Launch MVPs &amp; Research.
              </span>
            </h1>
            <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
              Transform from passive learner to AI engineer with{" "}
              <strong className="text-white">30:70 Theory-to-Practice</strong>,{" "}
              <strong className="text-orange-300">6×100+ Activities</strong>, and{" "}
              <strong className="text-cyan-300">6 Mandatory Deliverables</strong>.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#apply"
                className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-slate-950 font-extrabold px-6 py-3.5 rounded-2xl text-sm sm:text-base shadow-lg transition"
              >
                Reserve Founding Seat →
              </a>
              <a
                href="#syllabus"
                className="bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold px-6 py-3.5 rounded-2xl text-sm sm:text-base transition"
              >
                Explore Syllabus
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white/5 border border-white/15 rounded-3xl p-6 shadow-2xl space-y-4">
            <div className="grid grid-cols-2 gap-3">
              {[
                { k: "1,000+", v: "Learning Hours" },
                { k: "600+", v: "6×100+ Series" },
                { k: "6 × 6", v: "Deliverables" },
                { k: "₹6–25L", v: "Salary Band" },
              ].map((s) => (
                <div key={s.v} className="bg-white/5 border border-white/10 rounded-2xl p-4">
                  <div className="text-2xl font-black text-orange-400">{s.k}</div>
                  <div className="text-xs text-slate-300 mt-0.5">{s.v}</div>
                </div>
              ))}
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-xs text-slate-300 space-y-1">
              <div className="font-bold text-white">DPIIT Startup India &amp; Startup Karnataka</div>
              <div>Founded by Sateesh Ambesange (NITK • 25+ yrs Intel, Samsung, Philips, SanDisk)</div>
            </div>
          </div>
        </div>
      </section>

      {/* MEDIA & PDFs */}
      <section id="media" className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <h2 className="text-3xl font-black text-slate-900">Video Walkthrough, Audio &amp; PDFs</h2>
          <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 bg-slate-950 rounded-3xl overflow-hidden border border-slate-800 shadow-lg">
              <div className="aspect-video w-full">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/Kk7CxtadiCQ?rel=0"
                  title="PragyanAI Video"
                  allowFullScreen
                />
              </div>
            </div>
            <div className="lg:col-span-5 bg-slate-900 text-white rounded-3xl p-6 flex flex-col justify-between space-y-4 shadow-lg">
              <div className="aspect-video w-full rounded-xl overflow-hidden bg-black">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/IG-xto0ob44?rel=0"
                  title="PragyanAI Audio"
                  allowFullScreen
                />
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={PDF_PITCH_URL}
                  download="PragyanAI-Pitch.pdf"
                  className="text-center bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold py-2.5 px-3 rounded-xl transition"
                >
                  Pitch PDF (64p)
                </a>
                <a
                  href={PDF_ECOSYSTEM_URL}
                  download="PragyanAI-Ecosystem.pdf"
                  className="text-center bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-2.5 px-3 rounded-xl transition"
                >
                  Ecosystem PDF (21p)
                </a>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {NOTEBOOKLM_GUIDES.map((g) => (
              <a
                key={g.url}
                href={g.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-50 border border-slate-200 hover:border-orange-400 rounded-2xl p-5 transition hover:shadow-md"
              >
                <span className="text-[11px] font-bold uppercase text-orange-600">{g.tag}</span>
                <h3 className="font-bold text-slate-900 mt-1">{g.title}</h3>
                <p className="text-xs text-slate-600 mt-1">{g.desc}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE SYLLABUS */}
      <section id="syllabus" className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <h2 className="text-3xl font-black text-slate-900">Interactive Syllabus</h2>
            <input
              type="text"
              value={syllabusQuery}
              onChange={(e) => setSyllabusQuery(e.target.value)}
              placeholder="Filter topics (RAG, MCP, YOLO, SQL)..."
              className="w-full lg:w-80 bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {SYLLABUS_MODULES.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setActiveSyllabusId(m.id)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
                  m.id === activeSyllabusId
                    ? "bg-slate-950 text-white ring-2 ring-orange-500"
                    : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"
                }`}
              >
                {m.title}
              </button>
            ))}
          </div>

          <div className="bg-white border border-slate-200 rounded-3xl p-6 grid md:grid-cols-2 gap-4 shadow-sm">
            {activeSyllabus.topics.length === 0 ? (
              <p className="text-sm text-slate-500 col-span-2 text-center py-6">
                No topics match &ldquo;{syllabusQuery}&rdquo; in this track.
              </p>
            ) : (
              activeSyllabus.topics.map((t) => (
                <div key={t.code} className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-blue-700">{t.code}</span>
                    <span className="text-slate-500">{t.hours}</span>
                  </div>
                  <h4 className="font-bold text-slate-900 mt-2">{t.name}</h4>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">{t.details}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* 6x100+ ECOSYSTEM */}
      <section id="ecosystem" className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 grid grid-cols-2 gap-2.5">
              {SERIES_6X100.map((s, idx) => (
                <button
                  key={s.num}
                  type="button"
                  onClick={() => setActiveSeriesIdx(idx)}
                  className={`text-left p-3.5 rounded-2xl border text-xs font-bold transition ${
                    idx === activeSeriesIdx
                      ? "bg-slate-950 text-white border-orange-500 shadow"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  <div className="text-orange-400">Series {s.num}</div>
                  <div className="mt-0.5">{s.title}</div>
                </button>
              ))}
            </div>
            <div className="lg:col-span-7 bg-slate-950 text-white rounded-3xl p-8 space-y-3 shadow-xl">
              <div className="text-xs font-bold text-emerald-400">
                Outcome: {SERIES_6X100[activeSeriesIdx].outcome}
              </div>
              <h3 className="text-2xl font-black">{SERIES_6X100[activeSeriesIdx].title}</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                {SERIES_6X100[activeSeriesIdx].desc}
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {DELIVERABLES_6.map((d) => (
              <div
                key={d.title}
                className="bg-slate-50 border border-slate-200 rounded-2xl p-5 flex items-start gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-slate-950 text-orange-400 font-black text-lg flex items-center justify-center shrink-0">
                  {d.count}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{d.title}</h4>
                  <p className="text-xs text-slate-600 mt-1">{d.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {DOMAINS_10.map((dom) => (
              <div key={dom.name} className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
                <div className="text-sm font-bold text-slate-900">{dom.name}</div>
                <div className="text-xs text-slate-500 mt-1">{dom.useCase}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* JOB ROLES */}
      <section id="careers" className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-2">
            {JOB_ROLES.map((r, idx) => (
              <button
                key={r.role}
                type="button"
                onClick={() => setActiveRoleIdx(idx)}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-bold flex justify-between transition ${
                  idx === activeRoleIdx
                    ? "bg-slate-950 text-white ring-2 ring-orange-500"
                    : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"
                }`}
              >
                <span>0{idx + 1}. {r.role}</span>
                <span className="text-xs text-orange-400">{r.salary}</span>
              </button>
            ))}
          </div>
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-7 space-y-4 shadow-sm">
            <div className="text-xs font-bold text-blue-700">{JOB_ROLES[activeRoleIdx].zone}</div>
            <h3 className="text-2xl font-black text-slate-900">{JOB_ROLES[activeRoleIdx].role}</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{JOB_ROLES[activeRoleIdx].desc}</p>
            <div className="flex flex-wrap gap-2">
              {JOB_ROLES[activeRoleIdx].stack.map((tag) => (
                <span key={tag} className="px-3 py-1 rounded-xl bg-slate-100 text-xs font-semibold">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ROI CALCULATOR */}
      <section id="roi" className="py-16 bg-slate-950 text-white border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-black">ROI Calculator</h2>
            <span className="text-2xl font-black text-orange-400">₹{targetLpa} LPA</span>
          </div>
          <input
            type="range"
            min={6}
            max={25}
            value={targetLpa}
            onChange={(e) => setTargetLpa(Number(e.target.value))}
            className="w-full accent-orange-500"
          />
          <div className="grid sm:grid-cols-3 gap-4 text-center">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
              <div className="text-xs text-slate-400">Founding Fee</div>
              <div className="text-xl font-black mt-1">₹1.00 Lakh</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
              <div className="text-xs text-slate-400">Monthly Gross</div>
              <div className="text-xl font-black text-cyan-400 mt-1">
                ₹{((targetLpa * 100000) / 12 / 1000).toFixed(0)}K
              </div>
            </div>
            <div className="bg-white/5 border border-emerald-400/30 rounded-2xl p-4">
              <div className="text-xs text-emerald-300">Est. Payback</div>
              <div className="text-xl font-black text-emerald-400 mt-1">
                ~{Math.max(1, 1 / (targetLpa / 12)).toFixed(1)} mo
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RAG ASSISTANT */}
      <section id="rag" className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 space-y-6">
          <h2 className="text-3xl font-black text-slate-900 text-center">PragyanAI RAG Assistant</h2>
          <div className="bg-slate-950 text-white rounded-3xl border border-slate-800 overflow-hidden shadow-2xl">
            <div className="p-5 space-y-3 h-80 overflow-y-auto">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-xl rounded-2xl px-4 py-3 text-sm whitespace-pre-line leading-relaxed ${
                      m.role === "user"
                        ? "bg-orange-500 text-white"
                        : "bg-white/10 text-slate-200"
                    }`}
                  >
                    {m.mode && <div className="text-[10px] font-bold text-emerald-400 mb-1">{m.mode}</div>}
                    {m.text}
                  </div>
                </div>
              ))}
              {ragLoading && <div className="text-xs text-slate-400">Retrieving PDF context...</div>}
              <div ref={chatEndRef} />
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleAskRAG();
              }}
              className="p-4 bg-white/5 border-t border-white/10 flex gap-3"
            >
              <input
                type="text"
                value={ragInput}
                onChange={(e) => setRagInput(e.target.value)}
                placeholder="Ask about syllabus, tracks, fees, MVPs, or contact..."
                className="flex-1 bg-slate-900 border border-white/15 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-orange-500"
              />
              <button
                type="submit"
                disabled={ragLoading}
                className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-5 py-3 rounded-xl text-sm transition"
              >
                Ask
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* INTERACTIVE FAQ */}
      <section id="faq" className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="inline-flex rounded-full bg-orange-100 text-orange-700 px-3 py-1 text-xs font-extrabold uppercase tracking-wider">Quick answers</span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-3">Frequently Asked Questions</h2>
            <p className="text-slate-600 mt-3">Explore the program, learning journey and application process.</p>
          </div>
          <div className="space-y-3">
            {FAQS.map((faq, index) => (
              <div key={faq.q} className={`faq-card rounded-2xl border transition-all ${openFaq === index ? "border-orange-300 bg-white shadow-lg shadow-orange-900/5" : "border-slate-200 bg-white hover:border-slate-300"}`}>
                <button type="button" aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? -1 : index)} className="w-full flex items-center justify-between gap-4 text-left p-5 sm:p-6">
                  <span className="font-bold text-slate-900">{faq.q}</span><span className={`faq-toggle shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-black ${openFaq === index ? "bg-orange-500 text-white rotate-45" : "bg-slate-100 text-slate-700"}`}>＋</span>
                </button>
                {openFaq === index && <div className="px-5 sm:px-6 pb-6 text-sm leading-relaxed text-slate-600">{faq.a}</div>}
              </div>
            ))}
          </div>
          <div className="mt-8 rounded-2xl bg-slate-950 text-white p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div><div className="font-extrabold text-lg">Still have questions?</div><p className="text-sm text-slate-300 mt-1">Talk to the PragyanAI team about your learning goals.</p></div>
            <a href={CONTACT.waLink} target="_blank" rel="noopener noreferrer" className="shrink-0 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold px-5 py-3 transition">Chat on WhatsApp ↗</a>
          </div>
        </div>
      </section>

      {/* PRICING & SUBMIT INTEREST */}
      <section id="pricing" className="py-20 bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 bg-white/5 border border-orange-500/30 rounded-3xl p-7 space-y-3">
            <div className="text-xs font-bold uppercase text-orange-400">Founding Batch • First 100</div>
            <div className="text-3xl font-black">₹1,00,000 Total</div>
            <p className="text-xs text-slate-300">
              ₹50,000 Initial Training Fee + ₹50,000 Success Fee after placement.
            </p>
            <div className="pt-3 text-xs text-slate-200 space-y-1">
              <div>Phone / WhatsApp: {CONTACT.phone}</div>
              <div>Email: {CONTACT.emailPrimary}</div>
              <div>Alt: {CONTACT.emailSecondary}</div>
            </div>
          </div>

          <div id="apply" className="lg:col-span-7 bg-white text-slate-900 rounded-3xl p-7 shadow-2xl">
            <h3 className="text-2xl font-black">Submit Interest</h3>
            <form onSubmit={handleInterestSubmit} className="mt-4 space-y-3">
              <div className="grid sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={formState.full_name}
                  onChange={(e) => setFormState({ ...formState, full_name: e.target.value })}
                  placeholder="Full Name *"
                  className="px-4 py-3 rounded-xl border border-slate-300 text-sm outline-none focus:ring-2 focus:ring-orange-500"
                />
                <input
                  type="tel"
                  required
                  value={formState.phone}
                  onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                  placeholder="Phone / WhatsApp *"
                  className="px-4 py-3 rounded-xl border border-slate-300 text-sm outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <input
                type="email"
                required
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                placeholder="Email Address *"
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm outline-none focus:ring-2 focus:ring-orange-500"
              />
              <textarea
                rows={3}
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                placeholder="Goals or questions (optional)..."
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm outline-none focus:ring-2 focus:ring-orange-500"
              />
              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3.5 rounded-2xl text-sm transition"
              >
                {submitting ? "Submitting..." : "Submit Interest"}
              </button>
            </form>
            {submitResult?.ok && (
              <div className="mt-4 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm">
                Logged successfully (Ref: <strong>{submitResult.leadId}</strong>).
              </div>
            )}
            {submitResult?.offline && (
              <div className="mt-4 p-4 rounded-xl bg-amber-50 border border-amber-300 text-slate-900 text-sm space-y-2">
                <div className="font-bold">Backend Offline — Contact Us Directly</div>
                <div className="flex flex-wrap gap-2">
                  <a href="tel:+919741007422" className="bg-slate-950 text-white text-xs font-bold px-3 py-2 rounded-lg">
                    Call {CONTACT.phone}
                  </a>
                  <a href={CONTACT.waLink} target="_blank" rel="noopener noreferrer" className="bg-emerald-600 text-white text-xs font-bold px-3 py-2 rounded-lg">
                    WhatsApp
                  </a>
                  <a href={`mailto:${CONTACT.emailPrimary},${CONTACT.emailSecondary}`} className="bg-orange-500 text-white text-xs font-bold px-3 py-2 rounded-lg">
                    Email
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* QUICK CONTACT DOCK */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2">
        <a href={CONTACT.waLink} target="_blank" rel="noopener noreferrer" aria-label="Chat with PragyanAI on WhatsApp" className="contact-float flex items-center gap-2 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold px-4 py-3 shadow-xl shadow-emerald-950/20 transition">
          <span className="text-lg">◉</span><span className="text-xs sm:text-sm">WhatsApp</span>
        </a>
        <a href="#apply" aria-label="Apply to PragyanAI Super ELITE Program" className="contact-float flex items-center gap-2 rounded-full bg-orange-500 hover:bg-orange-400 text-white font-extrabold px-4 py-3 shadow-xl shadow-orange-950/20 transition">
          <span className="text-lg">✦</span><span className="text-xs sm:text-sm">Apply Now</span>
        </a>
      </div>
    </div>
  );
}
