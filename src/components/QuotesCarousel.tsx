import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const QUOTES = [
  {
    text: "Applied machine learning sits at the intersection of mathematical theory and pragmatic engineering. Karthik designs clean systems that successfully connect the two.",
    author: "AI Research Reviewer",
    role: "SIH 2024 Evaluation Panel",
  },
  {
    text: "Building the interface is just as critical as compiling the model weights. The leverage of intelligence multiplies when user friction reaches zero.",
    author: "Software Engineering Philosophy",
    role: "Applied Cognitive Leverage",
  },
  {
    text: "Karthik's speed in shipping functional agent loops and full-stack Postgres portals during our 48-hour GenAI Hackathon was outstanding. A developer with real execution focus.",
    author: "Hackathon Lead Organizer",
    role: "GenAI Hackathon Sponsor",
  },
];

export function QuotesCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % QUOTES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setIndex((i) => (i + 1) % QUOTES.length);
  const prev = () => setIndex((i) => (i - 1 + QUOTES.length) % QUOTES.length);

  return (
    <div className="relative w-full max-w-3xl mx-auto px-6 py-12 rounded-3xl border border-border bg-card/25 glass-card overflow-hidden text-center shadow-sm select-none no-print">
      <div className="absolute -left-6 -top-6 text-[150px] font-serif font-bold text-accent/5 leading-none select-none pointer-events-none">
        “
      </div>

      <Quote size={28} className="text-accent/30 mx-auto mb-6" />

      <div className="min-h-[140px] flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="space-y-4"
          >
            <p className="text-base sm:text-lg md:text-xl font-medium tracking-tight text-foreground/90 italic leading-relaxed max-w-xl mx-auto">
              "{QUOTES[index].text}"
            </p>
            <div>
              <h4 className="text-xs font-bold font-mono uppercase tracking-wider text-accent">
                {QUOTES[index].author}
              </h4>
              <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest mt-0.5 block">
                {QUOTES[index].role}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-8 flex justify-center items-center gap-4">
        <button
          onClick={prev}
          className="size-8 rounded-full border border-border hover:border-accent hover:text-accent flex items-center justify-center cursor-pointer transition-colors"
          aria-label="Previous quote"
        >
          <ChevronLeft size={16} />
        </button>
        <div className="flex gap-1.5">
          {QUOTES.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`size-1.5 rounded-full transition-all duration-300 ${
                i === index
                  ? "w-4 bg-accent"
                  : "bg-muted-foreground/30 hover:bg-muted-foreground/60 cursor-pointer"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
        <button
          onClick={next}
          className="size-8 rounded-full border border-border hover:border-accent hover:text-accent flex items-center justify-center cursor-pointer transition-colors"
          aria-label="Next quote"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
