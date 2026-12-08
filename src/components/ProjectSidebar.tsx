"use client";

import React, { useMemo, useState } from "react";

export type ProjectCategory = "All" | "AI & Agents" | "Full-Stack" | "Tools";
export type ExplanationDepth = "simple" | "casual" | "technical";

export interface CatalogProject {
  id: string;
  name: string;
  tagline: string;
  category: Exclude<ProjectCategory, "All">;
  hasLive?: boolean;
}

const CATALOG_PROJECTS: CatalogProject[] = [
  { id: "OmniGraph Agent OS", name: "OmniGraph Agent OS", tagline: "Stateful DAG Multi-Agent Orchestrator", category: "AI & Agents" },
  { id: "Personal AI Clone", name: "Personal AI Clone", tagline: "RAG Digital Twin (Next.js 16 + Gemini)", category: "AI & Agents", hasLive: true },
  { id: "Prompt Labs", name: "Prompt Labs", tagline: "Prompt Versioning & Eval Playground", category: "AI & Agents", hasLive: true },
  { id: "QueryAI Text-to-SQL", name: "QueryAI (Text-to-SQL)", tagline: "Schema-Aware Natural Language SQL", category: "AI & Agents" },
  { id: "PDF Chatbot", name: "PDF Answering Bot", tagline: "RAG + Visual Page Citation Snapping", category: "AI & Agents", hasLive: true },
  { id: "AI Job Search Agent", name: "AI Job Search Agent", tagline: "5-Agent Job Discovery & Kanban Flow", category: "AI & Agents", hasLive: true },
  { id: "Passport Seva AI 2.0", name: "Passport Seva AI 2.0", tagline: "Civic-Tech Hackathon AI Assistant", category: "AI & Agents", hasLive: true },
  { id: "AI Sales Operations Agent", name: "AI Sales Ops CRM", tagline: "Lead Enrichment & HubSpot Automation", category: "AI & Agents", hasLive: true },
  { id: "Multi-Agent Software Factory", name: "Multi-Agent Factory", tagline: "CrewAI PM / Engineer / QA Pipeline", category: "AI & Agents" },
  { id: "Converta", name: "Converta (File Converter)", tagline: "WASM & Serverless Multi-Format Studio", category: "Full-Stack", hasLive: true },
  { id: "Aneevarp Solutions Backend", name: "Aneevarp Solutions API", tagline: "Corporate Venture & Holding Backend", category: "Full-Stack", hasLive: true },
  { id: "TechPrep AI", name: "TechPrep AI", tagline: "Placement Prep, Mock AI & Pyodide IDE", category: "Full-Stack" },
  { id: "ZenResume", name: "ZenResume Builder", tagline: "ATS Resume Studio + AI Parsing", category: "Full-Stack", hasLive: true },
  { id: "Delivery App", name: "Snitch Inventory App", tagline: "Flask + MongoDB Logistics Tracker", category: "Full-Stack" },
  { id: "Aspect Change", name: "Aspect Change Studio", tagline: "Ultra-HD Image Resizer & Cropper", category: "Tools" },
  { id: "Fontivo", name: "Fontivo Asset Vault", tagline: "50+ Free Fonts & Transparent PNGs", category: "Tools" },
  { id: "JARVIS", name: "Jarvis Voice Assistant", tagline: "Python Voice Desktop Automation", category: "Tools" },
  { id: "AI Engineer Roadmap", name: "AI Engineer Roadmap", tagline: "Interactive Tech Learning Platform", category: "Tools", hasLive: true },
];

interface ProjectSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  depthMode: ExplanationDepth;
  onDepthModeChange: (mode: ExplanationDepth) => void;
  onSelectProject: (prompt: string) => void;
  disabled?: boolean;
}

const DEPTH_LABELS: Array<{ id: ExplanationDepth; label: string; hint: string }> = [
  { id: "simple", label: "Simple", hint: "Plain English, zero jargon" },
  { id: "casual", label: "Casual US", hint: "Conversational walkthrough" },
  { id: "technical", label: "Hard Tech", hint: "Deep architecture & stack" },
];

export default function ProjectSidebar({
  isOpen,
  onClose,
  depthMode,
  onDepthModeChange,
  onSelectProject,
  disabled,
}: ProjectSidebarProps) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<ProjectCategory>("All");

  const filteredProjects = useMemo(() => {
    const q = search.trim().toLowerCase();
    return CATALOG_PROJECTS.filter((p) => {
      const matchesCat = category === "All" || p.category === category;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [search, category]);

  const buildPromptForProject = (projectName: string) => {
    if (depthMode === "simple") {
      return `Explain ${projectName} in simple, easy-to-understand English: what problem it solves, how it works, and share any live or GitHub links.`;
    }
    if (depthMode === "casual") {
      return `Hey, walk me through ${projectName}—what's the idea behind it, what tech stack did you use, and got any links?`;
    }
    return `Give me a detailed technical breakdown of ${projectName}: system architecture, full tech stack, key engineering decisions, and repository or live links.`;
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#090811]/95 backdrop-blur-xl border-r border-white/8 text-zinc-100">
      {/* Identity Card */}
      <div className="p-4 border-b border-white/8">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-violet-500 via-indigo-500 to-cyan-400 flex items-center justify-center font-bold text-base text-white shadow-lg shadow-violet-500/25 shrink-0">
              J
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-semibold text-white truncate">Jagadeesh.AI</h2>
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/25 text-[10px] font-medium text-emerald-300 shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  25 Projects
                </span>
              </div>
              <p className="text-[11px] text-zinc-400 truncate">Peddada Jagadeeswara Rao · AI & Full-Stack</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project explorer"
            className="lg:hidden p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/8 transition cursor-pointer"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Portfolio & Social Quick Links */}
        <div className="mt-3 grid grid-cols-3 gap-1.5">
          <a
            href="https://my-portfolio-five-mu-77.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg bg-white/4 hover:bg-white/9 border border-white/8 text-[11px] font-medium text-zinc-200 transition"
          >
            Portfolio ↗
          </a>
          <a
            href="https://github.com/jagadeesvarrao-design"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg bg-white/4 hover:bg-white/9 border border-white/8 text-[11px] font-medium text-zinc-200 transition"
          >
            GitHub ↗
          </a>
          <a
            href="https://www.linkedin.com/in/jagadeeswara-rao-peddada-652724270"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg bg-white/4 hover:bg-white/9 border border-white/8 text-[11px] font-medium text-zinc-200 transition"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>

      {/* Answer Style / Depth Selector */}
      <div className="px-4 py-3 border-b border-white/8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
            Explanation Depth
          </span>
          <span className="text-[10px] text-violet-300">
            {DEPTH_LABELS.find((d) => d.id === depthMode)?.hint}
          </span>
        </div>
        <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-white/4 border border-white/6">
          {DEPTH_LABELS.map((mode) => {
            const active = depthMode === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => onDepthModeChange(mode.id)}
                className={`py-1.5 px-2 rounded-lg text-[11px] font-medium transition cursor-pointer ${
                  active
                    ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-sm"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {mode.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Project Explorer Search & Filter */}
      <div className="px-4 pt-3 pb-2 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
            Explore Projects
          </span>
          <button
            type="button"
            disabled={disabled}
            onClick={() => {
              onSelectProject("List all 25 of your projects grouped by category with a short summary of each.");
              onClose();
            }}
            className="text-[11px] font-medium text-cyan-300 hover:text-cyan-200 transition cursor-pointer disabled:opacity-40"
          >
            View all 25 →
          </button>
        </div>

        <div className="relative">
          <svg
            aria-hidden="true"
            className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter projects or tech..."
            aria-label="Filter projects"
            className="w-full bg-white/4 border border-white/8 rounded-lg pl-8 pr-3 py-1.5 text-xs text-zinc-200 placeholder:text-zinc-500 focus:outline-none focus:border-violet-500/50 transition"
          />
        </div>

        <div className="flex gap-1 overflow-x-auto pb-0.5">
          {(["All", "AI & Agents", "Full-Stack", "Tools"] as ProjectCategory[]).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-2 py-1 rounded-md text-[10px] font-medium whitespace-nowrap transition cursor-pointer ${
                category === cat
                  ? "bg-violet-500/20 text-violet-200 border border-violet-400/35"
                  : "bg-white/3 text-zinc-400 border border-transparent hover:text-zinc-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Scrollable Project List */}
      <div className="flex-1 overflow-y-auto px-3 pb-4 space-y-1.5">
        {filteredProjects.length === 0 ? (
          <p className="text-xs text-zinc-500 text-center py-6">
            No matching projects in quick list—ask about it directly in chat!
          </p>
        ) : (
          filteredProjects.map((project) => (
            <button
              key={project.id}
              type="button"
              disabled={disabled}
              onClick={() => {
                onSelectProject(buildPromptForProject(project.name));
                onClose();
              }}
              className="w-full text-left p-2.5 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/[0.05] hover:border-violet-400/35 transition group cursor-pointer disabled:opacity-50"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-zinc-100 group-hover:text-white truncate">
                  {project.name}
                </span>
                {project.hasLive && (
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-400/25 shrink-0">
                    Live
                  </span>
                )}
              </div>
              <p className="text-[11px] text-zinc-400 truncate mt-0.5">{project.tagline}</p>
            </button>
          ))
        )}
      </div>

      {/* Scope Reminder Footer */}
      <div className="px-4 py-2.5 border-t border-white/8 bg-black/20 text-[11px] text-zinc-400">
        Dedicated to Jagadeesh&apos;s <span className="text-zinc-200 font-medium">25 software projects</span> — simple to hard technical Q&amp;A.
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Static Sidebar */}
      <aside className="hidden lg:block w-80 shrink-0 h-full">{sidebarContent}</aside>

      {/* Mobile Slide-Over Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />
          <div className="relative w-80 max-w-[86vw] h-full z-10">{sidebarContent}</div>
        </div>
      )}
    </>
  );
}
