# AI Clone Technical Architecture & Benchmarks

This document outlines the underlying architecture, configurations, capabilities, and benchmarks of the Peddada Jagadeeswara Rao Digital Twin (AI Clone).

---

## 1. Core Language Model (LLM) Specifications

The clone is powered by the **Google Gemini 3.5 Flash** model, configured for high-speed, natural, and context-rich conversations.

### ⚙️ Generation Configuration
* **Model ID:** `models/gemini-3.5-flash`
* **Temperature:** `0.7` (The optimal balance for creative, natural Romanized Telugu messaging while retaining factual technical accuracy).
* **Max Output Tokens:** `4096` (Increased from 1024 to support lengthy Romanized Telugu and code responses without mid-sentence truncations).

### 🚀 Speed & Latency Metrics
* **Time to First Token (TTFT):** `~150ms – 250ms` (Streams responses almost instantly).
* **Tokens Per Second (TPS):** `~100 – 150+ tokens/sec` (Exceptional real-time generation speed).

### 🧠 Performance & Academic Benchmarks
The Gemini 3.5 Flash engine achieves state-of-the-art results on standard AI performance evaluations:

| Benchmark | Score | Capability Evaluated |
| :--- | :--- | :--- |
| **MMLU** *(Massive Multitask Language Understanding)* | **~81.5%** | Cross-disciplinary knowledge (STEM, Humanities, Social Sciences). |
| **HumanEval** *(Coding)* | **~80.2%** | Ability to write code from scratch. |
| **GPQA** *(PhD-level Reasoning)* | **~44.8%** | Advanced logical reasoning in physics, chemistry, and biology. |

---

## 2. Retrieval-Augmented Generation (RAG) System

To ground the clone in Jagadeesh's actual education, resume, and 24 local projects without hallucinations, it employs a custom-built local RAG pipeline.

### 🛰️ Vector Embeddings
* **Embedding Model:** `models/gemini-embedding-2`
* **Vector Dimensions:** `768` dimensions.
* **Similarity Metric:** **Cosine Similarity** to match search queries against the database:
  $$\text{Cosine Similarity} = \frac{\mathbf{A} \cdot \mathbf{B}}{\|\mathbf{A}\| \|\mathbf{B}\|}$$

### 🗄️ Database & Chunking Engine
* **Database Type:** **Local JSON Flat-File Vector Index** (`src/data/embeddings.json`). Extremely lightweight, zero-latency, and zero-cost hosting.
* **Chunking Strategy:** **Header-Based Semantic Chunking**. Files are parsed and split at Markdown header lines (`## ` or `### `). Source file names and section headers are prepended to each chunk, ensuring high search accuracy.
* **Retrieval Volume:** **Top 4** most relevant context chunks are retrieved and injected into the system prompt for every query.

---

## 3. Contextual Query Condensation (Query Reformulation)

To handle multi-turn chats where the user shifts topics or uses pronouns, the clone is equipped with an advanced **Query Condensation** pipeline.

### 🔄 The Mechanism
When a user asks a follow-up question, the vector database search would normally fail because standard queries lack context. The query condensation engine resolves this by rewriting the question.

* **Example:**
  * *Conversation History:* Chatting about "Prompt Labs".
  * *User Query:* "How did you design its layout?"
  * *Standalone Rewritten Query:* "How did you design the layout of Prompt Labs?"

### 🛠️ Execution Logic
* **History Depth:** Last **5 conversation turns** (up to 10 previous messages).
* **Smart Triggering:** Scans the latest query using regular expressions for reference words (e.g. *its, their, this, that, it, previous, before*). It only executes the condensation LLM if a pronoun is present, saving API rate limits.
* **API Resiliency:** If the model condensation call fails (e.g., due to a transient rate limit 429), it gracefully falls back to using the raw query, preventing the main application from crashing.
