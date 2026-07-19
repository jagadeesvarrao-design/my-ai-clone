# My AI Clone — Peddada Jagadeeswara Rao Digital Twin

An advanced, production-ready, and high-fidelity **AI Digital Twin Chatbot** built with **Next.js 16 (Turbopack)** and **TypeScript**. The clone is powered by Google's **Gemini 3.5 Flash** model and equipped with a custom **Retrieval-Augmented Generation (RAG)** search engine, allowing it to respond accurately to queries regarding projects, resume details, and education in the creator's conversational voice.

---

## 🚀 Key Features

* **Bilingual Language Matching (Tanglish Support):** Adapts dynamically to the user's script. If casual Romanized Telugu is typed, the clone responds fully in Romanized Telugu; if English is typed, it responds in English.
* **Contextual Query Condensation:** Automatically reformulates pronoun-heavy follow-up questions (e.g., *"How did you design its layout?"*) into standalone search queries based on the last 5 turns of conversation history.
* **Lightweight Local RAG Engine:** Uses a flat-file vector database (`embeddings.json`) storing semantic embeddings computed via `gemini-embedding-2`.
* **Zero-Hallucination Grounding:** Restricts responses strictly to verified documents. If a facts check fails, it casually prompts the user to add details.
* **Glassmorphic Cyber-Punk UI:** A sleek dark UI with neon-glowing gradients, custom hover interactions, and dynamic text streaming.
* **Concealed Data Privacy:** Excludes source citations, file sidebars, and admin dashboard controls from the end-user interface to keep the underlying database secure and clean.

---

## 📊 System Architecture

### 1. Conversation & RAG Search Flow
```mermaid
sequenceDiagram
    autonumber
    actor User
    participant UI as Chat UI (React Client)
    participant Server as Next.js API Route (/api/chat)
    participant DB as Vector DB (embeddings.json)
    participant Gemini as Gemini 3.5 Flash API

    User->>UI: Type: "How did you design its layout?" (history exists)
    UI->>Server: POST /api/chat { messages }
    Note over Server: Detects Contextual Reference Pronoun ("its")
    Server->>Gemini: Condense Query (Prompt + History)
    Gemini-->>Server: Standalone Query: "How was the layout of ZenResume designed?"
    Server->>Server: Compute Query Vector
    Server->>DB: Cosine Similarity Vector Search
    DB-->>Server: Return Top 4 Context Chunks
    Server->>Gemini: Generate Final Response (Prompt + History + RAG Context)
    Gemini-->>UI: Response stream / payload
    UI-->>User: Sleek streaming text bubble
```

### 2. Ingestion & Embedding Pipeline
```mermaid
flowchart TD
    A[markdown documents: resume, projects, challenges, specs] --> B[Header-Based Chunking split on ## or ###]
    B --> C[Compute 768-dim Vector Embeddings via gemini-embedding-2]
    C --> D[Add Pacing Delay 250ms & Exponential Backoff Retry]
    D --> E[Save to local flat-file index: embeddings.json]
```

---

## ⚙️ Technical Specifications & Hyperparameters

### Core Language Model
* **Model ID:** `models/gemini-3.5-flash`
* **Temperature:** `0.7` (Ideal balance of creativity/naturalness and factual safety).
* **Max Output Tokens:** `4096` (Prevents truncated multi-paragraph Romanized Telugu responses).

### RAG Specifications
* **Embedding Model:** `models/gemini-embedding-2` (768 dimensions).
* **Search Metric:** Cosine Similarity.
* **Retrieval Volume:** Top 4 matching chunks.

### Evaluation Benchmarks (Gemini 3.5 Flash)
* **MMLU (General Knowledge):** `~81.5%`
* **HumanEval (Coding Capability):** `~80.2%`
* **GPQA (PhD-level Reasoning):** `~44.8%`
* **Needle in a Haystack (NIAH):** `>99.8%` accuracy across the 1-Million token context window.

---

## 📁 Repository Structure
```
├── src/
│   ├── lib/
│   │   └── rag.ts              # Embeddings, Cosine Similarity search, and Markdown Chunking
│   ├── data/
│   │   ├── knowledge/          # Grounding knowledge files
│   │   │   ├── resume.md       # B-Tech education, skills, intermediate metrics
│   │   │   ├── projects.md     # Featured projects with Quick Links Reference Table
│   │   │   ├── challenges.md   # Architectural challenges solved
│   │   │   ├── style_guidelines.md  # Romanized Telugu guidelines & messaging examples
│   │   │   └── ai_clone_architecture.md # Clone technical specs sheet
│   │   └── embeddings.json     # Cached vector store of all 242 knowledge chunks
│   └── app/
│       ├── page.tsx            # Full glassmorphic dashboard with regex Markdown Link Parsing
│       ├── api/
│       │   ├── ingest/         # Database chunking and embedding route
│       │   └── chat/           # Query condensation and response generation route
```

---

## 🛠️ Installation & Getting Started

### 1. Prerequisites
Ensure you have **Node.js 18+** installed on your machine.

### 2. Install Dependencies
Clone the repository and install the dependencies:
```bash
npm install
```

### 3. Environment Setup
Create a `.env.local` file in the root directory:
```env
GEMINI_API_KEY="your-gemini-api-key-here"
```

### 4. Seed the Vector Cache
Start the local server and trigger the RAG indexing route to generate the vector embeddings index:
```bash
npm run dev
```
In a new terminal window or postman tool, trigger the ingestion POST endpoint:
```bash
# PowerShell
Invoke-RestMethod -Uri "http://localhost:3001/api/ingest" -Method Post

# Bash / Curl
curl -X POST http://localhost:3001/api/ingest
```
Upon success, `src/data/embeddings.json` will be written containing vector maps for all 242 semantic chunks.

### 5. Access the Interface
Open **[http://localhost:3001](http://localhost:3001)** in your web browser.
