# Project Deep Dive: Personal AI Clone (My AI Clone / Digital Twin)

## Overview
**Personal AI Clone (My AI Clone)** is an advanced, production-grade AI Digital Twin chatbot engineered by **Peddada Jagadeeswara Rao (Jagadeesh)**. The application acts as a digital twin of Jagadeesh, trained to speak in his exact conversational voice (supporting both Romanized Telugu / Tanglish and professional English), and capable of answering deep questions about his education, technical skills, resume, and 24 local projects.

---

## 🛠️ Technology Stack
* **Framework:** Next.js 16 (App Router & Turbopack), React 19, TypeScript
* **Styling:** Vanilla CSS3, Tailwind CSS, Glassmorphic Cyberpunk Design Tokens
* **Language Model (LLM):** Google Gemini 3.5 Flash (`models/gemini-3.5-flash`)
* **Vector Embeddings Model:** Google Gemini Embedding 2 (`models/gemini-embedding-2`, 768 dimensions)
* **Retrieval Mechanism:** Local RAG (Retrieval-Augmented Generation) using Cosine Similarity Vector Search
* **Key Management:** Round-Robin Multi-API Key Rotation Manager (`src/lib/apiKeyManager.ts`)
* **Query Processing:** Contextual Query Condensation (Query Reformulation)
* **Deployment & Hosting:** Vercel Production Serverless Edge Architecture

---

## 🚀 Key Architectural Features

### 1. Self-Aware Digital Twin Personality
The AI Clone IS Jagadeesh's digital persona. It speaks in first person ("my resume", "my projects", "my B-Tech degree at Miracle Educational Society"). It can answer questions about itself, its own RAG architecture, its LLM parameters (Temperature 0.7, Max Tokens 4096), and its benchmark evaluation scores (MMLU 81.5%, HumanEval 80.2%).

### 2. Bilingual Script Matching (Romanized Telugu / Tanglish)
* If a visitor chats in casual Romanized Telugu (e.g. *"ela vunnav ra mama", "ni projects cheppu"*), the clone responds 100% in Romanized Telugu (Tanglish).
* If a recruiter or visitor asks in English, the clone responds in clear, professional English.

### 3. Contextual Query Condensation (Query Reformulation)
Before running a vector search, the clone inspects the past **5 conversation turns** (10 messages). If a follow-up question uses pronouns (e.g., *"How did you build its layout?"*), it uses a low-temperature Gemini call to rewrite the prompt into a standalone query (e.g., *"How did you build the layout of Prompt Labs?"*) before running the vector search.

### 4. Local Vector-Based RAG Pipeline
* Reads Markdown knowledge files (`resume.md`, `projects.md`, `challenges.md`, `ai_clone_architecture.md`, `my_ai_clone_project.md`).
* Uses **Header-Based Semantic Chunking** (`##` and `###` tags).
* Stores 768-dimensional embeddings in a zero-latency local JSON flat-file index (`src/data/embeddings.json`).
* Runs Cosine Similarity search to extract the **Top 4** matching chunks for every user prompt.

### 5. Multi-API Key Rotation & Rate-Limit Resiliency
Uses a round-robin key manager (`src/lib/apiKeyManager.ts`) that rotates requests across multiple Gemini API keys (`GEMINI_API_KEY`, `GEMINI_API_KEY_2`, etc.). If an API key hits a `429 Too Many Requests` status, the engine automatically fails over to the next key without crashing the UI.

### 6. Live Clickable Project Links & Privacy UI
* Renders clickable markdown links into neon-styled HTML anchors (`<a target="_blank">`) directly in the chat UI.
* Conceals raw file explorer sidebars and source badges from end-users to keep the database private.

---

## 🔗 Live Links & Repository
* **Live Web App:** [https://my-ai-clone-kappa.vercel.app](https://my-ai-clone-kappa.vercel.app)
* **GitHub Repository:** [https://github.com/jagadeesvarrao-design/my-ai-clone](https://github.com/jagadeesvarrao-design/my-ai-clone)
