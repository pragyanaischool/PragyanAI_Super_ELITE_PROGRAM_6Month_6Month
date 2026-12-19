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
  { id: "why-pragyanai", label: "Why PragyanAI" },
  { id: "transformation", label: "Transformation" },
  { id: "trainer", label: "Trainer" },
  { id: "how-program-runs", label: "How It Runs" },
  { id: "quality-education", label: "Education Quality" },
  { id: "flyers", label: "Program Flyers" },
  { id: "media", label: "Video & PDFs" },
  { id: "syllabus", label: "Syllabus" },
  { id: "ecosystem", label: "6×100+" },
  { id: "careers", label: "Job Roles" },
  { id: "outcomes", label: "Beyond Placement" },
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
  const [activeTransformation, setActiveTransformation] = useState(0);
  const [activeLearningWay, setActiveLearningWay] = useState(0);
  const [activeProgramStep, setActiveProgramStep] = useState(0);
  const [activeQualityFocus, setActiveQualityFocus] = useState(0);
  const [activeAudience, setActiveAudience] = useState("students");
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
            {NAV_ITEMS.filter((item) => ["overview", "why-pragyanai", "transformation", "how-program-runs", "syllabus", "careers"].includes(item.id)).map((item) => (
              <a key={item.id} href={`#${item.id}`} aria-current={activeNav === item.id ? "location" : undefined}
                className={`nav-link px-3 py-2 rounded-xl transition ${activeNav === item.id ? "text-white bg-white/10 nav-active" : "text-slate-300 hover:text-white hover:bg-white/10"}`}>
                {item.label}
              </a>
            ))}
            <div className="relative group">
              <button type="button" className="px-3 py-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition inline-flex items-center gap-1">Explore <span className="text-xs">▾</span></button>
              <div className="invisible opacity-0 translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0 transition absolute right-0 top-full mt-2 w-60 rounded-2xl border border-white/10 bg-slate-900 p-2 shadow-2xl">
                {[{id:"why-pragyanai",label:"Why PragyanAI",sub:"What makes the model different"},{id:"transformation",label:"Student Transformation",sub:"From foundation to capability"},{id:"trainer",label:"Trainer Profile",sub:"Industry and teaching experience"},{id:"how-program-runs",label:"How the Program Runs",sub:"Daily learning and 6+6 journey"},{id:"quality-education",label:"Quality of Education",sub:"Expert-led, hands-on and assessed"},{id:"flyers",label:"Program Flyers",sub:"Visual program overview"},{id:"ecosystem",label:"6×100+ Ecosystem",sub:"Explore the learning framework"},{id:"careers",label:"Career Pathways",sub:"Explore AI job roles"},{id:"outcomes",label:"Beyond Placement",sub:"Build a professional identity"},{id:"faq",label:"Frequently Asked Questions",sub:"Admissions & program details"}].map(link => <a key={link.id} href={`#${link.id}`} className="block rounded-xl px-3 py-3 hover:bg-white/10"><span className="block text-sm text-white font-bold">{link.label}</span><span className="block text-xs text-slate-400 mt-0.5">{link.sub}</span></a>)}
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
              Build Your AI Engineering Foundation.{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-300 to-cyan-300">
                Build. Research. Innovate.
              </span>
            </h1>
            <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
              Go beyond tool-based training. Develop the ability to solve problems, engineer applications, communicate decisions and create value with{" "}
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

      {/* WHY PRAGYANAI — POSITIONING */}
      <section id="why-pragyanai" className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl">
            <span className="text-xs font-extrabold tracking-[.2em] uppercase text-orange-600">The PragyanAI difference</span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-black tracking-tight text-slate-950">Not another AI course. <span className="text-orange-600">A capability-building ecosystem.</span></h2>
            <p className="mt-4 text-slate-600 text-lg leading-relaxed">A certificate tells someone what you studied. Your work should show what you can understand, build, explain, test, improve and deliver.</p>
          </div>
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
            {[
              ["01","Strong foundations","Build programming, mathematics, data, software engineering and core computer science foundations before jumping into tools."],
              ["02","Engineering depth","Move from notebooks and demos to APIs, databases, frontend, backend, testing, deployment and maintainable applications."],
              ["03","Research mindset","Read and compare papers, identify gaps, frame research questions, reproduce baselines and document experiments."],
              ["04","Product thinking","Start with users and problems. Define value, UX, feasibility, differentiation, validation and a roadmap—not just a model."],
              ["05","Communication & leadership","Explain architecture, defend decisions, present demos, collaborate with peers and teach concepts to others."],
              ["06","Career and business readiness","Build a portfolio, practise interviews, understand customers, pitch solutions and learn how technology creates value."],
            ].map(([n,title,desc]) => <article key={n} className="group rounded-3xl border border-slate-200 bg-slate-50 p-6 hover:-translate-y-1 hover:border-orange-300 hover:shadow-xl transition duration-300">
              <div className="flex items-center justify-between"><span className="text-3xl font-black text-orange-500">{n}</span><span className="w-10 h-1 rounded-full bg-orange-500 group-hover:w-16 transition-all" /></div>
              <h3 className="mt-5 text-xl font-extrabold text-slate-950">{title}</h3><p className="mt-2 text-sm leading-relaxed text-slate-600">{desc}</p>
            </article>)}
          </div>
          <div className="rounded-[2rem] bg-slate-950 text-white p-7 sm:p-10 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5"><div className="text-xs font-bold uppercase tracking-[.2em] text-orange-300">A different scorecard</div><h3 className="mt-3 text-3xl font-black">Don't ask only, “What did you learn?”</h3><p className="mt-3 text-slate-300">Ask what you can now demonstrate—with evidence.</p></div>
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3">{["Explain a concept","Write working code","Solve an unfamiliar problem","Build an application","Test and deploy","Present and defend a solution"].map((x,i)=><div key={x} className="rounded-2xl border border-white/10 bg-white/5 p-4"><div className="text-orange-400 font-black">0{i+1}</div><div className="mt-2 text-sm font-bold">{x}</div></div>)}</div>
          </div>
        </div>
      </section>

      {/* TRANSFORMATION & LEARNING EXPERIENCE */}
      <section id="transformation" className="py-20 bg-slate-950 text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl"><span className="text-xs font-extrabold uppercase tracking-[.2em] text-orange-300">The transformation journey</span><h2 className="mt-3 text-3xl sm:text-5xl font-black">Transform your foundation, skills and ability to perform.</h2><p className="mt-4 text-slate-300 text-lg">A connected journey: Learn → Explore → Build → Research → Innovate → Excel.</p></div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              ["LEARN","Build strong foundations","Core CSE, mathematics, coding, software engineering and the eight AI skill pillars."],
              ["EXPLORE","Develop curiosity and judgement","Explore tools, research, datasets, problem statements and emerging technologies; learn when and why to use them."],
              ["BUILD","Become an engineer who ships","Design, code, integrate, test, document and deploy practical solutions with a visible portfolio."],
              ["RESEARCH","Think beyond the obvious","Study literature, identify gaps, form hypotheses, run experiments and communicate findings responsibly."],
              ["INNOVATE","Turn problems into opportunities","Explore product ideas, customer needs, value propositions, prototypes and validation plans."],
              ["EXCEL","Demonstrate professional readiness","Collaborate, communicate, present, teach, practise interviews and prepare for industry environments."],
            ].map(([tag,title,desc],i)=><button key={tag} onClick={()=>setActiveTransformation(i)} className={`text-left rounded-3xl p-6 border transition ${activeTransformation===i?"bg-white text-slate-950 border-orange-400 shadow-2xl shadow-orange-950/20":"bg-white/5 text-white border-white/10 hover:bg-white/10"}`}><div className={`text-xs font-black tracking-[.2em] ${activeTransformation===i?"text-orange-600":"text-orange-300"}`}>0{i+1} / {tag}</div><div className="mt-3 text-xl font-extrabold">{title}</div><p className={`mt-2 text-sm leading-relaxed ${activeTransformation===i?"text-slate-600":"text-slate-300"}`}>{desc}</p><div className={`mt-5 text-xs font-bold ${activeTransformation===i?"text-orange-600":"text-orange-300"}`}>Selected journey stage ↗</div></button>)}
          </div>
          <div className="rounded-3xl border border-orange-400/30 bg-gradient-to-r from-orange-500/15 to-indigo-500/10 p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-5"><div><div className="text-xs uppercase tracking-[.2em] text-orange-300 font-bold">The capability ladder</div><div className="mt-2 text-2xl sm:text-3xl font-black">Understand → Implement → Collaborate → Explain → Teach → Create Value</div></div><a href="#ecosystem" className="shrink-0 rounded-xl bg-orange-500 hover:bg-orange-400 text-slate-950 font-extrabold px-5 py-3 text-sm transition">Explore the framework ↓</a></div>
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4"><div className="text-xs uppercase tracking-[.2em] text-cyan-300 font-bold">Six-way learning method</div><h3 className="mt-3 text-3xl font-black">Learning happens in more than one way.</h3><p className="mt-3 text-slate-300 text-sm">Students repeatedly practise, discuss, explain and apply—not just watch a lecture.</p></div>
            <div className="lg:col-span-8"><div className="flex flex-wrap gap-2">{["Skill Training","Assignments & Projects","Peer Learning","Presentation","Teaching & Mentoring","Business Development"].map((x,i)=><button key={x} onClick={()=>setActiveLearningWay(i)} className={`px-3 py-2 rounded-xl text-xs sm:text-sm font-bold border transition ${activeLearningWay===i?"bg-cyan-300 text-slate-950 border-cyan-200":"bg-white/5 border-white/10 text-slate-200 hover:bg-white/10"}`}>{x}</button>)}</div><div className="mt-4 rounded-2xl bg-white text-slate-950 p-6"><div className="text-xs font-black text-cyan-700">METHOD 0{activeLearningWay+1}</div><h4 className="mt-2 text-2xl font-black">{["Skill Training","Assignments & Projects","Peer-to-Peer Learning","Presentation","Teaching & Mentoring","Business Development"][activeLearningWay]}</h4><p className="mt-2 text-slate-600 leading-relaxed">{["Expert-led concept learning, live coding, mathematical understanding, architecture and practical demonstrations.","Solve coding assignments, implement algorithms, work with datasets and develop practical applications.","Discuss concepts, compare approaches, solve problems collaboratively and review one another's work.","Explain concepts, demonstrate applications, defend technical decisions and present solutions.","Teach selected concepts to peers, conduct demonstrations and mentor junior learners.","Understand customers, explore business opportunities, pitch solutions and learn how technology creates value."][activeLearningWay]}</p></div></div>
          </div>
        </div>
      </section>

      {/* TRAINER PROFILE */}
      <section id="trainer" className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10"><span className="text-xs font-extrabold uppercase tracking-[.2em] text-orange-600">Learn with industry perspective</span><h2 className="mt-3 text-3xl sm:text-5xl font-black text-slate-950">Meet your industry mentor.</h2><p className="mt-4 text-slate-600 text-lg">Leadership and teaching experience that connects engineering practice, emerging AI and career development.</p></div>
          <div className="grid lg:grid-cols-12 gap-7 items-stretch">
            <div className="lg:col-span-5 rounded-[2rem] bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 text-white p-8 sm:p-10 relative overflow-hidden">
              <div className="absolute -right-12 -top-12 w-56 h-56 rounded-full border-[30px] border-orange-500/10"/><div className="relative">
                <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-orange-400 to-amber-300 text-slate-950 flex items-center justify-center text-3xl font-black shadow-xl">SA</div>
                <div className="mt-7 text-xs uppercase tracking-[.2em] text-orange-300 font-bold">Founder & CEO • PragyanAI</div>
                <h3 className="mt-2 text-3xl sm:text-4xl font-black">Dr. Sateesh Ambesange</h3>
                <p className="mt-3 text-slate-300 leading-relaxed">Technology leader and educator with 25+ years of industry experience across product and technology environments.</p>
                <div className="mt-6 flex flex-wrap gap-2">{["NITK","Intel","Samsung","Philips","SanDisk"].map(x=><span key={x} className="px-3 py-1.5 rounded-full bg-white/10 border border-white/10 text-xs font-bold">{x}</span>)}</div><div className="mt-4 rounded-2xl bg-white/5 border border-white/10 p-4"><div className="text-xs uppercase tracking-wider text-cyan-300 font-bold">Leadership & strategy learning</div><p className="mt-2 text-sm text-slate-200">Stanford Ignite • SLP Fellow • IIMA Business Strategy Communication</p></div>
                <a href={CONTACT.waLink} target="_blank" rel="noreferrer" className="inline-flex mt-8 rounded-xl bg-orange-500 hover:bg-orange-400 text-slate-950 font-extrabold px-5 py-3 text-sm transition">Connect with the mentor ↗</a>
              </div>
            </div>
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
              <article className="rounded-3xl border border-slate-200 p-6"><div className="text-2xl">🏢</div><h4 className="mt-3 font-extrabold text-lg">Industry experience</h4><p className="mt-2 text-sm text-slate-600 leading-relaxed">Experience across Intel, Samsung, Philips and SanDisk—bringing product, engineering and technology perspectives into learning.</p></article>
              <article className="rounded-3xl border border-slate-200 p-6"><div className="text-2xl">🎓</div><h4 className="mt-3 font-extrabold text-lg">University teaching</h4><p className="mt-2 text-sm text-slate-600 leading-relaxed">Recognised as a resource person for Generative AI and Large Language Models in a six-month certificate course at JNTU Hyderabad (2024–25).</p></article>
              <article className="rounded-3xl border border-slate-200 p-6"><div className="text-2xl">🛡️</div><h4 className="mt-3 font-extrabold text-lg">National-level faculty development</h4><p className="mt-2 text-sm text-slate-600 leading-relaxed">Contributed to the Generative AI in Cyber Security FDP organised through the E&ICT Academy, IIT Guwahati, under the MeitY-supported programme (June 2026).</p></article>
              <article className="rounded-3xl border border-slate-200 p-6"><div className="text-2xl">🧭</div><h4 className="mt-3 font-extrabold text-lg">What this means for learners</h4><p className="mt-2 text-sm text-slate-600 leading-relaxed">A focus on connecting concepts to engineering decisions, product thinking, problem-solving, research discipline and professional communication.</p></article>
              <div className="sm:col-span-2 rounded-3xl bg-orange-50 border border-orange-100 p-6"><div className="font-extrabold text-slate-950">A mentor-led learning philosophy</div><p className="mt-2 text-sm text-slate-700">The goal is not to memorise frameworks. It is to understand trade-offs, select appropriate tools, build responsibly and explain why a solution works.</p><div className="mt-3 text-xs text-slate-500">Credentials and teaching engagements are presented as profile highlights; individual mentoring allocation and session schedules are subject to the cohort plan.</div></div>
            </div>
          </div>
        </div>
      </section>


      {/* HOW THE PROGRAM RUNS */}
      <section id="how-program-runs" className="py-20 bg-slate-950 text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl">
            <span className="text-xs font-extrabold uppercase tracking-[.2em] text-orange-300">Inside the learning experience</span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-black">How the program actually runs.</h2>
            <p className="mt-4 text-slate-300 text-lg leading-relaxed">A structured, practice-intensive journey where students learn concepts, implement them, receive feedback and turn learning into demonstrable work.</p>
          </div>
          <div className="grid lg:grid-cols-12 gap-7 items-start">
            <div className="lg:col-span-5 rounded-[2rem] bg-white/5 border border-white/10 p-6">
              <div className="text-xs uppercase tracking-[.2em] text-cyan-300 font-bold">Interactive learning cycle</div>
              <div className="mt-5 space-y-2">
                {[
                  ["01","Expert-led concept sessions","Understand fundamentals, mathematics, coding principles and architecture."],
                  ["02","Intensive hands-on labs","Work through guided coding, notebooks, tools, datasets and implementation exercises."],
                  ["03","Coding assignments & reviews","Practise independently, debug, improve code quality and demonstrate understanding."],
                  ["04","Projects & engineering practice","Integrate components into APIs, applications, AI solutions and deployed demos."],
                  ["05","Mentoring & communication","Discuss decisions, review work, present demos and explain technical trade-offs."],
                  ["06","Industry & career application","Apply learning through hackathons, research exploration, MVPs, portfolio and interview preparation."]
                ].map(([n,t,d],i)=><button key={n} onClick={()=>setActiveProgramStep(i)} className={`w-full text-left rounded-2xl border p-4 transition ${activeProgramStep===i?"bg-white text-slate-950 border-orange-300 shadow-lg":"bg-white/5 border-white/10 hover:bg-white/10"}`}><div className="flex items-center gap-3"><span className={`w-9 h-9 rounded-xl flex items-center justify-center font-black ${activeProgramStep===i?"bg-orange-500 text-white":"bg-cyan-400/15 text-cyan-200"}`}>{n}</span><span className="font-extrabold">{t}</span><span className="ml-auto">›</span></div>{activeProgramStep===i&&<p className="mt-3 pl-12 text-sm leading-relaxed text-slate-600">{d}</p>}</button>)}
              </div>
            </div>
            <div className="lg:col-span-7 space-y-5">
              <div className="rounded-[2rem] bg-gradient-to-br from-cyan-500/15 to-indigo-500/15 border border-cyan-300/20 p-6 sm:p-8">
                <div className="text-xs uppercase tracking-[.2em] text-cyan-200 font-bold">The 6 + 6 month structure</div>
                <div className="grid sm:grid-cols-2 gap-4 mt-5">
                  <div className="rounded-2xl bg-white text-slate-950 p-5"><div className="text-orange-600 text-xs font-black uppercase">Phase 1 • Months 1–6</div><h3 className="mt-2 text-2xl font-black">Intensive AI Engineering</h3><ul className="mt-4 space-y-2 text-sm text-slate-700">{["Core programming & CSE foundations","Expert-led sessions and practical labs","Assignments, coding and mini-projects","AI skill pillars and advanced domains","Project reviews and technical presentations"].map(x=><li key={x} className="flex gap-2"><span className="text-emerald-600 font-black">✓</span>{x}</li>)}</ul></div>
                  <div className="rounded-2xl bg-orange-50 text-slate-950 p-5"><div className="text-orange-700 text-xs font-black uppercase">Phase 2 • Months 7–12</div><h3 className="mt-2 text-2xl font-black">Internship & Career Acceleration</h3><ul className="mt-4 space-y-2 text-sm text-slate-700">{["Domain-focused real-world projects","MVP development and deployment","Research exploration and paper development","Industry problem statements and expert sessions","Portfolio, interview and placement preparation"].map(x=><li key={x} className="flex gap-2"><span className="text-emerald-600 font-black">✓</span>{x}</li>)}</ul></div>
                </div>
                <p className="mt-4 text-xs text-slate-400">The exact timetable, delivery mode, mentor allocation and internship terms are confirmed in the cohort calendar and student agreement.</p>
              </div>
              <div className="grid sm:grid-cols-3 gap-3">
                {[["Learn","Concepts, live explanation and examples"],["Practise","Code, datasets, labs and assignments"],["Prove","Projects, demos, reviews and portfolio"]].map(([t,d],i)=><div key={t} className="rounded-2xl border border-white/10 bg-white/5 p-5"><div className="text-orange-300 text-xs font-black">0{i+1}</div><div className="mt-2 text-xl font-black">{t}</div><p className="mt-2 text-sm text-slate-300">{d}</p></div>)}
              </div>
            </div>
          </div>
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white"><img src="/how-program-runs.png" alt="PragyanAI six-step program learning cycle infographic" className="w-full h-auto" loading="lazy" /></div>
        </div>
      </section>

      {/* QUALITY OF EDUCATION */}
      <section id="quality-education" className="py-20 bg-gradient-to-br from-white via-cyan-50 to-orange-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl"><span className="text-xs font-extrabold uppercase tracking-[.2em] text-orange-600">Quality is in the learning process</span><h2 className="mt-3 text-3xl sm:text-5xl font-black text-slate-950">Quality education. Not passive video watching.</h2><p className="mt-4 text-slate-600 text-lg">The learning experience is designed around expert explanation, intensive implementation, frequent feedback and evidence of individual progress.</p></div>
          <div className="grid lg:grid-cols-12 gap-7 items-stretch">
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
              {[
                ["Expert-led instruction","Learn from experienced practitioners and subject experts who connect concepts to real engineering situations."],
                ["Intensive hands-on sessions","Spend substantial learning time coding, experimenting, debugging, using datasets and implementing solutions."],
                ["Concept-first teaching","Build the why behind algorithms, models, mathematics and architectures—not only the steps to run a tool."],
                ["Continuous assessment","Use coding tasks, quizzes, code reviews, presentations and project demonstrations to identify gaps."],
                ["Mentoring and feedback","Get direction on problem-solving, project choices, technical communication and improvement priorities."],
                ["Portfolio-driven learning","Capture evidence through repositories, demos, documentation, experiment reports and presentations."]
              ].map(([t,d],i)=><article key={t} className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm hover:-translate-y-1 hover:shadow-lg transition"><div className="w-11 h-11 rounded-2xl bg-orange-100 text-orange-700 flex items-center justify-center text-xl font-black">{["★","⌘","◎","✓","↗","▣"][i]}</div><h3 className="mt-4 text-lg font-extrabold text-slate-950">{t}</h3><p className="mt-2 text-sm leading-relaxed text-slate-600">{d}</p></article>)}
            </div>
            <div className="lg:col-span-5 rounded-[2rem] bg-slate-950 text-white p-7 sm:p-8">
              <div className="text-xs uppercase tracking-[.2em] text-orange-300 font-bold">Explore our quality commitments</div>
              <div className="mt-5 flex flex-wrap gap-2">{["Teaching","Practice","Assessment","Mentoring"].map((x,i)=><button key={x} onClick={()=>setActiveQualityFocus(i)} className={`px-3 py-2 rounded-xl text-xs font-extrabold border ${activeQualityFocus===i?"bg-orange-500 text-slate-950 border-orange-400":"bg-white/5 text-slate-200 border-white/10"}`}>{x}</button>)}</div>
              <div className="mt-5 rounded-2xl bg-white text-slate-950 p-6 min-h-52">
                <div className="text-xs uppercase tracking-wider font-black text-orange-600">QUALITY DIMENSION 0{activeQualityFocus+1}</div>
                <h3 className="mt-2 text-2xl font-black">{["Teaching","Practice","Assessment","Mentoring"][activeQualityFocus]}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{[
                  "Structured explanations, concept breakdowns, worked examples, architecture discussions and expert-led demonstrations.",
                  "Guided labs, coding assignments, datasets, debugging, mini-projects and end-to-end solution development.",
                  "Frequent checkpoints, coding evaluations, project demonstrations, peer reviews and actionable feedback.",
                  "Guidance on technical choices, learning gaps, project direction, research questions and career preparation."
                ][activeQualityFocus]}</p>
              </div>
              <div className="mt-5 space-y-3 text-sm text-slate-300">{["Clear learning objectives","Practical implementation evidence","Review and improvement cycles","Professional standards and ownership"].map(x=><div key={x} className="flex gap-3"><span className="text-emerald-400 font-black">✓</span>{x}</div>)}</div>
            </div>
          </div>
          <div className="rounded-3xl bg-white border border-slate-200 p-5 sm:p-7 grid sm:grid-cols-3 gap-5 text-center">
            <div><div className="text-3xl font-black text-orange-600">Expert-led</div><p className="mt-1 text-sm text-slate-600">Concepts, context and engineering guidance</p></div>
            <div><div className="text-3xl font-black text-cyan-700">Hands-on</div><p className="mt-1 text-sm text-slate-600">Labs, code, datasets and project work</p></div>
            <div><div className="text-3xl font-black text-indigo-700">Evidence-led</div><p className="mt-1 text-sm text-slate-600">Assessment, feedback and portfolio outcomes</p></div>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200"><img src="/quality-education.png" alt="PragyanAI AI engineering program overview and quality framework" className="w-full h-auto" loading="lazy" /></div>
        </div>
      </section>

      {/* PROGRAM FLYERS */}
      <section id="flyers" className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl"><span className="text-xs font-extrabold uppercase tracking-[.2em] text-orange-600">Explore visually</span><h2 className="mt-3 text-3xl sm:text-5xl font-black text-slate-950">See the program. Understand the journey.</h2><p className="mt-4 text-slate-600 text-lg">Explore the program overview and the future-engineer development framework. Open either flyer for a closer look.</p></div>
          <div className="grid md:grid-cols-2 gap-6">
            {[["/future-engineer.webp","Future Engineer Development Framework","How the program builds engineering, research, communication, leadership and value-creation capabilities."],["/six-months-program.webp","6 + 6 Month AI Engineering Program","The learning-to-industry pathway, program highlights, career tracks and key deliverables."]].map(([src,title,desc])=><article key={src} className="group rounded-3xl overflow-hidden border border-slate-200 bg-slate-50 shadow-sm hover:shadow-xl transition"><a href={src} target="_blank" rel="noreferrer"><img src={src} alt={title} className="w-full h-auto transition duration-500 group-hover:scale-[1.015]" loading="lazy" /></a><div className="p-5"><h3 className="font-extrabold text-lg text-slate-950">{title}</h3><p className="mt-2 text-sm text-slate-600">{desc}</p><a href={src} target="_blank" rel="noreferrer" className="inline-flex mt-4 text-sm font-extrabold text-orange-600 hover:text-orange-700">Open full-size flyer ↗</a></div></article>)}
          </div>
        </div>
      </section>

      {/* BEYOND PLACEMENT — STUDENT AND PARENT PITCH */}
      <section id="outcomes" className="py-20 bg-gradient-to-br from-orange-50 via-white to-indigo-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-3xl mx-auto"><span className="text-xs font-extrabold uppercase tracking-[.2em] text-orange-600">The bigger outcome</span><h2 className="mt-3 text-3xl sm:text-5xl font-black text-slate-950">Not just skill. Not just a job. <span className="text-orange-600">A stronger professional identity.</span></h2><p className="mt-4 text-slate-600 text-lg">Build the ability to contribute, communicate, create and keep growing as technology changes.</p></div>
          <div className="flex justify-center gap-2"><button onClick={()=>setActiveAudience("students")} className={`px-5 py-3 rounded-xl text-sm font-extrabold transition ${activeAudience==="students"?"bg-slate-950 text-white":"bg-white text-slate-700 border border-slate-200"}`}>For Students</button><button onClick={()=>setActiveAudience("parents")} className={`px-5 py-3 rounded-xl text-sm font-extrabold transition ${activeAudience==="parents"?"bg-slate-950 text-white":"bg-white text-slate-700 border border-slate-200"}`}>For Parents</button><button onClick={()=>setActiveAudience("employers")} className={`px-5 py-3 rounded-xl text-sm font-extrabold transition ${activeAudience==="employers"?"bg-slate-950 text-white":"bg-white text-slate-700 border border-slate-200"}`}>For Employers</button></div>
          <div className="rounded-[2rem] bg-slate-950 text-white p-7 sm:p-10 grid lg:grid-cols-12 gap-8 items-center shadow-2xl">
            <div className="lg:col-span-5"><div className="text-xs uppercase tracking-[.2em] text-orange-300 font-bold">{activeAudience==="students"?"Your next chapter":activeAudience==="parents"?"A considered education decision":"A stronger early-career talent signal"}</div><h3 className="mt-3 text-3xl font-black">{activeAudience==="students"?"Become someone who can do the work.":activeAudience==="parents"?"Look beyond the certificate and the placement headline.":"See the work. Understand the thinking. Evaluate the capability."}</h3><p className="mt-4 text-slate-300 leading-relaxed">{activeAudience==="students"?"Build a body of work that helps you discuss your decisions, demonstrate your contribution and approach unfamiliar challenges with confidence.":activeAudience==="parents"?"Evaluate the learning process, mentor access, assessment evidence, project expectations and career support—not only brochures or salary claims.":"A portfolio-led learning model can help candidates explain their contribution through code, demos, documentation, experiments and presentations."}</p></div>
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3">{(activeAudience==="students"?["Technical confidence","Problem-solving under ambiguity","A credible project portfolio","Research and innovation mindset","Communication and presentation","Career adaptability"]:activeAudience==="parents"?["Structured 6 + 6 month journey","Visible assignments and reviews","Multiple dimensions of development","Research and product exposure","Mentor and industry context","Transparent expectations and effort"]:["GitHub repositories and code","Live demos and deployments","Architecture and technical documentation","Research and experiment reports","Teamwork and presentation evidence","Interview and problem-solving practice"]).map((x,i)=><div key={x} className="rounded-2xl bg-white/5 border border-white/10 p-4"><div className="text-orange-300 text-xs font-black">0{i+1}</div><div className="mt-2 font-bold text-sm">{x}</div></div>)}</div>
          </div>
          <div className="grid md:grid-cols-3 gap-4">{[["Research & IP awareness","Learn literature review, research-gap analysis, novelty and prior-art exploration, reproducible experiments, documentation, publication ethics and IP awareness. Patent filing and publication depend on originality, review and applicable processes."],["Product & startup exploration","Develop problem statements, customer personas, value propositions, prototypes, customer discovery, market validation and business-model hypotheses."],["Professional readiness","Practise collaboration, clear written and verbal communication, ownership, time management, technical interviews, system design and explaining your work."]].map(([t,d])=><article key={t} className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm"><h4 className="font-extrabold text-lg text-slate-950">{t}</h4><p className="mt-2 text-sm leading-relaxed text-slate-600">{d}</p></article>)}</div>
          <div className="rounded-2xl border border-amber-300 bg-amber-50 p-5 text-sm text-amber-950"><strong>Important:</strong> Research papers, patents, startup launches, products and job offers are not guaranteed outcomes. The program is designed to develop the process, skills and evidence needed to pursue them; results depend on learner effort, originality, evaluation, market validation and external decisions.</div>
          <div className="text-center"><a href="#apply" className="inline-flex rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-extrabold px-7 py-4 shadow-lg transition">Discuss your career goals with PragyanAI →</a></div>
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
