import { motion } from "motion/react";

const SKILLS = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Python",
  "FastAPI",
  "PyTorch",
  "LangChain",
  "OpenAI",
  "PostgreSQL",
  "Supabase",
  "Docker",
  "AWS",
  "Git",
];

export function InfiniteMarquee() {
  const items = [...SKILLS, ...SKILLS, ...SKILLS];

  return (
    <div className="w-full overflow-hidden py-8 relative bg-background/5 border-y border-border/40 select-none no-print">
      {/* Fade masks */}
      <div className="absolute inset-y-0 left-0 w-20 md:w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-20 md:w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

      {/* Marquee track */}
      <div className="flex gap-4 w-max animate-marquee hover:[animation-play-state:paused]">
        {items.map((skill, index) => (
          <div
            key={`${skill}-${index}`}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border bg-card/40 glass-card text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground hover:text-accent hover:border-accent/40 hover:-translate-y-0.5 transition-all duration-300"
          >
            <span className="size-1.5 rounded-full bg-accent" />
            {skill}
          </div>
        ))}
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
        .animate-marquee {
          animation: marquee 35s linear infinite;
        }
      `}</style>
    </div>
  );
}
