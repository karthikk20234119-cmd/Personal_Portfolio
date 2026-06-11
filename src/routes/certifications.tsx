import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  Award,
  Calendar,
  BookOpen,
  ExternalLink,
  CheckCircle,
  Globe,
  ShieldAlert,
  Cpu,
  Sparkles,
  ArrowRight,
  X,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Printer,
  Download,
  Eye,
  Code,
  type LucideIcon,
} from "lucide-react";
import { CERTIFICATES, Certificate } from "@/data/certificates";
import { FadeUp, SectionLabel } from "@/components/Section";
import { Tilt } from "@/components/ui/Tilt";
import { useTheme } from "@/components/ThemeProvider";

export const Route = createFileRoute("/certifications")({
  head: () => ({
    meta: [
      { title: "Certifications & Credentials — Karthik K" },
      {
        name: "description",
        content:
          "Explore the verified technical credentials, professional program certifications, and AI accreditations earned by Karthik K.",
      },
      { property: "og:title", content: "Certifications & Credentials — Karthik K" },
      {
        property: "og:description",
        content: "Verified technical credentials and AI accreditations.",
      },
      { property: "og:url", content: "/certifications" },
    ],
    links: [{ rel: "canonical", href: "/certifications" }],
  }),
  component: CertificationsPage,
});
// Category Styling Configuration
const CATEGORY_STYLES: Record<
  string,
  {
    accent: string;
    border: string;
    glow: string;
    spotlight: string;
    icon: LucideIcon;
  }
> = {
  "Generative AI": {
    accent: "text-cyan-400 bg-cyan-400/10",
    border: "hover:border-cyan-500/30 group-hover:border-cyan-500/40",
    glow: "shadow-[0_0_20px_rgba(6,182,212,0.15)]",
    spotlight: "rgba(6, 182, 212, 0.15)",
    icon: Sparkles,
  },
  "AI & Machine Learning": {
    accent: "text-purple-400 bg-purple-400/10",
    border: "hover:border-purple-500/30 group-hover:border-purple-500/40",
    glow: "shadow-[0_0_20px_rgba(168,85,247,0.15)]",
    spotlight: "rgba(168, 85, 247, 0.15)",
    icon: Cpu,
  },
  "Full Stack Development": {
    accent: "text-blue-400 bg-blue-400/10",
    border: "hover:border-blue-500/30 group-hover:border-blue-500/40",
    glow: "shadow-[0_0_20px_rgba(59,130,246,0.15)]",
    spotlight: "rgba(59, 130, 246, 0.15)",
    icon: Code,
  },
  "Frontend Development": {
    accent: "text-orange-400 bg-orange-400/10",
    border: "hover:border-orange-500/30 group-hover:border-orange-500/40",
    glow: "shadow-[0_0_20px_rgba(249,115,22,0.15)]",
    spotlight: "rgba(249, 115, 22, 0.15)",
    icon: BookOpen,
  },
  "Cyber security": {
    accent: "text-emerald-400 bg-emerald-400/10",
    border: "hover:border-emerald-500/30 group-hover:border-emerald-500/40",
    glow: "shadow-[0_0_20px_rgba(16,185,129,0.15)]",
    spotlight: "rgba(16, 185, 129, 0.15)",
    icon: ShieldAlert,
  },
  "Data Analytics": {
    accent: "text-yellow-400 bg-yellow-400/10",
    border: "hover:border-yellow-500/30 group-hover:border-yellow-500/40",
    glow: "shadow-[0_0_20px_rgba(234,179,8,0.15)]",
    spotlight: "rgba(234, 179, 8, 0.15)",
    icon: Globe,
  },
  "Cloud & DevOps": {
    accent: "text-red-400 bg-red-400/10",
    border: "hover:border-red-500/30 group-hover:border-red-500/40",
    glow: "shadow-[0_0_20px_rgba(239,68,68,0.15)]",
    spotlight: "rgba(239, 68, 68, 0.15)",
    icon: Cpu,
  },
  "Professional Programs": {
    accent: "text-indigo-400 bg-indigo-400/10",
    border: "hover:border-indigo-500/30 group-hover:border-indigo-500/40",
    glow: "shadow-[0_0_20px_rgba(99,102,241,0.15)]",
    spotlight: "rgba(99, 102, 241, 0.15)",
    icon: Award,
  },
  "UI/UX": {
    accent: "text-rose-400 bg-rose-400/10",
    border: "hover:border-rose-500/30 group-hover:border-rose-500/40",
    glow: "shadow-[0_0_20px_rgba(236,72,153,0.15)]",
    spotlight: "rgba(236, 72, 153, 0.15)",
    icon: Award,
  },
  "Hackathons & Competitions": {
    accent: "text-amber-400 bg-amber-400/10",
    border: "hover:border-amber-500/30 group-hover:border-amber-500/40",
    glow: "shadow-[0_0_20px_rgba(245,158,11,0.15)]",
    spotlight: "rgba(245, 158, 11, 0.15)",
    icon: Award,
  },
};

const CATEGORIES = [
  "All",
  "Generative AI",
  "AI & Machine Learning",
  "Full Stack Development",
  "Frontend Development",
  "Data Analytics",
  "UI/UX",
  "Cloud & DevOps",
  "Professional Programs",
  "Hackathons & Competitions",
];
// Spotlight Hover Effect Card Wrapper
function SpotlightCard({
  children,
  category,
  onClick,
  className = "",
}: {
  children: React.ReactNode;
  category: string;
  onClick?: () => void;
  className?: string;
}) {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const cardStyle = CATEGORY_STYLES[category] || CATEGORY_STYLES["Professional Programs"];

  return (
    <div
      onClick={onClick}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setCoords({ x: e.clientX - rect.left, y: e.clientY - rect.top });
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative glass-card rounded-2xl p-6 overflow-hidden group cursor-pointer border border-white/5 hover:bg-white/[0.05] transition-all duration-300 ${cardStyle.border} ${hovered ? cardStyle.glow : ""} ${className}`}
    >
      {/* Background glow trail */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 pointer-events-none z-0"
            style={{
              background: `radial-gradient(130px circle at ${coords.x}px ${coords.y}px, ${cardStyle.spotlight}, transparent 80%)`,
            }}
          />
        )}
      </AnimatePresence>
      <div className="relative z-10 h-full flex flex-col justify-between">{children}</div>
    </div>
  );
}

// Infinite Carousel Logo Slider
function LogoCarousel() {
  const logos = [
    { name: "Google", color: "text-blue-500" },
    { name: "IBM", color: "text-cyan-500" },
    { name: "Anthropic", color: "text-orange-300" },
    { name: "Kaggle", color: "text-cyan-400" },
    { name: "AWS", color: "text-orange-500" },
    { name: "Infosys", color: "text-indigo-400" },
    { name: "Deloitte", color: "text-emerald-500" },
    { name: "GUVI", color: "text-green-500" },
    { name: "NoviTech", color: "text-rose-500" },
    { name: "J.P. Morgan", color: "text-blue-400" },
  ];

  return (
    <div className="w-full py-8 overflow-hidden relative border-t border-b border-white/5 bg-black/10 select-none no-print">
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent z-10" />
      <div className="flex gap-20 items-center justify-around animate-[marquee_25s_linear_infinite] whitespace-nowrap min-w-full">
        {[...logos, ...logos].map((logo, idx) => (
          <div
            key={idx}
            className="flex items-center gap-2 grayscale hover:grayscale-0 opacity-40 hover:opacity-100 transition-all cursor-pointer"
          >
            <span className="font-display font-black text-xl md:text-2xl tracking-tighter">
              {logo.name}
            </span>
            <div className="size-1.5 rounded-full bg-accent" />
          </div>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        @keyframes scan {
          0% { top: 0%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
      `}</style>
    </div>
  );
}

function OrbitGalaxy() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = 600);
    let height = (canvas.height = 240);

    const orbits = [
      { r: 45, speed: 0.008, color: "rgba(6, 182, 212, 0.25)" },
      { r: 85, speed: -0.005, color: "rgba(139, 92, 246, 0.2)" },
      { r: 130, speed: 0.003, color: "rgba(236, 72, 153, 0.15)" },
    ];

    const badges = [
      { name: "Google", orbit: 0, angle: 0, color: "#06b6d4" },
      { name: "Anthropic", orbit: 0, angle: Math.PI, color: "#a855f7" },
      { name: "AWS", orbit: 1, angle: Math.PI / 3, color: "#f97316" },
      { name: "IBM", orbit: 1, angle: (4 * Math.PI) / 3, color: "#3b82f6" },
      { name: "Deloitte", orbit: 2, angle: Math.PI / 4, color: "#10b981" },
      { name: "Kaggle", orbit: 2, angle: (5 * Math.PI) / 4, color: "#06b6d4" },
    ];

    const resize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.parentElement?.clientWidth || 600;
      height = canvas.height = 240;
    };
    window.addEventListener("resize", resize);
    resize();

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = height / 2;

      // Draw central core star
      ctx.beginPath();
      const pulse = 14 + Math.sin(Date.now() * 0.002) * 1.5;
      const coreGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, pulse);
      coreGrad.addColorStop(0, "rgba(139, 92, 246, 0.6)");
      coreGrad.addColorStop(0.5, "rgba(6, 182, 212, 0.2)");
      coreGrad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = coreGrad;
      ctx.arc(cx, cy, pulse, 0, Math.PI * 2);
      ctx.fill();

      // Label core node
      ctx.font = "bold 8px monospace";
      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "center";
      ctx.fillText("CORE.NODE", cx, cy + 2.5);

      // Draw Orbit paths
      orbits.forEach((orb) => {
        ctx.beginPath();
        ctx.arc(cx, cy, orb.r, 0, Math.PI * 2);
        ctx.strokeStyle = orb.color;
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 6]);
        ctx.stroke();
        ctx.setLineDash([]);
      });

      // Update and Draw badges
      badges.forEach((b) => {
        const orbit = orbits[b.orbit];
        b.angle += orbit.speed;

        const bx = cx + Math.cos(b.angle) * orbit.r;
        const by = cy + Math.sin(b.angle) * orbit.r;

        // Draw node points
        ctx.beginPath();
        ctx.arc(bx, by, 5, 0, Math.PI * 2);
        ctx.fillStyle = b.color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = b.color;
        ctx.fill();
        ctx.shadowBlur = 0;

        // Text label
        ctx.font = "8px monospace";
        ctx.fillStyle = "rgba(248, 250, 252, 0.75)";
        ctx.fillText(b.name, bx, by - 10);
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div className="w-full flex flex-col items-center select-none pointer-events-none opacity-80 my-4 relative h-[250px]">
      <canvas ref={canvasRef} className="w-full max-w-[600px] h-[240px]" />
      <span className="font-mono text-[8px] tracking-widest text-muted-foreground/60 absolute bottom-0 animate-pulse">
        HOLOGRAPHIC CREDENTIAL NODES ORBITING ACTIVE SYNASPES
      </span>
    </div>
  );
}

// Milestone Timeline
function Timeline() {
  const milestones = [
    {
      date: "May 2026",
      title: "Enterprise Cybersecurity Simulation Certifications",
      org: "Deloitte & Goldman Sachs (Forage)",
      desc: "Completed simulated industrial cybersecurity & software architectures covering IAM security structures, pull requests, React client requests, and .NET backend testing.",
      tags: ["IAM", "React", ".NET", "Cybersecurity"],
    },
    {
      date: "April 2026",
      title: "Anthropic Claude Developer Accreditations",
      org: "Anthropic (Skilljar)",
      desc: "Earned multi-tier developer certifications covering tool calling, multi-agent frameworks, latency optimizations, prompt caching, and Claude 3.5 integrations.",
      tags: ["Claude 3.5", "LLM APIs", "Multi-Agent"],
    },
    {
      date: "April 2026",
      title: "Agentic AI & Kaggle Program Completion",
      org: "Google & Kaggle",
      desc: "Participated in the AI Agents Intensive program. Built custom agent nodes using LangGraph, auto-scraping engines, and vector database syncing pipelines.",
      tags: ["AI Agents", "LangGraph", "Vector DB"],
    },
    {
      date: "October 2025",
      title: "Professional Frontend Accreditation",
      org: "Infosys Springboard & IBM SkillsBuild",
      desc: "Validated deep front-end engineering principles covering responsive components, state routing, and performance optimization on React.",
      tags: ["React.js", "DOM", "CSS Grid"],
    },
    {
      date: "July 2025",
      title: "Artificial Intelligence MasterClass Completion",
      org: "NoviTech R&D",
      desc: "A 30-day intensive program focused on building computer vision models with OpenCV, neural nets with TensorFlow, and image segmentation boundary mapping.",
      tags: ["Computer Vision", "TensorFlow", "OpenCV"],
    },
    {
      date: "December 2024",
      title: "Smart India Hackathon National Finalist",
      org: "Government of India",
      desc: "Designed and engineered AgroGuard AI - a crop disease detection platform using YOLOv8, OpenCV, and FastAPI backend, resolving diagnosis delays by 99%.",
      tags: ["YOLOv8", "Computer Vision", "FastAPI"],
    },
  ];

  return (
    <div className="relative pl-8 md:pl-12 space-y-10 max-w-4xl mx-auto my-20">
      {/* Background connecting line */}
      <div className="absolute left-[11px] md:left-[19px] top-2 bottom-2 w-[2px] bg-white/5 rounded-full" />

      {milestones.map((m, idx) => (
        <div key={idx} className="relative pl-6">
          {/* Node pulse */}
          <div className="absolute -left-[20px] md:-left-[28px] top-1.5 size-4 rounded-full bg-black border border-accent/40 flex items-center justify-center shadow-[0_0_12px_rgba(168,85,247,0.3)] z-10">
            <span className="size-1.5 rounded-full bg-accent animate-pulse" />
          </div>
          <FadeUp delay={idx * 0.05}>
            <div className="glass-card rounded-2xl p-6 hover:border-accent/40 transition-colors">
              <span className="font-mono text-[9px] text-accent font-bold uppercase tracking-wider block mb-1">
                {m.date}
              </span>
              <h4 className="text-base font-bold font-display text-foreground">{m.title}</h4>
              <p className="text-xs text-muted-foreground font-semibold mt-0.5">{m.org}</p>
              <p className="mt-2.5 text-xs text-muted-foreground leading-relaxed">{m.desc}</p>
              <div className="flex flex-wrap gap-1.5 mt-3.5">
                {m.tags.map((t, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-[9px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/5 text-foreground/80"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </FadeUp>
        </div>
      ))}
    </div>
  );
}

// Brand Logos Component
function OrganizationLogo({ org, className = "size-8" }: { org: string; className?: string }) {
  const name = org.toLowerCase();

  // Return clean, high-fidelity brand vectors
  if (name.includes("google")) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor">
        <path d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.136 4.114-3.52 0-6.386-2.864-6.386-6.385s2.866-6.386 6.386-6.386c1.614 0 3.12.563 4.307 1.6l3.076-3.075C19.167 2.183 15.89 1 12.24 1 5.48 1 0 6.48 0 13.24s5.48 12.24 12.24 12.24c6.76 0 12.24-5.48 12.24-12.24 0-.962-.083-1.9-.24-2.812H12.24z" />
      </svg>
    );
  }
  if (name.includes("kaggle")) {
    return (
      <svg
        viewBox="0 0 24 24"
        className={className}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 3v18M19 3l-9 9 9 9M11 11h2" />
      </svg>
    );
  }
  if (name.includes("anthropic")) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor">
        <path d="M12 2L2 22h4.5l2.25-5.5h6.5l2.25 5.5H22L12 2zm-2.25 11l2.25-5.5 2.25 5.5h-4.5z" />
      </svg>
    );
  }
  if (name.includes("aws") || name.includes("amazon")) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor">
        <path d="M12.8 5.6c-2.4 0-4.6.8-6.2 2.3-.5.5-.3 1.3.4 1.6l1.3.6c.5.2 1.1 0 1.4-.4.9-.9 2-1.3 3.1-1.3 1.7 0 2.9.8 2.9 2.2V11c-1.1-.3-2.6-.5-3.8-.5-3.5 0-6.1 1.7-6.1 4.7 0 2.5 1.9 4 4.3 4 2.2 0 3.7-1.1 4.4-2.2v1.7c0 .6.5 1 1 1h1.7c.6 0 1-.5 1-1v-8.7c.1-3.6-2.5-4.5-4.1-4.5zm2.8 9.5c0 1.6-1.3 2.7-3 2.7-1.3 0-2.3-.7-2.3-2 0-1.5 1.3-2.2 3.1-2.2.8 0 1.7.2 2.2.4v1.1zM23.1 19.3c-2.8 2.3-6.6 3.7-10.6 3.7C5.7 23 0 18.2 0 11.5S5.7 0 12.5 0c4.1 0 7.8 1.4 10.6 3.7.5.4.4 1.1-.1 1.5l-1.3 1.1c-.4.4-1.1.3-1.5-.1C18 4.3 15.3 3.4 12.5 3.4c-4.9 0-9.1 3.5-9.1 8.1s4.2 8.1 9.1 8.1c2.8 0 5.5-.9 7.7-2.8.4-.4 1.1-.3 1.5.1l1.3 1.1c.5.3.6 1 .1 1.3z" />
      </svg>
    );
  }
  if (name.includes("deloitte")) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor">
        <path d="M2.5 17.5h3.2v-7.2h-3.2v7.2zm4.8 0h3.2V6.2H7.3v11.3zm4.8 0h3.2v-7.2h-3.2v7.2zm4.8 0h3.2V6.2h-3.2v11.3zM2.5 6.2v2.7h19.5V6.2H2.5zm19.5 11.3c0 .9-.7 1.6-1.6 1.6s-1.6-.7-1.6-1.6.7-1.6 1.6-1.6 1.6.7 1.6 1.6z" />
      </svg>
    );
  }
  if (name.includes("infosys")) {
    return (
      <svg
        viewBox="0 0 24 24"
        className={className}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 6h16M4 12h10M4 18h16" />
      </svg>
    );
  }
  if (name.includes("guvi")) {
    return (
      <svg
        viewBox="0 0 24 24"
        className={className}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
        <path d="M7.5 12h9M12 7.5v9" />
      </svg>
    );
  }
  if (name.includes("novitech")) {
    return (
      <svg
        viewBox="0 0 24 24"
        className={className}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    );
  }
  if (name.includes("linkedin")) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
      </svg>
    );
  }
  if (name.includes("ibm")) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor">
        <path d="M0 3h24v2H0V3zm0 4h24v2H0V7zm0 4h24v2H0v-2zm0 4h24v2H0v-2zm0 4h24v2H0v-2z" />
      </svg>
    );
  }
  if (name.includes("qs impact") || name.includes("qs")) {
    return (
      <svg
        viewBox="0 0 24 24"
        className={className}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M12 8v8M9 11l3-3 3 3" />
      </svg>
    );
  }
  if (name.includes("tata")) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14.5h-2v-5H9.5v-1.5h5v1.5H13v5zm2-8.5H9V6.5h6V8z" />
      </svg>
    );
  }
  if (name.includes("outskill")) {
    return (
      <svg
        viewBox="0 0 24 24"
        className={className}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    );
  }
  if (name.includes("freedom with ai")) {
    return (
      <svg
        viewBox="0 0 24 24"
        className={className}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 21h18M6 21V10a6 6 0 0 1 12 0v11M12 6a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z" />
      </svg>
    );
  }
  if (name.includes("vaultofcodes")) {
    return (
      <svg
        viewBox="0 0 24 24"
        className={className}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        <circle cx="12" cy="16" r="1" />
        <path d="M12 17v2" />
      </svg>
    );
  }
  if (name.includes("mastercard")) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor">
        <circle cx="8" cy="12" r="7" fillOpacity="0.75" className="text-red-500" />
        <circle cx="16" cy="12" r="7" fillOpacity="0.75" className="text-amber-500" />
      </svg>
    );
  }
  // Default fallback award/certificate logo
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );
}

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
} as const;

const cardVariants = {
  hidden: { opacity: 0, y: 25, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 110,
      damping: 18,
    },
  },
} as const;

// Certifications Main Component
function CertificationsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCert, setActiveCert] = useState<Certificate | null>(null);

  // Modal Interactive Controls
  const [zoomScale, setZoomScale] = useState(1);
  const [rotateAngle, setRotateAngle] = useState(0);

  // Reset modal state on open
  useEffect(() => {
    if (activeCert) {
      setZoomScale(1);
      setRotateAngle(0);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeCert]);

  // Handle printing
  const handlePrint = (url: string) => {
    const printWindow = window.open(url, "_blank");
    if (printWindow) {
      printWindow.focus();
      printWindow.onload = () => {
        printWindow.print();
      };
    }
  };

  // Filtered Certificates
  const filteredCerts = useMemo(() => {
    const CATEGORY_ORDER = [
      "AI & Machine Learning",
      "Generative AI",
      "Full Stack Development",
      "Frontend Development",
      "Data Analytics",
      "UI/UX",
      "Cloud & DevOps",
      "Professional Programs",
      "Hackathons & Competitions",
    ];

    return CERTIFICATES.filter((cert) => {
      const categoryMatch = selectedCategory === "All" || cert.category === selectedCategory;
      const query = searchQuery.toLowerCase();
      const textMatch =
        !searchQuery ||
        cert.title.toLowerCase().includes(query) ||
        cert.organization.toLowerCase().includes(query) ||
        cert.skills.some((skill) => skill.toLowerCase().includes(query));
      return categoryMatch && textMatch;
    }).sort((a, b) => {
      const indexA = CATEGORY_ORDER.indexOf(a.category);
      const indexB = CATEGORY_ORDER.indexOf(b.category);
      if (indexA !== indexB) {
        return indexA - indexB;
      }
      if (a.featured !== b.featured) {
        return a.featured ? -1 : 1;
      }
      return a.title.localeCompare(b.title);
    });
  }, [selectedCategory, searchQuery]);

  // Featured count
  const certStats = useMemo(() => {
    return {
      total: CERTIFICATES.length,
      ai: CERTIFICATES.filter(
        (c) => c.category === "Generative AI" || c.category === "AI & Machine Learning",
      ).length,
      fullstack: CERTIFICATES.filter(
        (c) => c.category === "Full Stack Development" || c.category === "Frontend Development",
      ).length,
      security: CERTIFICATES.filter(
        (c) =>
          c.title.toLowerCase().includes("security") || c.title.toLowerCase().includes("hacking"),
      ).length,
    };
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 py-24 relative">
      {/* Glow Ambient background particles */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-accent/10 blur-[120px] rounded-full pointer-events-none z-0" />
      <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-accent-secondary/5 blur-[100px] rounded-full pointer-events-none z-0" />

      {/* Hero Header */}
      <FadeUp className="relative z-10 text-center max-w-3xl mx-auto mb-16 no-print">
        <SectionLabel>Holographic Credentials Matrix</SectionLabel>
        <h1 className="mt-4 text-4xl md:text-6xl font-extrabold font-display tracking-tighter">
          Verification &{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent-secondary">
            Accreditation
          </span>
          .
        </h1>
        <p className="mt-4 text-muted-foreground text-sm md:text-base leading-relaxed">
          Vectorized store of all {certStats.total} technical accreditations, masterclasses, and
          cloud sandbox challenges completed by Karthik K.
        </p>

        <OrbitGalaxy />

        {/* Real-time System Telemetry Counts */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8 max-w-2xl mx-auto">
          {[
            {
              label: "Credentials Loaded",
              value: certStats.total,
              suffix: "NODES",
              color: "text-accent",
            },
            {
              label: "AI & Neural Nets",
              value: certStats.ai,
              suffix: "MODELS",
              color: "text-cyan-400",
            },
            {
              label: "Full Stack Systems",
              value: certStats.fullstack,
              suffix: "STACKS",
              color: "text-blue-400",
            },
            {
              label: "Security Vectors",
              value: certStats.security,
              suffix: "SHIELDS",
              color: "text-emerald-400",
            },
          ].map((stat, idx) => (
            <div
              key={idx}
              className="bg-black/30 border border-white/5 backdrop-blur-md rounded-xl p-3 flex flex-col items-center"
            >
              <span className="text-[8px] font-mono text-muted-foreground uppercase tracking-widest block">
                {stat.label}
              </span>
              <div className="flex items-baseline gap-1 mt-1.5">
                <span className={`text-xl md:text-2xl font-black ${stat.color}`}>{stat.value}</span>
                <span className="text-[7px] font-mono text-muted-foreground/60">{stat.suffix}</span>
              </div>
            </div>
          ))}
        </div>
      </FadeUp>

      {/* Search and Filters Section */}
      <section className="relative z-10 mb-12 max-w-5xl mx-auto no-print">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8">
          {/* Interactive Search Bar */}
          <div className="relative w-full md:max-w-xs flex items-center">
            <Search className="absolute left-3.5 size-4 text-muted-foreground pointer-events-none" />
            <input
              type="text"
              placeholder="Query credentials or skills..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-10 pl-10 pr-4 bg-black/40 border border-white/10 rounded-full text-xs font-mono placeholder:text-muted-foreground/50 focus:outline-none focus:border-accent/40 focus:ring-1 focus:ring-accent/20 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3.5 text-muted-foreground hover:text-foreground cursor-pointer"
              >
                <X size={12} />
              </button>
            )}
          </div>

          <span className="font-mono text-[9px] text-muted-foreground select-none">
            MATCHING CRITERIA: {filteredCerts.length} / {certStats.total} ENTRIES
          </span>
        </div>

        {/* Filter Pill Dock */}
        <div className="flex flex-wrap gap-2 justify-center pb-4 border-b border-white/5">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full font-mono text-[10px] tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                selectedCategory === category
                  ? "bg-accent text-accent-foreground shadow-[0_0_15px_rgba(168,85,247,0.3)] font-bold scale-[1.03]"
                  : "bg-black/35 hover:bg-white/5 border border-white/5 text-muted-foreground hover:text-foreground"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* Certifications Grid */}
      <motion.section
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto mb-20"
      >
        <AnimatePresence mode="popLayout">
          {filteredCerts.map((cert, idx) => {
            const cardStyle =
              CATEGORY_STYLES[cert.category] || CATEGORY_STYLES["Professional Programs"];
            const CatIcon = cardStyle.icon;

            return (
              <motion.div
                layout
                key={cert.id}
                variants={cardVariants}
                exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
              >
                <Tilt className="h-full">
                  <SpotlightCard
                    category={cert.category}
                    onClick={() => setActiveCert(cert)}
                    className="h-full group"
                  >
                    <div className="space-y-4">
                      {/* Top Header */}
                      <div className="flex justify-between items-start gap-4">
                        <div
                          className={`px-2 py-0.5 rounded text-[8px] font-mono uppercase font-bold tracking-widest flex items-center gap-1 ${cardStyle.accent}`}
                        >
                          <CatIcon size={8} />
                          {cert.category}
                        </div>
                        <span className="font-mono text-[9px] text-muted-foreground">
                          {cert.issueDate}
                        </span>
                      </div>

                      {/* Preview Image / Mockup Screen */}
                      <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-white/10 bg-zinc-950/80 group-hover:border-white/20 transition-all duration-300 z-10 flex items-center justify-center select-none shadow-inner">
                        {cert.image || cert.type === "image" ? (
                          <div className="w-full h-full relative">
                            <img
                              src={cert.image || cert.credentialUrl}
                              alt={cert.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 pointer-events-none" />
                          </div>
                        ) : (
                          <div className="relative w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-zinc-900 to-black overflow-hidden bg-[radial-gradient(#ffffff04_1px,transparent_1px)] [background-size:16px_16px]">
                            {/* Animated laser scan line on hover */}
                            <div className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-accent/40 to-transparent shadow-[0_0_12px_rgba(168,85,247,0.3)] pointer-events-none z-20 opacity-0 group-hover:opacity-100 group-hover:animate-[scan_3s_linear_infinite]" />

                            {/* Floating SVG brand logo */}
                            <OrganizationLogo
                              org={cert.organization}
                              className="size-10 text-white/10 group-hover:text-accent/20 group-hover:scale-110 transition-all duration-500 z-10"
                            />

                            {/* PDF tag */}
                            <span className="absolute top-2 right-2 bg-white/5 border border-white/10 text-white/40 font-mono text-[7px] px-1.5 py-0.5 rounded tracking-widest uppercase">
                              PDF
                            </span>

                            {/* Security Telemetry */}
                            <div className="absolute bottom-2 left-2.5 flex items-center gap-1 font-mono text-[6px] text-muted-foreground/40">
                              <span className="size-1 rounded-full bg-accent animate-pulse" />
                              NODE_SECURE
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Title & Organization */}
                      <div className="pt-1">
                        <h3 className="font-display font-bold text-base leading-snug group-hover:text-accent transition-colors flex items-start gap-1">
                          {cert.title}
                        </h3>
                        <div className="flex items-center gap-1.5 mt-1">
                          <OrganizationLogo
                            org={cert.organization}
                            className="size-3.5 text-muted-foreground/80 group-hover:text-accent transition-colors"
                          />
                          <p className="text-xs text-muted-foreground font-semibold">
                            {cert.organization}
                          </p>
                        </div>
                      </div>

                      {/* Skill Tags */}
                      <div className="flex flex-wrap gap-1">
                        {cert.skills.map((s, sIdx) => (
                          <span
                            key={sIdx}
                            className="text-[9px] font-mono px-2 py-0.5 rounded bg-white/5 text-muted-foreground group-hover:text-foreground group-hover:bg-white/10 transition-colors"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Preview trigger bar */}
                    <div className="flex justify-between items-center mt-6 pt-3 border-t border-white/5 text-[9px] font-mono text-muted-foreground group-hover:text-accent transition-colors">
                      <span className="flex items-center gap-1">
                        <Eye size={10} />
                        ACTIVATE SECURE VIEW
                      </span>
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </div>
                  </SpotlightCard>
                </Tilt>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {filteredCerts.length === 0 && (
          <div className="col-span-full py-16 text-center">
            <Award className="size-12 text-muted-foreground/30 mx-auto animate-pulse" />
            <h3 className="text-base font-bold font-display mt-4">No matching credentials found</h3>
            <p className="text-xs text-muted-foreground mt-1">
              Try querying different keywords or selecting "All"
            </p>
          </div>
        )}
      </motion.section>

      {/* Infinite Logos Slider */}
      <section className="mb-24 relative z-10 no-print">
        <div className="text-center mb-8">
          <SectionLabel>Validating Authorities</SectionLabel>
          <h2 className="mt-2 text-xl font-bold font-display tracking-tight text-muted-foreground">
            Certified nodes verified across global providers
          </h2>
        </div>
        <LogoCarousel />
      </section>

      {/* Achievement Timeline */}
      <section className="mb-24 relative z-10">
        <div className="text-center mb-12">
          <SectionLabel>Chronological Path</SectionLabel>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight">System milestones</h2>
          <p className="mt-2 text-sm text-muted-foreground max-w-xl mx-auto">
            Sequential growth mapping hackathons, structural program completions, and professional
            roles.
          </p>
        </div>
        <Timeline />
      </section>

      {/* Futuristic Certificate Preview Modal */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl no-print"
          >
            {/* Click-out blocker */}
            <div className="absolute inset-0" onClick={() => setActiveCert(null)} />

            <motion.div
              initial={{ scale: 0.94, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 15 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-4xl h-[85vh] bg-black border border-white/10 rounded-3xl overflow-hidden flex flex-col shadow-[0_20px_50px_rgba(0,0,0,0.8)] z-10"
            >
              {/* Modal Top Control Bar */}
              <div className="flex justify-between items-center px-6 py-4 border-b border-white/10 bg-black/90 relative z-20">
                <div className="flex items-center gap-3">
                  <OrganizationLogo org={activeCert.organization} className="size-8 text-accent" />
                  <div>
                    <span className="font-mono text-[8px] text-accent uppercase tracking-widest block font-bold">
                      Secure Teleport Link Active
                    </span>
                    <h3 className="text-sm md:text-base font-bold font-display leading-tight truncate max-w-md">
                      {activeCert.title}
                    </h3>
                    <p className="text-[10px] text-muted-foreground font-mono">
                      {activeCert.organization} · Verified Node ID: {activeCert.id}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {/* Zoom controls */}
                  <div className="hidden sm:flex items-center border border-white/10 rounded-full px-1.5 py-1 bg-white/5">
                    <button
                      onClick={() => setZoomScale((z) => Math.max(0.6, z - 0.2))}
                      className="p-1 text-muted-foreground hover:text-foreground cursor-pointer"
                      title="Zoom Out"
                    >
                      <ZoomOut size={12} />
                    </button>
                    <button
                      onClick={() => setZoomScale(1)}
                      className="px-2 text-[8px] font-mono text-muted-foreground hover:text-foreground cursor-pointer"
                      title="Reset Zoom"
                    >
                      {Math.round(zoomScale * 100)}%
                    </button>
                    <button
                      onClick={() => setZoomScale((z) => Math.min(2.5, z + 0.2))}
                      className="p-1 text-muted-foreground hover:text-foreground cursor-pointer"
                      title="Zoom In"
                    >
                      <ZoomIn size={12} />
                    </button>
                  </div>

                  {/* Rotate control */}
                  <button
                    onClick={() => setRotateAngle((r) => (r + 90) % 360)}
                    className="p-2 border border-white/10 rounded-full hover:bg-white/5 text-muted-foreground hover:text-foreground cursor-pointer"
                    title="Rotate 90°"
                  >
                    <RotateCcw size={12} />
                  </button>

                  {/* Print / Save utility */}
                  <button
                    onClick={() => handlePrint(activeCert.credentialUrl)}
                    className="p-2 border border-white/10 rounded-full hover:bg-white/5 text-muted-foreground hover:text-foreground cursor-pointer"
                    title="Print Document"
                  >
                    <Printer size={12} />
                  </button>

                  <a
                    href={activeCert.credentialUrl}
                    download
                    className="p-2 border border-white/10 rounded-full hover:bg-white/5 text-muted-foreground hover:text-foreground flex items-center justify-center"
                    title="Download Credential File"
                  >
                    <Download size={12} />
                  </a>

                  {/* Close button */}
                  <button
                    onClick={() => setActiveCert(null)}
                    className="p-2 bg-white/10 hover:bg-white/20 rounded-full text-foreground cursor-pointer"
                  >
                    <X size={14} />
                  </button>
                </div>
              </div>

              {/* Document Frame area */}
              <div className="flex-1 bg-zinc-950/60 overflow-hidden flex items-center justify-center p-6 relative">
                <div
                  className="w-full h-full flex items-center justify-center transition-transform duration-300"
                  style={{
                    transform: `scale(${zoomScale}) rotate(${rotateAngle}deg)`,
                  }}
                >
                  {activeCert.type === "pdf" ? (
                    <iframe
                      src={`${activeCert.credentialUrl}#toolbar=0&navpanes=0&scrollbar=0`}
                      className="w-full h-full border-0 rounded-2xl bg-white shadow-2xl"
                      title={activeCert.title}
                    />
                  ) : (
                    <img
                      src={activeCert.credentialUrl}
                      alt={activeCert.title}
                      className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl select-none"
                    />
                  )}
                </div>
              </div>

              {/* Bottom Metadata details */}
              <div className="bg-black/95 border-t border-white/10 p-6 flex flex-col gap-4 relative z-20 font-mono text-[10px]">
                {activeCert.description && (
                  <p className="text-muted-foreground leading-relaxed border-b border-white/5 pb-3">
                    {activeCert.description}
                  </p>
                )}
                <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
                  <div className="flex flex-wrap gap-1.5 items-center">
                    <span className="text-muted-foreground uppercase">Key Core Focus:</span>
                    {activeCert.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-2 py-0.5 rounded bg-accent/20 text-accent font-bold"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-4 text-muted-foreground">
                    <div>
                      STATUS: <span className="text-green-400 font-bold">VERIFIED_NODE_OK</span>
                    </div>
                    <div>
                      SECURE: <span className="text-cyan-400 font-bold">SSL_SHA256</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
