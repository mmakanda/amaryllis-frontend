"use client";

import { useState, useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { normalizeAmaraMarkdown } from "@/lib/amara-markdown";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Bot, User, Loader2 } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
  id: string;
}

const API_URL = "/api/service/chat";

export default function AmaraChat({ inline = false }: { inline?: boolean }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hi! I'm Amara, Amaryllis Success's AI assistant. Ask me about our company, products, or services.",
      id: "welcome",
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const sessionIdRef = useRef<string | null>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [open]);

  const handleSend = async () => {
    const text = input.trim();
    if (!text || typing) return;

    const userMsg: Message = { role: "user", content: text, id: Date.now().toString() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTyping(true);

    try {
      sessionIdRef.current ??=
        typeof crypto !== "undefined" && crypto.randomUUID
          ? crypto.randomUUID()
          : Math.random().toString(36).slice(2);

      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ session_id: sessionIdRef.current, message: text }),
        signal: AbortSignal.timeout(32_000),
      });

      if ([429, 503].includes(res.status) && res.headers.has("Retry-After")) {
        setMessages((prev) => [...prev, {
          role: "assistant",
          id: (Date.now() + 1).toString(),
          content: "Amara is temporarily busy. Please try again later, or contact our team at [support@amaryllissuccess.co.zw](mailto:support@amaryllissuccess.co.zw).",
        }]);
        return;
      }

      if (!res.ok) throw new Error(`Chat request failed: ${res.status}`);

      const data: { reply: string } = await res.json();
      const botMsg: Message = { role: "assistant", content: data.reply, id: (Date.now() + 1).toString() };
      setMessages((prev) => [...prev, botMsg]);
    } catch {
      const errMsg: Message = {
        role: "assistant",
        content:
          "I'm having trouble connecting right now. Please reach us directly at support@amaryllissuccess.co.zw or WhatsApp +263 786 176 284.",
        id: (Date.now() + 1).toString(),
      };
      setMessages((prev) => [...prev, errMsg]);
    } finally {
      setTyping(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      <AnimatePresence>
        {!inline && !open && (
          <motion.button
            initial={false}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setOpen(true)}
            className="fixed bottom-20 right-3 sm:bottom-24 sm:right-6 z-[70] h-14 w-14 sm:w-auto sm:px-5 gap-2 rounded-full flex items-center justify-center text-white focus-ring shadow-lg shadow-brand-purple/30"
            style={{ background: "linear-gradient(135deg, #7B2FBE 0%, #C2449F 60%, #F5821F 100%)" }}
            aria-label="Ask Amara, AI assistant"
          >
            <Bot size={23} aria-hidden="true" />
            <span className="hidden text-sm font-semibold sm:inline">
              Ask Amara
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {(inline || open) && (
          <motion.div
            initial={inline ? false : { opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className={inline
              ? "relative w-full h-[480px] sm:h-[520px] rounded-3xl overflow-hidden flex flex-col bg-[#100e16] border border-white/10 shadow-2xl"
              : "fixed bottom-20 left-3 right-3 sm:left-auto sm:bottom-24 sm:right-6 z-[70] w-auto sm:w-[380px] h-[500px] md:h-[520px] max-h-[calc(100dvh_-_8rem)] rounded-2xl overflow-hidden flex flex-col bg-midnight-900 border border-white/10 shadow-2xl"
            }
          >
            <div
              className="flex items-center justify-between px-4 py-3 shrink-0"
              style={{ background: "linear-gradient(135deg, #7B2FBE 0%, #C2449F 60%, #F5821F 100%)" }}
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                  <Bot size={18} className="text-white" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white">Amara</div>
                  <div className="text-[10px] text-white/80">AI Assistant</div>
                </div>
              </div>
              {!inline && (<button
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                aria-label="Close chat"
              >
                <X size={18} className="text-white" />
              </button>)}
            </div>

            <div
              ref={scrollRef}
              role="log" aria-live="polite"
              className="flex-1 overflow-y-auto p-4 space-y-3 no-scrollbar"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-2.5 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
                >
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                      msg.role === "assistant"
                        ? "bg-brand-purple/20"
                        : "bg-white/10"
                    }`}
                  >
                    {msg.role === "assistant" ? (
                      <Bot size={14} className="text-brand-purple" />
                    ) : (
                      <User size={14} className="text-white/70" />
                    )}
                  </div>
                  <div
                    className={`min-w-0 px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      msg.role === "assistant"
                        ? "flex-1 bg-white/5 text-white/90 rounded-tl-sm"
                        : "max-w-[80%] bg-brand-purple/20 text-white rounded-tr-sm"
                    }`}
                  >
                    {msg.role === "assistant" ? (
      <div className="space-y-3 min-w-0 overflow-x-auto [overflow-wrap:anywhere] [&_p]:whitespace-pre-line [&_p]:leading-relaxed [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_li]:my-1.5 [&_strong]:font-semibold [&_strong]:text-white [&_h1]:font-bold [&_h2]:font-bold [&_h3]:font-bold [&_h1]:text-base [&_h2]:text-base [&_a]:text-purple-300 [&_a]:underline [&_a]:underline-offset-2 [&_th]:p-2 [&_td]:p-2 [&_td]:border [&_td]:border-white/10 [&_pre]:overflow-x-auto [&_blockquote]:border-l-2 [&_blockquote]:border-purple-400 [&_blockquote]:pl-3">
        <ReactMarkdown
          skipHtml
          remarkPlugins={[remarkGfm]}
          disallowedElements={["img"]}
        >
          {normalizeAmaraMarkdown(msg.content)}
        </ReactMarkdown>
      </div>
    ) : (
      <span className="whitespace-pre-wrap break-words">
        {msg.content}
      </span>
    )}
                  </div>
                </div>
              ))}

              {typing && (
                <div className="flex gap-2.5">
                  <div className="w-7 h-7 rounded-full bg-brand-purple/20 flex items-center justify-center shrink-0">
                    <Bot size={14} className="text-brand-purple" />
                  </div>
                  <div className="bg-white/5 px-4 py-2.5 rounded-2xl rounded-tl-sm">
                    <Loader2 size={16} className="text-white/50 animate-spin" />
                  </div>
                </div>
              )}
            </div>

            <div className="px-3 py-3 border-t border-white/5 bg-midnight-900 shrink-0">
              <div className="flex items-center gap-2 bg-white/5 rounded-full px-4 py-2 border border-white/5 focus-within:border-brand-purple/30 transition-colors">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask me anything..." aria-label="Message Amara" maxLength={1000}
                  className="min-w-0 flex-1 bg-transparent text-sm text-white placeholder:text-midnight-400 outline-none"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || typing}
                  className="p-1.5 rounded-full bg-brand-purple/20 hover:bg-brand-purple/30 disabled:opacity-30 disabled:hover:bg-brand-purple/20 transition-colors"
                  aria-label="Send message"
                >
                  <Send size={16} className="text-brand-purple" />
                </button>
              </div>
              <p className="text-[10px] text-midnight-400 text-center mt-1.5">
                AI replies may be inaccurate. Uses an external AI provider; avoid confidential information.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
