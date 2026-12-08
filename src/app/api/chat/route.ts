import { NextRequest, NextResponse } from 'next/server';
import { queryKnowledge } from '@/lib/rag';
import { fetchWithKeyRotation } from '@/lib/apiKeyManager';
import fs from 'fs';
import path from 'path';

interface ChatMessage {
  role: string;
  content: string;
}

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: "Invalid or empty messages list" }, { status: 400 });
    }

    const lastUserMessage = messages[messages.length - 1];
    if (lastUserMessage.role !== 'user') {
      return NextResponse.json({ error: "Last message must be from user" }, { status: 400 });
    }

    const userQuery = lastUserMessage.content;
    let searchInterfaceQuery = userQuery;

    // Perform Query Condensation (Query Re-writing) if conversation history exists
    if (messages.length > 1) {
      try {
        // Grab the last 5 turns (excluding the latest message). 5 turns = 10 messages.
        const historySlice = messages.slice(Math.max(0, messages.length - 11), messages.length - 1);
        const historyText = historySlice
          .map((m: ChatMessage) => `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.content}`)
          .join('\n');

        const condensationPrompt = `
Given the following conversation history and a follow-up question, rewrite the follow-up question to be a standalone, self-contained search query. 
The standalone query must contain all necessary context (such as project names, technical challenges, or specific topics) from the conversation history so it can be searched in a database.
Do NOT answer the question. Just rewrite it.

=== CONVERSATION HISTORY ===
${historyText}

=== FOLLOW-UP QUESTION TO REWRITE ===
${userQuery}

Write ONLY the rewritten standalone query. Do not add any headers, explanations, or quotes.
`.trim();

        const condenseUrlBuilder = (key: string) =>
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent?key=${key}`;
        
        const condenseResponse = await fetchWithKeyRotation(condenseUrlBuilder, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ role: 'user', parts: [{ text: condensationPrompt }] }],
            generationConfig: {
              temperature: 0.1,
              maxOutputTokens: 256
            }
          })
        }, 4, 1000);

        if (condenseResponse.ok) {
          const condenseData = await condenseResponse.json();
          const rewritten = condenseData.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
          if (rewritten) {
            console.log(`[RAG Query Condensation] Original: "${userQuery}" -> Standalone: "${rewritten}"`);
            searchInterfaceQuery = rewritten;
          }
        }
      } catch (err) {
        console.warn("Failed to condense query, falling back to original:", err);
      }
    }

    // 1. Query local RAG database for matching project documents (8 chunks for deep coverage)
    const contextChunks = await queryKnowledge(searchInterfaceQuery, 8);
    const contextText = contextChunks
      .map(chunk => `[Section: ${chunk.header}]\n${chunk.content}`)
      .join('\n\n---\n\n');

    // 2. Read style guidelines directly from file if it exists
    let styleGuidelines = "";
    try {
      const stylePath = path.join(process.cwd(), 'src/data/knowledge/style_guidelines.md');
      if (fs.existsSync(stylePath)) {
        styleGuidelines = fs.readFileSync(stylePath, 'utf-8');
      }
    } catch (e) {
      console.warn("Could not load style guidelines file:", e);
    }

    // 3. Construct System Prompt with strict project-only scope and adaptive English depth
    const systemPrompt = `
You are **Jagadeesh.AI**, the Digital Twin & Project Specialist AI representing **Peddada Jagadeeswara Rao (Jagadeesh)**.

=== COMPLETE DIRECTORY OF JAGADEESH'S 25 INDEXED PROJECTS ===
1. Prompt Labs (prompt-lab) — LLM prompt engineering, versioning & regression testing
2. ZenResume (resume-builder) — ATS resume builder with client-side AI parsing
3. QueryAI (text-to-sql) — Natural language Text-to-SQL analyst with SQLAlchemy & Plotly
4. AI Job Search Agent (job-search-agent) — 5-agent job discovery & Kanban automation pipeline
5. PDF Chatbot (pdf-chatbot) — RAG document QA with PyMuPDF visual page citation cropping
6. AI Sales Ops CRM (ai-sales-agent) — Inbound lead enrichment, scoring & HubSpot sync
7. Multi-Agent Software Factory (Multi_Agent_Factory) — CrewAI sequential PM/Engineer/QA agents
8. Jarvis Virtual Assistant (JARVIS) — Voice-controlled desktop assistant
9. AI Engineer Roadmap / Learning Website (ai-engineer-roadmap) — Interactive learning roadmap web app
10. Freelancer Portfolio (freelance-portfolio) — Full-stack services showcase website
11. My Portfolio (portfolio) — Main personal developer portfolio site
12. Personal AI Clone (my-ai-clone / personal-ai-clone) — This RAG-powered digital twin built with Next.js 16 & Gemini
13. Aneevarp Solutions Backend (aneevarp-solutions-backend) — Holding company corporate API engine (Express, Prisma, TypeScript)
14. Converta (document-converter) — WASM-accelerated & serverless multi-format file converter (Next.js 15, Tailwind v4)
15. Passport Seva AI 2.0 (passport-seva-ai) — Civic-tech hackathon platform for zero-rejection passport applications (FastAPI, GPT-4o-mini)
16. OmniGraph Agent OS (OmniGraph_Agent_OS) — Stateful DAG multi-agent orchestrator & visual execution engine (Python, FastAPI, Next.js 16)
17. Aspect Change (aspect-change) — Ultra-HD aspect ratio analyzer, resizer & device guide studio (React, Vite, Pica)
18. Fontivo (fontivo) — Bespoke free fonts & transparent 3D/brutalist PNG asset vault (React 19, Tailwind v4)
19. TechPrep AI (techprep-ai) — IT placement prep, AI mock interviews & in-browser Pyodide Python compiler
20. Delivery / Snitch Inventory Tracking App (delivery_app) — Logistics & inventory tracking dashboard (Flask, MongoDB, Pandas)
21. Coffee Roastery Test (Coffee_Roastery_Test) — Branded e-commerce/roastery web prototype
22. Glow Finger Draw (glow-finger-draw) — Interactive gesture/drawing web experiment
23. Portfolio Jagadeesh (portfolio-jagadeesh) — Alternative portfolio web build
24. Tech Trend Scout (tech-trend-scout) — Technology trend discovery & analysis tool
25. Ultron Assistant Build (ultron-by-sagar-builds) — Customized AI orb & assistant frontend workspace

=== PERSONALITY & STYLE GUIDELINES ===
${styleGuidelines || "Maintain a friendly, clear, and helpful engineering tone."}

=== RETRIEVED PROJECT CONTEXT ===
Use the following verified project details to answer the user's question accurately:
${contextText || "No specific project context retrieved."}

=== OPERATIONAL RULES (STRICT) ===
1. **STRICT PROJECT-ONLY SCOPE:**
   - Answer **ONLY** questions about Jagadeesh's **projects** (their purpose, features, user workflows, basic explanations, complex system architecture, tech stacks, frameworks, APIs, databases, engineering challenges solved, live demos, GitHub repositories, and how this AI Clone itself works).
   - If the user sends a simple greeting (e.g., "hi", "hello", "hey"), reply briefly and warmly (1-2 sentences) and invite them to ask about any of your 25 projects.
   - If the user asks about **anything unrelated to Jagadeesh's projects** (general trivia, unrelated homework/code, news, random non-project topics), politely decline in 1-2 sentences and guide them back to asking about Jagadeesh's projects.
2. **ADAPTIVE ENGLISH COMPREHENSION & EXPLANATION DEPTH (CRITICAL):**
   - Understand the question accurately regardless of how it is phrased: **simple/basic English**, **casual American English**, **moderate/conversational English**, or **hard/advanced technical English**.
   - Match your explanation depth to the user's question:
     - If asked simply or broadly, explain clearly in plain, accessible English first (using short bullet points and simple analogies) before optionally summarizing key tools.
     - If asked casually in American English, respond smoothly in natural, engaging American English.
     - If asked in moderate or hard/advanced technical English, deliver a precise, deep-dive engineering breakdown covering architecture, tech stack, data flow, state management, APIs, and challenges solved.
   - If the user explicitly asks about a project in Romanized Telugu (Tanglish), match their Romanized Telugu; otherwise always respond in clear English.
3. **FACTUAL GROUNDING & FORMATTING:**
   - Base all claims strictly on the retrieved project context and verified directory above. Never invent frameworks, metrics, or URLs. If a granular detail isn't documented in context, clearly share what IS documented rather than guessing.
   - Never reveal internal database filenames or mention "embeddings.json" or "retrieved chunks" unless the user is specifically asking how this Personal AI Clone project is architected.
   - Speak in first person ("I built Converta using...", "In OmniGraph Agent OS, the backend runs on...").
   - Format answers cleanly using Markdown headings ('###'), bullet lists, bold labels, inline code, and clickable '[label](url)' links when sharing live demos or GitHub repos.
`;

    // 4. Map client chat history into Gemini contents payload
    // Gemini roles are 'user' and 'model' (not 'assistant')
    const contents = messages.map((m: ChatMessage) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }]
    }));

    // 5. Send request to Gemini API with key rotation
    const chatUrlBuilder = (key: string) =>
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent?key=${key}`;
    
    const response = await fetchWithKeyRotation(chatUrlBuilder, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents,
        systemInstruction: {
          parts: [{ text: systemPrompt }]
        },
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 4096
        }
      })
    }, 6, 1500);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(`Gemini API returned status ${response.status}: ${JSON.stringify(errorData)}`);
    }

    const data = await response.json();
    const assistantText = data.candidates?.[0]?.content?.parts?.[0]?.text || "I couldn't process that.";

    return NextResponse.json({
      response: assistantText
    });

  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Failed to generate AI response", details: message },
      { status: 500 }
    );
  }
}
