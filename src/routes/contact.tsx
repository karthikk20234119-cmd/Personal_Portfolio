import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { FadeUp, SectionLabel } from "@/components/Section";
import { PROFILE } from "@/lib/projects";
import { Github, Linkedin, Mail, MapPin, Send, Copy, Check } from "lucide-react";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Karthik K" },
      {
        name: "description",
        content:
          "Get in touch with Karthik K — AI Engineer and Full Stack Developer. Available for roles and freelance.",
      },
      { property: "og:title", content: "Contact — Karthik K" },
      { property: "og:description", content: "Let's build something impactful." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = fd.get("name");
    const email = fd.get("email");
    const message = fd.get("message");
    setSending(true);
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    toast.success("Opening your default mail app...");
    setTimeout(() => setSending(false), 1200);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    toast.success("Email copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      <Toaster />
      <FadeUp>
        <SectionLabel>Communications Bridge</SectionLabel>
        <h1 className="mt-3 text-4xl md:text-6xl font-black font-display tracking-tighter">
          Transmit <span className="text-accent">Message</span>.
        </h1>
        <p className="mt-4 text-accent font-mono text-xs uppercase tracking-widest font-black">
          CTA // Let's Build Intelligent Systems Together.
        </p>
        <p className="mt-2 text-muted-foreground max-w-2xl text-xs md:text-sm leading-relaxed">
          Establish subspace contact for AI engineering, full-stack development, and custom automation projects. Teleport details through the cockpit terminal below.
        </p>
      </FadeUp>

      <div className="mt-14 grid grid-cols-1 lg:grid-cols-5 gap-6">
        <FadeUp className="lg:col-span-3">
          <form
            onSubmit={onSubmit}
            className="glass-card rounded-3xl p-7 md:p-9 space-y-5 shadow-lg relative"
          >
            {/* Corner telemetry coordinates */}
            <div className="absolute top-3 left-3 size-1.5 border-t border-l border-cyan-500/20" />
            <div className="absolute top-3 right-3 size-1.5 border-t border-r border-cyan-500/20" />
            
            <div className="flex justify-between items-center text-[8px] font-mono text-muted-foreground/50 border-b border-white/5 pb-3 select-none">
              <span>TERMINAL // COMMS_BRIDGE_ACTIVE</span>
              <span>PING: 22ms</span>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="name"
                className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground"
              >
                Sender Name
              </label>
              <input
                id="name"
                name="name"
                required
                className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-xs font-mono focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 focus:shadow-[0_0_15px_rgba(6,182,212,0.15)] transition-all duration-300 placeholder:text-muted-foreground/30 text-foreground"
                placeholder="Jane Doe"
              />
            </div>
            <div className="space-y-2">
              <label
                htmlFor="email"
                className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground"
              >
                Sender Coordinate (Email)
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-xs font-mono focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 focus:shadow-[0_0_15px_rgba(6,182,212,0.15)] transition-all duration-300 placeholder:text-muted-foreground/30 text-foreground"
                placeholder="jane@company.com"
              />
            </div>
            <div className="space-y-2">
              <label
                htmlFor="message"
                className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground"
              >
                Data Payload (Message)
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-xs font-mono focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 focus:shadow-[0_0_15px_rgba(6,182,212,0.15)] transition-all duration-300 resize-none placeholder:text-muted-foreground/30 text-foreground"
                placeholder="Describe the opportunity or project details..."
              />
            </div>
            <button
              type="submit"
              disabled={sending}
              className="h-12 px-7 inline-flex items-center gap-2 bg-gradient-to-r from-accent to-accent-secondary text-white font-bold text-xs rounded-xl shadow-[0_0_24px_rgba(6,182,212,0.3)] hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(236,72,153,0.45)] transition-all disabled:opacity-60 cursor-pointer uppercase font-mono tracking-widest active:scale-95"
            >
              <Send size={12} className="animate-pulse" /> {sending ? "TRANSMITTING..." : "BROADCAST MESSAGE"}
            </button>
          </form>
        </FadeUp>

        <FadeUp delay={0.1} className="lg:col-span-2">
          <div className="space-y-4 h-full">
            {/* Copyable Email Card */}
            <div
              onClick={copyEmail}
              className="glass-card rounded-2xl p-6 hover:border-accent/40 transition-colors flex items-start gap-4 group cursor-pointer shadow-sm"
              title="Click to copy email address"
            >
              <Mail className="text-accent shrink-0 mt-1" size={20} />
              <div className="min-w-0 flex-1">
                <div className="flex justify-between items-center">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    Email Address
                  </span>
                  <span className="text-[9px] font-mono text-accent uppercase font-bold tracking-widest flex items-center gap-1">
                    {copied ? <Check size={10} className="text-green-400" /> : <Copy size={10} />}
                    {copied ? "Copied" : "Copy"}
                  </span>
                </div>
                <div className="text-sm font-semibold truncate group-hover:text-accent transition-colors mt-0.5">
                  {PROFILE.email}
                </div>
              </div>
            </div>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="glass-card rounded-2xl p-6 hover:border-accent/40 transition-colors flex items-start gap-4 group shadow-sm"
            >
              <Linkedin className="text-accent shrink-0 mt-1" size={20} />
              <div className="flex-1 min-w-0">
                <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  LinkedIn
                </div>
                <div className="text-sm font-semibold group-hover:text-accent transition-colors mt-0.5 truncate">
                  /in/karthikk4
                </div>
              </div>
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="glass-card rounded-2xl p-6 hover:border-accent/40 transition-colors flex items-start gap-4 group shadow-sm"
            >
              <Github className="text-accent shrink-0 mt-1" size={20} />
              <div className="flex-1 min-w-0">
                <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  GitHub
                </div>
                <div className="text-sm font-semibold group-hover:text-accent transition-colors mt-0.5 truncate">
                  @{PROFILE.githubUser}
                </div>
              </div>
            </a>

            <div className="glass-card rounded-2xl p-6 flex items-start gap-4 shadow-sm">
              <MapPin className="text-accent shrink-0 mt-1" size={20} />
              <div className="flex-1 min-w-0">
                <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  Location
                </div>
                <div className="text-sm font-semibold mt-0.5">{PROFILE.location}</div>
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </div>
  );
}
