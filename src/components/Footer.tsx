import { Github, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "@/lib/projects";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-border mt-24">
      <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col items-center md:items-start gap-1">
          <span className="font-mono font-bold tracking-tighter">
            KARTHIK<span className="text-accent">.K</span>
          </span>
          <span className="text-[10px] text-muted-foreground font-mono uppercase tracking-[0.2em]">
            © {new Date().getFullYear()} — {PROFILE.location}
          </span>
        </div>
        <div className="flex gap-5 text-muted-foreground">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="hover:text-accent transition-colors"
          >
            <Github size={18} />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="hover:text-accent transition-colors"
          >
            <Linkedin size={18} />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="hover:text-accent transition-colors"
          >
            <Mail size={18} />
          </a>
        </div>
        <span className="text-[10px] text-muted-foreground font-mono uppercase tracking-[0.2em]">
          Built with precision
        </span>
      </div>
    </footer>
  );
}
