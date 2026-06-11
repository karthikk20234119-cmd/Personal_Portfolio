import { ArrowUpRight, Github } from "lucide-react";
import { motion } from "motion/react";
import type { Project } from "@/lib/projects";

type ProjectCardProps = {
  project: Project;
  featured?: boolean;
  onOpenDetails?: () => void;
};

export function ProjectCard({ project, featured = false, onOpenDetails }: ProjectCardProps) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      onClick={onOpenDetails}
      className={`group relative overflow-hidden rounded-3xl glass-card border border-white/5 hover:border-accent/40 hover:shadow-[0_0_30px_rgba(6,182,212,0.18)] dark:hover:shadow-[0_0_35px_rgba(139,92,246,0.18)] transition-all duration-300 h-full flex flex-col justify-between shine-sweep ${
        onOpenDetails ? "cursor-pointer" : ""
      }`}
    >
      {/* Telemetry Corner Crosshairs */}
      <div className="absolute top-3 left-3 size-1.5 border-t border-l border-cyan-500/30 pointer-events-none group-hover:border-cyan-400 transition-colors" />
      <div className="absolute top-3 right-3 size-1.5 border-t border-r border-cyan-500/30 pointer-events-none group-hover:border-cyan-400 transition-colors" />
      <div className="absolute bottom-3 left-3 size-1.5 border-b border-l border-cyan-500/30 pointer-events-none group-hover:border-cyan-400 transition-colors" />
      <div className="absolute bottom-3 right-3 size-1.5 border-b border-r border-cyan-500/30 pointer-events-none group-hover:border-cyan-400 transition-colors" />

      {/* Simulated cockpit telemetry bar */}
      <div className="px-6 pt-5 pb-2 flex justify-between items-center text-[8px] font-mono text-muted-foreground/60 border-b border-white/5 select-none z-10 relative">
        <span className="flex items-center gap-1">
          <span className="size-1 bg-green-400 rounded-full animate-ping" />
          SYS.RUNNING
        </span>
        <span className="tracking-widest">LOG_ID // {project.slug.toUpperCase()}</span>
      </div>

      <div>
        <div
          className={`relative w-full ${featured ? "aspect-[16/9]" : "aspect-[16/10]"} overflow-hidden bg-zinc-950`}
        >
          <img
            src={project.image}
            alt={`${project.name} — ${project.tagline}`}
            loading="lazy"
            width={1200}
            height={featured ? 675 : 750}
            className="h-full w-full object-cover opacity-85 transition-transform duration-[1000ms] ease-out group-hover:scale-108 group-hover:opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
          <span className="absolute top-4 left-4 px-2 py-1 text-[8px] font-mono font-bold bg-black/80 text-accent border border-cyan-500/20 rounded uppercase tracking-widest z-10 shadow-[0_0_8px_rgba(6,182,212,0.1)]">
            {project.category}
          </span>
        </div>
        <div className="p-6 md:p-8 flex flex-col gap-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-xl md:text-2xl font-black font-display mb-1 text-foreground group-hover:text-accent transition-colors">{project.name}</h3>
              <p className="text-xs font-mono text-muted-foreground/80">{project.tagline}</p>
            </div>
            {onOpenDetails ? (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenDetails();
                }}
                className="shrink-0 size-10 rounded-full border border-white/10 grid place-items-center hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.1)]"
                aria-label="View project details"
              >
                <ArrowUpRight size={16} />
              </button>
            ) : (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.name} on GitHub`}
                className="shrink-0 size-10 rounded-full border border-white/10 grid place-items-center hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all shadow-[0_0_15px_rgba(6,182,212,0.1)]"
              >
                <ArrowUpRight size={16} />
              </a>
            )}
          </div>
          <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">{project.description}</p>
          <div className="flex flex-wrap gap-2 pt-2">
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
        {onOpenDetails && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpenDetails();
            }}
            className="text-[10px] font-mono uppercase tracking-widest text-accent hover:text-accent-secondary transition-colors cursor-pointer"
          >
            Telemetry Log →
          </button>
        )}
      </div>
    </motion.article>
  );
}
