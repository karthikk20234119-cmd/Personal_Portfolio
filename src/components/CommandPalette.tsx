import { useEffect, useState } from "react";
import { Command } from "cmdk";
import { useNavigate } from "@tanstack/react-router";
import { useTheme } from "@/components/ThemeProvider";
import { toast } from "sonner";
import { PROJECTS, PROFILE } from "@/lib/projects";
import { Search, Sparkles, Navigation, Laptop, Mail, Printer, FileText, Award } from "lucide-react";

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const { toggleTheme } = useTheme();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  // Expose toggle capability globally for nav clicks
  useEffect(() => {
    (window as any).toggleCommandPalette = () => setOpen((o) => !o);
    return () => {
      delete (window as any).toggleCommandPalette;
    };
  }, []);

  const runCommand = (action: () => void) => {
    action();
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fade-in"
      onClick={() => setOpen(false)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-2xl border border-border bg-card p-3 shadow-2xl glass-card overflow-hidden"
      >
        <Command label="Global Command Palette" className="flex flex-col">
          <div className="flex items-center gap-2.5 border-b border-border px-3 pb-3 pt-1.5">
            <Search className="text-muted-foreground shrink-0" size={16} />
            <Command.Input
              autoFocus
              placeholder="Search actions, pages, or projects..."
              className="w-full bg-transparent text-sm text-foreground outline-none border-none placeholder:text-muted-foreground/40 h-8 font-sans"
            />
          </div>

          <Command.List className="max-h-[300px] overflow-y-auto p-2 space-y-1.5 font-mono text-xs text-muted-foreground">
            <Command.Empty className="py-8 text-center text-xs">
              No matching results found.
            </Command.Empty>

            <Command.Group
              heading="Navigation"
              className="px-2 py-2 text-[9px] font-bold tracking-widest uppercase text-accent border-b border-border/10 mb-1"
            >
              <Command.Item
                onSelect={() => runCommand(() => navigate({ to: "/" }))}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-secondary/60 hover:text-foreground cursor-pointer transition-colors"
              >
                <Navigation size={13} className="text-accent" />
                <span>Go to Home</span>
              </Command.Item>
              <Command.Item
                onSelect={() => runCommand(() => navigate({ to: "/about" }))}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-secondary/60 hover:text-foreground cursor-pointer transition-colors"
              >
                <FileText size={13} className="text-accent" />
                <span>Go to About Page</span>
              </Command.Item>
              <Command.Item
                onSelect={() => runCommand(() => navigate({ to: "/projects" }))}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-secondary/60 hover:text-foreground cursor-pointer transition-colors"
              >
                <Sparkles size={13} className="text-accent" />
                <span>Go to Projects</span>
              </Command.Item>
              <Command.Item
                onSelect={() => runCommand(() => navigate({ to: "/certifications" }))}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-secondary/60 hover:text-foreground cursor-pointer transition-colors"
              >
                <Award size={13} className="text-accent" />
                <span>Go to Certifications Showcase</span>
              </Command.Item>
              <Command.Item
                onSelect={() => runCommand(() => navigate({ to: "/experience" }))}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-secondary/60 hover:text-foreground cursor-pointer transition-colors"
              >
                <Laptop size={13} className="text-accent" />
                <span>Go to Experience & CV</span>
              </Command.Item>
              <Command.Item
                onSelect={() => runCommand(() => navigate({ to: "/contact" }))}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-secondary/60 hover:text-foreground cursor-pointer transition-colors"
              >
                <Mail size={13} className="text-accent" />
                <span>Go to Contact Page</span>
              </Command.Item>
            </Command.Group>

            <Command.Group
              heading="Quick Actions"
              className="px-2 py-2 text-[9px] font-bold tracking-widest uppercase text-accent-secondary border-b border-border/10 mb-1"
            >
              <Command.Item
                onSelect={() => runCommand(() => toggleTheme())}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-secondary/60 hover:text-foreground cursor-pointer transition-colors"
              >
                <Laptop size={13} className="text-accent-secondary" />
                <span>Toggle Light / Dark Mode</span>
              </Command.Item>
              <Command.Item
                onSelect={() =>
                  runCommand(() => {
                    navigator.clipboard.writeText(PROFILE.email);
                    toast.success("Email address copied to clipboard!");
                  })
                }
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-secondary/60 hover:text-foreground cursor-pointer transition-colors"
              >
                <Mail size={13} className="text-accent-secondary" />
                <span>Copy Contact Email</span>
              </Command.Item>
              <Command.Item
                onSelect={() =>
                  runCommand(() => {
                    navigate({ to: "/experience" });
                    setTimeout(() => window.print(), 350);
                  })
                }
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-secondary/60 hover:text-foreground cursor-pointer transition-colors"
              >
                <Printer size={13} className="text-accent-secondary" />
                <span>Print Resume / Export PDF</span>
              </Command.Item>
            </Command.Group>

            <Command.Group
              heading="Selected Projects"
              className="px-2 py-2 text-[9px] font-bold tracking-widest uppercase text-muted-foreground/60 border-b border-border/5 mb-1"
            >
              {PROJECTS.map((proj) => (
                <Command.Item
                  key={proj.slug}
                  onSelect={() =>
                    runCommand(() => {
                      navigate({ to: "/projects" });
                      toast.success(`Opening details for ${proj.name}`);
                    })
                  }
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-secondary/60 hover:text-foreground cursor-pointer transition-colors"
                >
                  <Sparkles size={13} className="text-muted-foreground/60" />
                  <span>
                    {proj.name} — {proj.tagline}
                  </span>
                </Command.Item>
              ))}
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
}
