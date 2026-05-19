import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FileText, Brain, Cpu, Zap, Activity, Radio, Play, CheckCircle, ChevronRight, Settings, Info } from "lucide-react";

export const TechDashboard: React.FC = () => {
  // 1. Document OCR Ingestion Parser State
  const [parserStatus, setParserStatus] = useState<"ACTIVE" | "PARSING" | "SUCCESS" | "SCANNING">("ACTIVE");
  const [documentsProcessed, setDocumentsProcessed] = useState(14820);
  const [parserLogs, setParserLogs] = useState<string[]>([
    "System document parsers operational. Ingestion core running v9.2.",
    "Scanning incoming Arabic & English financial documents...",
    "Schema mappings aligned. Validation triggers active."
  ]);

  // 2. Custom Neural Model parameters
  const [temperature, setTemperature] = useState(0.7);
  const [nodes, setNodes] = useState(12);
  const [contextTokens, setContextTokens] = useState(131);
  const [nodeModelName, setNodeModelName] = useState("K-Matrix Alpha v2");

  // 3. Autonomous RPA Workflow state
  const [activeWorkflowStep, setActiveWorkflowStep] = useState(0);
  const [isRunningBot, setIsRunningBot] = useState(false);
  const [workflowLogs, setWorkflowLogs] = useState<string[]>([]);

  const workflowSteps = [
    { title: "Initialize Agent Cluster", detail: "Spawning cloud headless runner nodes across secure regions." },
    { title: "Digest Financial Payloads", detail: "Scraping unstructured billing documents & compiling metadata structures." },
    { title: "Neural Validation Routing", detail: "Using local inference to double-check validation exceptions." },
    { title: "Ledger Update Injection", detail: "Decrypting internal database nodes & committing secure transactions." },
    { title: "Autonomous Dispatch Complete", detail: "Generating cryptographic ledger receipt & releasing allocated workers." }
  ];

  // Document OCR Parser Simulator
  const triggerParser = () => {
    if (parserStatus !== "ACTIVE") return;

    setParserStatus("PARSING");
    addParserLog("⏳ INGESTING: Multi-page scan batch received from Client Portal #4");
    addParserLog("👁️ OCR engine parsing document hierarchy & optical layouts...");

    setTimeout(() => {
      setParserStatus("SUCCESS");
      setDocumentsProcessed((prev) => prev + 1);
      addParserLog("📝 KEY EXTRACTION: Verified 14 fields with 99.8% structural confidence.");
      addParserLog("🏁 Ingestion batch successfully parsed & stored in DB cache.");
      
      // Return to scanning
      setTimeout(() => {
        setParserStatus("ACTIVE");
      }, 4000);
    }, 2800);
  };

  const addParserLog = (text: string) => {
    const timestamp = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    setParserLogs((prev) => [`[${timestamp}] ${text}`, ...prev.slice(0, 9)]);
  };

  // RPA Workflow Bot Runner simulator
  const runRpaBot = () => {
    if (isRunningBot) return;
    setIsRunningBot(true);
    setActiveWorkflowStep(0);
    setWorkflowLogs([]);

    let step = 0;
    const addLog = (txt: string) => {
      const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
      setWorkflowLogs((prev) => [...prev, `[${time}] ${txt}`]);
    };

    addLog(`Initiating Workflow: "${workflowSteps[0].title}"`);
    
    const interval = setInterval(() => {
      step++;
      if (step < workflowSteps.length) {
        setActiveWorkflowStep(step);
        addLog(`Executing: "${workflowSteps[step].title}" -> ${workflowSteps[step].detail}`);
      } else {
        clearInterval(interval);
        setIsRunningBot(false);
        addLog("✅ BOT PIPELINE WORKFLOW FINISHED. 0ms human intervention.");
      }
    }, 2000);
  };

  // Ambient documents processing increase simulation
  useEffect(() => {
    const parserInterval = setInterval(() => {
      setDocumentsProcessed((prev) => prev + Math.floor(Math.random() * 3) + 1);
      if (Math.random() > 0.8) {
        const sourceNodes = ["Email-Gateway", "Client-Inbox", "API-Payload-Stream", "S3-Billing-Bucket"];
        const source = sourceNodes[Math.floor(Math.random() * sourceNodes.length)];
        addParserLog(`Background document processed successfully from [${source}]`);
      }
    }, 6000);

    return () => clearInterval(parserInterval);
  }, []);

  return (
    <div className="w-full space-y-12 max-w-7xl mx-auto px-4 md:px-8 py-12" id="tech_dashboard">
      <div className="text-center space-y-3">
        <h2 className="text-3xl md:text-4xl font-display font-medium tracking-tight bg-gradient-to-r from-cyan-400 via-indigo-200 to-purple-400 bg-clip-text text-transparent">
          KHADMETAK METRIC COMMAND
        </h2>
        <p className="text-gray-400 max-w-xl mx-auto text-sm">
          Operate and trial our enterprise grade cloud architectures in real-time. Tune parameters and witness reactive intelligence.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Module 1: Document OCR Ingestion Parser */}
        <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 relative flex flex-col justify-between box-glow-cyan overflow-hidden" id="ocr_parser_module">
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800/60 pb-4">
              <div className="flex items-center gap-2.5">
                <FileText className="w-5.5 h-5.5 text-cyan-400" />
                <h3 className="font-display font-semibold text-lg text-white">Document Ingestion</h3>
              </div>
              <span className={`px-2 py-0.5 text-[10px] font-mono rounded tracking-wider ${
                parserStatus === "ACTIVE" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" :
                parserStatus === "PARSING" ? "bg-amber-500/10 text-amber-400 border border-amber-500/20 animate-pulse" :
                "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
              }`}>
                {parserStatus}
              </span>
            </div>

            <div className="bg-slate-950/80 rounded-xl p-4 border border-slate-800 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">Documents Processed</p>
                <span className="text-3xl font-display font-bold text-cyan-400">{documentsProcessed.toLocaleString()}</span>
              </div>
              <div className="relative">
                <Activity className="w-10 h-10 text-cyan-400/20" />
                <span className="absolute inset-0 flex items-center justify-center font-mono text-[9px] text-cyan-400">99.8%</span>
              </div>
            </div>

            {/* Simulated Live OCR Ingestion Events */}
            <div className="space-y-1.5">
              <span className="text-[10px] font-mono tracking-wider text-gray-500 uppercase flex items-center gap-1.5">
                <Radio className="w-3 h-3 text-cyan-400 animate-pulse" /> Live Ingestion Stream:
              </span>
              <div className="h-32 rounded-xl bg-black/50 border border-slate-900 p-3 overflow-y-auto font-mono text-[11px] text-gray-400 space-y-1.5 scrollbar-thin">
                {parserLogs.map((log, index) => (
                  <p key={index} className={log.includes("⏳") ? "text-amber-300 font-medium" : log.includes("📝") ? "text-emerald-400 font-medium" : ""}>
                    {log}
                  </p>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-6">
            <button
              onClick={triggerParser}
              disabled={parserStatus !== "ACTIVE"}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-950/50 to-cyan-900/50 hover:from-cyan-900/70 hover:to-cyan-800/70 border border-cyan-500/30 font-display font-medium text-xs tracking-wider text-cyan-300 hover:text-cyan-200 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95 disabled:opacity-40"
              id="simulate_parser_btn"
            >
              <Zap className="w-4 h-4 text-cyan-400 animate-bounce" />
              TRIGGER DIRECT OCR INGESTION
            </button>
          </div>
        </div>

        {/* Module 2: Custom Neural Architecture (Tunable LLM Model) */}
        <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 relative flex flex-col justify-between box-glow-cyan overflow-hidden" id="neural_architect_module">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800/60 pb-4">
              <div className="flex items-center gap-2.5">
                <Brain className="w-5.5 h-5.5 text-purple-400" />
                <h3 className="font-display font-semibold text-lg text-white">Neural Customizer</h3>
              </div>
              <span className="px-2 py-0.5 text-[10px] font-mono bg-purple-500/10 text-purple-400 border border-purple-500/20 rounded tracking-wider">
                COGNITIVE v2.4
              </span>
            </div>

            <div className="space-y-3.5">
              <div className="flex justify-between items-center text-xs">
                <label className="font-mono text-gray-400 uppercase tracking-widest">Model Identifier:</label>
                <select
                  value={nodeModelName}
                  onChange={(e) => setNodeModelName(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded px-2 py-1 font-mono text-[11px] text-purple-400 focus:outline-none"
                >
                  <option value="K-Matrix Alpha v2">K-Matrix Alpha v2</option>
                  <option value="Secure-LLM Enterprise">Secure-LLM Premium</option>
                  <option value="Deep-Cognitive 3.5">Deep-Cognitive 3.5</option>
                </select>
              </div>

              {/* Slider 1: Temperature */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-gray-400">Inference Softness (Temp)</span>
                  <span className="text-purple-400">{temperature}</span>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="1.5"
                  step="0.05"
                  value={temperature}
                  onChange={(e) => setTemperature(parseFloat(e.target.value))}
                  className="w-full h-1 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-purple-500"
                />
              </div>

              {/* Slider 2: Node shards */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-gray-400">Engine Parallel Shards</span>
                  <span className="text-purple-400">{nodes} nodes</span>
                </div>
                <input
                  type="range"
                  min="4"
                  max="32"
                  value={nodes}
                  onChange={(e) => setNodes(parseInt(e.target.value))}
                  className="w-full h-1 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-purple-500"
                />
              </div>

              {/* Slider 3: Tokens */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-gray-400">Context Window Sharding</span>
                  <span className="text-purple-400">{contextTokens}k tokens</span>
                </div>
                <input
                  type="range"
                  min="16"
                  max="512"
                  value={contextTokens}
                  onChange={(e) => setContextTokens(parseInt(e.target.value))}
                  className="w-full h-1 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-purple-500"
                />
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800/60 pt-4 mt-4 space-y-2">
            <div className="flex items-center gap-2 text-[11px] font-mono text-gray-400 bg-slate-950/50 p-2.5 rounded-lg border border-slate-900">
              <Settings className="w-4 h-4 text-purple-400" />
              <div>
                <p className="text-purple-300 font-bold">TUNED INFRASTRUCTURE CALCULATED:</p>
                <p className="text-[10px]">Latency: {(120 / nodes * (temperature + 0.5)).toFixed(1)}ms • Efficiency: {(nodes * (contextTokens / 64)).toFixed(0)} TFLOPS</p>
              </div>
            </div>
          </div>
        </div>

        {/* Module 3: Hyper RPA Workflows (Autonomous Robotic Processing) */}
        <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 relative flex flex-col justify-between box-glow-cyan overflow-hidden" id="rpa_workflow_module">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800/60 pb-4">
              <div className="flex items-center gap-2.5">
                <Cpu className="w-5.5 h-5.5 text-indigo-400" />
                <h3 className="font-display font-semibold text-lg text-white">Autonomous RPA</h3>
              </div>
              <span className={`px-2 py-0.5 text-[10px] font-mono rounded tracking-wider ${
                isRunningBot ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 animate-spin" : "bg-slate-800 text-gray-500 border border-slate-700"
              }`}>
                {isRunningBot ? "RUNNING" : "IDLE"}
              </span>
            </div>

            {/* Workflow steps interactive indicator */}
            <div className="space-y-3">
              <div className="space-y-1.5">
                {workflowSteps.map((step, idx) => (
                  <div
                    key={idx}
                    className={`flex items-start gap-2.5 p-1.5 rounded-lg transition-all ${
                      idx === activeWorkflowStep && isRunningBot
                        ? "bg-indigo-550/15 border border-indigo-500/30 pl-3 scale-[1.02]"
                        : "border border-transparent opacity-50"
                    }`}
                  >
                    <div className="mt-0.5">
                      {idx < activeWorkflowStep && isRunningBot ? (
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      ) : idx === activeWorkflowStep && isRunningBot ? (
                        <Zap className="w-3.5 h-3.5 text-indigo-400 animate-bounce shrink-0" />
                      ) : (
                        <div className="w-3.5 h-3.5 rounded-full border border-gray-600 flex items-center justify-center font-mono text-[8px] text-gray-500 shrink-0">
                          {idx + 1}
                        </div>
                      )}
                    </div>
                    <div>
                      <h4 className="text-xs font-display font-bold text-white leading-tight">{step.title}</h4>
                      <p className="text-[10px] text-gray-400 line-clamp-1">{step.detail}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bot console log output */}
              <div className="h-20 bg-black/60 border border-slate-900 rounded-lg p-2 overflow-y-auto font-mono text-[9px] text-indigo-300 space-y-1">
                {workflowLogs.length === 0 ? (
                  <p className="text-gray-500 italic">No autonomous trigger payload running.</p>
                ) : (
                  workflowLogs.map((lg, i) => <p key={i}>{lg}</p>)
                )}
              </div>
            </div>
          </div>

          <div className="pt-4">
            <button
              onClick={runRpaBot}
              disabled={isRunningBot}
              className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-550 border border-indigo-500/40 text-xs font-semibold text-white transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95 disabled:opacity-40"
              id="trigger_rpa_bot_btn"
            >
              <Play className="w-3.5 h-3.5" />
              TRIGGER CLOUD RPA RUNNER
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
