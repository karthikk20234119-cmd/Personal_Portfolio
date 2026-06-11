import { Link } from "@tanstack/react-router";
import { motion, useScroll, useSpring, AnimatePresence, useMotionValue } from "motion/react";
import { useState, useEffect, useRef } from "react";
import { Menu, X, Sun, Moon, Search, Command } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/certifications", label: "Certifications" },
  { to: "/experience", label: "Experience" },
  { to: "/contact", label: "Contact" },
] as const;

export function Nav() {
  const { theme, toggleTheme } = useTheme();
  const { scrollY } = useScroll();
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);
  const [scrolled, setScrolled] = useState(false);

  // Global page scroll progress bar config
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;
      setScrolled(current > 20);

      // Hide navbar when scrolling down, show when scrolling up
      if (current > lastScrollY.current && current > 120) {
        setVisible(false);
      } else {
        setVisible(true);
      }
      lastScrollY.current = current;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center p-4 pointer-events-none no-print">
      {/* Scroll progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-accent via-accent-secondary to-cyan-400 origin-left z-50 pointer-events-none"
        style={{ scaleX }}
      />

      <motion.nav
        animate={{
          y: visible ? 0 : -100,
          opacity: visible ? 1 : 0,
        }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className={`w-full max-w-5xl rounded-full border backdrop-blur-xl transition-all duration-500 pointer-events-auto flex flex-col relative overflow-hidden shadow-2xl ${
          scrolled
            ? "bg-black/75 dark:bg-black/75 border-accent/20 py-2 px-6 shadow-[0_12px_40px_rgba(0,0,0,0.5)]"
            : "bg-black/35 dark:bg-black/35 border-white/5 py-3 px-8"
        }`}
        style={{
          boxShadow: scrolled ? "0 0 25px rgba(6, 182, 212, 0.12)" : "none",
        }}
      >
        {/* Futuristic glowing border lines */}
        <div className="absolute top-0 left-12 right-12 h-[1px] bg-gradient-to-r from-transparent via-accent/30 to-transparent opacity-50" />

        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="font-mono font-bold text-base md:text-lg tracking-tighter hover:opacity-90 transition-opacity flex items-center gap-1"
          >
            <span className="text-foreground">KARTHIK</span>
            <span className="text-accent drop-shadow-[0_0_8px_rgba(6,182,212,0.85)]">.K</span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex gap-1 text-xs font-semibold text-muted-foreground items-center">
            {LINKS.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="relative px-3.5 py-1.5 hover:text-foreground transition-colors"
                activeOptions={{ exact: l.to === "/" }}
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="activeNavTab"
                        className="absolute inset-0 bg-gradient-to-r from-accent/10 to-accent-secondary/5 border border-accent/20 rounded-full shadow-[inset_0_1px_6px_rgba(139,92,246,0.15)]"
                        transition={{ type: "spring", stiffness: 380, damping: 26 }}
                      />
                    )}
                    <span
                      className={`relative z-10 transition-all ${isActive ? "text-foreground font-bold" : ""}`}
                    >
                      {l.label}
                    </span>
                  </>
                )}
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            {/* Command Palette Trigger */}
            <button
              onClick={() => (window as any).toggleCommandPalette?.()}
              className="p-2 rounded-full hover:bg-white/5 border border-transparent hover:border-white/5 transition-all text-muted-foreground hover:text-foreground cursor-pointer flex items-center gap-1.5"
              aria-label="Search command palette"
              title="Press Ctrl+K to search"
            >
              <Search size={14} />
              <kbd className="hidden lg:inline-flex items-center gap-0.5 text-[8px] font-mono border border-white/10 px-1.5 py-0.5 rounded bg-black/60 font-bold">
                ⌘K
              </kbd>
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-white/5 border border-transparent hover:border-white/5 transition-colors text-muted-foreground hover:text-foreground cursor-pointer"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
            </button>

            {/* HIRE ME Button */}
            <a
              href="https://www.linkedin.com/in/karthikk4/"
              target="_blank"
              rel="noreferrer"
              className="relative px-5 py-2 overflow-hidden bg-accent text-accent-foreground text-[10px] tracking-wider font-mono font-bold rounded-full hover:opacity-90 hover:shadow-[0_0_15px_rgba(139,92,246,0.45)] transition-all shine-sweep pointer-events-auto uppercase"
            >
              HIRE ME
            </a>
          </div>

          {/* Mobile Actions / Menu Toggle */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={() => (window as any).toggleCommandPalette?.()}
              className="p-2 rounded-full hover:bg-white/5 transition-colors text-muted-foreground hover:text-foreground cursor-pointer"
              aria-label="Search command palette"
            >
              <Search size={14} />
            </button>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-white/5 transition-colors text-muted-foreground hover:text-foreground cursor-pointer"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
            </button>
            <button
              aria-label="Menu"
              onClick={() => setOpen((v) => !v)}
              className="p-2 text-foreground cursor-pointer"
            >
              {open ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Panel */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden md:hidden"
            >
              <div className="border-t border-white/5 mt-3 pt-3 flex flex-col gap-2 pb-2">
                {LINKS.map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className="relative px-4 py-2.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors rounded-full hover:bg-white/5"
                    activeProps={{
                      className: "text-foreground font-bold bg-accent/10 border border-accent/20",
                    }}
                    activeOptions={{ exact: l.to === "/" }}
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </div>
  );
}
