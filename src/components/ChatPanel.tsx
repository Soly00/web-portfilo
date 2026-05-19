import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Terminal, Sparkles, Shield, Cpu, RefreshCw, X, MessageSquare, ArrowRight, Mic, MicOff, Volume2, VolumeX, Settings } from "lucide-react";
import ReactMarkdown from "react-markdown";

interface Message {
  role: "user" | "assistant";
  content: string;
  time: string;
}

interface ChatPanelProps {
  isOpen: boolean;
  onClose: () => void;
  isThinking: boolean;
  setIsThinking: (thinking: boolean) => void;
  onKeywordDetected?: (keywordMode: "secure" | "cognitive" | "autonomous" | "corporate" | "standard") => void;
}

export const ChatPanel: React.FC<ChatPanelProps> = ({
  isOpen,
  onClose,
  isThinking,
  setIsThinking,
  onKeywordDetected,
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "### System Diagnostics: Neural Link Established\n\nGreetings, Operator. I am your **KHADMETAK Intelligent Assistant**, your guide for optimizing operations.\n\nMy processors are initialized. I can detail our customized neural architecture, autonomous cloud RPA workflows, or document parsing pipelines. What systems would you like to review?",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Custom Prompt / System Persona Customization States
  const [showPersonaSettings, setShowPersonaSettings] = useState(false);
  const [selectedPreset, setSelectedPreset] = useState<string>(() => {
    return localStorage.getItem("khadmetak_selected_preset") || "default";
  });
  const [customSystemPrompt, setCustomSystemPrompt] = useState<string>(() => {
    return localStorage.getItem("khadmetak_custom_system_prompt") || "";
  });

  useEffect(() => {
    localStorage.setItem("khadmetak_selected_preset", selectedPreset);
  }, [selectedPreset]);

  useEffect(() => {
    localStorage.setItem("khadmetak_custom_system_prompt", customSystemPrompt);
  }, [customSystemPrompt]);

  // 🎙️ Voice Agent States for STT & TTS
  const [isListening, setIsListening] = useState(false);
  const [isTtsEnabled, setIsTtsEnabled] = useState(true); // Default to true so it speaks immediately
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceLanguage, setVoiceLanguage] = useState<"ar-EG" | "en-US">("ar-EG");

  const recognitionRef = useRef<any>(null);
  const synthRef = useRef<SpeechSynthesis | null>(typeof window !== "undefined" ? window.speechSynthesis : null);
  const currentUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const lastMessageWasVoiceRef = useRef(false);

  // Cancel speaking audio when component unmounts
  useEffect(() => {
    return () => {
      if (synthRef.current) {
        synthRef.current.cancel();
      }
    };
  }, []);

  const stopSpeaking = () => {
    if (synthRef.current) {
      synthRef.current.cancel();
    }
    setIsSpeaking(false);
  };

  const speakText = (text: string) => {
    stopSpeaking();
    if (!synthRef.current) return;

    // Clean markdown notation, hyperlinks, and bullet layouts
    let cleanText = text
      .replace(/###/g, "")
      .replace(/##/g, "")
      .replace(/#/g, "")
      .replace(/\*\*/g, "")
      .replace(/\*/g, "")
      .replace(/-\s+/g, "")
      .replace(/`[^`]+`/g, "") // strip block snippets
      .replace(/\[([^\]]+)\]\([^\)]+\)/g, "$1") // link replacement to plain text
      .trim();

    if (!cleanText) return;

    // Real-time dynamic thinking & summarizing for voice output (Anti-literal boring reads)
    const hasArabicVal = /[\u0600-\u06FF]/.test(cleanText);
    if (cleanText.length > 250) {
      if (hasArabicVal) {
        // Natural colloquial dynamic summary instead of dry reading
        const sentences = cleanText.split(/[\n.!؟،]/).map(s => s.trim()).filter(s => s.length > 15);
        if (sentences.length > 0) {
          const brief = sentences.slice(0, 2).join(". ");
          cleanText = brief + ". لقد أرسلت لك التفاصيل والإجراءات بالكامل داخل الشات هنا لتلقي نظرة عليها وتراجعها بدقة.";
        } else {
          cleanText = "تمام يا فندم، أنا وفرتلك كافة التفاصيل اللازمة عن الموضوع ده في الشات. طمنّي لو عندك أي استفسار آخر وحابب نتناقش فيه.";
        }
      } else {
        const sentences = cleanText.split(/[\n.!?,]/).map(s => s.trim()).filter(s => s.length > 15);
        if (sentences.length > 0) {
          const brief = sentences.slice(0, 2).join(". ");
          cleanText = brief + ". I have provided the complete details in the terminal for your inspection.";
        } else {
          cleanText = "I have outlined the full specifications in the chat panel. Please take a look and let me know if you need any adjustments.";
        }
      }
    }

    try {
      const utterance = new SpeechSynthesisUtterance(cleanText);
      
      // Auto-detect Language of content: Arabic vs English
      const hasArabic = /[\u0600-\u06FF]/.test(cleanText);
      utterance.lang = hasArabic ? "ar-EG" : "en-US";
      
      const voices = synthRef.current.getVoices();
      if (hasArabic) {
        const arVoice = voices.find((v) => v.lang.startsWith("ar"));
        if (arVoice) utterance.voice = arVoice;
      } else {
        const enVoice = voices.find((v) => v.lang.includes("en-US") || v.lang.includes("en-GB"));
        if (enVoice) utterance.voice = enVoice;
      }

      utterance.rate = 1.05; // futuristic crisp accent rate
      utterance.pitch = 0.95; // cyber style base pitch

      utterance.onstart = () => {
        setIsSpeaking(true);
      };

      utterance.onend = () => {
        setIsSpeaking(false);
      };

      utterance.onerror = () => {
        setIsSpeaking(false);
      };

      currentUtteranceRef.current = utterance;
      synthRef.current.speak(utterance);
    } catch (err) {
      console.error("Text-to-speech error:", err);
      setIsSpeaking(false);
    }
  };

  const startListening = () => {
    if (isListening) {
      stopListening();
      return;
    }

    stopSpeaking();

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("التعرف على الصوت (Speech Recognition) غير مدعوم في هذا المتصفح حالياً. يرجى استخدام Chrome أو Safari.");
      return;
    }

    try {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = voiceLanguage;

      rec.onstart = () => {
        setIsListening(true);
      };

      rec.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        if (transcript.trim()) {
          setInputMessage(transcript);
          lastMessageWasVoiceRef.current = true; // Flag that this input used speech to text
          handleSendMessage(transcript);
        }
      };

      rec.onerror = (event: any) => {
        console.error("Speech recognition error:", event);
        setIsListening(false);
      };

      rec.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = rec;
      rec.start();
    } catch (err) {
      console.error("Failed to start speech recognition:", err);
      setIsListening(false);
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    setIsListening(false);
  };

  const presetPrompts = [
    { text: "📋 How does the Document OCR Ingestion system work?", prompt: "Explain KHADMETAK's Document OCR Layout parsing and Intelligent Validation solutions." },
    { text: "🧠 How do we deploy Customized Enterprise LLMs?", prompt: "How does KHADMETAK deploy and host custom Enterprise Large Language Models?" },
    { text: "⚡ Tell me about Automated RPA Workflow Autonomy", prompt: "Detail KHADMETAK's Hyper-Intelligent RPA Workflow Autonomy solutions" },
  ];

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isThinking]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isThinking) return;

    // Direct real-time keyword analysis for 3D Robot Morphing triggers
    const lowerText = textToSend.toLowerCase();
    let matchedMode: "secure" | "cognitive" | "autonomous" | "corporate" | "standard" = "standard";

    if (/\b(security|threat|soc|lock|protect|defense|alert|cyber|handshake|cryptographic|safe|flicker|emergency|firewall)\b/.test(lowerText)) {
      matchedMode = "secure";
    } else if (/\b(ai|llm|intelligence|cognitive|brain|think|neural|deep|processor|smart|gpt|weight|weights|llama|chatgpt|model|thinking)\b/.test(lowerText)) {
      matchedMode = "cognitive";
    } else if (/\b(rpa|auto|workflow|speed|robot|bot|run|fast|latency|overdrive|efficient|automated|automation|execution)\b/.test(lowerText)) {
      matchedMode = "autonomous";
    } else if (/\b(synergy|egypt|khadmetak|portal|gate|cairo|office|connected|executive|younes|soliman|team|corp|corporate|maadi|link)\b/.test(lowerText)) {
      matchedMode = "corporate";
    }

    if (onKeywordDetected && matchedMode !== "standard") {
      onKeywordDetected(matchedMode);
    }

    const userMsg: Message = {
      role: "user",
      content: textToSend,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage("");
    setIsThinking(true);

    // Compute active system prompt based on user settings
    let activePrompt: string | undefined = undefined;
    if (selectedPreset === "egyptian_buddy") {
      activePrompt = "تحدث معي دائماً بالعامية المصرية الودية والشعبية الذكية، كن مثل الأخ أو الصديق المقرب، أضف حس فكاهة مصري لطيف ودعابات سريعة وذكية، وابتعد تماماً عن الردود الأكاديمية المصطنعة. تفحص ردودي بدقة حية.";
    } else if (selectedPreset === "tech_expert") {
      activePrompt = "You are a professional, senior software engineer and enterprise cloud solutions architect at KHADMETAK. Deliver highly optimized, deep-tech layouts, strict technical code structures, and fast automated flows. Keep explanations direct, technical, and full of professional code examples.";
    } else if (selectedPreset === "minimalist") {
      activePrompt = "كن مقتضباً للغاية ومختصراً بأسلوب مذهل. أجب عن أي سؤال أو مشاركة بحد أقصى جملة واحدة أو جملتين فقط بكل لغات العالم. ركز على الفكرة الأساسية مباشرة دون أي تزيين أو مقدمات ترحيبية.";
    } else if (selectedPreset === "custom") {
      activePrompt = customSystemPrompt || undefined;
    }

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: textToSend,
          history: messages.map((m) => ({ role: m.role, content: m.content })),
          customSystemInstruction: activePrompt,
        }),
      });

      if (!response.ok) {
        throw new Error("Neural response channel failed.");
      }

      const data = await response.json();
      const assistantMsg: Message = {
        role: "assistant",
        content: data.response,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
      };

      setMessages((prev) => [...prev, assistantMsg]);
      
      // Speak response aloud if TTS mode is enabled AND the last input was sent via voice
      if (isTtsEnabled && lastMessageWasVoiceRef.current) {
        speakText(data.response);
      }
      lastMessageWasVoiceRef.current = false; // Reset threshold
    } catch (e: any) {
      console.error(e);
      const errorMsg: Message = {
        role: "assistant",
        content: "🚨 **Transmission Error:** Deep neural connection was interrupted. Please check if the environment variables are set correctly or retry your request.",
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
      };
      setMessages((prev) => [...prev, errorMsg]);
      if (isTtsEnabled && lastMessageWasVoiceRef.current) {
        speakText("Transmission Error. Deep neural connection was interrupted.");
      }
      lastMessageWasVoiceRef.current = false; // Reset threshold
    } finally {
      setIsThinking(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="chat_panel_container"
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 35 }}
          transition={{ type: "spring", stiffness: 220, damping: 22 }}
          className="fixed right-4 bottom-24 md:right-8 md:bottom-28 w-[calc(100vw-32px)] sm:w-[480px] h-[600px] max-h-[80vh] bg-slate-950/95 border border-cyan-500/30 rounded-2xl shadow-2xl z-50 overflow-hidden flex flex-col backdrop-blur-xl box-glow-cyan scanlines"
        >
          {/* Header */}
          <div className="p-4 border-b border-cyan-500/20 bg-slate-900/60 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-8 h-8 rounded-full border border-cyan-500/40 bg-cyan-950/50 flex items-center justify-center">
                  <Terminal className="w-4 h-4 text-cyan-400 animate-pulse" />
                </div>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border border-slate-950" />
              </div>
              <div>
                <h3 className="text-sm font-display font-bold tracking-wider text-cyan-400">
                  KHADMETAK CHAT LINK v3.5
                </h3>
                <p className="text-[10px] font-mono text-gray-400 flex items-center gap-1">
                  <span>LATENCY: 42ms</span>
                  <span className="w-1 h-1 rounded-full bg-cyan-500 animate-ping" />
                  <span>SECURE GATEWAY</span>
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowPersonaSettings(!showPersonaSettings)}
                className={`p-1.5 rounded-lg border transition-all cursor-pointer flex items-center justify-center gap-1 ${
                  showPersonaSettings
                    ? "bg-cyan-500/15 border-cyan-400 text-cyan-400"
                    : "bg-slate-900 border-slate-800 text-gray-400 hover:text-cyan-400 hover:border-cyan-500/40"
                }`}
                aria-label="AI Settings"
                title="تخصيص الذكاء الاصطناعي | Customize AI Persona"
                id="toggle_persona_settings_btn"
              >
                <Settings className={`w-4 h-4 ${showPersonaSettings ? "animate-spin" : ""}`} />
                <span className="text-[10px] hidden sm:inline">الشخصية</span>
              </button>

              <button
                onClick={onClose}
                className="p-1 px-2 rounded-lg bg-slate-900 border border-slate-800 text-gray-400 hover:text-cyan-400 hover:border-cyan-500/40 transition-all cursor-pointer"
                aria-label="Disconnect Terminal"
                id="close_terminal_btn"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Persona Customizer setting tray */}
          <AnimatePresence>
            {showPersonaSettings && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="bg-slate-950 border-b border-cyan-500/20 p-3 flex flex-col gap-2.5 z-10 overflow-hidden shrink-0"
              >
                <div className="flex items-center justify-between">
                  <span className="text-cyan-400 font-bold uppercase tracking-wider text-[10px] flex items-center gap-1">
                    <Settings className="w-3 h-3 text-cyan-400" /> ضبط شخصية المساعد | AI Persona Setup
                  </span>
                  <span className="text-[9px] text-gray-400 font-mono">Real-time customization</span>
                </div>

                {/* Preset Options grid */}
                <div className="grid grid-cols-2 gap-1.5 text-[10px]">
                  <button
                    onClick={() => setSelectedPreset("default")}
                    className={`p-1.5 rounded-md border text-left transition-all flex items-center justify-between cursor-pointer ${
                      selectedPreset === "default"
                        ? "bg-cyan-500/10 border-cyan-400 text-cyan-300"
                        : "bg-slate-900/60 border-slate-800 text-gray-400 hover:border-cyan-500/20 hover:text-cyan-300"
                    }`}
                  >
                    <span>🔵 الافتراضي (Default)</span>
                    {selectedPreset === "default" && <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />}
                  </button>
                  <button
                    onClick={() => setSelectedPreset("egyptian_buddy")}
                    className={`p-1.5 rounded-md border text-left transition-all flex items-center justify-between cursor-pointer ${
                      selectedPreset === "egyptian_buddy"
                        ? "bg-cyan-500/10 border-cyan-400 text-cyan-300"
                        : "bg-slate-900/60 border-slate-800 text-gray-400 hover:border-cyan-500/20 hover:text-cyan-300"
                    }`}
                  >
                    <span>🇪🇬 صديق مصري (Buddy)</span>
                    {selectedPreset === "egyptian_buddy" && <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />}
                  </button>
                  <button
                    onClick={() => setSelectedPreset("tech_expert")}
                    className={`p-1.5 rounded-md border text-left transition-all flex items-center justify-between cursor-pointer ${
                      selectedPreset === "tech_expert"
                        ? "bg-cyan-500/10 border-cyan-400 text-cyan-300"
                        : "bg-slate-900/60 border-slate-800 text-gray-400 hover:border-cyan-500/20 hover:text-cyan-300"
                    }`}
                  >
                    <span>💻 مهندس خبير (Expert)</span>
                    {selectedPreset === "tech_expert" && <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />}
                  </button>
                  <button
                    onClick={() => setSelectedPreset("minimalist")}
                    className={`p-1.5 rounded-md border text-left transition-all flex items-center justify-between cursor-pointer ${
                      selectedPreset === "minimalist"
                        ? "bg-cyan-500/10 border-cyan-400 text-cyan-300"
                        : "bg-slate-900/60 border-slate-800 text-gray-400 hover:border-cyan-500/20 hover:text-cyan-300"
                    }`}
                  >
                    <span>⚡ موجز مكثف (Brief)</span>
                    {selectedPreset === "minimalist" && <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />}
                  </button>
                </div>

                {/* Custom input view toggle */}
                <div>
                  <button
                    onClick={() => setSelectedPreset("custom")}
                    className={`w-full p-1.5 rounded-md border text-center transition-all cursor-pointer text-[10px] ${
                      selectedPreset === "custom"
                        ? "bg-purple-950/40 border-purple-500 text-purple-300 font-bold"
                        : "bg-slate-900/60 border-slate-800 text-gray-400 hover:border-purple-500/20 hover:text-purple-300"
                    }`}
                  >
                    🔮 تخصيص موجه نظام كامل | Fully Custom System Prompt...
                  </button>
                </div>

                {selectedPreset === "custom" && (
                  <motion.div
                    initial={{ y: -5, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <label className="text-[9px] text-purple-400 uppercase tracking-widest block font-mono">
                        اكتب الموجه المخصص للكائن العبقري:
                      </label>
                      <button
                        onClick={() => setCustomSystemPrompt("تحدث باللهجة الشامية اللطيفة وقدم إجابات حافلة بالبهجة والترحيب وكأنك مستشارك الخاص الحكيم.")}
                        className="text-[8px] text-gray-500 hover:text-purple-400 transition-all underline font-mono cursor-pointer"
                        title="Load quick template prompt"
                      >
                        (تحميل نموذج)
                      </button>
                    </div>
                    <textarea
                      value={customSystemPrompt}
                      onChange={(e) => setCustomSystemPrompt(e.target.value)}
                      placeholder="مثال: تحدث معي باللهجة العراقية اللطيفة، أو تصيد الأخطاء ومثل أنك خبير أمني مهووس بالشيفرات السرية..."
                      rows={2}
                      className="w-full bg-slate-900 border border-slate-800 focus:border-purple-500/50 rounded-md p-1.5 text-[11px] text-purple-100 placeholder:text-gray-750 focus:outline-none focus:ring-1 focus:ring-purple-500/20 resize-none"
                    />
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 font-sans bg-grid-pattern">
            {messages.map((message, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-2 max-w-[85%] ${
                  message.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                }`}
              >
                {message.role === "assistant" && (
                  <div className="w-6 h-6 shrink-0 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                    <Sparkles className="w-3   h-3" />
                  </div>
                )}
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-[10px] font-mono text-gray-500">
                    <span>{message.role === "user" ? "OPERATOR" : "K-ASSISTANT"}</span>
                    <span>•</span>
                    <span>{message.time}</span>
                    {message.role === "assistant" && (
                      <button
                        onClick={() => {
                          if (isSpeaking) {
                            stopSpeaking();
                          } else {
                            speakText(message.content);
                          }
                        }}
                        className="ml-2 flex items-center gap-1 px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-cyan-400 group cursor-pointer active:scale-95 transition-all"
                        title={isSpeaking ? "إيقاف الصوت | Stop" : "اسمع الرد | Listen"}
                      >
                        <Volume2 className="w-2.5 h-2.5 text-cyan-400" />
                        <span className="text-[9px]">اسمع</span>
                      </button>
                    )}
                  </div>
                  <div
                    className={`p-3 rounded-xl text-sm border ${
                      message.role === "user"
                        ? "bg-cyan-500/10 border-cyan-500/30 text-cyan-100 rounded-tr-none"
                        : "bg-slate-900/90 border-slate-800 text-slate-100 rounded-tl-none"
                    }`}
                  >
                    <div className="markdown-body prose prose-invert select-text">
                      <ReactMarkdown>{message.content}</ReactMarkdown>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

            {isThinking && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex gap-2 max-w-[80%] items-center mr-auto text-cyan-400"
              >
                <div className="w-6 h-6 rounded-full bg-cyan-500/10 border border-cyan-400/40 flex items-center justify-center text-cyan-400 animate-spin">
                  <RefreshCw className="w-3 h-3" />
                </div>
                <span className="text-xs font-mono tracking-widest text-cyan-400/80 animate-pulse">
                  NEURAL NETWORK PROCESSING PROMPT...
                </span>
              </motion.div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts Panel */}
          {messages.length === 1 && !isThinking && (
            <div className="p-3 bg-slate-900/50 border-t border-cyan-500/10 space-y-2">
              <span className="text-[10px] font-mono tracking-wider text-cyan-400/70 block uppercase">
                ⚔️ Quick Diagnostics:
              </span>
              <div className="flex flex-col gap-1.5">
                {presetPrompts.map((p, i) => (
                  <button
                    key={i}
                    onClick={() => handleSendMessage(p.prompt)}
                    className="w-full text-left p-2 rounded-lg bg-slate-950 border border-slate-800 hover:border-cyan-500/30 text-xs text-gray-300 hover:text-cyan-300 hover:bg-cyan-500/5 transition-all flex items-center justify-between cursor-pointer group"
                    id={`quick_prompt_${i}`}
                  >
                    <span>{p.text}</span>
                    <ArrowRight className="w-3 h-3 text-gray-500 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 🌈 Hologram Spectral Calibration Interactive Modulator Tags */}
          <div className="p-3 bg-slate-950/60 border-t border-cyan-500/10 space-y-2 font-mono text-[10px]">
            <span className="text-gray-400 uppercase flex items-center gap-1.5 font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" /> Hologram Calibration Triggers:
            </span>
            <div className="flex flex-wrap gap-1.5 justify-between">
              <button 
                onClick={() => handleSendMessage("Trigger safety protocol - execute extreme security checks!")}
                className="flex-1 min-w-[100px] text-center px-1.5 py-1 rounded bg-red-950/40 border border-red-500/25 text-red-400 hover:border-red-400/40 hover:bg-red-900/15 transition-all text-[9.5px] cursor-pointer"
                title="Trigger Security Alarm Hologram Mode"
                id="test_trigger_secure"
              >
                🔴 Security
              </button>
              <button 
                onClick={() => handleSendMessage("Activate cognitive neural link network")}
                className="flex-1 min-w-[100px] text-center px-1.5 py-1 rounded bg-yellow-950/40 border border-yellow-500/25 text-yellow-500 hover:border-yellow-400/40 hover:bg-yellow-900/15 transition-all text-[9.5px] cursor-pointer"
                title="Trigger Cognitive Intelligence Hologram Mode"
                id="test_trigger_cognitive"
              >
                💛 Cognitive
              </button>
              <button 
                onClick={() => handleSendMessage("Execute automated speed process RPA workflow")}
                className="flex-1 min-w-[100px] text-center px-1.5 py-1 rounded bg-emerald-950/40 border border-emerald-500/25 text-emerald-400 hover:border-emerald-400/40 hover:bg-emerald-900/15 transition-all text-[9.5px] cursor-pointer"
                title="Trigger RPA Speed Hologram Mode"
                id="test_trigger_autonomous"
              >
                💚 RPA Speed
              </button>
              <button 
                onClick={() => handleSendMessage("Sync synergy with Khadmetak corporate cairo portal team")}
                className="flex-1 min-w-[100px] text-center px-1.5 py-1 rounded bg-purple-950/40 border border-purple-500/25 text-purple-400 hover:border-purple-400/45 hover:bg-purple-900/15 transition-all text-[9.5px] cursor-pointer"
                title="Trigger Spectral Cairo Synergy Hologram Mode"
                id="test_trigger_corporate"
              >
                💜 Corporate
              </button>
            </div>
          </div>

          {/* Futuristic Voice Link dashboard controllers (Voice Agent Panel) */}
          <div className="px-3 py-1.5 bg-slate-950/80 border-t border-cyan-500/10 flex items-center justify-between text-[11px] font-mono">
            <div className="flex items-center gap-2">
              <span className="text-gray-400 uppercase tracking-wider text-[10px]">🎙️ Voice Client:</span>
              <span className={`text-[9px] uppercase font-bold px-1.5 py-0.5 rounded leading-none ${isListening ? "bg-red-950 text-red-400 border border-red-500/30 animate-pulse" : "bg-slate-900 text-gray-400 border border-slate-800"}`}>
                {isListening ? "● LISTENING (استماع)" : "STANDBY (جاهز)"}
              </span>
            </div>
            
            <div className="flex items-center gap-2">
              {/* Language Switcher */}
              <button
                onClick={() => setVoiceLanguage((prev) => prev === "ar-EG" ? "en-US" : "ar-EG")}
                className="px-2 py-0.5 text-[10px] rounded bg-slate-900 border border-slate-850 text-cyan-400 cursor-pointer active:scale-95 transition-all hover:border-cyan-500/25"
                title="تغيير لغة الإدخال الصوتي | Change Language"
              >
                {voiceLanguage === "ar-EG" ? "🇪🇬 عربي (Ar)" : "🇺🇸 English (En)"}
              </button>

              {/* Speaker / Auto Read Aloud Switcher */}
              <button
                onClick={() => {
                  if (isTtsEnabled) {
                    setIsTtsEnabled(false);
                    stopSpeaking();
                  } else {
                    setIsTtsEnabled(true);
                  }
                }}
                className={`p-0.5 px-2 rounded border flex items-center gap-1.5 cursor-pointer active:scale-95 transition-all text-[9.3px] ${
                  isTtsEnabled 
                    ? "bg-cyan-950/45 border-cyan-500/30 text-cyan-400" 
                    : "bg-slate-900 border-slate-800 text-gray-500 hover:text-cyan-400 hover:border-cyan-500/20"
                }`}
                title={isTtsEnabled ? "القارئ التلقائي مفعل | Auto Speech ON" : "القارئ التلقائي معطل | Auto Speech OFF"}
              >
                {isTtsEnabled ? (
                  <>
                    <Volume2 className="w-3 h-3 text-cyan-400" />
                    <span>صوت: ON</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="w-3 h-3" />
                    <span>صوت: OFF</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Input Bar */}
          <div className="p-3 border-t border-cyan-500/20 bg-slate-950 flex gap-2 items-center">
            {/* STT Microphone Recording Trigger */}
            <button
              onClick={startListening}
              className={`p-2 rounded-lg border transition-all active:scale-95 cursor-pointer flex items-center justify-center ${
                isListening 
                  ? "bg-red-950 border-red-500/50 text-red-500 shadow-[0_0_12px_rgba(239,68,68,0.25)] h-9 w-9" 
                  : "bg-slate-900 border-slate-800 text-cyan-400 hover:border-cyan-400/40 hover:bg-cyan-950/20 h-9 w-9"
              }`}
              title={isListening ? "إيقاف التسجيل | Stop Recording" : "تحدث بالصوت | Record Voice Command"}
              id="voice_stt_mic_btn"
            >
              {isListening ? (
                <MicOff className="w-4 h-4 text-red-500 animate-pulse" />
              ) : (
                <Mic className="w-4 h-4" />
              )}
            </button>

            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !isThinking) {
                  handleSendMessage(inputMessage);
                }
              }}
              disabled={isListening || isThinking}
              placeholder={isListening ? "قيد الاستماع الآن... تحدث بوضوح" : "Query KHADMETAK intelligence matrix..."}
              className="flex-1 bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-sm text-cyan-100 placeholder:text-gray-600 focus:outline-none focus:border-cyan-500/40 focus:ring-1 focus:ring-cyan-500/20 disabled:opacity-50"
              id="cli_terminal_input"
            />
            <button
              onClick={() => handleSendMessage(inputMessage)}
              disabled={!inputMessage.trim() || isThinking || isListening}
              className="p-2 px-3.5 bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 rounded-lg text-white font-medium text-sm transition-all shadow-lg active:scale-95 disabled:opacity-50 disabled:pointer-events-none cursor-pointer flex items-center gap-1"
              id="send_terminal_message_btn"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
