# Engineering Challenges & Solutions — Jagadeesh

During the design and construction of his portfolio projects, Jagadeesh faced several technical hurdles. Here are the core challenges and how he solved them:

---

## 1. Context Separation and State Retention in Multi-Agent Pipelines
* **The Project:** AI Job Search Agent Pipeline (`job-search-agent`).
* **The Challenge:** When coordinating 5 separate agents (Scout, Filter, Factory, Submission, Coach), passing large amounts of raw text (e.g. whole resumes and job listings) between serverless Next.js API endpoints led to high memory usage, API payload overhead, and stateless loss of session context.
* **The Solution:** Implemented a unified client-side Kanban board state stored in `LocalStorage`. Instead of passing the entire state through every API payload, only the active job ID, resume text, and specific task requirements are sent. The Next.js API routes act as stateless worker nodes, and the client-side state machine coordinates the transitions.

---

## 2. Preventing Hallucinations in Text-to-SQL Translations
* **The Project:** QueryAI (`text-to-sql`).
* **The Challenge:** Generating SQL queries from natural language often resulted in "syntax hallucinations" (using columns or tables that do not exist, or mixing dialect-specific functions, e.g. using `LIMIT` in Oracle SQL).
* **The Solution:** Built a dynamic **Schema Extractor** utilizing SQLAlchemy's inspector class. Before querying the LLM:
  1. The app automatically inspects the target database to extract tables, column names, data types, and primary/foreign key relationships.
  2. This database reflection context is compiled into a structured schema prompt.
  3. The prompt explicitly restricts the LLM to only select from the reflected tables/columns and specifies the detected SQL dialect (e.g. SQLite, PostgreSQL, Oracle).

---

## 3. Visual Verification in RAG Systems (Citation Snapping)
* **The Project:** PDF Chatbot (`pdf-chatbot`).
* **The Challenge:** In standard RAG systems, the chatbot answers from retrieved text chunks, but the user has to take the AI's word that the reference is correct. Reading raw text doesn't match the confidence of seeing the actual page location.
* **The Solution:** Engineered a custom **Visual Citation Engine** using PyMuPDF (`fitz`):
  1. The LLM is forced to return both the friendly text response and the verbatim string (`exact_quote`) used for reasoning.
  2. The backend opens the source PDF file and executes `page.search_for(exact_quote)` to locate the precise coordinate rectangle (`Rect`).
  3. If coordinates are found, the script crops a portion of the page around the bounding box (adding safety paddings) using `page.get_pixmap(clip=rect)`.
  4. The cropped visual snippet is converted to PNG, base64 encoded, and streamed to the frontend, displaying a visual snippet of the original document alongside the answer.

---

## 4. API Key Safety in Client-Side Web Apps
* **The Project:** ZenResume (`resume-builder`).
* **The Challenge:** In serverless or zero-dependency static web pages (which don't run a Node.js backend), embedding API keys in JavaScript exposes the key to anyone inspecting the network tab or source code.
* **The Solution:** Implemented client-side **XOR Obfuscation** to encode the API keys in the source files. While it is not a replacement for a secure backend, it successfully prevents simple automated scrapers and bots from reading keys in plain text. For production-level security, he also added fallback input forms allowing users to securely enter their own Google AI Studio keys stored locally in session storage.
