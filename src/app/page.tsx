"use client";

import React, { useState, useEffect, useRef } from 'react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: "Hi ra! Ela vunnav? Nenu Jagadeesh AI Twin clone ni. I can talk about my projects, technical challenges I solved, or just chat casually in Romanized Telugu. Query me something!"
    }
  ]);
  
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Suggestions for quick prompting
  const suggestions = [
    { text: "Ela vunnav ra? Bagunnava?", label: "Casual Telugu Chat" },
    { text: "Tell me about your projects.", label: "Projects Portfolio" },
    { text: "How did you solve PDF rendering in the pdf-chatbot?", label: "Visual Citation Engine" },
    { text: "What did you build QueryAI Text-to-SQL for?", label: "QueryAI Details" }
  ];

  // Auto-scroll messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Submit message to Chat API
  const handleSubmit = async (text: string) => {
    if (!text.trim()) return;
    
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    try {
      const conversationHistory = [...messages, userMessage].map(m => ({
        role: m.role,
        content: m.content
      }));

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: conversationHistory })
      });

      const data = await response.json();

      if (response.ok) {
        setMessages(prev => [...prev, {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: data.response
        }]);
      } else {
        const isTelugu = /mama|ra|ela|bagunna|cheppu|ledhu|em|avunu|enti|chesa|chesi|vundi|unnavu|unna/i.test(text);
        const friendlyError = isTelugu
          ? "Sry ra mama! Network connect avvaledu. Okasari request malli pampi chudu mama!"
          : "Oops! I hit a quick network hiccup. Please try sending your query again!";
        
        setMessages(prev => [...prev, {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: friendlyError
        }]);
      }
    } catch (err) {
      const isTelugu = /mama|ra|ela|bagunna|cheppu|ledhu|em|avunu|enti|chesa|chesi|vundi|unnavu|unna/i.test(text);
      const friendlyError = isTelugu
        ? "Sry ra mama! Connection limit cross ayinatlundi. Okasari request malli pampi chudu mama!"
        : "Oops! I hit a connection issue. Please check your network and try again!";

      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: friendlyError
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  // Helper to parse markdown links [label](url) and return clickable React elements
  const renderMessageContent = (content: string) => {
    const markdownLinkRegex = /\[([^\]]+)\]\((https?:\/\/[^\s\)]+)\)/g;
    const parts = [];
    let lastIndex = 0;
    let match;

    while ((match = markdownLinkRegex.exec(content)) !== null) {
      if (match.index > lastIndex) {
        parts.push(content.substring(lastIndex, match.index));
      }
      
      const linkText = match[1];
      const linkUrl = match[2];
      
      parts.push(
        <a 
          key={match.index}
          href={linkUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-cyan-300 hover:text-cyan-100 underline decoration-cyan-400/50 hover:decoration-cyan-300 transition font-semibold"
        >
          {linkText}
        </a>
      );
      
      lastIndex = markdownLinkRegex.lastIndex;
    }

    if (lastIndex < content.length) {
      parts.push(content.substring(lastIndex));
    }

    return parts.length > 0 ? parts : content;
  };

  return (
    <div className="flex flex-col h-screen max-h-screen text-gray-100 overflow-hidden">
      
      {/* HEADER SECTION */}
      <header className="flex justify-between items-center px-6 py-4 glass-panel border-b border-white/10 z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-500 to-cyan-400 flex items-center justify-center font-bold text-lg text-white shadow-lg shadow-purple-500/20">
            J
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-cyan-300 bg-clip-text text-transparent">
              Jagadeesh.AI
            </h1>
            <p className="text-xs text-gray-400">Digital Twin & RAG Agent</p>
          </div>
        </div>

        {/* Small live pulse icon to indicate database is online */}
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span className="text-xs text-gray-400 font-medium">Clone Active</span>
        </div>
      </header>

      {/* MAIN CHAT AREA */}
      <div className="flex flex-1 overflow-hidden relative justify-center">
        
        <main className="w-full max-w-4xl flex flex-col h-full overflow-hidden">
          
          {/* Messages list */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            
            {messages.map(msg => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] md:max-w-[70%] rounded-2xl p-4 shadow-lg ${
                    msg.role === 'user'
                      ? 'bg-gradient-to-br from-purple-600 to-indigo-700 text-white rounded-br-none'
                      : 'glass-panel text-gray-100 rounded-bl-none border border-white/5'
                  }`}
                >
                  <p className="text-sm whitespace-pre-line leading-relaxed">
                    {renderMessageContent(msg.content)}
                  </p>
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="glass-panel text-gray-100 rounded-2xl rounded-bl-none border border-white/5 p-4 flex gap-1 items-center">
                  <span className="w-2 h-2 rounded-full bg-purple-400 typing-dot"></span>
                  <span className="w-2 h-2 rounded-full bg-purple-400 typing-dot"></span>
                  <span className="w-2 h-2 rounded-full bg-purple-400 typing-dot"></span>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestions Cards */}
          {messages.length === 1 && (
            <div className="px-6 mb-2 grid grid-cols-1 md:grid-cols-2 gap-3 w-full">
              {suggestions.map((s, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSubmit(s.text)}
                  className="glass-card p-3 rounded-xl text-left transition text-xs font-medium cursor-pointer"
                >
                  <span className="text-purple-300 block font-bold mb-0.5 text-[10px] uppercase tracking-wide">
                    {s.label}
                  </span>
                  <span className="text-gray-300">{s.text}</span>
                </button>
              ))}
            </div>
          )}

          {/* Input Box Bar */}
          <footer className="p-6 bg-black/10 border-t border-white/5">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSubmit(inputValue);
              }}
              className="flex gap-3"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask me about Jagadeesh's resume, projects, challenges, or type in Telugu..."
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-purple-500/50 transition"
              />
              <button
                type="submit"
                disabled={!inputValue.trim() || isTyping}
                className="bg-gradient-to-tr from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white rounded-xl px-5 py-3 text-sm font-semibold transition shadow-lg shadow-purple-500/10 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Send
              </button>
            </form>
          </footer>
        </main>

      </div>
    </div>
  );
}
