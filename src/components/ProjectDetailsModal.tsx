import { motion, AnimatePresence } from "motion/react";
import { X, Github, ArrowUpRight, Award, ShieldAlert, Cpu } from "lucide-react";
import type { Project } from "@/lib/projects";

type ProjectDetailsModalProps = {
  project: Project | null;
  onClose: () => void;
};

export function ProjectDetailsModal({ project, onClose }: ProjectDetailsModalProps) {
  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4 overflow-y-auto"
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-2xl rounded-3xl border border-border bg-card p-6 md:p-8 shadow-2xl glass-card overflow-hidden my-8"
        >
          {/* Top cover image */}
          <div className="relative -mx-6 -mt-6 md:-mx-8 md:-mt-8 aspect-[16/8] overflow-hidden bg-secondary border-b border-border">
            <img src={project.image} alt={project.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full bg-background/80 hover:bg-background border border-border text-foreground transition-colors cursor-pointer z-10"
              aria-label="Close modal"
            >
              <X size={18} />
            </button>
            <span className="absolute bottom-4 left-6 px-2.5 py-1 text-[10px] font-mono font-bold bg-background/80 border border-border rounded uppercase tracking-widest text-accent">
              {project.category}
            </span>
          </div>

          <div className="mt-6">
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">{project.name}</h2>
            <p className="text-base text-muted-foreground mt-1">{project.tagline}</p>
          </div>

          {/* Modal Grid Content */}
          <div className="mt-6 space-y-6 max-h-[45vh] overflow-y-auto pr-2">
            {/* Problem Statement */}
            <div className="rounded-2xl border border-destructive/20 bg-destructive/5 p-4 flex gap-3">
              <ShieldAlert className="text-destructive shrink-0 mt-0.5" size={18} />
              <div>
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-destructive">
                  The Problem
                </h4>
                <p className="text-sm mt-1 text-muted-foreground leading-relaxed">
                  {project.problem}
                </p>
              </div>
            </div>

            {/* Technical Architecture */}
            <div className="rounded-2xl border border-accent/20 bg-accent/5 p-4 flex gap-3">
              <Cpu className="text-accent shrink-0 mt-0.5" size={18} />
              <div>
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-accent">
                  Technical Architecture
                </h4>
                <p className="text-sm mt-1 text-muted-foreground leading-relaxed">
                  {project.architecture}
                </p>
              </div>
            </div>

            {/* Key Metrics / Outcomes */}
            <div>
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground mb-3">
                Key Outcomes & Metrics
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {project.metrics.map((metric, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2.5 p-3 rounded-xl bg-secondary/30 border border-border/40"
                  >
                    <Award className="text-accent-secondary shrink-0" size={16} />
                    <span className="text-xs font-medium text-foreground">{metric}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Features */}
            <div>
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground mb-2">
                Core Features
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pl-4 list-disc text-sm text-muted-foreground leading-relaxed">
                {project.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div>
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground mb-2.5">
                Technologies
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((s) => (
                  <span
                    key={s}
                    className="px-2.5 py-1 text-[10px] font-mono font-bold bg-secondary/80 border border-border rounded uppercase"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Modal Footer Links */}
          <div className="mt-8 pt-4 border-t border-border flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
              >
                <Github size={14} /> Repository
              </a>
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
                >
                  Live Demo <ArrowUpRight size={14} />
                </a>
              )}
            </div>
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-lg bg-foreground text-background font-bold text-xs hover:opacity-95 transition-opacity cursor-pointer"
            >
              Close Details
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
