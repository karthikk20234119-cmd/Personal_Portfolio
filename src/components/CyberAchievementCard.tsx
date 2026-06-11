import { useState } from "react";
import { Award, Zap, Clock, ShieldAlert, Cpu } from "lucide-react";
import { motion } from "motion/react";
import { ParticlesBackground } from "./ParticlesBackground";
import { type Achievement } from "@/lib/projects";

interface CyberAchievementCardProps {
  achievement: Achievement;
  index: number;
}

export function CyberAchievementCard({ achievement, index }: CyberAchievementCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  // Alternate neon colors: odd index = pink/purple, even index = cyan/blue
  const isEven = index % 2 === 0;
  const accentColor = isEven ? "from-cyan-500/20 to-blue-500/20" : "from-pink-500/20 to-purple-500/20";
  const hoverBorder = isEven ? "group-hover/ach:from-cyan-400 group-hover/ach:to-blue-500" : "group-hover/ach:from-pink-400 group-hover/ach:to-purple-500";
  const glowShadow = isEven ? "shadow-[0_0_20px_rgba(6,182,212,0.15)]" : "shadow-[0_0_20px_rgba(236,72,153,0.15)]";
  const neonText = isEven ? "text-cyan-400" : "text-pink-400";
  const particleRgb = isEven ? "6, 182, 212" : "236, 72, 153";
  const ringGradId = `circleGrad-${index}`;

  return (
    <div
      className="relative h-full w-full p-[1px] rounded-3xl overflow-hidden group/ach transition-transform duration-500 hover:-translate-y-1"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Animated Glowing border base */}
      <div className={`absolute inset-0 bg-gradient-to-br ${accentColor} z-0 ${hoverBorder} transition-all duration-[600ms]`} />
      
      {/* Rotating laser border effect on hover */}
      {isHovered && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className={`absolute inset-[-120%] bg-[conic-gradient(from_0deg,transparent_40%,${isEven ? "#06b6d4" : "#ec4899"}_50%,transparent_60%)] animate-[spin_4s_linear_infinite] z-0`}
        />
      )}

      {/* Main card background container */}
      <div className={`relative h-full w-full rounded-[23px] bg-[#030712]/92 backdrop-blur-xl p-6 md:p-7 flex flex-col justify-between overflow-hidden z-10 select-none ${isHovered ? glowShadow : ""}`}>
        
        {/* Particles */}
        <ParticlesBackground rgb={particleRgb} count={isHovered ? 25 : 12} speed={isHovered ? 0.6 : 0.3} />

        {/* Diagonal scan HUD lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none" />

        {/* HUD Crosshairs */}
        <div className="absolute top-4 left-4 size-2 border-t border-l border-white/10 pointer-events-none group-hover/ach:border-cyan-500/30" />
        <div className="absolute top-4 right-4 size-2 border-t border-r border-white/10 pointer-events-none group-hover/ach:border-cyan-500/30" />
        <div className="absolute bottom-4 left-4 size-2 border-b border-l border-white/10 pointer-events-none group-hover/ach:border-cyan-500/30" />
        <div className="absolute bottom-4 right-4 size-2 border-b border-r border-white/10 pointer-events-none group-hover/ach:border-cyan-500/30" />

        {/* Header Telemetry */}
        <div>
          <div className="flex justify-between items-start mb-4">
            <span className="font-mono text-[8px] text-muted-foreground/60 tracking-wider">
              ACH_SEC // {achievement.year}
            </span>
            <div className="flex items-center gap-1.5">
              <span className={`font-mono text-[7px] font-bold px-2 py-0.5 rounded border ${isEven ? "bg-cyan-500/5 border-cyan-500/20 text-cyan-400" : "bg-pink-500/5 border-pink-500/20 text-pink-400"}`}>
                {achievement.status || "VERIFIED"}
              </span>
            </div>
          </div>

          {/* Icon + Title */}
          <div className="flex gap-4 items-start">
            <div className={`size-11 rounded-xl bg-black/40 border border-white/10 grid place-items-center ${neonText} group-hover/ach:scale-105 transition-transform shrink-0`}>
              <Award size={18} className="animate-pulse" />
            </div>
            <div>
              <h3 className="text-base md:text-lg font-black font-display text-foreground group-hover/ach:text-transparent group-hover/ach:bg-clip-text group-hover/ach:bg-gradient-to-r group-hover/ach:from-foreground group-hover/ach:to-cyan-400 transition-all leading-tight">
                {achievement.title}
              </h3>
              {achievement.subtitle && (
                <p className="font-mono text-[10px] text-muted-foreground mt-0.5 uppercase tracking-wider font-semibold">
                  {achievement.subtitle}
                </p>
              )}
            </div>
          </div>

          <p className="mt-4 text-xs text-muted-foreground leading-relaxed">
            {achievement.description}
          </p>
        </div>

        {/* Tech Grid Metrics Dashboard */}
        <div className="my-6 grid grid-cols-2 gap-3 border-t border-white/5 pt-4">
          
          {/* Circular progress completion ring */}
          <div className="flex items-center gap-3 bg-black/30 border border-white/5 rounded-2xl p-3">
            <div className="relative size-9">
              <svg className="size-full -rotate-90" viewBox="0 0 36 36">
                {/* Background path */}
                <circle cx="18" cy="18" r="15" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="3" />
                {/* Animated progress circle */}
                <motion.circle
                  cx="18"
                  cy="18"
                  r="15"
                  fill="none"
                  stroke={`url(#${ringGradId})`}
                  strokeWidth="3.2"
                  strokeDasharray="94.2"
                  initial={{ strokeDashoffset: 94.2 }}
                  whileInView={{ strokeDashoffset: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                />
                <defs>
                  <linearGradient id={ringGradId} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor={isEven ? "#22d3ee" : "#f472b6"} />
                    <stop offset="100%" stopColor={isEven ? "#06b6d4" : "#ec4899"} />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 grid place-items-center font-mono text-[7px] font-bold text-foreground">
                100%
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-mono text-[7px] text-muted-foreground/60 uppercase">System Status</span>
              <span className={`font-mono text-[8px] font-bold ${neonText}`}>NOMINAL</span>
            </div>
          </div>

          {/* Micro Telemetry Details */}
          <div className="bg-black/30 border border-white/5 rounded-2xl p-3 flex flex-col justify-center leading-relaxed">
            <div className="flex items-center gap-1 text-muted-foreground text-[8px] font-mono uppercase">
              <Clock size={8} /> DURATION
            </div>
            <span className="font-mono text-[10px] text-foreground font-bold">{achievement.duration || "N/A"}</span>
            <div className="mt-1 flex items-center gap-1 text-muted-foreground text-[8px] font-mono uppercase">
              <Cpu size={8} /> DOMAIN
            </div>
            <span className="font-mono text-[8px] text-muted-foreground/80 font-bold truncate max-w-[100px]">
              {achievement.role || "GENERAL"}
            </span>
          </div>

        </div>

        {/* Telemetry Log line */}
        <div className="flex items-center justify-between text-[7px] font-mono text-muted-foreground/50 border-t border-white/5 pt-3">
          <span>MD_CORE // INJECT_OK</span>
          <span className="flex items-center gap-1">
            <Zap size={8} className={isHovered ? "animate-bounce text-yellow-400" : ""} />
            RUN_CALIBRATION
          </span>
        </div>

      </div>
    </div>
  );
}

export default CyberAchievementCard;
