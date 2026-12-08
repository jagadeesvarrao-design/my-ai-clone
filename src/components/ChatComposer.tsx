"use client";

import React, { useEffect, useRef, useState } from "react";

interface ChatComposerProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (text: string) => void;
  isTyping: boolean;
}

const QUICK_PROMPTS = [
  { label: "Simple English", text: "Explain your best projects in simple, beginner-friendly English." },
  { label: "American / Casual", text: "Yo, what's the coolest AI project you've built and how does it work?" },
  { label: "Hard Technical", text: "Break down the stateful DAG architecture and tech stack behind OmniGraph Agent OS." },
  { label: "All Live Links", text: "Share the live demo and GitHub links for your deployed projects." },
];

export default function ChatComposer({
  value,
  onChange,
  onSubmit,
  isTyping,
}: ChatComposerProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [showIdeas, setShowIdeas] = useState(false);

  // Auto-resize textarea height up to 140px
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 140)}px`;
  }, [value]);

  const handleSend = () => {
    if (!value.trim() || isTyping) return;
    onSubmit(value);
    setShowIdeas(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="relative px-4 sm:px-6 pb-4 pt-2 border-t border-white/8 bg-[#07060d]/85 backdrop-blur-xl">
      <div className="max-w-3xl mx-auto">
        {/* Prompt Ideas Popover */}
        {showIdeas && (
          <div className="mb-2.5 p-2.5 rounded-2xl glass-panel border border-white/12 shadow-2xl grid grid-cols-1 sm:grid-cols-2 gap-2">
            {QUICK_PROMPTS.map((item) => (
              <button
                key={item.label}
                type="button"
                disabled={isTyping}
                onClick={() => {
                  onSubmit(item.text);
                  setShowIdeas(false);
                }}
                className="text-left p-2.5 rounded-xl bg-white/4 hover:bg-white/8 border border-white/8 transition cursor-pointer disabled:opacity-50"
              >
                <span className="block text-[10px] font-semibold uppercase tracking-wider text-violet-300 mb-0.5">
                  {item.label}
                </span>
                <span className="block text-xs text-zinc-200 line-clamp-2">{item.text}</span>
              </button>
            ))}
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-end gap-2 p-2 rounded-2xl bg-white/[0.04] border border-white/12 focus-within:border-violet-500/60 focus-within:ring-2 focus-within:ring-violet-500/20 transition"
        >
          <button
            type="button"
            onClick={() => setShowIdeas((prev) => !prev)}
            aria-label="Toggle prompt ideas"
            title="Prompt ideas"
            className={`p-2.5 rounded-xl transition cursor-pointer shrink-0 ${
              showIdeas
                ? "bg-violet-500/25 text-violet-200 border border-violet-400/40"
                : "text-zinc-400 hover:text-white hover:bg-white/8"
            }`}
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
            </svg>
          </button>

          <textarea
            ref={textareaRef}
            rows={1}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask anything about Jagadeesh's 25 projects — simple, casual, or deep tech..."
            aria-label="Ask a question about Jagadeesh's projects"
            className="flex-1 bg-transparent resize-none py-2 px-1 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none max-h-[140px] leading-relaxed"
          />

          <button
            type="submit"
            disabled={!value.trim() || isTyping}
            aria-label="Send message"
            className="inline-flex items-center gap-1.5 bg-gradient-to-tr from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white rounded-xl px-4 py-2.5 text-sm font-medium transition shadow-lg shadow-violet-600/20 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
          >
            <span>Send</span>
            <svg
              aria-hidden="true"
              className="w-3.5 h-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m22 2-7 20-4-9-9-4Z" />
              <path d="M22 2 11 13" />
            </svg>
          </button>
        </form>

        <div className="mt-1.5 px-1 flex items-center justify-between text-[11px] text-zinc-500">
          <span>Enter to send · Shift+Enter for new line</span>
          <span className="hidden sm:inline">Answers scoped strictly to Jagadeesh&apos;s 25 projects</span>
        </div>
      </div>
    </div>
  );
}
