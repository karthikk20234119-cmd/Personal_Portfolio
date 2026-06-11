import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useState, useRef } from "react";
import { ArrowRight, ArrowUpRight, Download, Github, Linkedin, Mail, Sparkles, Trophy, Globe, Users } from "lucide-react";
import { PROJECTS, ACHIEVEMENTS, PROFILE, type Project } from "@/lib/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { FadeUp, SectionLabel } from "@/components/Section";
import { ThreeHeroBackground } from "@/components/ThreeHeroBackground";
import { CyberGitHubCard } from "@/components/CyberGitHubCard";
import { CyberAchievementCard } from "@/components/CyberAchievementCard";
import { ParticlesBackground } from "@/components/ParticlesBackground";
import { useTheme } from "@/components/ThemeProvider";
import { InfiniteMarquee } from "@/components/InfiniteMarquee";
import { QuotesCarousel } from "@/components/QuotesCarousel";
import { Magnetic } from "@/components/ui/Magnetic";
import { Tilt } from "@/components/ui/Tilt";
import ogCover from "@/assets/og-cover.jpg";
import { NeuralCore } from "@/components/NeuralCore";
import { ProjectDetailsModal } from "@/components/ProjectDetailsModal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Karthik K — AI Engineer & Full Stack Developer" },
      {
        name: "description",
        content:
          "Karthik K is an AI & Automation Engineer and Full Stack Developer from Tamil Nadu, India — building intelligent systems with React, Next.js, PyTorch and LangChain.",
      },
      { property: "og:title", content: "Karthik K — AI Engineer & Full Stack Developer" },
      {
        property: "og:description",
        content: "Architecting intelligent systems. Selected works, stack, and contact.",
      },
      { property: "og:image", content: ogCover },
      { name: "twitter:image", content: ogCover },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

const ROLES = [
  "Generative AI Developer",
  "Full Stack Engineer",
  "Automation Engineer",
  "Computer Vision Developer",
  "AI Product Builder",
];

function TypingRole() {
  const [idx, setIdx] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = ROLES[idx];
    const delay = deleting ? 25 : 60;
    const t = setTimeout(() => {
      if (!deleting) {
        const next = full.slice(0, text.length + 1);
        setText(next);
        if (next === full) setTimeout(() => setDeleting(true), 1600);
      } else {
        const next = full.slice(0, text.length - 1);
        setText(next);
        if (next === "") {
          setDeleting(false);
          setIdx((i) => (i + 1) % ROLES.length);
        }
      }
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, idx]);

  return (
    <span className="font-mono text-base md:text-lg text-accent-secondary font-bold tracking-wide">
      &gt; {text}
      <span className="inline-block w-[2px] h-[1.1em] bg-accent ml-1 align-middle animate-pulse" />
    </span>
  );
}

function HologramAvatar() {
  return (
    <div className="relative w-40 h-40 md:w-48 md:h-48 rounded-full flex items-center justify-center profile-ring bg-black/40 shadow-[0_0_35px_oklch(0.65_0.25_295/0.2)]">
      <div className="absolute inset-1.5 rounded-full bg-black/80 flex items-center justify-center overflow-hidden border border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(6,182,212,0.25),transparent_75%)] animate-pulse" />
        <div
          className="absolute inset-0 bg-[linear-gradient(rgba(18,18,18,0)_95%,rgba(6,182,212,0.3)_98%,rgba(6,182,212,0.5)_100%)] bg-[length:100%_8px] animate-pulse"
          style={{ mixBlendMode: "overlay" }}
        />

        {/* Rotating grids */}
        <div className="absolute w-[130%] h-[130%] opacity-15 border border-dashed border-cyan-500/30 rounded-full animate-[spin_30s_linear_infinite]" />
        <div className="absolute w-[110%] h-[110%] opacity-20 border border-dashed border-purple-500/20 rounded-full animate-[spin_15s_linear_infinite_reverse]" />

        {/* Neural nodes SVG */}
        <svg
          viewBox="0 0 100 100"
          className="w-20 h-20 text-accent drop-shadow-[0_0_12px_oklch(0.65_0.25_295/0.7)]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path
            d="M 50 15 L 20 40 L 30 75 L 50 90 L 70 75 L 80 40 Z"
            stroke="rgba(6, 182, 212, 0.35)"
            strokeWidth="0.8"
          />
          <path
            d="M 50 25 L 35 45 L 40 70 L 50 80 L 60 70 L 65 45 Z"
            strokeWidth="1.2"
            className="animate-pulse"
          />
          <circle cx="50" cy="15" r="2.5" fill="currentColor" />
          <circle cx="20" cy="40" r="2.5" fill="currentColor" />
          <circle cx="30" cy="75" r="2.5" fill="currentColor" />
          <circle cx="50" cy="90" r="2.5" fill="currentColor" />
          <circle cx="70" cy="75" r="2.5" fill="currentColor" />
          <circle cx="80" cy="40" r="2.5" fill="currentColor" />

          <line x1="50" y1="15" x2="50" y2="25" strokeWidth="0.8" />
          <line x1="20" y1="40" x2="35" y2="45" strokeWidth="0.8" />
          <line x1="80" y1="40" x2="65" y2="45" strokeWidth="0.8" />
          <line x1="30" y1="75" x2="40" y2="70" strokeWidth="0.8" />
          <line x1="70" y1="75" x2="60" y2="70" strokeWidth="0.8" />

          <circle cx="43" cy="50" r="1" fill="#06b6d4" />
          <circle cx="57" cy="50" r="1" fill="#06b6d4" />
        </svg>

        <div className="absolute w-4 h-4 rounded-full bg-accent/20 border border-accent/40 blur-xs animate-pulse" />
      </div>
    </div>
  );
}

function FloatingTechIcons() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-[0]" aria-hidden>
      {/* React */}
      <motion.div
        animate={{ y: [0, -15, 0], x: [0, 8, 0], rotate: [0, 360] }}
        transition={{ repeat: Infinity, duration: 15, ease: "easeInOut" }}
        className="absolute top-[18%] left-[8%] opacity-15 dark:opacity-20 glass-card p-2.5 rounded-xl hidden md:block"
      >
        <svg
          viewBox="0 0 100 100"
          className="w-7 h-7 text-cyan-400"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        >
          <ellipse cx="50" cy="50" rx="12" ry="35" transform="rotate(0 50 50)" />
          <ellipse cx="50" cy="50" rx="12" ry="35" transform="rotate(60 50 50)" />
          <ellipse cx="50" cy="50" rx="12" ry="35" transform="rotate(120 50 50)" />
          <circle cx="50" cy="50" r="3" fill="currentColor" />
        </svg>
      </motion.div>

      {/* PyTorch */}
      <motion.div
        animate={{ y: [0, 12, 0], x: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }}
        className="absolute bottom-[22%] left-[12%] opacity-15 dark:opacity-20 glass-card p-2.5 rounded-xl hidden md:block"
      >
        <svg viewBox="0 0 100 100" className="w-7 h-7 text-orange-500" fill="currentColor">
          <path d="M50 15L15 45h25v40h20V45h25L50 15z" />
        </svg>
      </motion.div>

      {/* Python */}
      <motion.div
        animate={{ y: [0, -14, 0], x: [0, -6, 0] }}
        transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
        className="absolute top-[22%] right-[8%] opacity-15 dark:opacity-20 glass-card p-2.5 rounded-xl hidden md:block"
      >
        <svg viewBox="0 0 100 100" className="w-7 h-7 text-yellow-500" fill="currentColor">
          <path d="M50,5C25.1,5,25.1,15.8,25.1,15.8V26.6H50V30.2H21.5C21.5,30.2,5,30.2,5,55.1c0,24.9,13.9,24.1,13.9,24.1h8.3v-11c0,0,0-15.5,15.2-15.5h27.8c0,0,13.9,0,13.9-14.8V19.8C84.1,19.8,84.1,5,50,5z" />
          <path d="M50,95c24.9,0,24.9-10.8,24.9-10.8V73.4H50V69.8h28.5c0,0,16.5,0,16.5-24.9c0-24.9-13.9-24.1-13.9-24.1h-8.3v11c0,0,0,15.5-15.2,15.5H39.8c0,0-13.9,0-13.9,14.8v13.9C25.9,80.2,25.9,95,50,95z" />
        </svg>
      </motion.div>

      {/* TypeScript */}
      <motion.div
        animate={{ y: [0, 18, 0], x: [0, 12, 0] }}
        transition={{ repeat: Infinity, duration: 13, ease: "easeInOut" }}
        className="absolute bottom-[28%] right-[10%] opacity-15 dark:opacity-20 glass-card p-2.5 rounded-xl hidden md:block"
      >
        <svg viewBox="0 0 100 100" className="w-7 h-7 text-blue-500" fill="currentColor">
          <path d="M5,5H95V95H5V5M55,30V40H68.5V80H80V40H93.5V30H55M18.5,30A8.5,8.5 0 0,0 10,38.5V45H21.5V38.5A2.5,2.5 0 0,1 24,36H28.5A2.5,2.5 0 0,1 31,38.5V45A2.5,2.5 0 0,1 28.5,47.5H20 A8.5,8.5 0 0,0 11.5,56V71.5A8.5,8.5 0 0,0 20,80H35A8.5,8.5 0 0,0 43.5,71.5V65H32V71.5A2.5,2.5 0 0,1 29.5,74H25A2.5,2.5 0 0,1 22.5,71.5V65A2.5,2.5 0 0,1 25,62.5H33.5A8.5,8.5 0 0,0 42,54V38.5A8.5,8.5 0 0,0 33.5,30H18.5Z" />
        </svg>
      </motion.div>
    </div>
  );
}

function ScrollIndicator() {
  return (
    <div
      onClick={() => {
        document.getElementById("bento-section")?.scrollIntoView({ behavior: "smooth" });
      }}
      className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-40 hover:opacity-100 transition-opacity cursor-pointer z-10 no-print"
    >
      <span className="font-mono text-[8px] uppercase tracking-widest text-muted-foreground select-none">
        Explore Core
      </span>
      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        className="w-4 h-7 rounded-full border border-muted-foreground/60 flex justify-center pt-1"
      >
        <div className="w-1 h-1.5 bg-accent rounded-full" />
      </motion.div>
    </div>
  );
}

function Index() {
  const { theme } = useTheme();
  const featured = PROJECTS.slice(0, 2);
  const isDark = theme === "dark";
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Mouse move tracking for background spotlight
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Scroll animations for hero parallax
  const { scrollY } = useScroll();
  const heroTextY = useTransform(scrollY, [0, 500], [0, 130]);
  const heroTextScale = useTransform(scrollY, [0, 500], [1, 0.9]);
  const heroTextOpacity = useTransform(scrollY, [0, 400], [1, 0]);
  const heroTextBlur = useTransform(scrollY, [0, 350], ["blur(0px)", "blur(14px)"]);

  const heroAvatarY = useTransform(scrollY, [0, 500], [0, -70]);
  const heroAvatarScale = useTransform(scrollY, [0, 500], [1, 0.94]);
  const heroAvatarOpacity = useTransform(scrollY, [0, 400], [1, 0.15]);

  const githubStatsUrl = `https://github-readme-stats.vercel.app/api?username=${PROFILE.githubUser}&show_icons=true&hide_border=true&bg_color=00000000&title_color=${isDark ? "a855f7" : "6366f1"}&icon_color=06b6d4&text_color=${isDark ? "a1a1aa" : "4b5563"}&hide=contribs`;

  return (
    <div className="max-w-7xl mx-auto px-6">
      {/* Hero */}
      <section className="relative min-h-[92vh] grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-24 pb-20 overflow-hidden">
        {/* Three.js Background overlay */}
        <ThreeHeroBackground />

        {/* Spotlight Grid Overlay */}
        <div
          className="absolute inset-0 z-0 pointer-events-none opacity-20 dark:opacity-30 transition-opacity duration-500"
          style={{
            background: `radial-gradient(500px circle at ${mousePos.x}px ${mousePos.y}px, oklch(0.65 0.25 295 / 0.16), transparent 80%),
                         linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px),
                         linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)`,
            backgroundSize: "100% 100%, 45px 45px, 45px 45px",
          }}
        />

        {/* Floating tech icons */}
        <FloatingTechIcons />

        <motion.div
          style={{
            y: heroTextY,
            scale: heroTextScale,
            opacity: heroTextOpacity,
            filter: heroTextBlur,
          }}
          className="relative z-10 lg:col-span-7 flex flex-col items-start text-left"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 px-3 py-1 bg-accent/10 border border-accent/20 rounded-full inline-flex items-center gap-2"
          >
            <Sparkles size={12} className="text-accent animate-pulse" />
            <span className="font-mono text-[10px] text-accent font-bold tracking-widest uppercase">
              Available for opportunities
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl sm:text-6xl md:text-7xl xl:text-8xl font-black font-display tracking-tighter mb-2 text-balance leading-none uppercase"
          >
            KARTHIK K
          </motion.h1>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-accent via-primary to-accent-secondary mb-4"
          >
            AI Engineer & Full Stack Developer
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-4 text-muted-foreground text-base md:text-lg max-w-xl leading-relaxed"
          >
            I build autonomous agent systems, neural computer vision pipelines, and production-ready full-stack software products that compound human leverage.
          </motion.p>
          <div className="h-8 flex items-center mb-8">
            <TypingRole />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap gap-3"
          >
            <Magnetic>
              <Link
                to="/projects"
                className="h-12 px-6 inline-flex items-center gap-2 bg-accent text-accent-foreground font-bold rounded-lg shadow-[0_0_24px_oklch(0.65_0.25_295/0.3)] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer shine-sweep"
              >
                View Projects <ArrowRight size={16} />
              </Link>
            </Magnetic>
            <Magnetic>
              <Link
                to="/contact"
                className="h-12 px-6 inline-flex items-center gap-2 glass-card font-bold rounded-lg hover:bg-secondary/80 transition-colors cursor-pointer"
              >
                <Mail size={16} /> Get in Touch
              </Link>
            </Magnetic>
            <Magnetic>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="h-12 w-12 inline-flex items-center justify-center glass-card rounded-lg hover:bg-secondary/80 transition-colors"
              >
                <Github size={18} />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="h-12 w-12 inline-flex items-center justify-center glass-card rounded-lg hover:bg-secondary/80 transition-colors"
              >
                <Linkedin size={18} />
              </a>
            </Magnetic>
          </motion.div>
        </motion.div>

        {/* Profile holographic card */}
        <motion.div
          style={{ y: heroAvatarY, scale: heroAvatarScale, opacity: heroAvatarOpacity }}
          className="relative z-10 lg:col-span-5 flex justify-center items-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full flex justify-center"
          >
            <div className="relative glass-card rounded-3xl p-6 md:p-8 flex flex-col items-center border border-white/10 glow-purple max-w-sm w-full mx-auto overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-accent-secondary/5 pointer-events-none" />
              <HologramAvatar />

              <div className="mt-6 text-center space-y-1.5">
                <h2 className="text-xl font-bold font-display tracking-tight text-foreground">
                  {PROFILE.name}
                </h2>
                <p className="text-xs font-mono text-accent uppercase tracking-widest font-bold">
                  AI Core Active
                </p>
                <p className="text-xs text-muted-foreground">{PROFILE.location}</p>
              </div>

              <div className="w-full mt-6 pt-5 border-t border-border/60 grid grid-cols-2 gap-4 text-left font-mono text-[9px]">
                <div className="space-y-1">
                  <span className="text-muted-foreground uppercase tracking-wider block">
                    System Status
                  </span>
                  <span className="text-green-400 font-bold flex items-center gap-1.5">
                    <span className="size-1.5 rounded-full bg-green-400 animate-ping" />
                    Online / Available
                  </span>
                </div>
                <div className="space-y-1">
                  <span className="text-muted-foreground uppercase tracking-wider block">
                    Model Latency
                  </span>
                  <span className="text-foreground font-semibold">0.35 s (edge)</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <ScrollIndicator />
      </section>

      {/* Infinite skills marquee */}
      <div className="-mx-6 mb-24 overflow-hidden">
        <InfiniteMarquee />
      </div>

      {/* Bento grid */}
      <section id="bento-section" className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-24">
        {/* Futuristic Neural Core Hub Dashboard */}
        <FadeUp className="md:col-span-8">
          <Tilt className="h-full">
            <div className="h-full rounded-3xl glass-card p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 hover:border-accent/40 transition-colors group relative overflow-hidden min-h-[350px] bg-black/25 backdrop-blur-md">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-accent-secondary/5 pointer-events-none" />

              {/* Left Column: Canvas Sphere */}
              <div className="w-full md:w-1/2 flex items-center justify-center shrink-0">
                <NeuralCore />
              </div>

              {/* Right Column: Console Terminal */}
              <div className="flex-1 w-full space-y-4 flex flex-col justify-between h-full">
                <div>
                  <SectionLabel>Active Synapse</SectionLabel>
                  <h3 className="text-xl md:text-2xl font-black font-display tracking-tight text-foreground mt-2">
                    Neural Processing Hub
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed font-sans">
                    Multi-dimensional topological projection of local agent systems, server nodes,
                    and vectorized database pipelines.
                  </p>
                </div>

                {/* Simulated Core Stats */}
                <div className="rounded-xl border border-white/5 bg-black/40 p-4 font-mono text-[9px] space-y-2 text-muted-foreground leading-relaxed select-none">
                  <div className="flex justify-between items-center border-b border-white/5 pb-1">
                    <span className="text-accent uppercase tracking-wider font-bold">
                      Node status
                    </span>
                    <span className="text-green-400 font-bold flex items-center gap-1">
                      <span className="size-1 bg-green-400 rounded-full animate-ping" />
                      ACTIVE
                    </span>
                  </div>
                  <div>&gt; AGROGUARD_NET: Inference latency: 320ms</div>
                  <div>&gt; SALESNOVA_AGENT: Vector database sync [OK]</div>
                  <div>&gt; MARKONE_NLP: Calibration rubrics active</div>
                  <div className="flex justify-between text-[8px] opacity-60">
                    <span>CORES: 16/16 LOADED</span>
                    <span>MEMORY: 12.8 GB / 16.0 GB</span>
                  </div>
                </div>
              </div>
            </div>
          </Tilt>
        </FadeUp>

        {/* Core expertise */}
        <FadeUp delay={0.1} className="md:col-span-4">
          <Tilt className="h-full">
            <div className="h-full rounded-3xl glass-card p-7 flex flex-col justify-between relative overflow-hidden hover:border-accent/40 transition-colors group">
              <div className="absolute -right-8 -top-8 w-32 h-32 bg-accent/20 blur-3xl" />
              <div>
                <SectionLabel>Core Expertise</SectionLabel>
                <div className="mt-6 space-y-5">
                  {[
                    { label: "AI / ML", value: 92, color: "bg-accent" },
                    { label: "Full Stack", value: 88, color: "bg-accent-secondary" },
                    { label: "DevOps", value: 75, color: "bg-foreground/45" },
                  ].map((s) => (
                    <div key={s.label} className="space-y-2">
                      <div className="flex justify-between text-xs font-mono">
                        <span className="text-foreground">{s.label}</span>
                        <span className="text-muted-foreground">{s.value}%</span>
                      </div>
                      <div className="h-2.5 bg-black/60 border border-white/10 rounded-md p-0.5 overflow-hidden relative shadow-[inset_0_1px_4px_rgba(0,0,0,0.8)]">
                        {/* Segmented Grid marks overlay */}
                        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:6px_100%] pointer-events-none" />
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${s.value}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.2, ease: "easeOut" }}
                          className={`h-full rounded-sm relative ${
                            s.color === "bg-accent"
                              ? "bg-gradient-to-r from-accent to-cyan-400 shadow-[0_0_12px_#06b6d4]"
                              : s.color === "bg-accent-secondary"
                                ? "bg-gradient-to-r from-accent-secondary to-pink-500 shadow-[0_0_12px_#ec4899]"
                                : "bg-gradient-to-r from-purple-600 to-purple-400 shadow-[0_0_12px_#8b5cf6]"
                          }`}
                        >
                          {/* Pulsing energy tip */}
                          <div className="absolute right-0 top-0 bottom-0 w-1 bg-white animate-pulse" />
                        </motion.div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 mt-8">
                {["React", "Python", "AWS", "Docker", "PyTorch", "Node"].map((t) => (
                  <div
                    key={t}
                    className="aspect-square glass-card rounded-xl flex items-center justify-center text-[10px] font-mono text-muted-foreground hover:text-foreground hover:bg-foreground/10 transition-colors cursor-pointer"
                  >
                    {t}
                  </div>
                ))}
              </div>
            </div>
          </Tilt>
        </FadeUp>

        {/* GitHub stats */}
        <FadeUp delay={0.1} className="md:col-span-4">
          <CyberGitHubCard />
        </FadeUp>

        {/* Featured Global Achievement: QS ImpACT */}
        <FadeUp delay={0.15} className="md:col-span-4">
          <div className="relative p-[1px] rounded-3xl overflow-hidden group/featured h-full min-h-[320px] transition-transform duration-500 hover:-translate-y-1">
            {/* Animated glowing border base */}
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-blue-500/10 to-purple-600/20 z-0 group-hover/featured:from-cyan-400 group-hover/featured:via-blue-500 group-hover/featured:to-purple-500 transition-all duration-[600ms]" />
            
            {/* Rotating laser border effect on hover */}
            <div className="absolute inset-[-120%] bg-[conic-gradient(from_0deg,transparent_40%,#06b6d4_50%,transparent_60%)] animate-[spin_4s_linear_infinite] z-0 opacity-0 group-hover/featured:opacity-100 transition-opacity duration-300" />

            {/* Inner Card Container */}
            <div className="relative h-full w-full rounded-[23px] bg-[#030712]/92 backdrop-blur-xl p-6 md:p-7 flex flex-col justify-between overflow-hidden z-10 shadow-[0_0_24px_rgba(6,182,212,0.15)]">
              <ParticlesBackground rgb="6, 182, 212" count={16} speed={0.35} />
              
              {/* Corner Telemetry brackets */}
              <div className="absolute top-4 left-4 size-2 border-t border-l border-cyan-500/40 pointer-events-none" />
              <div className="absolute top-4 right-4 size-2 border-t border-r border-cyan-500/40 pointer-events-none" />
              <div className="absolute bottom-4 left-4 size-2 border-b border-l border-cyan-500/40 pointer-events-none" />
              <div className="absolute bottom-4 right-4 size-2 border-b border-r border-cyan-500/40 pointer-events-none" />

              <div>
                <div className="flex justify-between items-center mb-3.5">
                  <span className="font-mono text-[8px] text-accent tracking-widest font-bold flex items-center gap-1 uppercase">
                    <Globe size={9} className="animate-spin-slow" />
                    Global Achievement // 2026
                  </span>
                </div>

                <h3 className="text-lg md:text-xl font-black font-display tracking-tight text-foreground group-hover/featured:text-cyan-300 transition-colors">
                  QS ImpACT Skills Challenge 2026
                </h3>

                {/* Premium badge designs for Top 10 */}
                <div className="mt-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-cyan-500/30 bg-gradient-to-r from-cyan-950/40 to-blue-950/40 shadow-[0_0_12px_rgba(6,182,212,0.12)]">
                  <span className="size-1.5 rounded-full bg-cyan-400 animate-ping" />
                  <span className="font-mono text-[9px] font-bold text-cyan-400 uppercase tracking-widest">
                    Top 10 Finalist Team
                  </span>
                </div>

                <p className="mt-3.5 text-xs text-muted-foreground leading-relaxed">
                  Empowering young innovators to advance United Nations SDGs through technology, digital creativity, and real-world impact.
                </p>
              </div>

              {/* Technical Telemetry panel */}
              <div className="mt-5 border-t border-white/5 pt-4 space-y-2 text-[9px] font-mono text-muted-foreground">
                <div className="flex justify-between items-center">
                  <span>SDG_TARGETS:</span>
                  <span className="text-cyan-400 font-bold">ACTIVE_ADVANCEMENT</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>SCALE:</span>
                  <span className="text-foreground">INTERNATIONAL_GLOBAL</span>
                </div>
                
                <div className="flex justify-between items-center pt-2 mt-1 border-t border-white/5">
                  <div className="flex items-center gap-1">
                    <Trophy size={12} className="text-cyan-400 drop-shadow-[0_0_6px_#06b6d4] animate-bounce" />
                    <span className="text-foreground font-bold tracking-wider">TEAM_SDG_VECTORS</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users size={10} className="text-muted-foreground/60" />
                    <span>CO-OP</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FadeUp>

        {/* System Telemetry Monitor */}
        <FadeUp delay={0.2} className="md:col-span-4">
          <Tilt className="h-full">
            <div className="h-full rounded-3xl glass-card p-7 hover:border-accent/40 transition-colors flex flex-col justify-between group relative overflow-hidden min-h-[220px]">
              <div className="absolute -right-8 -bottom-8 w-24 h-24 bg-accent-secondary/10 blur-2xl rounded-full" />
              <div>
                <div className="flex justify-between items-center mb-4">
                  <SectionLabel>Telemetry</SectionLabel>
                  <span className="font-mono text-[8px] text-accent tracking-widest uppercase font-bold">
                    EDGE_SYS
                  </span>
                </div>
                <h4 className="text-lg font-bold font-display leading-snug">
                  Autonomous scheduler
                </h4>
                <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                  Agentic task pipelines, API integrations, and database triggers compiled to run
                  edge workflows.
                </p>
              </div>

              {/* Progress bars / status indicators */}
              <div className="space-y-2 pt-4 border-t border-white/5 font-mono text-[9px]">
                <div className="flex justify-between">
                  <span>AGENT SATISFACTION</span>
                  <span className="text-accent font-bold">99.8%</span>
                </div>
                <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-accent w-[99.8%]" />
                </div>
                <div className="flex justify-between mt-2">
                  <span>EDGE CACHE HIT RATE</span>
                  <span className="text-accent-secondary font-bold">94.2%</span>
                </div>
                <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-accent-secondary w-[94.2%]" />
                </div>
              </div>
            </div>
          </Tilt>
        </FadeUp>
      </section>

      {/* Bento Grid Projects Showcase */}
      <section className="mb-24">
        <FadeUp>
          <div className="flex items-end justify-between mb-10">
            <div>
              <SectionLabel>Case Studies</SectionLabel>
              <h2 className="mt-2 text-3xl md:text-5xl font-black font-display tracking-tighter">
                Autonomous Systems &{" "}
                <span className="text-accent drop-shadow-[0_0_8px_oklch(0.65_0.25_295/0.4)]">
                  Architectures
                </span>
              </h2>
            </div>
            <Link
              to="/projects"
              className="text-xs font-mono uppercase tracking-widest text-accent hover:underline cursor-pointer hidden md:block"
            >
              All Projects →
            </Link>
          </div>
        </FadeUp>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {[
            { project: PROJECTS[0], span: "lg:col-span-2", isWide: true },
            { project: PROJECTS[1], span: "lg:col-span-1", isWide: false },
            { project: PROJECTS[2], span: "lg:col-span-1", isWide: false },
            { project: PROJECTS[3], span: "lg:col-span-2", isWide: true },
            { project: PROJECTS[4], span: "lg:col-span-2", isWide: true },
            { project: PROJECTS[5], span: "lg:col-span-1", isWide: false },
          ].map(({ project, span, isWide }, idx) => {
            if (!project) return null;
            return (
              <FadeUp key={project.slug} className={span} delay={idx * 0.05}>
                <Tilt className="h-full">
                  <article
                    onClick={() => setSelectedProject(project)}
                    className="group relative overflow-hidden rounded-3xl glass-card border border-white/10 hover:border-accent/40 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] dark:hover:shadow-[0_0_35px_rgba(139,92,246,0.15)] transition-all duration-500 h-full flex flex-col justify-between shine-sweep cursor-pointer bg-black/20 backdrop-blur-md"
                  >
                    {/* Telemetry Corner Crosshairs */}
                    <div className="absolute top-3 left-3 size-1.5 border-t border-l border-cyan-500/30 pointer-events-none group-hover:border-cyan-400 transition-colors" />
                    <div className="absolute top-3 right-3 size-1.5 border-t border-r border-cyan-500/30 pointer-events-none group-hover:border-cyan-400 transition-colors" />
                    <div className="absolute bottom-3 left-3 size-1.5 border-b border-l border-cyan-500/30 pointer-events-none group-hover:border-cyan-400 transition-colors" />
                    <div className="absolute bottom-3 right-3 size-1.5 border-b border-r border-cyan-500/30 pointer-events-none group-hover:border-cyan-400 transition-colors" />

                    {/* Cockpit telemetry bar */}
                    <div className="px-6 pt-5 pb-2 flex justify-between items-center text-[8px] font-mono text-muted-foreground/60 border-b border-white/5 select-none z-10 relative">
                      <span className="flex items-center gap-1">
                        <span className="size-1 bg-green-400 rounded-full animate-ping" />
                        SYS.ACTIVE
                      </span>
                      <span className="tracking-widest">MISSION_LOG // {project.slug.toUpperCase()}</span>
                    </div>

                    {/* Card Content & Image */}
                    <div className={`flex flex-col ${isWide ? "md:flex-row" : ""} flex-1`}>
                      {/* Image Block */}
                      <div className={`relative w-full ${isWide ? "md:w-[38%] aspect-[16/10] md:aspect-auto" : "aspect-[16/10]"} overflow-hidden bg-zinc-950 shrink-0`}>
                        <img
                          src={project.image}
                          alt={project.name}
                          loading="lazy"
                          className={`${isWide ? "md:absolute md:inset-0" : ""} w-full h-full object-cover opacity-85 transition-transform duration-[1000ms] ease-out group-hover:scale-108 group-hover:opacity-100`}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                        <span className="absolute bottom-3 left-3 text-[9px] font-mono font-bold bg-black/85 px-2 py-1 rounded text-accent uppercase tracking-widest border border-white/10 shadow-[0_0_8px_rgba(6,182,212,0.1)]">
                          {project.category}
                        </span>
                      </div>

                      {/* Info Block */}
                      <div className="p-6 md:p-8 flex flex-col justify-between flex-1 gap-4">
                        <div>
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <h3 className="text-xl md:text-2xl font-black font-display mb-1 text-foreground group-hover:text-accent transition-colors">
                                {project.name}
                              </h3>
                              <p className="text-xs font-mono text-accent-secondary uppercase font-bold tracking-wider">
                                {project.tagline}
                              </p>
                            </div>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedProject(project);
                              }}
                              className="shrink-0 size-10 rounded-full border border-white/10 grid place-items-center hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.1)]"
                              aria-label="View project details"
                            >
                              <ArrowUpRight size={16} />
                            </button>
                          </div>
                          <p className="text-xs md:text-sm text-muted-foreground leading-relaxed mt-3">
                            {project.description}
                          </p>

                          {/* Metric preview */}
                          {project.metrics && project.metrics[0] && (
                            <div className="flex items-center gap-2 text-xs text-green-400 font-mono mt-3 select-none">
                              <Sparkles size={11} className="animate-pulse shrink-0" />
                              <span>{project.metrics[0]}</span>
                            </div>
                          )}
                        </div>

                        {/* Tech Stack tags */}
                        <div className="flex flex-wrap gap-2 pt-2 border-t border-white/5">
                          {project.stack.map((s) => (
                            <span
                              key={s}
                              className="px-2 py-1 text-[9px] font-mono font-semibold bg-black/45 border border-cyan-500/20 text-cyan-400 rounded-md uppercase tracking-wider flex items-center shadow-[0_0_8px_rgba(6,182,212,0.05)] hover:border-cyan-400/40 transition-colors"
                            >
                              <span className="size-1 rounded-full bg-cyan-400 mr-1.5 inline-block animate-pulse" />
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Footer links */}
                    <div className="p-6 md:p-8 pt-0 flex items-center justify-between border-t border-white/5 mt-4">
                      <div
                        className="flex items-center gap-4 text-[10px] font-mono uppercase tracking-widest"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-accent transition-colors"
                        >
                          <Github size={12} /> Code
                        </a>
                        {project.live && (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-accent transition-colors"
                          >
                            Live <ArrowUpRight size={12} />
                          </a>
                        )}
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProject(project);
                        }}
                        className="text-[10px] font-mono uppercase tracking-widest text-accent hover:text-accent-secondary transition-colors cursor-pointer"
                      >
                        Telemetry Log →
                      </button>
                    </div>
                  </article>
                </Tilt>
              </FadeUp>
            );
          })}
        </div>
      </section>

      {/* Selected project details overlay sheet */}
      <ProjectDetailsModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      {/* Recent achievements strip */}
      <section className="mb-24">
        <FadeUp>
          <div className="flex items-end justify-between mb-8">
            <div>
              <SectionLabel>Highlights</SectionLabel>
              <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight">Recent wins</h2>
            </div>
            <Link
              to="/experience"
              className="text-xs font-mono uppercase tracking-widest text-accent hover:underline cursor-pointer"
            >
              All achievements →
            </Link>
          </div>
        </FadeUp>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {ACHIEVEMENTS.slice(0, 3).map((a, i) => (
            <FadeUp key={a.title} delay={i * 0.05}>
              <CyberAchievementCard achievement={a} index={i} />
            </FadeUp>
          ))}
        </div>
      </section>

      {/* Testimonials & Philosophy */}
      <section className="mb-24">
        <FadeUp>
          <div className="mb-8 text-center">
            <SectionLabel>Testimonials & Philosophy</SectionLabel>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight">Peer Feedback</h2>
          </div>
          <QuotesCarousel />
        </FadeUp>
      </section>

      {/* CTA */}
      <FadeUp>
        <section className="mb-12 rounded-3xl glass-card p-10 md:p-14 text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter">
            Let's build something <span className="text-accent">impactful.</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Open to roles in AI engineering, full-stack development, and high-impact freelance work.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="h-12 px-7 inline-flex items-center gap-2 bg-accent text-accent-foreground font-bold rounded-lg hover:-translate-y-0.5 transition-transform"
            >
              <Mail size={16} /> Email me
            </a>
            <Link
              to="/experience"
              className="h-12 px-7 inline-flex items-center gap-2 glass-card font-bold rounded-lg hover:bg-secondary/60 transition-colors"
            >
              <Download size={16} /> View & Print CV
            </Link>
          </div>
        </section>
      </FadeUp>
    </div>
  );
}
