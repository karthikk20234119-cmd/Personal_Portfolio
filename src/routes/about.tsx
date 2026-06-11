import { createFileRoute } from "@tanstack/react-router";
import { FadeUp, SectionLabel } from "@/components/Section";
import { SKILL_CATEGORIES } from "@/lib/projects";
import { GraduationCap, Calendar, Award, Code, Sparkles, Briefcase } from "lucide-react";
import { motion } from "motion/react";
import { NeuralGlobe } from "@/components/NeuralGlobe";
import { Tilt } from "@/components/ui/Tilt";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Karthik K" },
      {
        name: "description",
        content:
          "Karthik K is a Computer Science Engineer focused on AI, automation, and full-stack product engineering. Vision, story, and stack.",
      },
      { property: "og:title", content: "About — Karthik K" },
      {
        property: "og:description",
        content: "AI & Full Stack engineer building intelligent, production-grade systems.",
      },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const TIMELINE = [
  {
    year: "2025 - 2026",
    title: "Global Achievements & Hackathons",
    subtitle: "QS ImpACT 2026 & HackSpora 2025",
    description:
      "Engineered and deployed several high-impact platforms. Selected as a Top 10 Finalist Team in the QS ImpACT Skills Challenge 2026, a global competition advancing United Nations Sustainable Development Goals (SDGs). Participated in HackSpora 2K25, a national-level 24-hour AI and Data Science hackathon.",
    icon: Award,
  },
  {
    year: "2023",
    title: "Cloud Credentials & Open Source",
    subtitle: "AWS Validation & Core Backends",
    description:
      "Earned AWS Certified Cloud Practitioner certification. Completed Google Cloud Skill Boost path in Generative AI. Began building production-grade web systems, managing PostgreSQL databases, and contributing to developer repositories.",
    icon: Sparkles,
  },
  {
    year: "2023 - 2026",
    title: "Diploma in Computer Science Engineering",
    subtitle: "Tamil Nadu Government Polytechnic College",
    description:
      "Studying Computer Science Engineering with a focus on web systems, database design, operating systems, and practical machine learning pipelines.",
    icon: GraduationCap,
  },
];

const SKILL_DETAILS: Record<string, { level: number; info: string }> = {
  "AI / ML": { level: 92, info: "PyTorch, LangGraph, RAG, CNNs, embeddings" },
  Frontend: { level: 90, info: "React, Next.js, TS, Tailwind, Framer Motion" },
  Backend: { level: 88, info: "FastAPI, Node.js, Express, Python, REST APIs" },
  Databases: { level: 85, info: "PostgreSQL, MongoDB, Supabase, Redis, Pinecone" },
  DevOps: { level: 78, info: "Docker, CI/CD pipelines, Nginx, Linux terminal" },
  Cloud: { level: 82, info: "AWS services, Google Cloud, Vercel, Cloudflare" },
  Tools: { level: 95, info: "Git workflows, Postman, Figma design, VS Code" },
};

function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-20">
      <FadeUp>
        <SectionLabel>About Me</SectionLabel>
        <h1 className="mt-3 text-4xl md:text-6xl font-extrabold tracking-tighter leading-tight">
          Engineer at the seam of <span className="text-accent">intelligence</span> and{" "}
          <span className="text-accent-secondary">interface</span>.
        </h1>
      </FadeUp>

      <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Story */}
        <FadeUp
          delay={0.1}
          className="lg:col-span-7 space-y-6 text-base md:text-lg text-muted-foreground leading-relaxed"
        >
          <p>
            I'm <span className="text-foreground font-semibold">Karthik K</span>, a Computer Science
            Engineering student based in Tamil Nadu, India. My career is focused on designing and
            building production-grade AI applications and full-stack software products that solve
            actual, friction-rich problems.
          </p>
          <p>
            My sweet spot sits at the intersection of{" "}
            <span className="text-foreground font-medium">applied machine learning</span> (CNN
            boundaries, semantic grading models, LangGraph agents) and{" "}
            <span className="text-foreground font-medium">modern web architecture</span>. I am a
            firm believer that AI shouldn't exist in isolated notebooks — it must be encapsulated
            into fast, accessible, and responsive user interfaces.
          </p>
          <p>
            From automating agricultural crop diagnostics (SIH 2024 Finalist) to orchestrating
            university placement matching systems for 1,200+ students, I build systems that move the
            metric. I care about latency, edge deployment constraints, schema migrations, clean
            typography, and write-ups that make code maintainable.
          </p>
          <div className="pt-4 border-t border-border flex items-center gap-2 text-foreground font-semibold text-sm font-mono tracking-wider uppercase">
            <Code className="text-accent" size={16} /> MISSION: Build products that compound human
            leverage.
          </div>
        </FadeUp>

        {/* Dynamic Skills Summary */}
        <FadeUp delay={0.15} className="lg:col-span-5">
          <Tilt className="h-full">
            <div className="glass-card rounded-3xl p-6 md:p-8 space-y-6 relative overflow-hidden hover:border-accent/40 transition-colors h-full">
              <div className="absolute -right-12 -top-12 w-40 h-40 bg-accent-secondary/15 blur-3xl rounded-full" />
              <h3 className="text-base font-bold font-display tracking-tight">Core Competencies</h3>
              <div className="space-y-4">
                {SKILL_CATEGORIES.map((cat) => {
                  const details = SKILL_DETAILS[cat.title] || { level: 80, info: "" };
                  return (
                    <div key={cat.title} className="space-y-1.5">
                      <div className="flex justify-between items-end text-xs font-mono">
                        <span className="font-bold text-foreground">{cat.title}</span>
                        <span className="text-muted-foreground">{details.level}%</span>
                      </div>
                      <div className="h-2.5 bg-black/60 border border-white/10 rounded-md p-0.5 overflow-hidden relative shadow-[inset_0_1px_4px_rgba(0,0,0,0.8)]">
                        {/* Segmented Grid marks overlay */}
                        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:6px_100%] pointer-events-none" />
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${details.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.2, ease: "easeOut" }}
                          className="h-full rounded-sm relative bg-gradient-to-r from-accent via-primary to-accent-secondary shadow-[0_0_12px_rgba(139,92,246,0.5)]"
                        >
                          {/* Pulsing energy tip */}
                          <div className="absolute right-0 top-0 bottom-0 w-1 bg-white animate-pulse" />
                        </motion.div>
                      </div>
                      <p className="text-[10px] text-muted-foreground font-mono leading-tight">
                        {details.info}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </Tilt>
        </FadeUp>
      </div>

      {/* Career Timeline */}
      <section className="mt-28">
        <FadeUp>
          <SectionLabel>Timeline</SectionLabel>
          <h2 className="mt-3 text-3xl font-bold font-display tracking-tight">
            Milestones & Journey
          </h2>
        </FadeUp>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-12">
          {/* Timeline points */}
          <div className="lg:col-span-7 relative pl-8 ml-4 space-y-10">
            {/* Animated neon path */}
            <div className="absolute left-0 top-2 bottom-2 w-[2px] bg-gradient-to-b from-accent via-accent-secondary to-transparent" />

            {TIMELINE.map((item, i) => {
              const IconComponent = item.icon;
              return (
                <FadeUp key={item.title} delay={i * 0.05} className="relative">
                  {/* Timeline dot */}
                  <div className="absolute -left-[45px] top-1.5 size-7 rounded-full bg-background border border-accent/40 flex items-center justify-center text-accent shadow-[0_0_15px_oklch(0.65_0.25_295/0.25)] z-10">
                    <IconComponent size={12} className="animate-pulse" />
                  </div>
                  <Tilt>
                    <div className="glass-card rounded-2xl p-6 hover:border-accent/40 hover:shadow-[0_0_25px_oklch(0.65_0.25_295/0.12)] transition-all duration-300">
                      <span className="font-mono text-xs font-bold text-accent-secondary tracking-wider">
                        {item.year}
                      </span>
                      <h3 className="mt-1 text-lg font-bold font-display">{item.title}</h3>
                      <h4 className="text-sm font-medium text-foreground/80 mt-0.5">
                        {item.subtitle}
                      </h4>
                      <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </Tilt>
                </FadeUp>
              );
            })}
          </div>

          {/* Draggable Globe element */}
          <div className="lg:col-span-5 flex justify-center items-start lg:sticky lg:top-24 h-fit">
            <FadeUp delay={0.25} className="w-full">
              <Tilt>
                <div className="w-full max-w-sm rounded-3xl glass-card p-6 border border-border bg-card/10 text-center relative overflow-hidden hover:border-accent/35 transition-colors">
                  <div className="absolute -left-12 -bottom-12 w-40 h-40 bg-accent/15 blur-3xl rounded-full" />
                  <SectionLabel className="mb-4">Orchestrated Nodes</SectionLabel>
                  <h3 className="text-base font-bold font-display tracking-tight mb-2">
                    Autonomous Automation Sphere
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed max-w-[280px] mx-auto mb-4 font-sans">
                    Interactive topological projection map representing agent workflows, server
                    states, and database synapses.
                  </p>
                  <NeuralGlobe />
                </div>
              </Tilt>
            </FadeUp>
          </div>
        </div>
      </section>
    </div>
  );
}
