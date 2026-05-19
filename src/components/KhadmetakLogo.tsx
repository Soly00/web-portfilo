import React from "react";

interface KhadmetakLogoProps {
  className?: string;
  variant?: "full" | "mark-only" | "text-only";
  size?: "sm" | "md" | "lg" | "xl";
  glow?: boolean;
}

export const KhadmetakLogo: React.FC<KhadmetakLogoProps> = ({
  className = "",
  variant = "full",
  size = "md",
  glow = true,
}) => {
  // Dimensions based on size prop
  const sizeMap = {
    sm: { width: "120px", height: "auto", markSize: "36px" },
    md: { width: "180px", height: "auto", markSize: "54px" },
    lg: { width: "260px", height: "auto", markSize: "80px" },
    xl: { width: "360px", height: "auto", markSize: "120px" },
  };

  const selectedSize = sizeMap[size];

  // SVG Markup for the beautiful cybernetic "K" Mark with circuit traces
  const renderLogoMark = (svgSize: string) => (
    <svg
      viewBox="0 0 160 160"
      width={svgSize}
      height={svgSize}
      className={`relative select-none ${glow ? "drop-shadow-[0_0_15px_rgba(0,240,255,0.4)]" : ""}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Glowing gradients */}
        <linearGradient id="cyber-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00f0ff" />
          <stop offset="50%" stopColor="#0066ff" />
          <stop offset="100%" stopColor="#bd00ff" />
        </linearGradient>
        
        <linearGradient id="circuit-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#bd00ff" stopOpacity="0.2" />
          <stop offset="50%" stopColor="#00f0ff" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#00f0ff" />
        </linearGradient>

        <linearGradient id="ring-grad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#bd00ff" />
          <stop offset="60%" stopColor="#0066ff" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#00f0ff" />
        </linearGradient>

        {/* Outer radial glow */}
        <radialGradient id="sensor-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="10%" stopColor="#00f0ff" />
          <stop offset="60%" stopColor="#0033aa" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#0a0a14" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* 1. Outer Orbiting Ring */}
      <path
        d="M 120,35 A 65,65 0 1,0 120,125"
        fill="none"
        stroke="url(#ring-grad)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeDasharray="280 20"
        className="animate-[spin_40s_linear_infinite]"
        style={{ transformOrigin: "80px 80px" }}
      />
      <path
        d="M 125,30 A 70,70 0 0,0 45,35"
        fill="none"
        stroke="#00f0ff"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.5"
      />

      {/* 2. Left Side Circuit Nodes / Connections */}
      <g strokeWidth="2.5" strokeLinecap="round" fill="none">
        {/* Node 1: Top connection */}
        <path d="M 35,50 L 52,68 L 57,68" stroke="#00f0ff" />
        <circle cx="35" cy="50" r="3.5" fill="#00f0ff" />

        {/* Node 2: Middle-top heavy path */}
        <path d="M 28,68 L 47,87 L 57,87" stroke="#00f0ff" />
        <circle cx="28" cy="68" r="3.5" fill="#00f0ff" />

        {/* Node 3: Middle path with double angle */}
        <path d="M 23,90 L 40,90 L 52,102 L 57,102" stroke="#bd00ff" />
        <circle cx="23" cy="90" r="3.5" fill="#bd00ff" />

        {/* Node 4: Bottom path */}
        <path d="M 33,113 L 48,113 L 57,105" stroke="#bd00ff" opacity="0.8" />
        <circle cx="33" cy="113" r="3.5" fill="#bd00ff" />
      </g>

      {/* 3. The Metallic Cyber K Shape */}
      {/* 3a. Vertical Main Stem of the K */}
      <path
        d="M 60,35 L 75,35 L 75,125 L 60,125 Z"
        fill="url(#cyber-grad)"
        stroke="#1a1a2e"
        strokeWidth="1"
      />
      {/* 3b. Inside bevel cuts in the vertical stem for sci-fi look */}
      <path
        d="M 64,38 L 71,38 L 71,122 L 64,122 Z"
        fill="#0a0a1a"
        opacity="0.35"
      />
      <path
        d="M 64,42 L 67,42 L 67,82 L 64,82 Z"
        fill="#00f0ff"
        opacity="0.6"
      />

      {/* 3c. Top diagonal branch */}
      <path
        d="M 75,76 L 118,35 L 132,35 L 86,76 Z"
        fill="url(#cyber-grad)"
        stroke="#1a1a2e"
        strokeWidth="1"
      />

      {/* 3d. Bottom diagonal branch */}
      <path
        d="M 75,76 L 118,125 L 132,125 L 84,76 Z"
        fill="url(#cyber-grad)"
        stroke="#1a1a2e"
        strokeWidth="1"
      />

      {/* 3e. Glowing Core / Holographic Lens in the crook of the K */}
      <g transform="translate(75, 78)">
        {/* Core flare glow */}
        <circle cx="0" cy="0" r="16" fill="url(#sensor-glow)" />
        {/* Lens outer metal bevel ring */}
        <circle cx="0" cy="0" r="10" fill="none" stroke="#00f0ff" strokeWidth="2" />
        {/* Glowing pupil lens */}
        <circle cx="0" cy="0" r="5" fill="#00ffff" />
        <circle cx="0" cy="0" r="2.5" fill="#ffffff" />
      </g>

      {/* Aesthetic secondary laser cuts */}
      <path
        d="M 100,53 L 115,39"
        stroke="#020215"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M 103,99 L 118,116"
        stroke="#020215"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );

  // Stylized Futuristic Lettering elements
  const renderLogoText = () => (
    <div className="flex flex-col items-center md:items-start text-left font-display">
      {/* KHADMETAK with custom sci-fi styled E (three horizontal bars) */}
      <div className="flex items-center tracking-[0.25em] text-white font-extrabold text-[1.65rem] select-none leading-none">
        <span>KHADM</span>
        
        {/* High-fidelity Cybernetic E */}
        <span className="inline-flex flex-col justify-between h-[18px] w-[14px] mx-[4px] relative top-[-1px] shrink-0 select-none">
          <span className="h-[3.2px] w-full rounded bg-cyan-400 block shadow-[0_0_8px_#00f0ff]" />
          <span className="h-[3.2px] w-[82%] rounded bg-blue-500 block" />
          <span className="h-[3.2px] w-full rounded bg-purple-500 block shadow-[0_0_8px_#bd00ff]" />
        </span>

        <span>TAK</span>
      </div>

      {/* Subtitle with high fidelity gradients and side-bars */}
      <div className="flex items-center gap-1.5 mt-2.5 w-full">
        {/* Left tiny gradient line */}
        <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-cyan-500/60" />
        
        <span className="text-[8px] sm:text-[9px] font-mono tracking-[0.22em] text-cyan-350/90 font-bold uppercase shrink-0 whitespace-nowrap">
          AI SOLUTIONS FOR MODERN BUSINESSES
        </span>

        {/* Right tiny gradient line */}
        <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-purple-500/60" />
      </div>
    </div>
  );

  if (variant === "mark-only") {
    return <div className={`inline-flex items-center justify-center ${className}`}>{renderLogoMark(selectedSize.markSize)}</div>;
  }

  if (variant === "text-only") {
    return <div className={`inline-flex items-center justify-center ${className}`}>{renderLogoText()}</div>;
  }

  // Horizontal variant combining the high-tech mark + customized text layout
  return (
    <div className={`flex flex-col md:flex-row items-center gap-4 ${className}`} style={{ width: selectedSize.width }}>
      <div className="shrink-0">{renderLogoMark(selectedSize.markSize)}</div>
      <div className="shrink-0">{renderLogoText()}</div>
    </div>
  );
};
