"use client";

import React, { useEffect, useRef, useState } from "react";
import ChatComposer from "@/components/ChatComposer";
import MarkdownMessage from "@/components/MarkdownMessage";
import ProjectSidebar, { ExplanationDepth } from "@/components/ProjectSidebar";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  isError?: boolean;
  retryText?: string;
}

const STARTER_CARDS = [
  {
    badge: "Simple English",
    title: "Top 5 Projects Overview",
    prompt: "Explain your top 5 projects in simple, beginner-friendly English.",
  },
  {
    badge: "Deep Architecture",
    title: "OmniGraph & AI Systems",
    prompt: "Break down the system architecture and full tech stack of OmniGraph Agent OS and Personal AI Clone.",
  },
  {
    badge: "Live Demos & Repos",
    title: "Deployed Apps & Links",
    prompt: "Share live demo and GitHub links for Converta, Passport Seva AI 2.0, Prompt Labs, and ZenResume.",
  },
  {
    badge: "Engineering Depth",
    title: "Challenges Solved",
    prompt: "How did you stop SQL hallucinations in QueryAI and build visual page citations in PDF Chatbot?",
  },
];

const FOLLOW_UP_CHIPS = [
  { label: "Explain simpler", prompt: "Explain that again in simple, everyday English with no jargon." },
  { label: "Tech stack deep dive", prompt: "Go deeper into the tech stack, APIs, and architecture used for that." },
  { label: "Share links", prompt: "Give me the GitHub repository and live demo links for that project." },
];

function formatTime(): string {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [depthMode, setDepthMode] = useState<ExplanationDepth>("casual");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSidebarOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleCopyMessage = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const handleResetChat = () => {
    if (isTyping) return;
    setMessages([]);
    setInputValue("");
  };

  const handleSubmit = async (rawText: string, replaceErrorId?: string) => {
    const text = rawText.trim();
    if (!text || isTyping) return;

    const baseMessages = replaceErrorId
      ? messages.filter((m) => m.id !== replaceErrorId)
      : messages;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: text,
      timestamp: formatTime(),
    };

    const updatedHistory = replaceErrorId ? baseMessages : [...baseMessages, userMessage];
    if (!replaceErrorId) {
      setMessages(updatedHistory);
      setInputValue("");
    } else {
      setMessages(updatedHistory);
    }

    setIsTyping(true);

    try {
      const apiPayload = updatedHistory
        .filter((m) => !m.isError)
        .map((m) => ({
          role: m.role,
          content: m.content,
        }));

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: apiPayload }),
      });

      const data = await response.json();

      if (response.ok && data.response) {
        setMessages((prev) => [
          ...prev,
          {
            id: `assistant-${Date.now()}`,
            role: "assistant",
            content: data.response,
            timestamp: formatTime(),
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: "assistant",
            content: "I hit a quick rate-limit or server hiccup while fetching project details. Click retry to try again.",
            timestamp: formatTime(),
            isError: true,
            retryText: text,
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: "assistant",
          content: "Network connection interrupted while reaching the project assistant. Please retry.",
          timestamp: formatTime(),
          isError: true,
          retryText: text,
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const lastMessage = messages[messages.length - 1];
  const showFollowUps =
    !isTyping &&
    messages.length > 0 &&
    lastMessage?.role === "assistant" &&
    !lastMessage.isError;

  return (
    <div className="flex h-dvh w-full overflow-hidden text-zinc-100">
      {/* Left Project Discovery Sidebar + Mobile Drawer */}
      <ProjectSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        depthMode={depthMode}
        onDepthModeChange={setDepthMode}
        onSelectProject={(prompt) => handleSubmit(prompt)}
        disabled={isTyping}
      />

      {/* Main Conversation Column */}
      <div className="flex-1 flex flex-col min-w-0 h-full relative ambient-grid">
        {/* Top Utility Header */}
        <header className="h-14 shrink-0 px-4 sm:px-6 flex items-center justify-between border-b border-white/8 bg-[#07060d]/80 backdrop-blur-xl z-20">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open project explorer"
              className="lg:hidden p-2 -ml-1 rounded-xl bg-white/4 hover:bg-white/8 border border-white/8 text-zinc-200 transition cursor-pointer"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 6h18M3 12h18M3 18h18" />
              </svg>
            </button>

            <div className="flex items-center gap-2.5 min-w-0">
              <div className="lg:hidden w-7 h-7 rounded-lg bg-gradient-to-tr from-violet-500 to-cyan-400 flex items-center justify-center text-xs font-bold text-white shrink-0">
                J
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-white truncate">
                    Projects Assistant
                  </span>
                  <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full bg-violet-500/12 border border-violet-400/25 text-[10px] font-medium text-violet-200">
                    Simple → Deep Tech English
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {messages.length > 0 && (
              <button
                type="button"
                onClick={handleResetChat}
                disabled={isTyping}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/4 hover:bg-white/9 border border-white/10 text-xs font-medium text-zinc-200 transition cursor-pointer disabled:opacity-40"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                  <path d="M3 3v5h5" />
                </svg>
                <span>New Chat</span>
              </button>
            )}
          </div>
        </header>

        {/* Scrollable Stage */}
        <main className="flex-1 overflow-y-auto px-4 sm:px-6 py-6">
          <div className="max-w-3xl mx-auto min-h-full flex flex-col">
            {messages.length === 0 ? (
              /* Structured Welcome Hero State */
              <div className="my-auto py-4 space-y-6">
                <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 shadow-2xl">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-violet-500 via-indigo-500 to-cyan-400 flex items-center justify-center text-2xl font-bold text-white shadow-xl shadow-violet-500/25 shrink-0">
                      J
                    </div>
                    <div className="space-y-1.5">
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/12 border border-emerald-400/25 text-[11px] font-medium text-emerald-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        25 Projects Ready for Q&amp;A
                      </div>
                      <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                        Ask anything about Jagadeesh&apos;s Projects
                      </h1>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                    I&apos;m <strong className="text-white font-semibold">Jagadeesh.AI</strong>, dedicated exclusively to my{" "}
                    <strong className="text-white font-semibold">25 AI, RAG, and full-stack projects</strong>. Ask in{" "}
                    <span className="text-cyan-300 font-medium">simple English</span>,{" "}
                    <span className="text-cyan-300 font-medium">casual American English</span>, or{" "}
                    <span className="text-cyan-300 font-medium">hard technical English</span>—from beginner summaries to full tech stacks, architecture, and live links.
                  </p>
                </div>

                {/* Categorized Starter Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {STARTER_CARDS.map((card) => (
                    <button
                      key={card.title}
                      type="button"
                      disabled={isTyping}
                      onClick={() => handleSubmit(card.prompt)}
                      className="glass-card p-4 rounded-2xl text-left cursor-pointer disabled:opacity-50 group"
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md bg-violet-500/15 text-violet-200 border border-violet-400/25">
                          {card.badge}
                        </span>
                        <span className="text-zinc-500 group-hover:text-cyan-300 transition text-xs">→</span>
                      </div>
                      <h2 className="text-sm font-semibold text-white mb-1">{card.title}</h2>
                      <p className="text-xs text-zinc-400 leading-relaxed line-clamp-2">{card.prompt}</p>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              /* Active Conversation Messages */
              <div className="space-y-5 pb-4">
                {messages.map((msg) => {
                  const isUser = msg.role === "user";
                  return (
                    <div
                      key={msg.id}
                      className={`flex gap-3 animate-message-in ${isUser ? "justify-end" : "justify-start"}`}
                    >
                      {!isUser && (
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-violet-500 to-cyan-400 flex items-center justify-center text-xs font-bold text-white shrink-0 mt-0.5 shadow-md shadow-violet-500/20">
                          J
                        </div>
                      )}

                      <div className={`max-w-[88%] sm:max-w-[80%] space-y-1.5 ${isUser ? "items-end flex flex-col" : ""}`}>
                        <div
                          className={`rounded-2xl px-4 py-3 shadow-lg ${
                            isUser
                              ? "bg-gradient-to-br from-violet-600 to-indigo-600 text-white rounded-br-sm"
                              : msg.isError
                                ? "bg-rose-950/40 border border-rose-500/30 text-rose-100 rounded-bl-sm"
                                : "glass-panel text-zinc-100 rounded-bl-sm"
                          }`}
                        >
                          {isUser ? (
                            <p className="text-sm whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                          ) : (
                            <MarkdownMessage content={msg.content} />
                          )}
                        </div>

                        {/* Message Meta & Quick Actions */}
                        <div className="flex items-center gap-3 px-1 text-[11px] text-zinc-500">
                          <span>{msg.timestamp}</span>
                          {!isUser && !msg.isError && (
                            <button
                              type="button"
                              onClick={() => handleCopyMessage(msg.id, msg.content)}
                              className="inline-flex items-center gap-1 text-zinc-400 hover:text-zinc-200 transition cursor-pointer"
                            >
                              {copiedId === msg.id ? (
                                <>
                                  <span className="text-emerald-400">✓ Copied</span>
                                </>
                              ) : (
                                <span>Copy</span>
                              )}
                            </button>
                          )}
                          {msg.isError && msg.retryText && (
                            <button
                              type="button"
                              disabled={isTyping}
                              onClick={() => handleSubmit(msg.retryText!, msg.id)}
                              className="inline-flex items-center gap-1 text-rose-300 hover:text-white font-medium transition cursor-pointer"
                            >
                              ↻ Retry
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}

                {/* Thinking Indicator */}
                {isTyping && (
                  <div className="flex gap-3 justify-start animate-message-in">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-violet-500 to-cyan-400 flex items-center justify-center text-xs font-bold text-white shrink-0 mt-0.5">
                      J
                    </div>
                    <div className="glass-panel rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-3">
                      <div className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-violet-400 typing-dot" />
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 typing-dot" />
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 typing-dot" />
                      </div>
                      <span className="text-xs text-zinc-400">
                        Searching 25 projects &amp; crafting answer...
                      </span>
                    </div>
                  </div>
                )}

                {/* Contextual Follow-up Chips */}
                {showFollowUps && (
                  <div className="pl-11 flex flex-wrap gap-2 pt-1 animate-message-in">
                    {FOLLOW_UP_CHIPS.map((chip) => (
                      <button
                        key={chip.label}
                        type="button"
                        onClick={() => handleSubmit(chip.prompt)}
                        className="px-3 py-1.5 rounded-full bg-white/[0.04] hover:bg-violet-500/15 border border-white/10 hover:border-violet-400/40 text-xs text-zinc-300 hover:text-white transition cursor-pointer"
                      >
                        {chip.label}
                      </button>
                    ))}
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>
            )}
          </div>
        </main>

        {/* Bottom Composer Dock */}
        <ChatComposer
          value={inputValue}
          onChange={setInputValue}
          onSubmit={(text) => handleSubmit(text)}
          isTyping={isTyping}
        />
      </div>
    </div>
  );
}
