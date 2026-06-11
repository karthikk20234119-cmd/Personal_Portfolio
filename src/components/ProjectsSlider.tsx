import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { PROJECTS, Project } from "@/lib/projects";
import { ProjectDetailsModal } from "@/components/ProjectDetailsModal";
import { Github, ArrowUpRight, Sparkles } from "lucide-react";
import { Tilt } from "@/components/ui/Tilt";
import { SectionLabel } from "@/components/Section";

export function ProjectsSlider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
  });

  // Slide translation: 6 slides, translate from 0 to -83.333%
  // Formula: -(100 * (length - 1)) / length = -83.333%
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-83.333%"]);

  return (
    <div ref={containerRef} className="relative h-[400vh] no-print">
      {/* Sticky Screen Wrapper */}
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center bg-black/10">
        <div className="max-w-7xl mx-auto w-full px-6 mb-8 mt-12 flex justify-between items-end">
          <div>
            <SectionLabel>Case Studies</SectionLabel>
            <h2 className="mt-2 text-3xl md:text-5xl font-black font-display tracking-tighter">
              Autonomous Systems &{" "}
              <span className="text-accent drop-shadow-[0_0_8px_oklch(0.65_0.25_295/0.4)]">
                Architectures
              </span>
            </h2>
          </div>
          <span className="font-mono text-xs text-muted-foreground hidden md:block">
            Scroll down to navigate horizontally →
          </span>
        </div>

        {/* Horizontal Moving Slider container */}
        <div className="relative w-full flex items-center">
          <motion.div style={{ x }} className="flex gap-8 px-6 md:px-12 w-[600%] flex-nowrap">
            {PROJECTS.map((project, idx) => {
              const numStr = String(idx + 1).padStart(2, "0");
              return (
                <div key={project.slug} className="w-[100vw] sm:w-[500px] md:w-[600px] shrink-0">
                  <Tilt className="h-full">
                    <div className="relative rounded-3xl glass-card border border-white/10 p-6 md:p-8 flex flex-col md:flex-row gap-6 hover:border-accent/40 transition-colors duration-500 overflow-hidden group min-h-[380px] md:min-h-[420px] bg-black/20 backdrop-blur-md">
                      {/* Huge numeric slide index */}
                      <span className="absolute -right-4 -bottom-10 text-[160px] font-black text-white/[0.02] dark:text-white/[0.02] group-hover:text-accent/[0.04] transition-colors leading-none font-display pointer-events-none select-none">
                        {numStr}
                      </span>

                      {/* Image block */}
                      <div className="w-full md:w-2/5 aspect-[16/10] md:aspect-auto md:h-full rounded-2xl overflow-hidden bg-secondary border border-white/5 shrink-0 relative">
                        <img
                          src={project.image}
                          alt={project.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1200ms] ease-out"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                        <span className="absolute bottom-3 left-3 text-[9px] font-mono font-bold bg-black/80 px-2 py-1 rounded text-accent uppercase tracking-widest border border-white/10">
                          {project.category}
                        </span>
                      </div>

                      {/* Info block */}
                      <div className="flex-1 flex flex-col justify-between relative z-10">
                        <div className="space-y-3">
                          <div className="flex justify-between items-start">
                            <h3 className="text-xl md:text-2xl font-bold tracking-tight text-foreground">
                              {project.name}
                            </h3>
                            <div className="flex gap-2">
                              <a
                                href={project.github}
                                target="_blank"
                                rel="noreferrer"
                                className="size-8 rounded-full border border-white/10 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all"
                                title="Repository"
                              >
                                <Github size={14} />
                              </a>
                              {project.live && (
                                <a
                                  href={project.live}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="size-8 rounded-full border border-white/10 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all"
                                  title="Live Demo"
                                >
                                  <ArrowUpRight size={14} />
                                </a>
                              )}
                            </div>
                          </div>

                          <p className="text-xs font-mono text-accent-secondary uppercase font-bold tracking-wider">
                            {project.tagline}
                          </p>

                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {project.description}
                          </p>

                          {/* Metric preview */}
                          {project.metrics && project.metrics[0] && (
                            <div className="flex items-center gap-2 text-xs text-green-400 font-mono py-1">
                              <Sparkles size={11} className="animate-pulse" />
                              <span>{project.metrics[0]}</span>
                            </div>
                          )}
                        </div>

                        <div className="mt-6 flex justify-between items-center border-t border-white/5 pt-4">
                          {/* Small stack tags */}
                          <div className="flex flex-wrap gap-1">
                            {project.stack.slice(0, 3).map((s) => (
                              <span
                                key={s}
                                className="px-2 py-0.5 text-[9px] font-mono bg-white/5 border border-white/5 rounded text-muted-foreground"
                              >
                                {s}
                              </span>
                            ))}
                          </div>

                          <button
                            onClick={() => setSelectedProject(project)}
                            className="text-xs font-mono font-bold tracking-wider text-accent group-hover:text-accent-secondary hover:underline cursor-pointer flex items-center gap-1 uppercase"
                          >
                            Explore →
                          </button>
                        </div>
                      </div>
                    </div>
                  </Tilt>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* Bottom slide tracker indicator dots */}
        <div className="flex justify-center gap-2 mt-12 mb-8">
          {PROJECTS.map((_, idx) => {
            // Map scroll fraction to individual dot opacity
            const start = idx / PROJECTS.length;
            const end = (idx + 1) / PROJECTS.length;
            // eslint-disable-next-line react-hooks/rules-of-hooks
            const opacity = useTransform(
              scrollYProgress,
              [Math.max(0, start - 0.05), start, end, Math.min(1, end + 0.05)],
              [0.35, 1, 1, 0.35],
            );
            // eslint-disable-next-line react-hooks/rules-of-hooks
            const width = useTransform(
              scrollYProgress,
              [Math.max(0, start - 0.05), start, end, Math.min(1, end + 0.05)],
              [8, 24, 24, 8],
            );

            return (
              <motion.div
                key={idx}
                style={{ opacity, width }}
                className="h-1.5 rounded-full bg-accent"
              />
            );
          })}
        </div>
      </div>

      {/* Selected project details overlay sheet */}
      <ProjectDetailsModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
