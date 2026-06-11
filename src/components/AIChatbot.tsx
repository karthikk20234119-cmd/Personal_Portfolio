import { useEffect, useRef, useState } from "react";
import { MessageSquare, X, Send, Bot, Terminal } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Message {
  id: string;
  sender: "bot" | "user";
  text: string;
}

const SUGGESTIONS = [
  { label: "sys.stack()", query: "What is your core stack?" },
  { label: "sys.qs2026()", query: "Tell me about QS ImpACT 2026" },
  { label: "sys.hire_status()", query: "Are you available for hire?" },
  { label: "sys.contact()", query: "How can I contact you?" },
];

export function AIChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "init",
      sender: "bot",
      text: "System initialized. Karthik's Neural Assistant active. Ready for commands.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: Message = {
      id: Math.random().toString(),
      sender: "user",
      text: textToSend,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      let botResponse = "";
      const text = textToSend.toLowerCase();

      if (text.includes("skill") || text.includes("stack") || text.includes("tech")) {
        botResponse =
          "Karthik's core competencies:\n• AI/ML: PyTorch, TensorFlow, LangGraph, RAG architectures\n• Frontend: React, Next.js 15, TypeScript, Framer Motion, Tailwind\n• Backend: FastAPI, Node.js, Express, Python\n• Databases: PostgreSQL, MongoDB, Supabase, Pinecone, Redis";
      } else if (
        text.includes("qs") ||
        text.includes("impact") ||
        text.includes("sdg")
      ) {
        botResponse =
          "Karthik was selected as a Top 10 Finalist Team in the global QS ImpACT Skills Challenge 2026, a competition empowering young innovators to advance the United Nations Sustainable Development Goals (SDGs) through technology and digital creativity.";
      } else if (
        text.includes("sih") ||
        text.includes("agroguard") ||
        text.includes("agriculture")
      ) {
        botResponse =
          "AgroGuard AI is a crop health diagnostics platform using ResNet-50 CNN weights on a FastAPI backend. It was built for precision agriculture and was selected as a national finalist in the Smart India Hackathon!";
      } else if (
        text.includes("hire") ||
        text.includes("opportunity") ||
        text.includes("job") ||
        text.includes("role") ||
        text.includes("available")
      ) {
        botResponse =
          "Karthik is actively open to roles in AI Engineering, Full-Stack Web Development, and ML Engineering. He resides in Tamil Nadu, India, and is open to remote contracts or on-site positions. You can print/export his PDF resume from the Experience page!";
      } else if (
        text.includes("contact") ||
        text.includes("email") ||
        text.includes("reach") ||
        text.includes("linkedin")
      ) {
        botResponse =
          "Connect with Karthik:\n• Email: karthik444568@gmail.com\n• LinkedIn: linkedin.com/in/karthikk4\n• GitHub: github.com/karthikk20234119-cmd\n\nHe responds to emails/inquiries within a day!";
      } else if (text.includes("salesnova") || text.includes("agent")) {
        botResponse =
          "SalesNova AI is an agentic prospecting pipeline engineered with LangGraph. It runs autonomous agents to scrape company details, match leads, and output personalized outbound templates, winning a Top 10 place at the GenAI Hackathon 2024.";
      } else if (text.includes("placementos") || text.includes("placement")) {
        botResponse =
          "PlacementOS is a campus placement scheduler and resume indexing dashboard. Engineered on React and PostgreSQL, it placed 1,200+ students and cut Recruiter matchmaking cycles by 60%.";
      } else if (
        text.includes("hello") ||
        text.includes("hi") ||
        text.includes("hey") ||
        text.includes("welcome")
      ) {
        botResponse =
          "Hello! Let me know what you want to discover about Karthik. Ask me about 'QS ImpACT 2026', 'SalesNova Agent', his core stack, or how to contact him!";
      } else {
        botResponse =
          "I am Karthik's automated portfolio agent. Ask me about 'AgroGuard', 'SalesNova', 'PlacementOS', his competencies, or contact details!";
      }

      const botMsg: Message = {
        id: Math.random().toString(),
        sender: "bot",
        text: botResponse,
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 700);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[999] no-print">
      <motion.button
        onClick={() => setOpen((o) => !o)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="size-14 rounded-full bg-accent text-accent-foreground flex items-center justify-center shadow-lg border border-accent/20 cursor-pointer shadow-[0_0_24px_oklch(0.65_0.25_295/0.4)]"
        aria-label="Toggle portfolio chatbot"
      >
        {open ? <X size={20} /> : <MessageSquare size={20} />}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="absolute bottom-16 right-0 w-[350px] max-w-[calc(100vw-2rem)] h-[460px] rounded-3xl border border-accent/25 bg-black/90 shadow-2xl overflow-hidden flex flex-col glass-card font-mono"
          >
            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,18,18,0)_96%,rgba(6,182,212,0.12)_98%,rgba(6,182,212,0.2)_100%)] bg-[length:100%_4px] opacity-15 pointer-events-none z-0" />

            <div className="px-5 py-4 border-b border-white/5 bg-secondary/10 flex items-center justify-between relative z-10">
              <div className="flex items-center gap-3">
                <div className="size-8 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center text-accent">
                  <Bot size={16} className="animate-pulse" />
                </div>
                <div>
                  <h4 className="text-xs font-bold tracking-wide text-foreground">
                    AI_MATRIX_TERMINAL
                  </h4>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="size-1.5 rounded-full bg-green-500 animate-ping" />
                    <span className="text-[8px] text-muted-foreground uppercase tracking-wider">
                      SYNC_ACTIVE
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground/45">
                <Terminal size={12} />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 relative z-10 text-xs">
              {messages.map((msg) => {
                const isBot = msg.sender === "bot";
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col gap-1 max-w-[88%] ${
                      isBot ? "mr-auto text-left" : "ml-auto text-right"
                    }`}
                  >
                    <span className="text-[8px] text-muted-foreground/60">
                      {isBot ? "[AI_MATRIX] > " : "[USR_SYNAPSE] > "}
                    </span>
                    <div
                      className={`rounded-2xl px-3.5 py-2.5 leading-relaxed whitespace-pre-line border ${
                        isBot
                          ? "bg-white/[0.02] border-white/5 text-muted-foreground"
                          : "bg-accent/15 border-accent/30 text-accent font-semibold shadow-md"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                );
              })}

              {isTyping && (
                <div className="flex flex-col gap-1 max-w-[85%] mr-auto text-left">
                  <span className="text-[8px] text-muted-foreground/60">
                    [AI_MATRIX] &gt; THINKING...
                  </span>
                  <div className="rounded-2xl px-3.5 py-3 bg-white/[0.02] border border-white/5 flex items-center gap-1">
                    <span
                      className="size-1.5 rounded-full bg-accent animate-bounce"
                      style={{ animationDelay: "0ms" }}
                    />
                    <span
                      className="size-1.5 rounded-full bg-accent animate-bounce"
                      style={{ animationDelay: "150ms" }}
                    />
                    <span
                      className="size-1.5 rounded-full bg-accent animate-bounce"
                      style={{ animationDelay: "300ms" }}
                    />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {messages.length === 1 && (
              <div className="px-4 pb-2.5 flex flex-wrap gap-1.5 relative z-10">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s.label}
                    onClick={() => handleSend(s.query)}
                    className="px-2.5 py-1.5 rounded-lg bg-black/60 hover:bg-accent/10 border border-white/10 hover:border-accent/40 text-[9px] text-muted-foreground hover:text-accent cursor-pointer transition-colors"
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(input);
              }}
              className="p-3 border-t border-white/5 bg-secondary/10 flex gap-2 relative z-10"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask matrix: sys.stack(), sih..."
                className="flex-1 bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-accent transition-colors text-foreground"
              />
              <button
                type="submit"
                className="size-8 rounded-xl bg-accent text-accent-foreground flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity"
              >
                <Send size={11} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
