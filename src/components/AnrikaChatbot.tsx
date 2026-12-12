"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquare,
  MessageSquarePlus,
  ChevronDown,
  X,
  SendHorizontal,
  ExternalLink,
  PhoneCall,
  Sparkles,
} from "lucide-react";

const WHATSAPP_NUMBER = "917845985551";
const DISPLAY_NUMBER = "+91 78459 85551";
const MAX_CHARS = 500;

interface ChatAction {
  label: string;
  href: string;
  external?: boolean;
}

interface ChatMessage {
  id: string;
  sender: "assistant" | "user";
  text: string;
  actions?: ChatAction[];
}

const PROACTIVE_PROMPTS = [
  { id: "assist", label: "How can I assist you?", autoSend: false },
  { id: "connect", label: "Need to connect with us?", autoSend: true },
  { id: "schedule", label: "Want to schedule a call?", autoSend: true },
];

const QUICK_TOPICS = [
  "Website Development",
  "Meta Ads & Growth",
  "Photography & Video",
  "Pricing & Quote",
];

function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export default function AnrikaChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [showProactive, setShowProactive] = useState(false);
  const [dismissedProactive, setDismissedProactive] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Show the proactive "How can I assist you ?" popup shortly after the site opens
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isOpen && !dismissedProactive) {
        setShowProactive(true);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [isOpen, dismissedProactive]);

  // Scroll to bottom when messages update
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping, isOpen]);

  // Focus input when chat opens
  useEffect(() => {
    if (isOpen) {
      const t = setTimeout(() => inputRef.current?.focus(), 200);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isTyping) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: trimmed,
    };

    const currentHistory = messages.map((m) => ({
      sender: m.sender,
      text: m.text,
    }));

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          history: currentHistory,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data?.reply) {
        throw new Error(data?.error || "Failed to get assistant reply.");
      }

      const actions: ChatAction[] = [];
      if (data.suggestWhatsApp && data.whatsappUrl) {
        actions.push({
          label: `Chat on WhatsApp (${DISPLAY_NUMBER})`,
          href: data.whatsappUrl,
          external: true,
        });
      }
      if (data.suggestContact) {
        actions.push({ label: "Open Contact Form", href: "/contact" });
      } else if (data.suggestServices) {
        actions.push({ label: "Explore Services", href: "/services" });
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          sender: "assistant",
          text: data.reply,
          actions,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          sender: "assistant",
          text: `I'm having trouble connecting right now, but our studio team is ready to help you directly on WhatsApp (${DISPLAY_NUMBER}) or via our Contact page.`,
          actions: [
            {
              label: `Chat on WhatsApp (${DISPLAY_NUMBER})`,
              href: buildWhatsAppUrl(`Hello ANRIKA DIGITAL INNOVATION, ${trimmed}`),
              external: true,
            },
            { label: "Open Contact Form", href: "/contact" },
          ],
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleOpenChat = (initialPrompt?: string) => {
    setShowProactive(false);
    setDismissedProactive(true);
    setIsOpen(true);
    if (initialPrompt) {
      void sendMessage(initialPrompt);
    }
  };

  const handleResetChat = () => {
    setMessages([]);
    setInput("");
    setIsTyping(false);
    inputRef.current?.focus();
  };

  const handleDismissProactive = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowProactive(false);
    setDismissedProactive(true);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void sendMessage(input);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end">
      {/* Full Chatbot Popup Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3 w-[calc(100vw-2rem)] sm:w-[390px] h-[530px] max-h-[calc(100vh-7rem)] bg-[#F7F5F2] rounded-2xl shadow-2xl border border-[#722F37]/15 flex flex-col overflow-hidden"
            role="dialog"
            aria-label="Anrika Assistant Chatbot"
          >
            {/* Header */}
            <div className="bg-white px-4 py-3 border-b border-[#722F37]/10 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="relative w-9 h-9 rounded-xl bg-[#722F37]/10 border border-[#722F37]/20 flex items-center justify-center overflow-hidden shrink-0">
                  <Image
                    src="/images/logo_emblem.png"
                    alt="Anrika Assistant"
                    fill
                    sizes="36px"
                    className="object-cover"
                  />
                </div>
                <div className="leading-tight">
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-sm font-bold text-[#342A29]">
                      Anrika Assistant
                    </h3>
                    <span
                      className="w-2 h-2 rounded-full bg-[#25D366]"
                      title="Online"
                    />
                  </div>
                  <p className="text-[11px] text-[#342A29]/60">
                    Powered by Gemini AI
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 text-[#342A29]/70">
                <button
                  type="button"
                  onClick={handleResetChat}
                  title="New conversation"
                  aria-label="New conversation"
                  className="p-2 rounded-lg hover:bg-[#722F37]/10 hover:text-[#722F37] transition-colors"
                >
                  <MessageSquarePlus className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title="Minimize"
                  aria-label="Minimize chat"
                  className="p-2 rounded-lg hover:bg-[#722F37]/10 hover:text-[#722F37] transition-colors"
                >
                  <ChevronDown className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title="Close"
                  aria-label="Close chat"
                  className="p-2 rounded-lg hover:bg-[#722F37]/10 hover:text-[#722F37] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Chat Body */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
              {/* Welcome Card */}
              <div className="bg-white rounded-xl p-4 shadow-sm border border-[#722F37]/10 text-[13.5px] leading-relaxed text-[#342A29]">
                Hi, I&apos;m <span className="font-semibold text-[#722F37]">Anrika Assistant</span>{" "}
                powered by AI. I can help you explore website development, Meta ads,
                commercial photography &amp; creative campaigns, or connect you directly
                with our team on WhatsApp.{" "}
                <span className="font-semibold">How can I assist you?</span>
              </div>

              {/* Helper Caption + Quick Links */}
              <div className="text-center space-y-1 py-1">
                <p className="text-[11px] text-[#342A29]/55">
                  Instant studio guidance &amp; WhatsApp support ({DISPLAY_NUMBER})
                </p>
                <div className="flex items-center justify-center gap-2 text-[11px] font-medium text-[#722F37]">
                  <Link href="/services" className="hover:underline">
                    Services
                  </Link>
                  <span className="text-[#342A29]/30">|</span>
                  <Link href="/contact" className="hover:underline">
                    Contact
                  </Link>
                  <span className="text-[#342A29]/30">|</span>
                  <a
                    href={buildWhatsAppUrl(
                      "Hello ANRIKA DIGITAL INNOVATION, I would like to inquire about your services."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>

              {/* Quick Topic Pills when conversation hasn't started */}
              {messages.length === 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {QUICK_TOPICS.map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => void sendMessage(topic)}
                      className="text-xs bg-white hover:bg-[#722F37] text-[#342A29] hover:text-[#F5EBDD] border border-[#722F37]/20 px-3 py-1.5 rounded-full transition-colors shadow-sm"
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              )}

              {/* Message Thread */}
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.sender === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed shadow-sm whitespace-pre-wrap ${
                      msg.sender === "user"
                        ? "bg-[#722F37] text-[#F5EBDD] rounded-br-sm"
                        : "bg-white text-[#342A29] border border-[#722F37]/10 rounded-bl-sm"
                    }`}
                  >
                    {msg.text}
                  </div>

                  {msg.actions && msg.actions.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-2 max-w-[90%]">
                      {msg.actions.map((action) =>
                        action.external ? (
                          <a
                            key={action.label}
                            href={action.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold bg-[#25D366] hover:bg-[#20ba59] text-white px-3 py-1.5 rounded-full shadow-sm transition-colors"
                          >
                            <PhoneCall className="w-3 h-3" />
                            {action.label}
                            <ExternalLink className="w-3 h-3 opacity-85" />
                          </a>
                        ) : (
                          <Link
                            key={action.label}
                            href={action.href}
                            className="inline-flex items-center gap-1 text-xs font-semibold bg-white hover:bg-[#722F37] text-[#722F37] hover:text-[#F5EBDD] border border-[#722F37]/25 px-3 py-1.5 rounded-full shadow-sm transition-colors"
                          >
                            {action.label}
                          </Link>
                        )
                      )}
                    </div>
                  )}
                </div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex items-start">
                  <div className="bg-white border border-[#722F37]/10 rounded-2xl rounded-bl-sm px-4 py-2.5 shadow-sm flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#722F37]/60 animate-bounce" />
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#722F37]/60 animate-bounce"
                      style={{ animationDelay: "150ms" }}
                    />
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#722F37]/60 animate-bounce"
                      style={{ animationDelay: "300ms" }}
                    />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Footer Input Area */}
            <div className="bg-white p-3 border-t border-[#722F37]/10 shrink-0">
              <div className="rounded-xl border-2 border-[#722F37]/30 focus-within:border-[#722F37] bg-white px-3 pt-2.5 pb-2 transition-colors">
                <textarea
                  ref={inputRef}
                  rows={2}
                  maxLength={MAX_CHARS}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="How can I assist you?"
                  aria-label="Message Anrika Assistant"
                  className="w-full resize-none bg-transparent text-[13px] text-[#342A29] placeholder-[#342A29]/45 outline-none leading-snug"
                />
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] text-[#342A29]/45 font-medium">
                    {input.length} / {MAX_CHARS}
                  </span>
                  <button
                    type="button"
                    onClick={() => void sendMessage(input)}
                    disabled={!input.trim() || isTyping}
                    aria-label="Send message"
                    className={`p-1.5 rounded-lg transition-all ${
                      input.trim() && !isTyping
                        ? "text-[#722F37] hover:bg-[#722F37]/10 active:scale-95"
                        : "text-[#342A29]/30 cursor-not-allowed"
                    }`}
                  >
                    <SendHorizontal className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Proactive Floating Prompt Bubbles (Shown when site opens) */}
      <AnimatePresence>
        {!isOpen && showProactive && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3 flex flex-col items-end gap-2"
          >
            {/* Top-right Dismiss Button */}
            <button
              type="button"
              onClick={handleDismissProactive}
              aria-label="Dismiss assistant prompts"
              className="w-8 h-8 rounded-full bg-white text-[#342A29] hover:text-[#722F37] shadow-lg border border-[#722F37]/15 flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Stacked Floating Prompt Pills */}
            {PROACTIVE_PROMPTS.map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.08, duration: 0.2 }}
                onClick={() =>
                  handleOpenChat(item.autoSend ? item.label : undefined)
                }
                className={`group flex items-center gap-2 bg-white hover:bg-[#FAF7F2] text-[#342A29] text-[13px] font-medium px-4 py-2.5 rounded-2xl rounded-br-sm shadow-lg border transition-all hover:-translate-x-0.5 active:scale-95 ${
                  idx === 0
                    ? "border-[#722F37]/30 text-[#722F37] font-semibold"
                    : "border-[#722F37]/10"
                }`}
              >
                {idx === 0 && (
                  <Sparkles className="w-3.5 h-3.5 text-[#722F37] shrink-0" />
                )}
                <span>{item.label}</span>
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Circular Chatbot Button */}
      <button
        type="button"
        onClick={() => (isOpen ? setIsOpen(false) : handleOpenChat())}
        aria-label={isOpen ? "Close Anrika Assistant" : "Open Anrika Assistant"}
        className="group relative w-14 h-14 rounded-full bg-[#722F37] hover:bg-[#581e25] text-[#F5EBDD] shadow-xl hover:shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 border border-[#E8DCC6]/20"
      >
        {!isOpen && (
          <span className="absolute -inset-1 rounded-full bg-[#722F37]/35 animate-ping pointer-events-none opacity-75" />
        )}
        <span className="relative flex items-center justify-center">
          {isOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <MessageSquare className="w-6 h-6" />
          )}
        </span>
      </button>
    </div>
  );
}
