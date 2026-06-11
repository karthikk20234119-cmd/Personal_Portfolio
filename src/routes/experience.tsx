import { createFileRoute } from "@tanstack/react-router";
import { FadeUp, SectionLabel } from "@/components/Section";
import { ACHIEVEMENTS, PROFILE } from "@/lib/projects";
import { Download } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { CyberAchievementCard } from "@/components/CyberAchievementCard";
import { CyberGitHubCard } from "@/components/CyberGitHubCard";
import { ParticlesBackground } from "@/components/ParticlesBackground";

export const Route = createFileRoute("/experience")({
  head: () => ({
    meta: [
      { title: "Experience & Achievements — Karthik K" },
      {
        name: "description",
        content: "Hackathons, certifications, open source, and recognitions earned by Karthik K.",
      },
      { property: "og:title", content: "Experience & Achievements — Karthik K" },
      { property: "og:description", content: "Hackathons, certifications, and recognitions." },
      { property: "og:url", content: "/experience" },
    ],
    links: [{ rel: "canonical", href: "/experience" }],
  }),
  component: ExperiencePage,
});

function ExperiencePage() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start end", "end end"],
  });

  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  // Dynamic GitHub stats cards based on theme
  const statsTheme = isDark
    ? "title_color=a855f7&icon_color=06b6d4&text_color=a1a1aa"
    : "title_color=6366f1&icon_color=06b6d4&text_color=4b5563";

  const githubStatsUrl = `https://github-readme-stats.vercel.app/api?username=${PROFILE.githubUser}&show_icons=true&hide_border=true&bg_color=00000000&${statsTheme}`;
  const githubLangsUrl = `https://github-readme-stats.vercel.app/api/top-langs/?username=${PROFILE.githubUser}&layout=compact&hide_border=true&bg_color=00000000&${statsTheme}`;
  const ghChartUrl = `https://ghchart.rshah.org/${isDark ? "a855f7" : "6366f1"}/${PROFILE.githubUser}`;

  return (
    <div className="max-w-5xl mx-auto px-6 py-20">
      <FadeUp className="no-print">
        <SectionLabel>Experience</SectionLabel>
        <h1 className="mt-3 text-4xl md:text-6xl font-extrabold font-display tracking-tighter">
          Track <span className="text-accent">record</span>.
        </h1>
        <p className="mt-4 text-muted-foreground max-w-2xl">
          Selected hackathons, certifications, and recognitions across AI, cloud, and full-stack
          engineering.
        </p>
      </FadeUp>

      <div
        ref={timelineRef}
        className="relative mt-14 pl-8 md:pl-12 space-y-8 no-print max-w-4xl mx-auto"
      >
        {/* Background track line */}
        <div className="absolute left-[11px] md:left-[19px] top-4 bottom-4 w-[2px] bg-white/5 dark:bg-white/5 rounded-full" />

        {/* Charging scroll laser line */}
        <motion.div
          style={{ scaleY, transformOrigin: "top" }}
          className="absolute left-[11px] md:left-[19px] top-4 bottom-4 w-[2px] bg-gradient-to-b from-accent to-accent-secondary rounded-full shadow-[0_0_12px_#06b6d4]"
        />

        {ACHIEVEMENTS.map((a, i) => (
          <div key={a.title} className="relative pl-6">
            {/* Timeline node dot */}
            <div className="absolute -left-[20px] md:-left-[28px] top-3.5 size-4 rounded-full bg-black border border-accent/40 flex items-center justify-center shadow-[0_0_12px_rgba(6,182,212,0.4)] z-10">
              <span className="size-1.5 rounded-full bg-accent animate-ping" />
            </div>
            <FadeUp delay={i * 0.05}>
              <CyberAchievementCard achievement={a} index={i} />
            </FadeUp>
          </div>
        ))}
      </div>

      <FadeUp delay={0.2} className="no-print">
        <section className="mt-20">
          <SectionLabel>GitHub</SectionLabel>
          <h2 className="mt-3 text-2xl md:text-3xl font-black font-display tracking-tight">
            Open Source Telemetry
          </h2>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <CyberGitHubCard />
            </div>
            <div className="relative p-[1px] rounded-3xl overflow-hidden group/pulse h-full min-h-[280px]">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-blue-600/10 to-purple-600/20 z-0 group-hover/pulse:from-cyan-400 group-hover/pulse:to-purple-500 transition-all duration-[600ms]" />
              <div className="relative h-full w-full rounded-[23px] bg-[#030712]/92 backdrop-blur-xl p-6 flex flex-col justify-between overflow-hidden z-10">
                <ParticlesBackground rgb="6, 182, 212" count={15} speed={0.3} />
                <div className="absolute top-4 left-4 size-2 border-t border-l border-cyan-500/30" />
                <div className="absolute top-4 right-4 size-2 border-t border-r border-cyan-500/30" />
                <div className="absolute bottom-4 left-4 size-2 border-b border-l border-cyan-500/30" />
                <div className="absolute bottom-4 right-4 size-2 border-b border-r border-cyan-500/30" />
                
                <div className="flex justify-between items-center text-[7px] font-mono text-muted-foreground/60 mb-4 select-none">
                  <span>TELEMETRY // PULSE_03</span>
                  <span className="flex items-center gap-1">
                    <span className="size-1 rounded-full bg-green-400 animate-ping" />
                    SYNC_ACTIVE
                  </span>
                </div>
                
                <div className="flex flex-col flex-1 justify-center items-center py-4">
                  <h4 className="font-display font-bold text-foreground text-sm mb-4 tracking-wider uppercase self-start">
                    Contribution Grid Activity
                  </h4>
                  <img
                    src={ghChartUrl}
                    alt="GitHub contribution heatmap"
                    loading="lazy"
                    className="w-full h-auto object-contain filter invert opacity-80 group-hover/pulse:opacity-100 transition-opacity duration-300 dark:invert-0"
                  />
                </div>
                
                <div className="flex justify-between text-[8px] font-mono text-muted-foreground/50 mt-4 border-t border-white/5 pt-3 select-none">
                  <span>SEC_TELEMETRY // OK</span>
                  <span>TOTAL_NODES: 365d</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </FadeUp>

      {/* Resume Section */}
      <section className="mt-20 border-t border-border pt-16">
        <FadeUp className="no-print">
          <div className="flex items-end justify-between gap-6 flex-wrap mb-10">
            <div>
              <SectionLabel>Resume</SectionLabel>
              <h2 className="mt-3 text-2xl md:text-3xl font-bold tracking-tight">
                Recruiter-Ready CV
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                An interactive and clean preview. Press Ctrl+P or click print to export a
                high-quality PDF.
              </p>
            </div>
            <button
              onClick={() => window.print()}
              className="px-6 py-2.5 bg-foreground text-background font-bold text-xs rounded-full hover:opacity-90 transition-opacity flex items-center gap-2 cursor-pointer no-print shadow-md"
            >
              <Download size={14} /> Print / Save as PDF
            </button>
          </div>
        </FadeUp>

        {/* Printable Resume Container */}
        <FadeUp delay={0.1}>
          <div className="print-page w-full max-w-4xl mx-auto bg-card border border-border rounded-3xl p-8 md:p-12 shadow-sm relative overflow-hidden text-foreground">
            {/* Visual Telemetry decorations hidden during printing */}
            <div className="absolute top-4 left-4 size-3 border-t-2 border-l-2 border-cyan-500/25 pointer-events-none no-print animate-pulse" />
            <div className="absolute top-4 right-4 size-3 border-t-2 border-r-2 border-cyan-500/25 pointer-events-none no-print animate-pulse" />
            <div className="absolute bottom-4 left-4 size-3 border-b-2 border-l-2 border-cyan-500/25 pointer-events-none no-print animate-pulse" />
            <div className="absolute bottom-4 right-4 size-3 border-b-2 border-r-2 border-cyan-500/25 pointer-events-none no-print animate-pulse" />
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 pb-6 border-b border-border">
              <div>
                <h1 className="text-3xl font-black tracking-tight">{PROFILE.name}</h1>
                <p className="text-xs font-mono text-accent uppercase tracking-widest mt-1.5 font-bold">
                  AI Engineer & Full-Stack Developer
                </p>
              </div>
              <div className="text-xs font-mono space-y-1 text-muted-foreground sm:text-right">
                <div>{PROFILE.location}</div>
                <div>{PROFILE.phone}</div>
                <div>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="hover:text-accent transition-colors font-medium"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <div className="flex gap-2.5 sm:justify-end">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-accent transition-colors"
                  >
                    GitHub
                  </a>
                  <span>·</span>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-accent transition-colors"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>

            {/* Profile Summary */}
            <div className="py-5 border-b border-border">
              <h3 className="text-[10px] font-mono font-bold uppercase tracking-wider text-accent-secondary mb-2">
                Professional Summary
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Computer Science Engineering graduate with expertise in full-stack development, AI/ML, and computer vision. Builder of 10+ AI-powered projects spanning healthcare, agriculture, education, and business. Certified developer with national hackathon experience, seeking a Software Engineering or AI/ML role.
              </p>
            </div>

            {/* Education */}
            <div className="py-5 border-b border-border">
              <h3 className="text-[10px] font-mono font-bold uppercase tracking-wider text-accent-secondary mb-3">
                Education
              </h3>
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-sm font-bold text-foreground">
                    Diploma in Computer Science Engineering
                  </h4>
                  <p className="text-xs text-muted-foreground">Tamil Nadu Government Polytechnic College</p>
                </div>
                <div className="text-xs font-mono text-muted-foreground text-right font-medium">
                  2023 – 2026
                </div>
              </div>
            </div>

            {/* Key Works / Projects */}
            <div className="py-5 border-b border-border">
              <h3 className="text-[10px] font-mono font-bold uppercase tracking-wider text-accent-secondary mb-4">
                Selected Works
              </h3>
              <div className="space-y-4">
                {[
                  {
                    name: "AgroGuard AI",
                    role: "AI & Automation Developer",
                    desc: "Engineered an AI-powered crop crop disease detection platform using YOLOv8 and OpenCV (90%+ accuracy) delivering instant diagnosis, automated alerts, and disease-reporting dashboards.",
                    tech: "Python, YOLOv8, Flask, OpenCV, React.js",
                  },
                  {
                    name: "SalesNova AI",
                    role: "AI & Full-Stack Engineer",
                    desc: "Architected an AI sales automation platform using NLP and Generative AI to analyze queries and generate personalized recommendations with analytics dashboards.",
                    tech: "Python, NLP, Generative AI, React.js, Node.js",
                  },
                  {
                    name: "PlacementOS",
                    role: "Full-Stack Developer",
                    desc: "Engineered a full-stack placement platform with RBAC, JWT authentication, job tracking, recruiter portals, and responsive dashboards displaying placement stats.",
                    tech: "React.js, Node.js, MySQL, JWT",
                  },
                ].map((w) => (
                  <div key={w.name} className="flex justify-between items-start gap-4">
                    <div className="space-y-1">
                      <div className="flex items-baseline gap-2 flex-wrap">
                        <h4 className="text-sm font-bold text-foreground">{w.name}</h4>
                        <span className="text-[10px] text-muted-foreground">— {w.role}</span>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">{w.desc}</p>
                      <p className="text-[10px] font-mono text-accent font-semibold">
                        Tech Stack: {w.tech}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements & Skills Grid */}
            <div className="py-5 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-[10px] font-mono font-bold uppercase tracking-wider text-accent-secondary mb-3">
                  Achievements
                </h3>
                <ul className="list-disc pl-4 text-xs text-muted-foreground space-y-1 leading-relaxed">
                  <li>Top 10 Finalist Team — QS ImpACT Skills Challenge 2026</li>
                  <li>Participant — HackSpora 2K25 National Level Hackathon</li>
                  <li>AWS Certified Cloud Practitioner (2023)</li>
                  <li>Google Cloud Skill Boost — Generative AI Path Completed</li>
                  <li>Open Source Contributor across developer tools & LLM repos</li>
                </ul>
              </div>
              <div>
                <h3 className="text-[10px] font-mono font-bold uppercase tracking-wider text-accent-secondary mb-3">
                  Technical Skills
                </h3>
                <div className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-xs">
                  <div>
                    <span className="font-bold text-foreground block">Languages</span>
                    <span className="text-muted-foreground font-medium">
                      Python, TypeScript, SQL, HTML5/CSS3
                    </span>
                  </div>
                  <div>
                    <span className="font-bold text-foreground block">AI / ML</span>
                    <span className="text-muted-foreground font-medium">
                      PyTorch, TensorFlow, LangGraph, RAG
                    </span>
                  </div>
                  <div>
                    <span className="font-bold text-foreground block">Frameworks</span>
                    <span className="text-muted-foreground font-medium">
                      React, Next.js, FastAPI, Node.js, Express
                    </span>
                  </div>
                  <div>
                    <span className="font-bold text-foreground block">Cloud & DevOps</span>
                    <span className="text-muted-foreground font-medium">
                      Docker, AWS, GCP, GitHub Actions CI/CD
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FadeUp>
      </section>
    </div>
  );
}
