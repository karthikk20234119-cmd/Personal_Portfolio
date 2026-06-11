import { createFileRoute } from "@tanstack/react-router";
import { FadeUp, SectionLabel } from "@/components/Section";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectDetailsModal } from "@/components/ProjectDetailsModal";
import { PROJECTS, PROFILE, Project } from "@/lib/projects";
import { useState } from "react";
import { Tilt } from "@/components/ui/Tilt";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Karthik K" },
      {
        name: "description",
        content:
          "Selected works by Karthik K — AgroGuard AI, SalesNova AI, MarkOne AI, PlacementOS, LabLink, and a face recognition attendance system.",
      },
      { property: "og:title", content: "Projects — Karthik K" },
      { property: "og:description", content: "AI, automation, and full-stack case studies." },
      { property: "og:url", content: "/projects" },
    ],
    links: [{ rel: "canonical", href: "/projects" }],
  }),
  component: ProjectsPage,
});

const CATEGORIES = ["All", "AI / ML", "Full Stack", "GenAI / SaaS", "EdTech / NLP"] as const;

type FilterCategory = (typeof CATEGORIES)[number];

function ProjectsPage() {
  const [filter, setFilter] = useState<FilterCategory | "All">("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = PROJECTS.filter((p) => {
    if (filter === "All") return true;
    if (filter === "AI / ML") {
      return p.category.includes("AI") || p.category.includes("Vision");
    }
    return p.category === filter;
  });

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <FadeUp>
        <div className="flex items-end justify-between gap-6 flex-wrap mb-12">
          <div>
            <SectionLabel>Selected Works</SectionLabel>
            <h1 className="mt-3 text-4xl md:text-6xl font-extrabold tracking-tighter">
              Things I've <span className="text-accent">built</span>.
            </h1>
          </div>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="text-xs font-mono uppercase tracking-widest text-accent hover:underline"
          >
            All on GitHub →
          </a>
        </div>
      </FadeUp>

      {/* Categories filter */}
      <FadeUp delay={0.05} className="mb-10">
        <div className="flex flex-wrap gap-2 pb-4 border-b border-border">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-lg text-[10px] font-mono uppercase tracking-wider transition-all cursor-pointer ${
                filter === cat
                  ? "bg-accent text-accent-foreground font-bold shadow-[0_0_12px_oklch(0.65_0.25_295/0.25)]"
                  : "bg-secondary/40 border border-border hover:bg-secondary/80 text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </FadeUp>

      {/* Grid of Projects */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredProjects.map((p, i) => (
          <FadeUp key={p.slug} delay={i * 0.05}>
            <Tilt className="h-full">
              <ProjectCard project={p} onOpenDetails={() => setSelectedProject(p)} />
            </Tilt>
          </FadeUp>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-16 text-muted-foreground font-mono text-sm">
          No projects found in this category.
        </div>
      )}

      {/* Case Study Detailed Modal */}
      <ProjectDetailsModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
