export interface ProjectArchitecture {
  step: string;
  label: string;
  description: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  subtitle: string;
  sector: 'AI & LLMs' | 'Autonomous RPA';
  client: string;
  location: string;
  status: string;
  overview: string;
  challenge: string;
  solution: string;
  impact: string[];
  techStack: string[];
  visualColor: 'cyan' | 'purple' | 'pink' | 'indigo';
  architectureSchema: ProjectArchitecture[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "intelliclinic-secure-portal",
    title: "IntelliClinic Web Portal & Chatbot",
    subtitle: "Highly Secure Multi-Clinic Booking Ecosystem & Patient Conversational AI",
    sector: "AI & LLMs",
    client: "Al-Safwa Medical Healthcare Network",
    location: "Cairo, Egypt",
    status: "Operational // Active Support",
    overview: "Deploying a complete medical portal and booking system equipped with custom Arabic-English conversational medical chatbots. The entire infrastructure matches high security standards, built directly by our security experts with virtual air-gapping and SOC-compliant audit trails.",
    challenge: "Developing user-friendly clinic booking systems while maintaining absolute patients' medical records security, since standard web platforms are vulnerable to HIPAA and data residency compliance leaks.",
    solution: "We designed a robust React front-end and secure backend with a fine-tuned healthcare chatbot. All reservation forms are filtered through an automated sanitization proxy to prevent SQLi and XSS, protected by veterans of our cybersecurity SOC operations.",
    impact: [
      "94% reduction in manual patient booking telephone waiting queue overhead",
      "0 data compliance issues reported (fully protected patient databases)",
      "Over 45,000 automated sessions resolved through the smart triage chatbot",
      "Dynamic token-level encryption on all booking database entries"
    ],
    techStack: ["React with Vite", "Node.js Custom Proxy", "Llama-3 Healthcare Embeddings", "AES-256 Symmetric Database Encryption", "SOC-Compliant Logging"],
    visualColor: "cyan",
    architectureSchema: [
      { step: "01", label: "Patient Request", description: "Inbound bookings or questions pass through a highly secure web frontend with strict WAF filtering." },
      { step: "02", label: "Triage Chatbot Verification", description: "The localized AI chatbot identifies symptoms and matches appropriate reservation slots." },
      { step: "03", label: "Encrypted DB Booking", description: "Committing patient data into the central clinic ledger with cryptographic hashing." },
      { step: "04", label: "Automated Dispatch SMS", description: "Releasing booking details securely and notifying the local clinic dashboard in real-time." }
    ]
  },
  {
    id: "autoledger-finance-rpa",
    title: "AutoLedger ERP Automation Loop",
    subtitle: "Hyper-Secure Zero-Intervention Enterprise Cognitive Automation Loop",
    sector: "Autonomous RPA",
    client: "e-Finance Egypt Hub",
    location: "Cairo, Egypt",
    status: "Completed // Continuous Execution",
    overview: "Constructing and scaling a fully autonomous financial billing and ERP robotic process automation pipeline to ingest, validate, balance, and post complex billing transactions with supreme SOC analyst grade auditing built into the code.",
    challenge: "Manual ledger auditing was causing severe bottlenecking in Egyptian business clearance cycles. The client needed automation that could handle sensitive bank account credentials safely.",
    solution: "We built an autonomous RPA engine that processes incoming invoice files, reconciles accounting data in SAP/ERP systems, and relies on built-in secure credentials storage to eliminate human-in-the-loop and credential-leak risks.",
    impact: [
      "Process optimization: average invoice reconciliation time reduced to 12 seconds",
      "Zero record breaches or credential exposures due to secure backend vaulting",
      "Over 250,000 corporate documents processed and balanced in local Egyptian banks",
      "Robust audit tracking directly connected to the active SOC dashboard"
    ],
    techStack: ["Headless Automation Swarms", "Secure Vault Cryptography", "Cognitive NLP Document Parsers", "Direct ERP/SAP API integration"],
    visualColor: "indigo",
    architectureSchema: [
      { step: "01", label: "Header-Level Ingestion", description: "Automated triggers extract billing papers and run layout parsing algorithms." },
      { step: "02", label: "SOC Cryptographic Check", description: "The system inspects files for signature authenticity and passes them through a clean parser." },
      { step: "03", label: "ERP Reconciling", description: "Correlating multi-payment bank spreadsheets against centralized ledger tables." },
      { step: "04", label: "Committed SAP Post", description: "Injecting data arrays into client SAP systems via secure local SSL relays." }
    ]
  },
  {
    id: "voiceagent-connect-ai",
    title: "VoiceAgent Connect Autonomous Dialer",
    subtitle: "Human-grade AI Booking Agent with Dynamic Context Engines",
    sector: "AI & LLMs",
    client: "Egypt Corporate Call Solutions",
    location: "Alexandria, Egypt",
    status: "Beta Prototyping Phase",
    overview: "Constructing an ultra-low latency interactive smart Voice Agent that interacts, schedules reservations, answers support, and communicates in dynamic Egyptian and English dialects. Engineered with high security protocols to ensure phone lines are secure against fraud.",
    challenge: "Managing peak reservation hours manually was highly expensive. Standard automated IVR systems frustrate callers and lack intelligence.",
    solution: "We developed a real-time voice synthesis and comprehension AI pipeline. It handles concurrent calling streams, books spots directly on ERP databases, and blocks audio-spoofing vectors through custom security checks.",
    impact: [
      "40% average booking efficiency increase compared to traditional IVRs",
      "Sub-250ms vocal response stream (human-like conversational flow)",
      "Fully secure integration: callers verification completed securely via OTP triggers",
      "Direct live calendar syncing with centralized Booking Web Modules"
    ],
    techStack: ["OpenAI Whisper / Fine-tuned Arabic TTS", "WebSockets Audio Streamers", "FastAPI Core Routing", "PostgreSQL booking calendars"],
    visualColor: "pink",
    architectureSchema: [
      { step: "01", label: "Inbound Call Stream", description: "WebRTC or SIP trunks direct customer calls to our high-concurrency audio gateway." },
      { step: "02", label: "Vocal Transcription", description: "Arabic or English text is extracted via low-latency semantic filters." },
      { step: "03", label: "Context Processing", description: "Our custom LLM extracts intent (e.g. Booking a clinic slot or checking an invoice)." },
      { step: "04", label: "Central Booking Commit", description: "Updating the web database calendars securely and generating voice confirmation." }
    ]
  }
];
