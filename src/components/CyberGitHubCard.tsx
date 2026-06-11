import { useEffect, useState } from "react";
import { FolderCode, GitCommit, Flame, Github, ArrowUpRight, Shield, Globe, Terminal, Code2, Link as LinkIcon } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { PROFILE } from "@/lib/projects";
import { ParticlesBackground } from "./ParticlesBackground";

interface Language {
  name: string;
  percentage: number;
  color: string;
}

function Counter({ value, suffix = "", duration = 1.2 }: { value: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
      const easedProgress = progress * (2 - progress);
      setCount(Math.floor(easedProgress * value));
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };
    requestAnimationFrame(step);
  }, [value, duration]);

  return <span>{count.toLocaleString()}{suffix}</span>;
}

type TabType = "stats" | "pulse" | "nodes";

export function CyberGitHubCard() {
  const [repos, setRepos] = useState<number>(10);
  const [loading, setLoading] = useState<boolean>(true);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<TabType>("stats");

  useEffect(() => {
    fetch(`https://api.github.com/users/${PROFILE.githubUser}`)
      .then((res) => {
        if (!res.ok) throw new Error("API rate limit or error");
        return res.json();
      })
      .then((data) => {
        if (data && typeof data.public_repos === "number") {
          setRepos(data.public_repos);
        }
      })
      .catch((err) => {
        console.warn("Falling back to pre-compiled repo stats:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const languages: Language[] = [
    { name: "Python", percentage: 48, color: "#3572A5" },
    { name: "JavaScript", percentage: 32, color: "#f1e05a" },
    { name: "React / HTML", percentage: 12, color: "#06b6d4" },
    { name: "Java / SQL", percentage: 8, color: "#b07219" },
  ];

  const featuredRepos = [
    {
      name: "AgroGuard-AI",
      desc: "Crop disease detection via YOLOv8, OpenCV, Flask and React.",
      lang: "Python / React",
      url: `${PROFILE.github}AgroGuard-AI`
    },
    {
      name: "SalesNova-AI",
      desc: "Outbound sales recommendation platform using NLP and Generative AI.",
      lang: "Python / GenAI",
      url: `${PROFILE.github}SalesNova-AI`
    },
    {
      name: "PlacementOS",
      desc: "Campus placement manager dashboard with JWT and RBAC.",
      lang: "React.js / Node.js",
      url: `${PROFILE.github}PlacementOS`
    }
  ];

  return (
    <div
      className="relative h-full w-full p-[1px] rounded-3xl overflow-hidden group/card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Animated glowing border */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-blue-600/10 to-purple-600/20 z-0 group-hover/card:from-cyan-400 group-hover/card:via-blue-500 group-hover/card:to-purple-500 transition-all duration-[600ms]" />
      
      {/* Rotating laser border effect on hover */}
      {isHovered && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-[-100%] bg-[conic-gradient(from_0deg,transparent_40%,#06b6d4_50%,transparent_60%)] animate-[spin_3s_linear_infinite] z-0"
        />
      )}

      {/* Internal Card Container */}
      <div className="relative h-full w-full rounded-[23px] bg-[#030712]/92 backdrop-blur-xl p-6 md:p-7 flex flex-col justify-between overflow-hidden z-10 select-none min-h-[360px]">
        
        {/* Particle Overlay */}
        <ParticlesBackground rgb="6, 182, 212" count={20} speed={0.35} />

        {/* Diagonal HUD scanning line */}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(6,182,212,0.03)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none" />

        {/* HUD Crosshairs */}
        <div className="absolute top-4 left-4 size-2 border-t border-l border-cyan-500/40 pointer-events-none" />
        <div className="absolute top-4 right-4 size-2 border-t border-r border-cyan-500/40 pointer-events-none" />
        <div className="absolute bottom-4 left-4 size-2 border-b border-l border-cyan-500/40 pointer-events-none" />
        <div className="absolute bottom-4 right-4 size-2 border-b border-r border-cyan-500/40 pointer-events-none" />

        {/* Top Header & Tab Controls */}
        <div>
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 mb-4">
            <span className="font-mono text-[9px] text-accent tracking-widest font-bold flex items-center gap-1.5 uppercase">
              <span className="size-1.5 rounded-full bg-cyan-400 animate-pulse" />
              Dev Console // GH_SYS
            </span>
            
            {/* Tab switch dock */}
            <div className="flex gap-1.5 bg-black/40 border border-white/5 p-1 rounded-xl w-fit">
              {(["stats", "pulse", "nodes"] as TabType[]).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-2.5 py-1 rounded-lg font-mono text-[8px] tracking-wider uppercase transition-all cursor-pointer ${
                    activeTab === tab
                      ? "bg-cyan-500/15 border border-cyan-500/30 text-cyan-400 font-bold"
                      : "border border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tab === "stats" ? "sys_stats" : tab === "pulse" ? "sys_pulse" : "sys_nodes"}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Active tab content container with animations */}
        <div className="flex-1 my-2 min-h-[190px] relative z-20 flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {activeTab === "stats" && (
              <motion.div
                key="stats"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.25 }}
                className="space-y-4"
              >
                {/* HUD Stats Row */}
                <div className="grid grid-cols-3 gap-2.5">
                  <div className="bg-black/35 border border-white/5 rounded-2xl p-2.5 flex flex-col justify-between hover:border-cyan-500/20 hover:bg-black/60 transition-all duration-300">
                    <span className="font-mono text-[7px] text-muted-foreground/60 uppercase">Repos</span>
                    <div className="font-display text-base font-bold text-foreground mt-1">
                      {loading ? (
                        <span className="text-[9px] font-mono opacity-50">SYNCING</span>
                      ) : (
                        <Counter value={repos} />
                      )}
                    </div>
                  </div>

                  <div className="bg-black/35 border border-white/5 rounded-2xl p-2.5 flex flex-col justify-between hover:border-cyan-500/20 hover:bg-black/60 transition-all duration-300">
                    <span className="font-mono text-[7px] text-muted-foreground/60 uppercase">Commits</span>
                    <div className="font-display text-base font-bold text-foreground mt-1">
                      <Counter value={1420} suffix="+" />
                    </div>
                  </div>

                  <div className="bg-black/35 border border-white/5 rounded-2xl p-2.5 flex flex-col justify-between hover:border-cyan-500/20 hover:bg-black/60 transition-all duration-300">
                    <span className="font-mono text-[7px] text-muted-foreground/60 uppercase">Streak</span>
                    <div className="font-display text-base font-bold text-foreground mt-1">
                      <Counter value={125} suffix="d" />
                    </div>
                  </div>
                </div>

                {/* Stacked Top Languages */}
                <div className="bg-black/20 border border-white/5 rounded-2xl p-3 space-y-2">
                  <div className="h-2 bg-black/60 rounded-md overflow-hidden flex border border-white/10 relative p-[1px]">
                    {languages.map((lang, idx) => (
                      <div
                        key={lang.name}
                        style={{ width: `${lang.percentage}%`, backgroundColor: lang.color }}
                        className={`h-full ${idx === 0 ? "rounded-l-sm" : ""} ${idx === languages.length - 1 ? "rounded-r-sm" : ""} shadow-[0_0_8px_currentColor] opacity-90`}
                      />
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-y-1.5 gap-x-3 pt-1">
                    {languages.map((lang) => (
                      <div key={lang.name} className="flex items-center gap-1.5 text-[8px] font-mono">
                        <span className="size-1 rounded-full" style={{ backgroundColor: lang.color }} />
                        <span className="text-foreground font-semibold">{lang.name}</span>
                        <span className="text-muted-foreground">({lang.percentage}%)</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "pulse" && (
              <motion.div
                key="pulse"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col justify-center items-center h-full space-y-2"
              >
                <div className="w-full bg-black/45 border border-cyan-500/20 rounded-2xl p-3 flex flex-col items-center justify-center relative overflow-hidden group/heatmap shadow-[0_0_15px_rgba(6,182,212,0.05)]">
                  <span className="font-mono text-[7px] text-muted-foreground/60 block self-start mb-2">
                    NODE // CALENDAR_HEATMAP_ACTIVE
                  </span>
                  <img
                    src={`https://ghchart.rshah.org/06b6d4/${PROFILE.githubUser}`}
                    alt="GitHub contribution heatmap"
                    loading="lazy"
                    className="w-full h-auto object-contain group-hover/heatmap:scale-[1.02] transition-transform duration-300 select-none filter dark:invert-0"
                  />
                </div>
                <div className="flex justify-between w-full font-mono text-[6px] text-muted-foreground/45 px-1">
                  <span>SYSTEM_UPTIME: 100%</span>
                  <span>Telemetry synced</span>
                </div>
              </motion.div>
            )}

            {activeTab === "nodes" && (
              <motion.div
                key="nodes"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.25 }}
                className="space-y-2"
              >
                {featuredRepos.map((repo) => (
                  <a
                    key={repo.name}
                    href={repo.url}
                    target="_blank"
                    rel="noreferrer"
                    className="block bg-black/35 border border-white/5 hover:border-cyan-500/30 hover:bg-black/60 rounded-xl p-2.5 transition-all duration-300 relative group/node overflow-hidden"
                  >
                    <div className="absolute right-3 top-3 text-muted-foreground/40 group-hover/node:text-cyan-400 group-hover/node:translate-x-0.5 group-hover/node:-translate-y-0.5 transition-all">
                      <LinkIcon size={10} />
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Code2 size={11} className="text-cyan-400" />
                      <span className="font-display font-bold text-[11px] text-foreground group-hover/node:text-cyan-300">
                        {repo.name}
                      </span>
                    </div>
                    <p className="text-[9px] text-muted-foreground leading-snug mt-1 font-sans">
                      {repo.desc}
                    </p>
                    <span className="inline-block font-mono text-[7px] text-accent mt-1.5 uppercase font-bold tracking-wider">
                      {repo.lang}
                    </span>
                  </a>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer actions */}
        <div className="flex items-center justify-between pt-4 border-t border-white/5 mt-auto relative z-20">
          <div className="flex items-center gap-1.5 font-mono text-[8px] text-muted-foreground">
            <Shield size={10} className="text-cyan-400/60 animate-pulse" />
            <span>SECURE CONNECT // OK</span>
          </div>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="group/btn h-9 px-3.5 inline-flex items-center gap-1.5 rounded-xl bg-cyan-950/40 border border-cyan-500/20 text-cyan-400 hover:text-cyan-300 hover:border-cyan-400 hover:bg-cyan-950/60 shadow-[0_0_15px_rgba(6,182,212,0.1)] transition-all duration-300"
          >
            <Github size={12} className="group-hover/btn:rotate-12 transition-transform" />
            <span className="font-mono text-[9px] font-bold uppercase tracking-wider">
              Profile Link
            </span>
            <ArrowUpRight size={10} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
          </a>
        </div>

      </div>
    </div>
  );
}

export default CyberGitHubCard;
