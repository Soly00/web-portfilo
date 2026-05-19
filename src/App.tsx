import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  MessageSquare,
  Terminal,
  ArrowRight,
  Sparkles,
  Shield,
  Cpu,
  Layers,
  Globe,
  Wifi,
  Lock,
  Activity,
  Bot,
  Zap,
  HelpCircle,
  AlertCircle,
  Info,
  ChevronRight,
  ArrowLeft,
  Mail,
  MapPin,
  Clock,
  CheckCircle,
  Users,
  Code,
  FileCode,
  Check,
  Send,
  Sliders,
  Play,
  Linkedin
} from "lucide-react";
import { HologramRobot } from "./components/HologramRobot";
import { ChatPanel } from "./components/ChatPanel";
import { TechDashboard } from "./components/TechDashboard";
import { KhadmetakLogo } from "./components/KhadmetakLogo";
import { HolographicBackground } from "./components/HolographicBackground";
import { CASE_STUDIES, CaseStudy } from "./data/projects";

type PageView = "home" | "projects" | "project-detail" | "about" | "contact";

export default function App() {
  const [currentView, setCurrentView] = useState<PageView>("home");
  const [selectedProjectId, setSelectedProjectId] = useState<string>("");
  const [isFloating, setIsFloating] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [currentSystemLog, setCurrentSystemLog] = useState("System standby. KHADMETAK Intelligent Core initialized.");
  const [activeTab, setActiveTab] = useState<"services" | "diagnostics" | "about">("services");
  
  // Project sector filter
  const [projectFilter, setProjectFilter] = useState<"ALL" | "AI & LLMs" | "Autonomous RPA">("ALL");

  // Contact form submission simulator
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formSending, setFormSending] = useState(false);
  const [formStep, setFormStep] = useState(0);
  const [contactData, setContactData] = useState({ name: "", email: "", projectType: "AI & LLMs", message: "" });

  // Selected interactive step in the project case study architecture diagram
  const [selectedArchStep, setSelectedArchStep] = useState(0);

  const [scrollProgress, setScrollProgress] = useState(0);

  // Hologram interaction mode sync state
  const [robotInteractionSync, setRobotInteractionSync] = useState<"standard" | "secure" | "cognitive" | "autonomous" | "corporate">("standard");

  // Reset interactive transformation mode to standard after some time (6.5s) so the holographic robot settles back automatically
  useEffect(() => {
    if (robotInteractionSync === "standard") return;
    const timer = setTimeout(() => {
      setRobotInteractionSync("standard");
    }, 6500);
    return () => clearTimeout(timer);
  }, [robotInteractionSync]);

  // Track page scroll to morph 3D Hologram and feed coordinate metrics
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      // Trigger floating miniature robot trigger at 220px threshold
      if (scrolled > 220) {
        setIsFloating(true);
      } else {
        setIsFloating(false);
      }
      
      // Calculate normalized 0 to 1 progress up to 220px for flawless hero minimization
      const progress = Math.min(scrolled / 220, 1);
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Simulating revolving tactical logs
  useEffect(() => {
    const systemLogsList = [
      "🔄 Syncing multi-region neural weights across Cairo Node-1...",
      "📊 OCR Parser extracted 4,200 key-fields from automated batch files",
      "🤖 RPA Bot Cluster #32 dispatched successfully (0ms latency)",
      "🔒 Access verification passed: Administrator token valid",
      "⚡ High-frequency automated database backup finalized",
      "🧠 LLM context matrix expanded to 131k tokens recursively",
      "🌐 Cyber-cyan light field calibration: OK",
      "🇪🇬 Gateway server Cairo-East: Operational",
      "🤝 Cryptographic secure uplink handshake completed with Cairo Bank Node"
    ];

    const logInterval = setInterval(() => {
      const randomLog = systemLogsList[Math.floor(Math.random() * systemLogsList.length)];
      setCurrentSystemLog(randomLog);
    }, 5000);

    return () => clearInterval(logInterval);
  }, []);

  const handleProjectClick = (projectId: string) => {
    setSelectedProjectId(projectId);
    setSelectedArchStep(0); // Reset interactive diagram step
    setCurrentView("project-detail");
    window.scrollTo({ top: 0, behavior: "smooth" });

    // Interactive synchronized robot reaction based on case study sectors/topics
    const project = CASE_STUDIES.find(p => p.id === projectId);
    if (project) {
      if (projectId.includes("secure") || projectId.includes("clinic") || projectId.includes("audit")) {
        setRobotInteractionSync("secure");
      } else if (project.sector === "AI & LLMs") {
        setRobotInteractionSync("cognitive");
      } else if (project.sector === "Autonomous RPA") {
        setRobotInteractionSync("autonomous");
      } else {
        setRobotInteractionSync("corporate");
      }
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactData.name || !contactData.email || !contactData.message) return;
    
    setFormSending(true);
    setFormStep(1); // Decrypting connection...
    
    setTimeout(() => {
      setFormStep(2); // Injecting secure payroll audit vectors...
      setTimeout(() => {
        setFormStep(3); // Transmitting encrypted digital footprint...
        setTimeout(() => {
          setFormSending(false);
          setFormSubmitted(true);
          setContactData({ name: "", email: "", projectType: "AI & LLMs", message: "" });
        }, 1500);
      }, 1200);
    }, 1000);
  };

  // Filtered case studies
  const filteredProjects = CASE_STUDIES.filter(p => 
    projectFilter === "ALL" ? true : p.sector === projectFilter
  );

  const activeProject = CASE_STUDIES.find(p => p.id === selectedProjectId);

  // Corporate Technical Team Profiles
  const TeamMembers = [
    {
      name: "Eng. Younes Sherif",
      role: "Lead Full-Stack Web & AI Developer",
      arabicRole: "مهندس برمجيات الويب والذكاء الاصطناعي",
      bio: "A highly accomplished full-stack engineer and AI specialist. He specializes in designing intelligent booking systems, rich corporate ERP websites, and low-latency voice-agent web pipelines. He brings six years of expertise in delivering scalable, modern web portals across Cairo.",
      skills: ["React & Node.js", "GPT & Llama API", "Booking Portals", "ERP Platforms"],
      avatarLetter: "Y",
      tagColor: "cyan",
      linkedin: "https://www.linkedin.com/in/younes-sherif"
    },
    {
      name: "Eng. Soliman Hesham",
      role: "Senior AI Developer & SOC Security Expert",
      arabicRole: "مطور ذكاء اصطناعي ومحلل أمن سيبراني (SOC)",
      bio: "A security-first AI engineer. Combining deep layout parsing, LLM application architecture, and professional SOC (Security Operations Center) analyst expertise to ensure chatbot, ERP database, and auto-dialer integrations remain threat-resistant.",
      skills: ["SOC Operations", "Threat Intelligence", "Secure APIs", "Arabic Chatbots"],
      avatarLetter: "S",
      tagColor: "purple",
      linkedin: "https://www.linkedin.com/in/soliman-hesham"
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a14] text-slate-150 relative overflow-hidden font-sans scanlines selection:bg-cyan-500/30 selection:text-cyan-200">
      
      {/* Holographic dynamic interactive particle grid background */}
      <HolographicBackground />

      {/* Cinematic grid background effect */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0d0d21_1px,transparent_1px),linear-gradient(to_bottom,#0d0d21_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none z-0" />
      <div className="absolute top-[10%] left-[5%] w-[40vw] h-[40vw] bg-cyan-500/[0.02] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[40%] right-[5%] w-[45vw] h-[45vw] bg-purple-500/[0.02] rounded-full blur-[150px] pointer-events-none" />

      {/* Core Top Status Command Bar */}
      <header className="sticky top-0 z-45 bg-slate-950/90 backdrop-blur-md border-b border-cyan-500/15 pointer-events-auto shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
          
          {/* Main Logo Placement */}
          <div 
            onClick={() => { setCurrentView("home"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            className="cursor-pointer hover:opacity-95 transition-all flex items-center"
          >
            <KhadmetakLogo size="md" variant="full" />
          </div>

          {/* Complete Navigation Hierarchy */}
          <nav className="hidden lg:flex items-center gap-7 text-xs font-display tracking-[0.15em] font-semibold text-gray-400">
            <button
              onClick={() => { setCurrentView("home"); setSelectedProjectId(""); }}
              className={`hover:text-cyan-400 transition-all cursor-pointer relative py-1 ${currentView === "home" ? "text-white font-bold" : ""}`}
            >
              HOME
              {currentView === "home" && (
                <motion.span layoutId="nav_underline" className="absolute bottom-0 left-0 r-0 w-full h-[1.5px] bg-cyan-400" />
              )}
            </button>
            
            <button
              onClick={() => { setCurrentView("projects"); }}
              className={`hover:text-cyan-400 transition-all cursor-pointer relative py-1 ${currentView === "projects" || currentView === "project-detail" ? "text-white font-bold" : ""}`}
            >
              PROJECT PORTFOLIO
              {(currentView === "projects" || currentView === "project-detail") && (
                <motion.span layoutId="nav_underline" className="absolute bottom-0 left-0 r-0 w-full h-[1.5px] bg-cyan-400" />
              )}
            </button>

            <button
              onClick={() => { setCurrentView("about"); }}
              className={`hover:text-cyan-400 transition-all cursor-pointer relative py-1 ${currentView === "about" ? "text-white font-bold" : ""}`}
            >
              TEAM & EXPERTISE
              {currentView === "about" && (
                <motion.span layoutId="nav_underline" className="absolute bottom-0 left-0 r-0 w-full h-[1.5px] bg-cyan-400" />
              )}
            </button>

            <button
              onClick={() => { setCurrentView("contact"); }}
              className={`hover:text-cyan-400 transition-all cursor-pointer relative py-1 ${currentView === "contact" ? "text-white font-bold" : ""}`}
            >
              CONTACT HUB
              {currentView === "contact" && (
                <motion.span layoutId="nav_underline" className="absolute bottom-0 left-0 r-0 w-full h-[1.5px] bg-cyan-400" />
              )}
            </button>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsChatOpen(!isChatOpen)}
              className="p-2 px-3.5 rounded-lg bg-gradient-to-r from-cyan-950/80 to-purple-950/80 hover:from-cyan-955 hover:to-purple-900 border border-cyan-500/30 text-[10px] font-mono font-medium text-cyan-300 hover:text-white transition-all flex items-center gap-2 cursor-pointer shadow-md box-glow-cyan"
              id="header_neural_chat_toggle"
            >
              <MessageSquare className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span>{isChatOpen ? "SECURE CHAT" : "INIT CORE LINK"}</span>
            </button>
          </div>
        </div>

        {/* Small screen navigation indicator box */}
        <div className="lg:hidden flex items-center justify-around border-t border-slate-900 bg-slate-950/50 py-2.5 text-[9px] font-mono tracking-wider text-gray-400">
          <button 
            onClick={() => { setCurrentView("home"); setSelectedProjectId(""); }} 
            className={`cursor-pointer ${currentView === "home" ? "text-cyan-400 font-bold" : ""}`}
          >
            HOME
          </button>
          <button 
            onClick={() => { setCurrentView("projects"); }} 
            className={`cursor-pointer ${currentView === "projects" || currentView === "project-detail" ? "text-cyan-400 font-bold" : ""}`}
          >
            PORTFOLIO
          </button>
          <button 
            onClick={() => { setCurrentView("about"); }} 
            className={`cursor-pointer ${currentView === "about" ? "text-cyan-400 font-bold" : ""}`}
          >
            TEAM
          </button>
          <button 
            onClick={() => { setCurrentView("contact"); }} 
            className={`cursor-pointer ${currentView === "contact" ? "text-cyan-400 font-bold" : ""}`}
          >
            CONTACT
          </button>
        </div>
      </header>

      {/* Main Content Layout */}
      <main className="relative z-10">

        <AnimatePresence mode="wait">
          {/* VIEW: HOME */}
          {currentView === "home" && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* HERO ZONE */}
              <section className="relative min-h-[85vh] flex flex-col items-center justify-center pt-6 pb-14 px-4 max-w-7xl mx-auto" id="hero_zone">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full">
                  
                  {/* Left Column: Premium Pitch */}
                  <motion.div 
                    className="lg:col-span-7 space-y-6 text-left" 
                    id="hero_pitch_manifest"
                    style={{
                      opacity: 1 - scrollProgress * 1.3,
                      y: scrollProgress * -45,
                    }}
                  >
                    <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-slate-900/80 border border-cyan-500/25 backdrop-blur">
                      <Sparkles className="w-4 h-4 text-cyan-400 animate-spin" />
                      <span className="text-xs font-mono tracking-widest text-cyan-300 font-semibold uppercase">
                        KHADMETAK Sovereign Core v3.5 Online
                      </span>
                    </div>

                    <div className="space-y-4">
                      <h1 className="text-4xl sm:text-5xl xl:text-6xl font-display font-black leading-[1.15] tracking-tight text-white">
                        Deploy Sovereign <br />
                        <span className="bg-gradient-to-r from-cyan-400 via-indigo-200 to-purple-500 bg-clip-text text-transparent glow-cyan">
                          Machine Intelligence
                        </span>
                      </h1>
                      
                      <div className="flex flex-col gap-1">
                        <p className="text-cyan-400/90 font-display font-semibold tracking-wide text-sm sm:text-base">
                          بوابتكم لابتكارات الذكاء الاصطناعي السيادية وأنظمة الأتمتة الذكية
                        </p>
                        <p className="text-slate-400 font-sans text-base sm:text-lg max-w-xl leading-relaxed">
                          KHADMETAK deploys fully integrated holographic AI controllers and zero-human-touch hyperautomation pipelines for high-performance sovereign organizations.
                        </p>
                      </div>
                    </div>

                    {/* Status Ticker Inside Hero */}
                    <div className="p-4 rounded-xl bg-slate-950/65 border border-slate-800/80 max-w-xl backdrop-blur-sm shadow-xl space-y-1">
                      <div className="flex items-center justify-between text-[11px] font-mono text-gray-550">
                        <span className="flex items-center gap-2 text-cyan-400 uppercase tracking-widest">
                          <Terminal className="w-3.5 h-3.5" /> Core Diagnostic Stream
                        </span>
                        <span className="text-emerald-400 font-bold">MUTUAL DIALOGUE CHANNEL ACTIVE</span>
                      </div>
                      <p className="text-xs font-mono text-cyan-100 line-clamp-1 h-5 flex items-center">
                        {currentSystemLog}
                      </p>
                    </div>

                    {/* Interaction Callouts */}
                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                      <button
                        onClick={() => setIsChatOpen(true)}
                        className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-slate-950 font-display font-extrabold text-sm tracking-wide transition-all shadow-xl shadow-cyan-500/10 active:scale-95 flex items-center justify-center gap-2.5 cursor-pointer"
                        id="chat_with_assistant_hero_btn"
                      >
                        <MessageSquare className="w-4 h-4 text-slate-950" />
                        DIALOGUE WITH INTELLIGENT ASSISTANT
                      </button>
                      <button
                        onClick={() => { setCurrentView("projects"); }}
                        className="px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-300 font-display font-medium text-sm tracking-wide transition-all flex items-center justify-center gap-2 cursor-pointer"
                        id="view_dashboard_hero_btn"
                      >
                        <span>EXPLORE CASE STUDIES</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>

                  {/* Right Column: Dynamic Three.js Hologram Robot Container */}
                  <div className="lg:col-span-5 flex flex-col items-center justify-center min-h-[350px] md:min-h-[500px] relative pointer-events-none">
                    
                    {/* Decorative radial lighting backdrops */}
                    <div className="absolute inset-0 bg-radial-gradient from-transparent to-[#0a0a14] z-10 pointer-events-none" />
                    
                    {/* Outer status frame ring */}
                    {!isFloating && (
                      <motion.div 
                        style={{ opacity: 1 - scrollProgress * 1.5 }}
                        className="absolute -inset-1 border border-slate-900/60 rounded-full animate-[spin_40s_linear_infinite] pointer-events-none" 
                      />
                    )}

                    {/* 3D Hologram Frame mapped by scroll state */}
                    <div className="relative w-full h-full flex flex-col items-center justify-center">
                      <AnimatePresence mode="popLayout">
                        {!isFloating && (
                          <motion.div
                            layout
                            id="hero_robot_render_frame"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ 
                              opacity: 1 - scrollProgress * 1.25, 
                              scale: 1 - scrollProgress * 0.42,
                              x: scrollProgress * 150, // Drift towards bottom-right as you scroll down
                              y: scrollProgress * 180,
                              rotateZ: scrollProgress * 12, // Subtle spin on drift
                            }}
                            exit={{ 
                              opacity: 0, 
                              scale: 0.35, 
                              x: 220, 
                              y: 240,
                              rotateZ: 25,
                            }}
                            transition={{ type: "spring", stiffness: 110, damping: 22 }}
                            className="w-[280px] h-[280px] sm:w-[400px] sm:h-[400px] xl:w-[480px] xl:h-[480px] pointer-events-auto"
                          >
                            <HologramRobot isThinking={isThinking} avatarMode={false} scrollProgress={scrollProgress} interactionMode={robotInteractionSync} />
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Operator Prompt Floating Box under Hero */}
                      {!isFloating && (
                        <motion.div
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.5 }}
                          className="absolute bottom-0 text-center pointer-events-auto"
                        >
                  <p className="text-[11px] font-mono text-cyan-400 bg-cyan-950/40 px-4 py-2 border border-cyan-500/20 rounded-full inline-flex items-center gap-2 backdrop-blur-md">
                            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                            KHADMETAK HOLOGRAM CALIBRATED. MOVE MOUSE TO ANGLE VISION.
                          </p>
                        </motion.div>
                      )}
                    </div>
                  </div>
                </div>
              </section>

              {/* CORE PORTFOLIO PREVIEW ROW (Bento style) */}
              <motion.section 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.65, ease: "easeOut" }}
                className="max-w-7xl mx-auto px-4 md:px-8 py-16 bg-slate-950/30 rounded-3xl border border-slate-900/80 mb-20"
              >
                <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-10 gap-4">
                  <div>
                    <span className="text-[10px] font-mono tracking-widest text-cyan-400 uppercase font-bold block mb-2">ENGAGEMENT SHOWCASE</span>
                    <h2 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
                      Sovereign Portfolios & Success Matrices
                    </h2>
                    <p className="text-gray-400 text-sm mt-1 max-w-xl">
                      Review selected high-consequence enterprise systems constructed for leading organizations in Egypt.
                    </p>
                  </div>
                  <button
                    onClick={() => { setCurrentView("projects"); }}
                    className="flex items-center gap-1.5 text-xs font-mono text-cyan-400 hover:text-white hover:translate-x-1.5 transition-all cursor-pointer self-start md:self-auto uppercase tracking-widest"
                  >
                    View entire portal <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {CASE_STUDIES.slice(0, 3).map((study, index) => (
                    <motion.div 
                      key={study.id}
                      onClick={() => handleProjectClick(study.id)}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
                      whileHover={{ 
                        y: -8, 
                        scale: 1.015,
                        borderColor: study.visualColor === "cyan" ? "rgba(0, 240, 255, 0.45)" : study.visualColor === "purple" ? "rgba(189, 0, 255, 0.45)" : "rgba(99, 102, 241, 0.45)" 
                      }}
                      className={`group cursor-pointer p-6 rounded-2xl border transition-all flex flex-col justify-between h-[300px] relative overflow-hidden bg-slate-950/45 ${
                        study.visualColor === "cyan" ? "hover:border-cyan-500/40 border-slate-900 hover:shadow-[0_0_20px_rgba(0,240,255,0.06)]" :
                        study.visualColor === "purple" ? "hover:border-purple-500/40 border-slate-900 hover:shadow-[0_0_20px_rgba(189,0,255,0.06)]" :
                        "hover:border-indigo-500/40 border-slate-900 hover:shadow-[0_0_20px_rgba(99,102,241,0.06)]"
                      }`}
                    >
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-[9px] font-mono tracking-widest text-gray-500 uppercase">{study.sector}</span>
                          <span className={`w-2 h-2 rounded-full ${
                            study.visualColor === "cyan" ? "bg-cyan-400" :
                            study.visualColor === "purple" ? "bg-purple-400" : "bg-indigo-400"
                          }`} />
                        </div>
                        <div className="space-y-1">
                          <h3 className="text-lg font-display font-bold text-white tracking-tight group-hover:text-cyan-400 transition-colors">
                            {study.title}
                          </h3>
                          <p className="text-gray-400 text-xs shrink-0 line-clamp-4 leading-relaxed font-sans mt-2">
                            {study.overview}
                          </p>
                        </div>
                      </div>

                      <div className="border-t border-slate-900/80 pt-4 flex items-center justify-between text-xs font-mono">
                        <span className="text-gray-500 group-hover:text-cyan-300 transition-colors uppercase">DIAGNOSE CASE STUDY</span>
                        <ChevronRight className="w-4 h-4 text-gray-500 group-hover:text-cyan-400 group-hover:translate-x-1.5 transition-all" />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.section>

              {/* STATS INFRASTRUCTURE ROW */}
              <motion.section 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6 }}
                className="bg-slate-950/60 border-y border-slate-900/80 py-10 px-4 mb-20 relative z-20"
              >
                <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
                  {[
                    { label: "Multi-Region Sockets", value: "400G+", col: "text-cyber-cyan", desc: "Fiber Optic Gateway" },
                    { label: "Neural Models Tuned", value: "12+ Cores", col: "text-cyber-purple", desc: "Enterprise Fine-Tuned" },
                    { label: "Intelligent Dispatch", value: "0ms", col: "text-indigo-400", desc: "Human Interlock Overhead" },
                    { label: "Operational Success", value: "99.98%", col: "text-emerald-400", desc: "Real-Time Verification" }
                  ].map((stat, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, scale: 0.85 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: "spring", stiffness: 100, damping: 15, delay: idx * 0.12 }}
                      className="space-y-1 hover:scale-105 transition-transform duration-300"
                    >
                      <p className="text-[10px] font-mono tracking-widest text-gray-500 uppercase">{stat.label}</p>
                      <h4 className="text-3xl font-display font-extrabold text-white">{stat.value}</h4>
                      <p className={`text-xs font-mono ${stat.col}`}>{stat.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.section>

              {/* INTEGRATED INTERACTIVE TABBED PLAYGROUND SECTION */}
              <section className="max-w-7xl mx-auto px-4 md:px-8 py-4 mb-20" id="services_specification">
                <div className="flex justify-center border-b border-slate-900 mb-12">
                  <nav className="flex space-x-6">
                    <button
                      onClick={() => setActiveTab("services")}
                      className={`pb-4 px-2 text-sm font-display tracking-widest uppercase transition-all border-b-2 cursor-pointer font-bold ${
                        activeTab === "services"
                          ? "text-cyan-400 border-cyan-500 font-extrabold"
                          : "text-gray-500 border-transparent hover:text-gray-300"
                      }`}
                      id="tab_services_btn"
                    >
                      1. System Portfolios
                    </button>
                    <button
                      onClick={() => setActiveTab("diagnostics")}
                      className={`pb-4 px-2 text-sm font-display tracking-widest uppercase transition-all border-b-2 cursor-pointer font-bold ${
                        activeTab === "diagnostics"
                          ? "text-purple-400 border-purple-500 font-extrabold"
                          : "text-gray-500 border-transparent hover:text-gray-300"
                      }`}
                      id="tab_diagnostics_btn"
                    >
                      2. Live Telemetry Sim
                    </button>
                    <button
                      onClick={() => setActiveTab("about")}
                      className={`pb-4 px-2 text-sm font-display tracking-widest uppercase transition-all border-b-2 cursor-pointer font-bold ${
                        activeTab === "about"
                          ? "text-indigo-400 border-indigo-500 font-extrabold"
                          : "text-gray-500 border-transparent hover:text-gray-300"
                      }`}
                      id="tab_about_btn"
                    >
                      3. Operations Manual
                    </button>
                  </nav>
                </div>

                <AnimatePresence mode="wait">
                  {activeTab === "services" && (
                    <motion.div
                      key="services"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      className="grid grid-cols-1 md:grid-cols-3 gap-8"
                    >
                      {/* Technical Card 1 */}
                      <div className="bg-slate-950/45 border border-slate-900 rounded-2xl p-6 relative group hover:border-cyan-500/40 transition-all box-glow-cyan h-full flex flex-col justify-between">
                        <div className="space-y-4">
                          <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 border border-cyan-500/20 group-hover:scale-110 transition-all">
                            <Cpu className="w-6 h-6" />
                          </div>
                          <div>
                            <h4 className="text-xl font-display font-bold text-white tracking-tight">Enterprise Neural Cores</h4>
                            <p className="text-gray-400 text-sm mt-3 leading-relaxed">
                              Say goodbye to standard generalized client models. We design, fine-tune, and host sovereign, fully self-contained LLMs that index your restricted network data with zero cloud leak vectors.
                            </p>
                          </div>
                        </div>
                        <div className="border-t border-slate-900 pt-4 mt-6">
                          <span className="text-[10px] font-mono tracking-widest text-cyan-400 uppercase font-black">
                            🧬 DEEP NEURAL ARRAYS
                          </span>
                        </div>
                      </div>

                      {/* Technical Card 2 */}
                      <div className="bg-slate-950/45 border border-slate-900 rounded-2xl p-6 relative group hover:border-purple-500/40 transition-all box-glow-purple h-full flex flex-col justify-between">
                        <div className="space-y-4">
                          <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 border border-purple-500/20 group-hover:scale-110 transition-all">
                            <FileCode className="w-6 h-6" />
                          </div>
                          <div>
                            <h4 className="text-xl font-display font-bold text-white tracking-tight">Document OCR Parsers</h4>
                            <p className="text-gray-400 text-sm mt-3 leading-relaxed">
                              Automate unstructured client onboarding documents with sub-second layout parsing. Extract metadata structures, cross-check compliance variables, and log results automatically.
                            </p>
                          </div>
                        </div>
                        <div className="border-t border-slate-900 pt-4 mt-6">
                          <span className="text-[10px] font-mono tracking-widest text-purple-400 uppercase font-black">
                            📋 INTELLIGENT OCR PARSING
                          </span>
                        </div>
                      </div>

                      {/* Technical Card 3 */}
                      <div className="bg-slate-950/45 border border-slate-900 rounded-2xl p-6 relative group hover:border-indigo-500/40 transition-all box-glow-cyan h-full flex flex-col justify-between">
                        <div className="space-y-4">
                          <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 border border-indigo-500/20 group-hover:scale-110 transition-all">
                            <Layers className="w-6 h-6" />
                          </div>
                          <div>
                            <h4 className="text-xl font-display font-bold text-white tracking-tight">Autonomous Bot Pipelines</h4>
                            <p className="text-gray-400 text-sm mt-3 leading-relaxed">
                              Remove tedious humans from processing sequences. KHADMETAK RPA systems dynamically digest unstructured billing payloads, perform multi-gateway validations, and update ledgers with 100% compliance.
                            </p>
                          </div>
                        </div>
                        <div className="border-t border-slate-900 pt-4 mt-6">
                          <span className="text-[10px] font-mono tracking-widest text-indigo-400 uppercase font-black">
                            ⚡ ROBOTIC WORKFLOW AUTOMATION
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === "diagnostics" && (
                    <motion.div
                      key="diagnostics"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                    >
                      {/* Embed the beautiful TechDashboard directly */}
                      <TechDashboard />
                    </motion.div>
                  )}

                  {activeTab === "about" && (
                    <motion.div
                      key="about"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      className="max-w-4xl mx-auto space-y-8 text-left bg-slate-950/50 border border-slate-900 rounded-2xl p-6 sm:p-10 box-glow-cyan relative"
                    >
                      <div className="absolute top-0 right-0 p-4 font-mono text-[9px] text-gray-500 uppercase">
                        Telemetry Manual // KH-M35
                      </div>

                      <div className="flex items-center gap-3 border-b border-cyan-500/20 pb-4">
                        <Globe className="w-6 h-6 text-cyan-400 animate-pulse" />
                        <h3 className="text-xl font-display font-bold text-white tracking-wide uppercase font-black">
                          KHADMETAK Sovereign AI Operations
                        </h3>
                      </div>

                      <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
                        <p>
                          <strong>KHADMETAK</strong> is Egypt's pioneering tactical enterprise contractor. We bridge the frontier of machine intelligence and cognitive process automation. Organizations trust our architecture to streamline workflows and automate industrial scaling.
                        </p>
                        
                        <h4 className="text-lg font-display text-white mt-6 mb-2">How to utilize the KHADMETAK Portal:</h4>
                        <ul className="list-disc pl-5 space-y-2 text-slate-300">
                          <li>
                            <strong>3D Interactive Scanning:</strong> Hovering your cursor over the hologram tilts its vision field. Underneath, a glowing conical grid serves as its sensory interface.
                          </li>
                          <li>
                            <strong>Scroll Transition:</strong> As you scroll past target depths, the hologram is digitally minimized. It settles on the bottom taskbar with absolute fluidity to join you as a telemetry advisor.
                          </li>
                          <li>
                            <strong>Cognitive Query Terminal:</strong> Click the floating icon or top button to open the assistant's conversational link. Chat on any technical subject. Gemini neural processors render answers dynamically.
                          </li>
                        </ul>
                        
                        <div className="bg-cyan-500/10 p-4 rounded-xl border border-cyan-500/20 flex gap-3 text-cyan-300 text-xs mt-6">
                          <Info className="w-5 h-5 shrink-0" />
                          <div>
                            <p className="font-bold uppercase tracking-wider">API Key Configuration Note</p>
                            <p className="text-[11px] leading-relaxed mt-1">
                              Currently, our intelligence module utilizes standard lazy integration. To activate real live conversational processing with the advanced Gemini core, make sure process.env.GEMINI_API_KEY is configured in your platform Secrets dashboard.
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </section>

              {/* SECURE TERMINAL COMMAND PANEL (COGNITIVE DIAGNOSTICS SHELL) */}
              <section className="bg-slate-950/80 border-t border-slate-900 py-16 px-4">
                <div className="max-w-4xl mx-auto space-y-6">
                  <div className="text-center space-y-2">
                    <h3 className="text-2xl font-display font-bold text-white tracking-tight uppercase">
                      KHADMETAK System Command Shell
                    </h3>
                    <p className="text-gray-400 text-xs font-mono">
                      Initiate standard diagnostic scripts or query system files directly.
                    </p>
                  </div>

                  <div className="bg-black/80 rounded-2xl border border-slate-800 p-4 sm:p-6 font-mono text-xs sm:text-sm text-cyan-300 space-y-4 box-glow-cyan relative shadow-2xl">
                    <div className="absolute top-3 right-4 flex gap-1.5 pointer-events-none">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    </div>

                    <div className="flex items-center gap-2 border-b border-slate-900 pb-3 text-cyan-400">
                      <Terminal className="w-4 h-4" />
                      <span className="text-[11px] font-bold">K-MATRIX DISPATCH SHELLv3.5 • SECURE NODE #1</span>
                    </div>

                    <div className="space-y-2 overflow-y-auto max-h-60 scrollbar-thin">
                      <p className="text-gray-500">{"[ADMIN_SHELL]: Authorization Granted - Token RSA_SHA512"}</p>
                      <p className="text-cyan-400">{"$ guest_operator --status"}</p>
                      <p className="text-gray-305">{"-> System Node: ONLINE (Cluster Cairo-1)"}</p>
                      <p className="text-gray-305">{"-> Memory Arrays: 100% Calibrated"}</p>
                      <p className="text-gray-305">{"-> System Engines: Neural Ingestion Swarms Calibrated"}</p>
                      <p className="text-cyan-400">{"$ get_ai_advisor"}</p>
                      <p className="text-purple-400">{"KHADMETAK Core linked. Initial system instructions loaded."}</p>
                      <p className="text-purple-400">{"K-Assistant is ready in the conversational terminal. Click 'Init Core Link' or the bottom chatbot avatar to talk."}</p>
                    </div>

                    <div className="flex items-center gap-2 pt-2 border-t border-slate-900">
                      <span className="text-purple-500 font-bold">{"$"}</span>
                      <span className="text-cyan-300 animate-pulse font-bold">{"_"}</span>
                      <span className="text-gray-500 italic text-[11px] select-none ml-auto">Ready for telemetry input</span>
                    </div>
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {/* VIEW: PORTFOLIO LISTING */}
          {currentView === "projects" && (
            <motion.div
              key="projects"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-7xl mx-auto px-4 md:px-8 py-16 space-y-12"
            >
              <div className="space-y-3 text-left">
                <span className="text-[11px] font-mono tracking-widest text-cyan-455 uppercase font-bold block">
                  SOVEREIGN CASE PORTFOLIO
                </span>
                <h1 className="text-3xl md:text-5xl font-display font-black tracking-tight text-white">
                  Intelligent Deployments
                </h1>
                <p className="text-gray-400 max-w-xl text-sm leading-relaxed">
                  Deep-dive into enterprise-grade localized Large Language Models and headless robotic swarms constructed by KHADMETAK.
                </p>
              </div>

              {/* Filtering Controls */}
              <div className="flex flex-wrap items-center gap-3 border-b border-slate-900 pb-6">
                {(["ALL", "AI & LLMs", "Autonomous RPA"] as const).map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setProjectFilter(filter)}
                    className={`px-4 py-2 rounded-lg text-xs font-mono tracking-wider transition-all cursor-pointer border ${
                      projectFilter === filter
                        ? "bg-cyan-500/15 border-cyan-400/50 text-cyan-300 shadow-[0_0_12px_rgba(0,240,255,0.1)]"
                        : "bg-slate-950/40 border-slate-800 text-gray-400 hover:text-white hover:border-slate-700"
                    }`}
                  >
                    {filter === "ALL" ? "00 // VIEW ALL WORK" : filter.toUpperCase()}
                  </button>
                ))}
              </div>

              {/* Grid of Projects */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filteredProjects.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => handleProjectClick(p.id)}
                    className="p-8 rounded-2xl border border-slate-900 bg-slate-950/30 hover:bg-slate-950/65 group cursor-pointer transition-all flex flex-col justify-between min-h-[380px] relative overflow-hidden active:scale-[0.99] hover:border-cyan-500/35 box-glow-cyan"
                  >
                    <div className="space-y-6">
                      <div className="flex items-center justify-between font-mono text-[10px]">
                        <span className="text-cyan-400 flex items-center gap-1.5 uppercase font-black tracking-widest">
                          <Zap className="w-3.5 h-3.5" /> {p.sector}
                        </span>
                        <span className="text-gray-500">{p.location}</span>
                      </div>

                      <div className="space-y-3 text-left">
                        <h3 className="text-2xl font-display font-bold text-white tracking-tight group-hover:text-cyan-300 transition-colors">
                          {p.title}
                        </h3>
                        <p className="text-purple-300/80 font-mono text-[11px] leading-tight font-medium">
                          {p.subtitle}
                        </p>
                        <p className="text-gray-400 text-sm leading-relaxed font-sans line-clamp-3 pt-2">
                          {p.challenge}
                        </p>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-slate-900 mt-6 flex justify-between items-center text-xs font-mono">
                      <span className="text-gray-500 group-hover:text-cyan-400 transition-colors uppercase">EXAMINE DEEP TECHNICAL CASE</span>
                      <div className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-gray-400 group-hover:bg-cyan-500 group-hover:text-slate-950 group-hover:border-cyan-400 transition-all">
                        <ChevronRight className="w-4.5 h-4.5" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* VIEW: PROJECT INDIVIDUAL CASE STUDY DETAIL ("صفحة لكل حاجة") */}
          {currentView === "project-detail" && activeProject && (
            <motion.div
              key="project-detail"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-6xl mx-auto px-4 md:px-8 py-12 space-y-12"
            >
              {/* Back breadcrumb */}
              <button
                onClick={() => { setCurrentView("projects"); }}
                className="inline-flex items-center gap-2 text-xs font-mono text-gray-500 hover:text-cyan-400 cursor-pointer transition-colors group uppercase tracking-widest"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                Return to Portfolios
              </button>

              {/* Project Title Zone */}
              <div className="border border-slate-900 bg-slate-950/30 p-8 rounded-3xl relative overflow-hidden box-glow-cyan text-left">
                <div className="absolute top-0 right-0 p-6 font-mono text-[10px] text-gray-600 uppercase">
                  CASE MATRIX FILE: #{activeProject.id.slice(0, 5).toUpperCase()}
                </div>

                <div className="space-y-4 max-w-3xl">
                  <span className="inline-block px-3 py-1 bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 font-mono text-[10px] rounded uppercase font-black tracking-widest">
                    {activeProject.sector}
                  </span>
                  <h1 className="text-3xl md:text-5xl font-display font-black text-white leading-tight tracking-tight">
                    {activeProject.title}
                  </h1>
                  <p className="text-purple-300 font-mono text-xs sm:text-sm font-semibold max-w-2xl leading-relaxed">
                    {activeProject.subtitle}
                  </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8 pt-8 border-t border-slate-900 text-left">
                  <div className="space-y-1">
                    <span className="font-mono text-[9px] text-gray-500 uppercase tracking-widest block">CLIENT OPERATOR</span>
                    <span className="text-xs font-semibold text-white">{activeProject.client}</span>
                  </div>
                  <div className="space-y-1">
                    <span className="font-mono text-[9px] text-gray-500 uppercase tracking-widest block">DEPLOY REGION</span>
                    <span className="text-xs font-semibold text-white">{activeProject.location}</span>
                  </div>
                  <div className="space-y-1">
                    <span className="font-mono text-[9px] text-gray-500 uppercase tracking-widest block">CURRENT STATUS</span>
                    <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
                      {activeProject.status}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <span className="font-mono text-[9px] text-gray-500 uppercase tracking-widest block">SECURITY COMPLIANCE</span>
                    <span className="text-xs font-semibold text-purple-300">SOVEREIGN AIR-GAP</span>
                  </div>
                </div>
              </div>

              {/* The Narrative: Technical Challenge & Solution */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
                
                {/* Left: Background Overview */}
                <div className="lg:col-span-8 space-y-8">
                  <div className="bg-slate-950/15 p-6 rounded-2xl border border-slate-900 space-y-3">
                    <h3 className="text-lg font-display font-bold text-white flex items-center gap-2">
                      <Info className="w-5 h-5 text-cyan-400" /> Operational Overview
                    </h3>
                    <p className="text-slate-350 text-sm leading-relaxed font-sans">
                      {activeProject.overview}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-xl font-display font-bold text-white uppercase tracking-wider">
                      The Challenge Spectrum
                    </h3>
                    <div className="h-[2px] bg-gradient-to-r from-red-500 to-transparent w-full" />
                    <p className="text-slate-400 text-sm leading-relaxed font-sans">
                      {activeProject.challenge}
                    </p>
                  </div>

                  <div className="space-y-4 pt-4">
                    <h3 className="text-xl font-display font-bold text-white uppercase tracking-wider">
                      The Bespoke Deployment Solution
                    </h3>
                    <div className="h-[2px] bg-gradient-to-r from-cyan-500 to-transparent w-full" />
                    <p className="text-slate-400 text-sm leading-relaxed font-sans">
                      {activeProject.solution}
                    </p>
                  </div>
                </div>

                {/* Right Column: Measurable Impact Metrics & Tech Stack */}
                <div className="lg:col-span-4 space-y-6">
                  
                  {/* Impact Panel */}
                  <div className="p-6 rounded-2xl border border-slate-900 bg-slate-950/40 space-y-4 box-glow-cyan">
                    <span className="text-[10px] font-mono tracking-widest text-[#00f0ff] uppercase font-bold block">
                      MEASURED SYSTEM IMPACT
                    </span>
                    <div className="space-y-3">
                      {activeProject.impact.map((imp, idx) => (
                        <div key={idx} className="flex gap-2.5 items-start">
                          <Check className="w-4.5 h-4.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span className="text-xs font-sans text-gray-300 leading-normal">{imp}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technometrics stack panel */}
                  <div className="p-6 rounded-2xl border border-slate-900 bg-slate-950/40 space-y-4">
                    <span className="text-[10px] font-mono tracking-widest text-purple-400 uppercase font-bold block">
                      TECHNOLOGY SHARD STACK
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {activeProject.techStack.map((tech, idx) => (
                        <span 
                          key={idx} 
                          className="px-2.5 py-1 bg-slate-900 border border-slate-800 text-[10px] font-mono text-purple-300 rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* HIGH END INTERACTIVE ARCHITECTURE SCHEMA COMPONENT */}
              <section className="bg-slate-950/45 border border-slate-900 p-6 md:p-10 rounded-3xl text-left space-y-8">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block mb-1">TACTICAL SYSTEM FLOWS</span>
                    <h3 className="text-xl md:text-2xl font-display font-bold text-white tracking-tight">
                      Deploy Process Flow Visualization
                    </h3>
                  </div>
                  <p className="text-[10px] font-mono text-gray-500 uppercase italic">
                    Click steps below to audit automated neural routing sequences:
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-4">
                  {/* Steps Nav selectors */}
                  <div className="lg:col-span-4 flex flex-row lg:flex-col gap-2 overflow-x-auto pb-4 lg:pb-0 scrollbar-none">
                    {activeProject.architectureSchema.map((item, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedArchStep(idx)}
                        className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center justify-between shrink-0 cursor-pointer ${
                          idx === selectedArchStep
                            ? "bg-cyan-550/15 border-cyan-500/40 text-cyan-200 box-glow-cyan"
                            : "bg-slate-950 border-slate-800 text-gray-550 hover:bg-slate-900/50"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className={`w-6 h-6 rounded-md font-mono text-xs flex items-center justify-center font-bold ${
                            idx === selectedArchStep ? "bg-cyan-400 text-slate-950 font-black" : "bg-slate-900 text-gray-500"
                          }`}>
                            {item.step}
                          </span>
                          <span className="text-xs font-display font-medium">{item.label}</span>
                        </div>
                        <ChevronRight className={`w-4 h-4 hidden lg:block transition-transform ${idx === selectedArchStep ? "translate-x-1 text-cyan-400" : "text-gray-600"}`} />
                      </button>
                    ))}
                  </div>

                  {/* Step Detailed Visual Display Terminal */}
                  <div className="lg:col-span-8 bg-black/60 rounded-2xl border border-slate-800 p-6 relative min-h-[180px] flex flex-col justify-between overflow-hidden">
                    <div className="absolute top-0 right-0 w-44 h-44 bg-cyan-500/[0.02] rounded-full blur-3xl pointer-events-none" />
                    
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-[9px] font-mono text-cyan-400 tracking-widest uppercase font-black">
                          [SEQUENCE PIPELINE v9.2 // STAGE {activeProject.architectureSchema[selectedArchStep].step}]
                        </span>
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                      </div>

                      <h4 className="text-lg font-display font-semibold text-white tracking-wide">
                        {activeProject.architectureSchema[selectedArchStep].label}
                      </h4>
                      <p className="text-gray-400 text-xs sm:text-sm leading-relaxed max-w-2xl font-sans">
                        {activeProject.architectureSchema[selectedArchStep].description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-900/60 mt-6 flex items-center justify-between text-[11px] font-mono text-gray-550">
                      <span>STATION CLUSTER NODE: RIYADH-1_SECURE</span>
                      <span className="text-emerald-400 uppercase font-black tracking-widest">OK TELEMETRY CHECK</span>
                    </div>
                  </div>
                </div>
              </section>

              {/* Call to contact action */}
              <div className="p-8 rounded-2xl bg-gradient-to-r from-slate-950 to-slate-900 border border-slate-850 flex flex-col md:flex-row items-center justify-between gap-6 hover:border-purple-500/30 transition-all text-left">
                <div className="space-y-1.5">
                  <h4 className="text-xl font-display font-bold text-white">Interested in similar secure architectures?</h4>
                  <p className="text-xs text-gray-400 max-w-xl">
                    Configure specialized parameter options and contact our engineering core.
                  </p>
                </div>
                <button
                  onClick={() => { setCurrentView("contact"); }}
                  className="px-5 py-3 rounded-lg bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 text-xs font-mono font-medium text-white tracking-widest transition-all cursor-pointer box-glow-cyan"
                >
                  UPLINK INQUIRY DIRECT
                </button>
              </div>

            </motion.div>
          )}

          {/* VIEW: ABOUT US & TEAM SKILLS SHOWCASE */}
          {currentView === "about" && (
            <motion.div
              key="about"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-7xl mx-auto px-4 md:px-8 py-16 space-y-16"
            >
              {/* Vision pitch section */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-left">
                <div className="lg:col-span-7 space-y-6">
                  <span className="text-[11px] font-mono tracking-widest text-[#bd00ff] uppercase font-bold block">
                    SOVEREIGN MISSION & MANDATE
                  </span>
                  
                  <h1 className="text-3xl md:text-5xl font-display font-black leading-tight text-white">
                    We Engineer Digital Sovereignty
                  </h1>
                  
                  <div className="space-y-4 font-sans text-sm text-slate-400 leading-relaxed">
                    <p>
                      Founded in Cairo, Egypt, <strong>KHADMETAK</strong> serves leading enterprise businesses, healthcare networks, and automated systems as an elite engineering contractor. We bridge the frontier of machine intelligence and secure digital operations.
                    </p>
                    <p>
                      We believe next-generation computing cannot rely on blackbox public servers. Machine intelligence must be hosted locally, zero-trust cryptographic parameters strictly enforced, and automated digital process pipelines run with zero latency and zero-human-overhead.
                    </p>
                    <p>
                      Our elite multidisciplinary team brings deep experience spanning enterprise neural models, quantum-resistant cryptology, bare-metal container architecture, and hyper-intelligent robotic processing systems.
                    </p>
                  </div>
                </div>

                {/* Right: Technical Capabilities Scorecard Metrics */}
                <div className="lg:col-span-5 bg-slate-950/40 rounded-2xl border border-slate-900 p-6 space-y-6">
                  <span className="text-[10px] font-mono tracking-widest text-cyan-440 uppercase font-bold block border-b border-slate-900 pb-3">
                    TECHNICAL CAPABILITIES SCORECARD
                  </span>

                  {/* Capabilities parameters sliders rendering */}
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <div className="flex justify-between font-mono text-xs">
                        <span className="text-gray-400">Sovereign LLMs & Local Fine-Tuning</span>
                        <span className="text-white font-bold">98% EXPERTISE</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                        <div className="h-full bg-cyan-400 rounded-full" style={{ width: "98%" }} />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between font-mono text-xs">
                        <span className="text-gray-400">Quantum-Safe PQC Cryptography</span>
                        <span className="text-white font-bold">95% EXPERTISE</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                        <div className="h-full bg-purple-500 rounded-full" style={{ width: "95%" }} />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between font-mono text-xs">
                        <span className="text-gray-400">Zero-Human-Touch Autonomous RPA Swarms</span>
                        <span className="text-white font-bold">99% EXPERTISE</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                        <div className="h-full bg-indigo-500 rounded-full" style={{ width: "99%" }} />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between font-mono text-xs">
                        <span className="text-gray-400">Multi-Region Redundant Private Fiber Clouds</span>
                        <span className="text-white font-bold">91% EXPERTISE</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                        <div className="h-full bg-pink-500 rounded-full" style={{ width: "91%" }} />
                      </div>
                    </div>
                  </div>

                  <p className="text-[10px] font-mono text-gray-500 text-center leading-normal italic pt-2">
                    Operational standards auditing reports fully verified by the Egypt Sovereign Registry.
                  </p>
                </div>
              </div>

              {/* ELITE TEAM MATRIX SECTION */}
              <section className="space-y-8 text-left">
                <div className="space-y-2">
                  <span className="text-[11px] font-mono tracking-widest text-[#00f0ff] uppercase font-bold block">
                    MEET THE TECHNICAL OPERATIONAL TEAM
                  </span>
                  <h3 className="text-2xl md:text-3xl font-display font-bold text-white tracking-tight">
                    The Elite Engineering Officers
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                  {TeamMembers.map((member, index) => (
                    <div 
                      key={index}
                      className={`p-6 rounded-2xl border border-slate-900 bg-slate-950/45 hover:bg-slate-950/80 transition-all flex flex-col justify-between min-h-[340px] relative overflow-hidden group hover:border-${member.tagColor}-500/20`}
                    >
                      {/* Interactive background accent glow */}
                      <div className={`absolute top-0 right-0 w-24 h-24 bg-${member.tagColor}-500/[0.02] rounded-full blur-2xl group-hover:scale-125 transition-transform duration-500`} />

                      <div className="space-y-5">
                        <div className="flex items-center justify-between">
                          {/* Beautiful Avatar block */}
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-display font-black text-white text-lg bg-slate-900 border border-slate-800 ${
                            member.tagColor === "cyan" ? "text-cyan-400 border-cyan-500/30 font-black shadow-[inset_0_0_8px_#00f0ff20]" :
                            "text-purple-400 border-purple-500/30 font-black shadow-[inset_0_0_8px_#a855f720]"
                          }`}>
                            {member.avatarLetter}
                          </div>
                          
                          {member.linkedin && (
                            <a 
                              href={member.linkedin}
                              target="_blank"
                              rel="noreferrer"
                              className="p-2 rounded-lg bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-cyan-500/30 text-gray-400 hover:text-cyan-400 transition-all relative z-10 active:scale-90"
                              title="Connect on LinkedIn"
                            >
                              <Linkedin className="w-4 h-4" />
                            </a>
                          )}
                        </div>

                        <div className="space-y-1">
                          <h4 className="text-lg font-display font-bold text-white tracking-tight group-hover:text-cyan-300 transition-colors">
                            {member.name}
                          </h4>
                          <p className="text-[11px] font-mono tracking-wide text-cyan-400 leading-none">
                            {member.role}
                          </p>
                          <p className="text-[10px] font-sans text-gray-500 font-medium pt-0.5" dir="rtl">
                            {member.arabicRole}
                          </p>
                        </div>

                        <p className="text-xs text-gray-400 leading-relaxed font-sans line-clamp-4 pt-1.5 border-t border-slate-900/60 font-light">
                          {member.bio}
                        </p>
                      </div>

                      {/* Display key skills tag matrix */}
                      <div className="flex flex-wrap gap-1 pt-4 border-t border-slate-900/50 mt-4">
                        {member.skills.slice(0, 4).map((tag, idx) => (
                          <span key={idx} className="text-[8px] font-mono px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-gray-500 shrink-0">
                            #{tag.toUpperCase()}
                          </span>
                        ))}
                      </div>

                    </div>
                  ))}
                </div>
              </section>
            </motion.div>
          )}

          {/* VIEW: CONTACT & SECURE SUPPORT HUB */}
          {currentView === "contact" && (
            <motion.div
              key="contact"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-6xl mx-auto px-4 md:px-8 py-16 space-y-12"
            >
              <div className="space-y-3 text-left">
                <span className="text-[11px] font-mono tracking-widest text-[#00f0ff] uppercase font-bold block">
                  UPLINK TERMINAL
                </span>
                <h1 className="text-3xl md:text-5xl font-display font-black tracking-tight text-white leading-tight">
                  Secure Operational Intake
                </h1>
                <p className="text-gray-400 text-sm max-w-xl">
                  Transmit encrypted message vectors or connect right away with our executive Cairo intelligence desk using standard corporate hotline nodes.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Left: Contact Form Intake Sheet Box */}
                <div className="lg:col-span-7 bg-slate-950/45 p-6 md:p-8 rounded-2xl border border-slate-900/80 box-glow-cyan text-left relative">
                  <div className="absolute top-0 right-0 p-4 font-mono text-[9px] text-gray-650 uppercase">
                    SSL Encrypted Link v3.5
                  </div>

                  <AnimatePresence mode="wait">
                    {!formSubmitted ? (
                      <motion.form 
                        key="form"
                        onSubmit={handleContactSubmit} 
                        className="space-y-5 pt-4"
                      >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-mono tracking-wider text-gray-400 uppercase">Operator Name</label>
                            <input
                              type="text"
                              required
                              value={contactData.name}
                              onChange={(e) => setContactData({ ...contactData, name: e.target.value })}
                              placeholder="e.g. Guest Deputy Officer"
                              className="w-full bg-slate-950/80 border border-slate-800 focus:border-cyan-500/50 rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-[10px] font-mono tracking-wider text-gray-400 uppercase">Secure Email Endpoint</label>
                            <input
                              type="email"
                              required
                              value={contactData.email}
                              onChange={(e) => setContactData({ ...contactData, email: e.target.value })}
                              placeholder="operator@security.gov.sa"
                              className="w-full bg-slate-950/80 border border-slate-800 focus:border-cyan-500/50 rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
                            />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-[10px] font-mono tracking-wider text-gray-400 uppercase">Project Architecture Interest</label>
                          <select
                            value={contactData.projectType}
                            onChange={(e) => setContactData({ ...contactData, projectType: e.target.value })}
                            className="w-full bg-slate-950/80 border border-slate-800 focus:border-cyan-500/50 rounded-lg px-3 py-2 text-xs text-cyan-300 focus:outline-none"
                          >
                            <option value="AI & LLMs">Sovereign Large Language Models & AI</option>
                            <option value="Autonomous RPA">Zero-Human-Touch Autonomous RPA Swarms</option>
                            <option value="Consultancy Joint">Sovereign Technical Joint Consultancy</option>
                          </select>
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-[10px] font-mono tracking-wider text-gray-400 uppercase">Core Narrative / Message</label>
                          <textarea
                            required
                            rows={4}
                            value={contactData.message}
                            onChange={(e) => setContactData({ ...contactData, message: e.target.value })}
                            placeholder="Detail scope requirements, active data parameters, and validation steps..."
                            className="w-full bg-slate-950/80 border border-slate-800 focus:border-cyan-500/50 rounded-lg px-3 py-2 text-xs text-white focus:outline-none resize-none"
                          />
                        </div>

                        <button
                          type="submit"
                          disabled={formSending}
                          className="w-full py-3.5 bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 text-xs font-mono font-medium text-white tracking-widest rounded-xl transition-all shadow-xl active:scale-[0.98] disabled:opacity-45 cursor-pointer flex items-center justify-center gap-2"
                        >
                          {formSending ? (
                            <>
                              <Sliders className="w-4 h-4 animate-spin text-cyan-300" />
                              <span>INJECTING SECURE UPLINK CHANNELS...</span>
                            </>
                          ) : (
                            <>
                              <Send className="w-3.5 h-3.5" />
                              <span>TRANSMIT ENCRYPTED PAYLOAD MESSAGE</span>
                            </>
                          )}
                        </button>

                        {/* Interactive Decryption Telemetry Logger Display during sending */}
                        {formSending && (
                          <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="p-3 bg-black/60 rounded-lg border border-slate-900 font-mono text-[9px] text-cyan-300 space-y-1"
                          >
                            <p>{formStep >= 1 ? "🚀 [UPLINK_GRID]: Establishing TLS 1.3 Quantum-locked connection" : ""}</p>
                            <p>{formStep >= 2 ? "🛡️ [UPLINK_GRID]: Validation Check: Signature valid" : ""}</p>
                            <p>{formStep >= 3 ? "🔒 [UPLINK_GRID]: Payload serialized and encrypted. Pushing database block..." : ""}</p>
                          </motion.div>
                        )}

                      </motion.form>
                    ) : (
                      <motion.div 
                        key="success"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center py-10 space-y-5"
                      >
                        <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/30 mx-auto flex items-center justify-center text-emerald-400">
                          <CheckCircle className="w-6 h-6 animate-bounce" />
                        </div>
                        <div className="space-y-2">
                          <h3 className="text-xl font-display font-bold text-white uppercase tracking-wider">Payload Transmitted Successfully</h3>
                          <p className="text-xs text-gray-400 font-mono tracking-wide max-w-md mx-auto">
                            Handshake complete. Your encrypted message block has been safely committed to the Egypt registry file. An operations deputy officer will reply shortly.
                          </p>
                        </div>
                        <button
                          onClick={() => setFormSubmitted(false)}
                          className="px-4 py-2 border border-slate-800 hover:border-cyan-500/30 rounded-lg text-xs font-mono text-gray-400 hover:text-cyan-300 transition-all cursor-pointer uppercase tracking-wider"
                        >
                          Transmit New Payload
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Right: Direct Corporate Contact Hotlinks containing requested WhatsApp, LinkedIn, Facebook */}
                <div className="lg:col-span-5 space-y-6 text-left">
                  <div className="p-6 rounded-2xl border border-slate-900 bg-slate-950/40 space-y-6">
                    <div>
                      <span className="text-[10px] font-mono tracking-widest text-purple-400 uppercase font-bold block mb-1">
                        REGULAR HOTLINE OPERATIONS
                      </span>
                      <h3 className="text-lg font-display font-semibold text-white">Direct Communication Paths</h3>
                    </div>

                    <div className="space-y-4">
                      
                      {/* WhatsApp HOTLINE */}
                      <a
                        href="https://wa.me/966500000000?text=Hello%20Khadmetak%20team,%20we%20are%20interested%20in%20deploying%20custom%20AI/Sec%20solutions."
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-center justify-between p-4 bg-emerald-950/20 hover:bg-emerald-950/40 border border-emerald-500/15 hover:border-emerald-500/40 rounded-xl transition-all"
                      >
                        <div className="flex items-center gap-3">
                          {/* Direct Professional WhatsApp Vector SVG logo */}
                          <div className="w-9 h-9 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400 shrink-0">
                            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" xmlns="http://www.w3.org/2000/svg">
                              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                            </svg>
                          </div>
                          <div className="space-y-0.5">
                            <span className="text-xs font-semibold text-white font-mono block">WHATSAPP ADVISOR</span>
                            <span className="text-[10px] text-gray-500 block font-sans">Egypt Core Hotline Matrix</span>
                          </div>
                        </div>
                        <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded font-mono font-bold tracking-widest border border-emerald-500/20 group-hover:bg-emerald-500 group-hover:text-slate-950 transition-colors uppercase">
                          ONLINE NOW
                        </span>
                      </a>

                      {/* LinkedIn Executive linkage */}
                      <a
                        href="https://www.linkedin.com/company/khadmetak"
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-center justify-between p-4 bg-sky-950/20 hover:bg-sky-950/40 border border-sky-500/15 hover:border-sky-500/40 rounded-xl transition-all"
                      >
                        <div className="flex items-center gap-3">
                          {/* Direct LinkedIn Vector SVG logo */}
                          <div className="w-9 h-9 rounded-lg bg-sky-500/10 flex items-center justify-center text-sky-450 shrink-0">
                            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" xmlns="http://www.w3.org/2000/svg">
                              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                            </svg>
                          </div>
                          <div className="space-y-0.5">
                            <span className="text-xs font-semibold text-white font-mono block">LINKEDIN PROFILE</span>
                            <span className="text-[10px] text-gray-550 block font-sans">Executive Digital Networks Registry</span>
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-gray-500 group-hover:translate-x-1 transition-transform" />
                      </a>

                      {/* Facebook linkage */}
                      <a
                        href="https://www.facebook.com/khadmetak.sa"
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-center justify-between p-4 bg-blue-950/20 hover:bg-blue-950/40 border border-blue-500/15 hover:border-blue-500/40 rounded-xl transition-all"
                      >
                        <div className="flex items-center gap-3">
                          {/* Direct Facebook Vector SVG logo */}
                          <div className="w-9 h-9 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-450 shrink-0">
                            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" xmlns="http://www.w3.org/2000/svg">
                              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                            </svg>
                          </div>
                          <div className="space-y-0.5">
                            <span className="text-xs font-semibold text-white font-mono block">FACEBOOK CHANNEL</span>
                            <span className="text-[10px] text-gray-550 block font-sans">Corporate Communications Network</span>
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-gray-500 group-hover:translate-x-1 transition-transform" />
                      </a>

                    </div>
                  </div>

                  {/* Physical locations list */}
                  <div className="p-6 rounded-2xl border border-slate-900 bg-slate-950/20 space-y-4 font-mono text-[11px] text-gray-500">
                    <div className="flex gap-2.5 items-start">
                      <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-white font-semibold">KHADMETAK Headquarters</p>
                        <p className="text-[10px]">Maadi Technology Zone, Cairo, Egypt</p>
                      </div>
                    </div>
                    <div className="flex gap-2.5 items-start">
                      <Clock className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-white font-semibold">Telemetry Office Hours</p>
                        <p className="text-[10px]">Sunday — Thursday (08:00 — 17:00 EET / Egypt Time)</p>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 3D FLOATING MINI CHATBOT TRANSFORMATION ICON (Scroll-Triggered) */}
        <AnimatePresence>
          {isFloating && (
            <motion.div
              id="scrolled_floating_avatar"
              initial={{ scale: 0, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0, opacity: 0, y: 50 }}
              transition={{ type: "spring", stiffness: 180, damping: 18 }}
              onClick={() => setIsChatOpen(true)}
              className="fixed right-6 bottom-6 md:right-10 md:bottom-10 z-45 pointer-events-auto cursor-pointer group flex flex-col items-center gap-2"
            >
              {/* Glowing notification ping bubble */}
              <div className="absolute -top-1 -right-1 bg-gradient-to-br from-cyan-400 to-purple-600 block w-5 h-5 rounded-full z-10 border-2 border-[#0a0a14] shadow-md flex items-center justify-center pointer-events-none">
                <Sparkles className="w-2.5 h-2.5 text-slate-950" />
              </div>

              {/* Dynamic 3D Hologram embedded directly inside the circular bubble */}
              <div className="w-20 h-20 md:w-26 md:h-26 rounded-full border border-cyan-500/40 bg-slate-950/90 shadow-2xl backdrop-blur-lg flex items-center justify-center transition-all group-hover:border-purple-500/60 overflow-hidden box-glow-cyan group-hover:scale-105 active:scale-95">
                <div className="w-full h-full pointer-events-none">
                  <HologramRobot isThinking={isThinking} avatarMode={true} interactionMode={robotInteractionSync} />
                </div>
              </div>

              {/* Interactive Hover Telemetry Status */}
              <span className="text-[9px] font-mono bg-slate-950/90 text-cyan-400 px-2 py-0.5 border border-cyan-500/25 rounded-md backdrop-blur shadow opacity-0 group-hover:opacity-100 transition-all font-semibold uppercase tracking-wider">
                ASSISTANT LINK
              </span>
            </motion.div>
          )}
        </AnimatePresence>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-900 bg-[#06060c] py-16 px-4 relative z-20 font-sans">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 text-sm text-gray-500">
          
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="cursor-pointer" onClick={() => { setCurrentView("home"); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
              <KhadmetakLogo size="md" variant="full" />
            </div>
            <p className="text-[10px] font-mono text-gray-550 text-center md:text-left">
              Bespoke Sovereign Technical Intelligence Systems
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end gap-3.5">
            <div className="flex gap-6 font-mono text-[11px]">
              <span onClick={() => { setCurrentView("home"); setSelectedProjectId(""); }} className="hover:text-cyan-400 transition-all cursor-pointer uppercase">HOME</span>
              <span onClick={() => setCurrentView("projects")} className="hover:text-cyan-400 transition-all cursor-pointer uppercase">CASE PORTFOLIO</span>
              <span onClick={() => setCurrentView("about")} className="hover:text-cyan-400 transition-all cursor-pointer uppercase">TEAM & MISSION</span>
              <span onClick={() => setCurrentView("contact")} className="hover:text-cyan-400 transition-all cursor-pointer uppercase">CONTACT HUB</span>
            </div>

            <p className="text-[11px] font-mono">
              © {new Date().getFullYear()} KHADMETAK Enterprise. All cryptographic rights reserved. • RIYADH, SAUDI ARABIA
            </p>
          </div>
        </div>
      </footer>

      {/* TELEMETRY CHAT PANEL DIALOGUE CONSOLE */}
      <ChatPanel
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        isThinking={isThinking}
        setIsThinking={setIsThinking}
        onKeywordDetected={(mode) => setRobotInteractionSync(mode)}
      />

    </div>
  );
}
