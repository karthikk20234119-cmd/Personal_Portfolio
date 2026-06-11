import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Terminal, Cpu, Shield, Wifi, Database } from "lucide-react";

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [logs, setLogs] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const [matrixBits, setMatrixBits] = useState<string[]>([]);

  const LOG_MESSAGES = [
    "[BOOT] Initializing Quantum Thruster Engines...",
    "[LOAD] Warming up Warp Core Reactor...",
    "[LOAD] Syncing PyTorch Neuro-Grid mapping...",
    "[LOAD] Calibrating Inertial Constellation Guides...",
    "[INFO] Establishing Subspace Sat-link [CONNECTED]",
    "[OK]   128-bit quantum decryption handshake: SECURE",
    "[OK]   Holographic overlay HUD initialized.",
    "[BOOT] Systems nominal. Portal jump engaged.",
  ];

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Prevent scrolling during load
    document.body.classList.add("no-scroll");

    // Dynamic background matrix bits
    const chars = "01011010010101010110011011011010110011001101101100100101101010110";
    const bits: string[] = [];
    for (let i = 0; i < 40; i++) {
      let str = "";
      for (let j = 0; j < 12; j++) {
        str += chars[Math.floor(Math.random() * chars.length)];
      }
      bits.push(str);
    }
    setMatrixBits(bits);

    const intervalBits = setInterval(() => {
      setMatrixBits((prev) =>
        prev.map(() => {
          let str = "";
          for (let j = 0; j < 12; j++) {
            str += chars[Math.floor(Math.random() * chars.length)];
          }
          return str;
        }),
      );
    }, 200);

    let currentLog = 0;
    const logInterval = setInterval(() => {
      if (currentLog < LOG_MESSAGES.length) {
        setLogs((prev) => [...prev, LOG_MESSAGES[currentLog]]);
        currentLog++;
      } else {
        clearInterval(logInterval);
      }
    }, 280);

    // Progress bar loader
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setTimeout(() => {
            setVisible(false);
            document.body.classList.remove("no-scroll");
          }, 600);
          return 100;
        }
        // Accelerate near the end
        const step =
          prev > 70 ? Math.floor(Math.random() * 25) + 12 : Math.floor(Math.random() * 8) + 4;
        return Math.min(prev + step, 100);
      });
    }, 100);

    return () => {
      clearInterval(intervalBits);
      clearInterval(logInterval);
      clearInterval(progressInterval);
      document.body.classList.remove("no-scroll");
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.8,
            filter: "blur(30px)",
            transition: { duration: 0.95, ease: [0.16, 1, 0.3, 1] },
          }}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#020617] p-6 font-mono overflow-hidden"
        >
          {/* Cybernetic Grid & Particles Backdrop */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-35" />

          {/* Left/Right Matrix code flows */}
          <div className="absolute inset-y-0 left-4 w-32 hidden md:flex flex-col justify-between py-12 select-none pointer-events-none opacity-10 text-[10px] text-accent leading-none font-bold">
            {matrixBits.slice(0, 20).map((b, i) => (
              <div key={i}>{b}</div>
            ))}
          </div>
          <div className="absolute inset-y-0 right-4 w-32 hidden md:flex flex-col justify-between py-12 select-none pointer-events-none opacity-10 text-[10px] text-accent-secondary leading-none font-bold">
            {matrixBits.slice(20, 40).map((b, i) => (
              <div key={i}>{b}</div>
            ))}
          </div>

          <div className="relative z-10 w-full max-w-xl flex flex-col gap-8">
            {/* Spinning Holographic Neural Core Logo */}
            <div className="flex flex-col items-center justify-center">
              <div className="relative size-36 flex items-center justify-center">
                {/* Concentric rings */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 rounded-full border border-dashed border-accent/30 shadow-[0_0_15px_rgba(6,182,212,0.1)]"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-3 rounded-full border border-dashed border-accent-secondary/20"
                />
                <motion.div
                  animate={{ scale: [0.95, 1.05, 0.95] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-6 rounded-full bg-accent/5 border border-accent/40 flex items-center justify-center shadow-[0_0_30px_rgba(6,182,212,0.25)]"
                >
                  <Cpu className="size-10 text-accent drop-shadow-[0_0_10px_rgba(6,182,212,0.8)] animate-pulse" />
                </motion.div>

                {/* Scanning sweep */}
                <div className="absolute inset-0 bg-gradient-to-t from-transparent via-accent/15 to-transparent h-1/2 w-full animate-[pulse_2s_infinite] pointer-events-none" />
              </div>
              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mt-4 font-display font-black text-xl tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-accent via-primary to-accent-secondary drop-shadow-[0_0_12px_rgba(6,182,212,0.5)]"
              >
                KARTHIK K // SYSTEM INIT
              </motion.h2>
              <div className="flex gap-4 mt-2 text-[8px] text-muted-foreground/60">
                <span className="flex items-center gap-1">
                  <Shield size={10} className="text-green-500" /> WARP_CORE_OK
                </span>
                <span className="flex items-center gap-1">
                  <Wifi size={10} className="text-cyan-500" /> SAT_LINK_ON
                </span>
                <span className="flex items-center gap-1">
                  <Database size={10} className="text-purple-500" /> HYPERDRIVE_ON
                </span>
              </div>
            </div>

            {/* Terminal Window Box */}
            <div className="rounded-2xl border border-white/10 bg-black/60 backdrop-blur-md p-6 shadow-[0_0_40px_rgba(0,0,0,0.8)] relative overflow-hidden">
              {/* Scanline overlay */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(18,18,18,0)_96%,rgba(6,182,212,0.15)_98%,rgba(6,182,212,0.25)_100%)] bg-[length:100%_4px] opacity-25 pointer-events-none" />

              {/* Window Header */}
              <div className="mb-4 flex items-center justify-between border-b border-white/5 pb-3">
                <div className="flex items-center gap-2 text-accent">
                  <Terminal size={14} className="animate-pulse" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">
                    COMPILE_SEQUENCE.BAT
                  </span>
                </div>
                <div className="flex gap-1.5">
                  <div className="h-2 w-2 rounded-full bg-red-500/50" />
                  <div className="h-2 w-2 rounded-full bg-yellow-500/50" />
                  <div className="h-2 w-2 rounded-full bg-green-500/50" />
                </div>
              </div>

              {/* Logs Stream */}
              <div className="min-h-[170px] space-y-2 text-left text-xs leading-relaxed text-muted-foreground font-mono">
                {logs.map((log, idx) => {
                  const isOk = log.includes("[OK]");
                  const isBoot = log.includes("[BOOT]");
                  const colorClass = isOk
                    ? "text-green-400 font-bold"
                    : isBoot
                      ? "text-accent font-bold"
                      : "text-accent-secondary";
                  return (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.15 }}
                      key={idx}
                      className="flex gap-2"
                    >
                      <span className={colorClass}>&gt;</span>
                      <span>{log}</span>
                    </motion.div>
                  );
                })}
                {logs.length < LOG_MESSAGES.length && (
                  <div className="flex gap-2 items-center text-accent">
                    <span>&gt;</span>
                    <span className="w-1.5 h-3 bg-accent animate-pulse" />
                  </div>
                )}
              </div>

              {/* Progress Panel */}
              <div className="mt-8 space-y-2.5">
                <div className="flex justify-between text-[10px] font-bold text-muted-foreground">
                  <span className="tracking-widest uppercase flex items-center gap-1.5">
                    <span className="size-1.5 bg-accent rounded-full animate-ping" />
                    Synchronizing Synapses
                  </span>
                  <span>{Math.min(progress, 100)}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-white/5 border border-white/5 p-0.5">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-accent via-accent-secondary to-cyan-400"
                    style={{ width: `${Math.min(progress, 100)}%` }}
                    transition={{ type: "spring", stiffness: 80 }}
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
