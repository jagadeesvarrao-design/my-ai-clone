# Deep Dive Portfolio — Projects & Local Repositories

This document contains a comprehensive breakdown of all local projects found in Jagadeesh's workspace directories, including their repository structures and README profiles.

---

## Project: ai-engineer-roadmap
* **Local Path:** `C:\Users\DELL\OneDrive\Desktop\PROJECTS\ai-engineer-roadmap`

### Codebase Directory Structure:
```
- 📄 data.js
- 📄 doc_ai_agents.md
- 📄 doc_ai_data.md
- 📄 doc_ai_dl.md
- 📄 doc_ai_llm.md
- 📄 doc_ai_math.md
- 📄 doc_ai_ml.md
- 📄 doc_ai_mlops.md
- 📄 doc_ai_nlp.md
- 📄 doc_ai_stats.md
- 📄 doc_da_excel.md
- 📄 doc_da_python.md
- 📄 doc_da_sql.md
- 📄 doc_da_viz.md
- 📄 doc_fs_db.md
- 📄 doc_fs_deploy.md
- 📄 doc_fs_django.md
- 📄 doc_fs_htmlcss.md
- 📄 doc_fs_js.md
- 📄 doc_pe_advanced.md
- 📄 doc_pe_agents.md
- 📄 doc_pe_basics.md
- 📄 doc_rrb_ga.md
- 📄 doc_rrb_math.md
- 📄 doc_rrb_reasoning.md
... (additional files omitted for brevity)
```

### Project Documentation (README):
# Curriculum Learning Ground 🚀

## 📖 About the Project

Curriculum Learning Ground is a comprehensive, self-hosted educational platform tailored for developers, engineers, and data scientists. The core goal of this project is to centralize high-quality, roadmap-driven curriculums (such as AI Engineering, Full Stack Development, and Data Analytics) into a single, interactive dashboard.

Instead of jumping between dozens of tutorials, tabs, and websites, this application offers an "all-in-one" distraction-free environment. You can track your long-term progress, read deeply technical markdown notes natively in the browser, and test your knowledge with dynamic AI-generated quizzes—all wrapped in a stunning Neumorphic (Soft UI) aesthetic.

## ✨ Features

- **🌓 Dark Mode Toggle:** Switch seamlessly between a bright Neumorphic UI and a sleek, deep-charcoal Dark Mode. Preferences are saved automatically.
- **📚 Deep Technical Notes:** Elaborate, beginner-friendly Markdown notes for every single topic.
- **🤖 AI-Powered Quizzes:** Dynamic quizzes generated on-the-fly by Google Gemini API to test your knowledge.
- **Dynamic Progress Tracking:** Visual progress bars automatically update as you check off curriculum tasks.
- **Embedded Document Reader:** A fully integrated Markdown reader with a dedicated "Dark Mode" modal for late-night reading without leaving the app.
- **Mermaid Diagram Support:** Technical notes automatically render complex architecture diagrams natively in the browser.
- **Modular Curriculum:** Easily expandable architecture allows you to add new learning roadmaps with zero structural changes.

## 🛠️ Technology Stack & Architecture

Here is a high-level overview of how the application is structured:

```mermaid
graph TD;
    %% Styling
    classDef frontend fill:#3182ce,stroke:#2b6cb0,stroke-width:2px,color:#fff,rx:8px,ry:8px;
    classDef backend fill:#38a169,stroke:#276749,stroke-width:2px,color:#fff,rx:8px,ry:8px;
    classDef ai fill:#805ad5,stroke:#553c9a,stroke-width:2px,color:#fff,rx:8px,ry:8px;
    classDef data fill:#dd6b20,stroke:#c05621,stroke-width:2px,color:#fff,rx:8px,ry:8px;

    UI[Frontend Client HTML/CSS/JS]:::frontend;
    Data[Curriculum Data data.js]:::data;
    MD[Markdown Notes .md]:::data;
    Server[Node.js / Express Backend]:::backend;
    Gemini[Google Gemini API]:::ai;

    UI -->|Loads Roadmap| Data;
    UI -->|Fetches Notes| MD;
    UI <-->|Requests Quiz| Server;
    Server <-->|Generates Questions| Gemini;
```

- **Frontend:** HTML5, CSS3 (Vanilla), JavaScript (ES6+)
- **Backend:** Node.js, Express.js
- **AI Integration:** `@google/genai` (Gemini API)
- **Markdown Parsing:** `marked.js`
- **Diagrams:** `mermaid.js`

## 🚀 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/jagadeesvarrao-design/learning-website-.git
   cd learning-website-
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up Environment Variables:**
   Create a `.env` file in the root directory and add your Google Gemini API key:
   ```env
   GEMINI_API_KEY=your_api_key_here
   PORT=3000
   ```

4. **Run the server:**
   ```bash
   node server.js
   ```

5. **Open the app:**
   Navigate to `http://localhost:3000` in your web browser.

## 📖 How to Use

1. **Select a Subject:** Use the personalization panel at the top to choose a curriculum (e.g., AI Engineering, Full Stack).
2. **Read Notes:** Click the "Read Notes" button on any topic to open the dark-mode document reader.
3. **Track Progress:** Check the circular checkboxes as you complete topics. The progress bar will automatically update.
4. **Take Quizzes:** Click "Take AI Quiz" to generate an assessment. Passing the quiz will automatically mark the topic as complete!

## 🤝 Contributing
Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

## 📝 License
This project is [MIT](https://choosealicense.com/licenses/mit/) licensed.

---


## Project: ai-sales-agent
* **Local Path:** `C:\Users\DELL\OneDrive\Desktop\PROJECTS\ai-sales-agent`

### Codebase Directory Structure:
```
- 📄 ai_agent.py
- 📄 app.py
- 📄 crm_manager.py
- 📄 Mentor_Project_Summary.md
- 📄 notifier.py
- 📄 README.md
- 📄 scraper.py
- 📂 templates/
    - 📄 index.html
- 📄 test.py
```

### Project Documentation (README):
# 🚀 AI Sales Operations Agent

![Python](https://img.shields.io/badge/Python-3.14-blue?logo=python)
![Flask](https://img.shields.io/badge/Flask-3.1.3-lightgrey?logo=flask)
![Gemini](https://img.shields.io/badge/Gemini-2.5_Flash-orange?logo=google)
![HubSpot](https://img.shields.io/badge/HubSpot-CRM-ff7a59?logo=hubspot)

An enterprise-grade, autonomous inbound lead processing engine. This system intercepts inbound leads (via web forms or webhooks), performs real-time web scraping, validates user identity to prevent fraud, and uses **Google Gemini 2.5 Flash** to score the lead and draft hyper-personalized outreach emails. Qualified leads are automatically pushed to **HubSpot CRM**, and high-value targets instantly trigger **Twilio WhatsApp** and **Gmail** alerts.

---

## 🏗️ System Architecture

The following diagram illustrates the data flow from lead ingestion to CRM synchronization and alerting.

```mermaid
graph TD
    User([End User]) -->|Submits Web Form| Flask[Flask App]
    ThirdParty([Zapier / Webflow]) -->|POST JSON| Webhook["/api/webhook"]
    Webhook --> Engine[Processing Engine]
    Flask --> Engine
    
    Engine --> Scraper[Web Scraper]
    Scraper -->|Extracts Company Data| Engine
    
    Engine --> AI[Gemini 2.5 AI]
    AI -->|Validates Identity, Scores Lead, Drafts Email| Engine
    
    Engine -->|If Fake Identity| Reject[Block Request & Return 400]
    Engine -->|If Valid Lead| CRM[HubSpot API]
    
    CRM -->|Upserts Contact & Note| DB[(HubSpot CRM)]
    
    Engine -->|If Score >= 70| Alerts{High-Value Trigger}
    Alerts -->|Yes| Email[Gmail Auto-responder]
    Alerts -->|Yes| WhatsApp[Twilio Notification]
```

---

## ✨ Core Features

- **Multi-Channel Ingestion:** Accepts leads via a beautiful frontend UI or headlessly via REST API webhooks.
- **Intelligent Web Scraping:** Automatically visits the lead's company website to extract their core business offerings.
- **AI Identity Verification:** Cross-references the lead's claimed role and name against their website's leadership team to automatically block impersonators.
- **Automated Lead Scoring:** Uses a strict 100-point B2B rubric to categorize leads into Hot, Warm, or Cold based on company size, role, and budget urgency.
- **Hyper-Personalization:** Gemini drafts a unique introductory email referencing specific data extracted from the company's website.
- **HubSpot Integration:** Creates or updates contacts seamlessly, preventing duplicates via 409 Conflict handling, and logs the AI analysis as a CRM Note.

---

## 🕵️ AI Anti-Fraud Workflow

To maintain CRM data integrity, the system employs a multi-stage identity verification process before any database mutation occurs.

```mermaid
flowchart TD
    Start[Lead Submitted] --> EmailCheck{Is Email B2B?}
    
    EmailCheck -->|Yes| Valid[Valid B2B Lead]
    EmailCheck -->|No Public Email| RoleCheck{Is Claimed Role C-Level?}
    
    RoleCheck -->|No| Reject1[Reject: Request Official Email]
    RoleCheck -->|Yes| Scrape[Scrape Provided Website]
    
    Scrape --> Match{Does Name Match Leadership?}
    Match -->|Yes or Not Listed| Valid
    Match -->|No| Reject2[Reject: Identity Fraud Detected]
    
    Valid --> Proceed[Proceed to Lead Scoring]
```

---

## ⚙️ Installation & Setup

### Prerequisites
- Python 3.10+
- Google Gemini API Key
- HubSpot Private App Token (with `crm.objects.contacts.write` and `crm.objects.notes.write` scopes)
- Twilio Account SID & Auth Token
- Gmail App Password

### 1. Clone the Repository
```bash
git clone https://github.com/your-org/ai-sales-agent.git
cd ai-sales-agent
```

### 2. Install Dependencies
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### 3. Environment Configuration
Create a `.env` file in the root directory and populate it with your credentials:
```env
GEMINI_API_KEY=your_gemini_key
HUBSPOT_ACCESS_TOKEN=pat-na1-...
TWILIO_ACCOUNT_SID=your_twilio_sid
TWILIO_AUTH_TOKEN=your_twilio_token
TWILIO_PHONE_NUMBER=whatsapp:+14155238886
YOUR_WHATSAPP_NUMBER=whatsapp:+1234567890
GMAIL_USER=your_email@gmail.com
GMAIL_APP_PASSWORD=your_app_password
```

### 4. Run the Application
```bash
python app.py
```
The application will start on `http://127.0.0.1:5000`.

---

## 🌐 API Reference

### `POST /api/webhook`

Ingest a lead programmatically from any third-party service.

**Request Body (JSON):**
```json
{
  "name": "Jane Doe",
  "email": "jane@enterprise.com",
  "company": "Enterprise Corp",
  "role": "VP of Engineering",
  "company_size": "500+",
  "website_url": "https://enterprise.com",
  "message": "We are looking to upgrade our infrastructure in Q3."
}
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "lead_score": 90,
  "status": "Processed"
}
```

**Fraud Rejection Response (400 Bad Request):**
```json
{
  "status": "error",
  "message": "Please use your official company email ID."
}
```

---

## ☁️ Deployment (Heroku / Render)

This application is fully container-ready and configured for PaaS deployment. 

1. Connect your repository to your PaaS provider.
2. The platform will automatically detect the `Procfile` and use `gunicorn` to serve the application.
3. Add your `.env` variables to the provider's Environment settings.
4. Deploy!

*(Note: The `app.py` is configured to dynamically bind to `$PORT` via `0.0.0.0` as required by cloud environments).*

---


## Project: AI_Code_Reviewer
* **Local Path:** `C:\Users\DELL\OneDrive\Desktop\PROJECTS\AI_Code_Reviewer`

### Codebase Summary (Auto-Generated):
No documentation or README file found for this project.

---


## Project: analytics-insight-extension
* **Local Path:** `C:\Users\DELL\OneDrive\Desktop\PROJECTS\analytics-insight-extension`

### Codebase Directory Structure:
```
- 📂 .vercel/
    - 📄 project.json
- 📄 background.js
- 📄 chart.min.js
- 📄 content.js
- 📄 index.html
- 📄 manifest.json
- 📄 popup.css
- 📄 popup.html
- 📄 popup.js
- 📄 test_data.html
```

### Codebase Summary (Auto-Generated):
No documentation found. Main entry file `index.html` detected with codebase starting as:
```
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Sales & Analytics Dashboard (Demo Page)</title>
  <style>
    :root {
      --bg: #090d16;
      --card-bg: #111827;
      --border: #1f2937;
      --text: #f3f4f6;
      --text-muted: #9ca3af;
      --primary: #3b82f6;
      --success: #10b981;
      --warning: #f59e0b;
      --danger: #ef4444;
    }
    body {
      background-color: var(--bg);
    
```

---


## Project: Coffee_Roastery_Test
* **Local Path:** `C:\Users\DELL\OneDrive\Desktop\PROJECTS\Coffee_Roastery_Test`

### Codebase Directory Structure:
```
- 📂 .venv/
    - 📂 Include/
    - 📂 Lib/
    - 📂 Scripts/
- 📂 app/
    - 📄 models.py
    - 📄 routes.py
    - 📂 templates/
    - 📄 __init__.py
- 📄 config.py
- 📂 instance/
- 📄 run.py
```

### Codebase Summary (Auto-Generated):
No documentation or README file found for this project.

---


## Project: freelance-portfolio
* **Local Path:** `C:\Users\DELL\OneDrive\Desktop\PROJECTS\freelance-portfolio`

### Codebase Directory Structure:
```
- 📂 assets/
- 📄 index.html
- 📄 README.md
- 📄 script.js
- 📄 style.css
```

### Project Documentation (README):
# Freelancer Portfolio

A professional portfolio website designed for a Freelance Tech Solutions Architect. It highlights various services, including App Development, Full Stack Development, CRM Management, UI/UX Design, and Resume Writing.

## Features
- **Responsive Design**: Adapts beautifully to mobile, tablet, and desktop screens.
- **3D Interactive Animations**: Powered by Vanilla-tilt.js, providing an engaging parallax effect on service and project cards.
- **Modern UI**: Clean layout with a dark theme, glassmorphism, and neon accents.
- **Contact Integration**: Uses Formspree for easy contact form submissions.

## Tech Stack
- HTML5
- CSS3 (Vanilla)
- JavaScript (Vanilla)
- Vanilla-tilt.js (for 3D animations)
- Particles.js (for background effects)

## Local Development
1. Clone this repository.
2. Open `index.html` in your web browser.
3. No build steps are required.

## Deployment
This project is ready to be deployed on platforms like Vercel, Netlify, or GitHub Pages. Just link the repository and deploy the root directory.

---


## Project: glow-finger-draw
* **Local Path:** `C:\Users\DELL\OneDrive\Desktop\PROJECTS\glow-finger-draw`

### Codebase Directory Structure:
```
- 📄 eslint.config.js
- 📄 index.html
- 📄 package-lock.json
- 📄 package.json
- 📄 postcss.config.js
- 📂 public/
- 📄 README.md
- 📂 src/
    - 📄 App.css
    - 📄 App.tsx
    - 📂 assets/
    - 📂 components/
    - 📂 hooks/
    - 📄 index.css
    - 📄 main.tsx
    - 📂 utils/
- 📄 tailwind.config.js
- 📄 tsconfig.app.json
- 📄 tsconfig.json
- 📄 tsconfig.node.json
- 📄 vite.config.ts
```

### Project Documentation (README):
# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

---


## Project: JARVIS
* **Local Path:** `C:\Users\DELL\OneDrive\Desktop\PROJECTS\JARVIS`

### Codebase Directory Structure:
```
- 📄 agent_module.py
- 📄 ai_module.py
- 📄 automation_module.py
- 📄 benchmark_jarvis.py
- 📄 check_deps.py
- 📄 check_models.py
- 📄 config.py
- 📄 contact_module.py
- 📄 dashboard.py
- 📄 fix_my_key.py
- 📄 generate_report.py
- 📄 identity.py
- 📄 jarvis.py
- 📄 JARVIS_Complete_Manual.md
- 📄 jarvis_gui.py
- 📄 JARVIS_Guide.md
- 📂 JARVIS_Memory_OLD/
- 📄 jarvis_reminders.json
- 📄 JARVIS_Website_Builder_Efficiency_Report.md
- 📄 logger_module.py
- 📄 memory_moduler.py
- 📄 mic_test.py
- 📄 opencode.json
- 📄 proactive_module.py
- 📄 README.md
... (additional files omitted for brevity)
```

### Project Documentation (README):
<div align="center">
  <h1>🤖 JARVIS v3.0</h1>
  <p><strong>A Next-Generation Autonomous Voice Assistant, Web Designer & Multi-Agent Orchestrator</strong></p>

  [![Python](https://img.shields.io/badge/Python-3.11%20%7C%203.12-blue.svg)](https://www.python.org/)
  [![CrewAI](https://img.shields.io/badge/CrewAI-Multi--Agent%20Orchestrator-orange.svg)](https://github.com/joaomdmoura/crewAI)
  [![Ollama](https://img.shields.io/badge/Ollama-Local%20Primary%20Brain-blue.svg)](https://ollama.com/)
  [![Gemini API](https://img.shields.io/badge/Google-Gemini%202.5%20Pro%20%2F%20Flash-green.svg)](https://deepmind.google/technologies/gemini/)
  [![License](https://img.shields.io/badge/License-MIT-purple.svg)](LICENSE)
</div>

---

JARVIS is a next-generation local AI orchestrator. It functions as an intelligent desktop assistant with voice control, persistent semantic memory, computer vision, and local operating system automation. 

Furthermore, JARVIS is integrated with a **CrewAI Software Engineering Department** and a **Local Single-page Web Designer** capable of parsing, styling, and writing code directly to your local environment.

---

## 📐 System Architecture

JARVIS leverages a dual-path code generation pipeline and a self-healing local Flask execution controller:

### 1. Dual-Path Code Generation Pipeline
This flowchart illustrates how triggers distinguish between the local single-page visual generator and the multi-agent CrewAI software factory, applying style randomizations, and compiling outputs inside the `PROJECTS` directory:

```mermaid
graph TD
    User([User Voice/Text Command]) --> Route{Trigger Router}
    
    Route -->|"build a webpage..."| Webpage[Local Single-page Web Designer]
    Route -->|"build a website..."| CrewAI[CrewAI Multi-Agent Factory]
    
    Webpage --> RandWeb[Randomize Style Archetype<br>Stark / Cyberpunk / Obsidian / Matrix / Synthwave]
    RandWeb --> CompileWeb[Compile HTML & Inline CSS]
    CompileWeb --> SaveWeb[Save to PROJECTS/<topic>_Webpage/index.html]
    SaveWeb --> PreviewWeb[Launch Local Browser Preview]
    
    CrewAI --> PM[Product Manager Agent<br> competitor trends + SRS]
    PM --> Code[Senior Software Engineer Agent<br>writes code files]
    Code --> QA[QA Reviewer Agent<br>audits & polishes code]
    QA --> SaveWebs[Save to PROJECTS/<project_name>]
    SaveWebs --> Boot[Boot Flask Server & Seed DB]
```

### 2. Self-Healing & Port-Clearing Process
During full-stack development, JARVIS handles occupied port conflicts, reads stderr logs from Werkzeug reloaders, and performs surgical self-healing LLM patches to recover from circular imports or DB schema updates:

```mermaid
sequenceDiagram
    participant J as JARVIS Master
    participant P as Port check (Port 5000)
    participant S as Flask Server
    participant L as Telemetry / Log file
    
    J->>P: Check if Port 5000 is occupied
    alt Port occupied
        P->>J: Lingering PID found
        J->>J: Terminate process tree using psutil
    end
    J->>S: Boot "run.py" using sys.executable
    S->>L: Redirect stdout/stderr to log file
    alt Server Crashes (5s window)
        L->>J: Read crash log traceback
        J->>J: Parse implicated python files
        J->>J: Call LLM Self-Healing Model for surgical code fixes
        J->>J: Write fixed files to workspace
        J->>S: Restart Flask server
    else Server Healthy
        J->>User: Announce "Server online on http://127.0.0.1:5000"
    end
```

---

## 🌟 Key Features

### 🏢 Multi-Agent Software Factory (CrewAI Integration)
By saying *"Jarvis, build a website..."*, JARVIS launches an isolated background thread that controls a multi-agent developer crew:
* **Product Manager**: Analyzes competitor trends using live search engines and drafts a Software Requirements Specification (SRS) mapping features and user flows.
* **Senior Software Engineer**: Translates the SRS into raw Python Flask backend frameworks, SQL Alchemy database configurations, and Tailwind CSS templates.
* **QA Auditor**: Scans file syntax and fixes circular import bugs.
* **Real-time Status Voiceover**: JARVIS speaks phase updates in real time (PM trends check, coder file writing, QA reviews) along with time-throttled micro-reporting logs, ensuring you know exactly what is happening under the hood.

### 🎨 Visual Theme Randomization
To guarantee no two website or webpage builds look identical, JARVIS applies dynamic design constraints:
* **Webpages**: Selects randomly from 5 pre-made responsive stylesheet classes (Stark Industries, Cyberpunk Grid, Minimalist Obsidian, Emerald Matrix, Synthwave Sunset) and spawns interactive decorative elements.
* **Websites**: Injects dynamic aesthetic guidelines (Neo-Brutalism, Glassmorphism, Cozy Pastels, Retro Synthwave, Obsidian Minimalist, etc.) into the AI code generator prompts and PM specifications, forcing custom color palettes and typography scales.

### 🗣️ Multilingual Voice & Dynamic Language Routing
* **Telugu Voice Detection & Auto-Translation**: Automatically detects Telugu script (`[\u0C00-\u0C7F]`) in user voice commands, dynamically switching the TTS voice engine to the localized Telugu voice (`te-IN-MohanNeural`).
* **Bidirectional Speech Translation**: Integrates robust translation pipelines to translate incoming Telugu speech commands into structured English instructions for JARVIS's intent router, and then translate the English response back to natural conversational Telugu script before speaking.
* **Dynamic Language Switcher**: Supports voice triggers such as *"speak in telugu"*, *"speak in hindi"*, etc., dynamically remapping voices to appropriate regional neural voice models (supporting Telugu, Hindi, Bengali, Tamil, Kannada, Malayalam, Marathi, Urdu, Gujarati, and English).

### 🌐 Local-First Architecture with Cloud Fallbacks (Ollama, Gemini & ChatGPT)
* **Local Ollama as Primary Brain**: To prevent API rate-limits and cloud dependency, JARVIS uses local Ollama as the primary provider for both general conversation and software coding tasks.
* **Conversational Fallback Chain**: If local Ollama is offline or returns an error during a general conversation query, JARVIS gracefully falls back to:
  1. **Google Gemini Key Pool**: Auto-rotates between a pool of API keys (configured via a comma-separated list under `GEMINI_API_KEY`).
  2. **ChatGPT Fallback**: If the Gemini pool is exhausted, it falls back to OpenAI's `gpt-4o-mini` (fast, token-capped direct REST payload).
* **Strict Offline Coding (Safety & Rate-Limit Shield)**: Software development, code generation, and CrewAI website builds are routed **strictly** to the local Ollama coding model (`qwen2.5-coder:7b` or as configured via `OLLAMA_CODING_MODEL`). To prevent cloud quota consumption and enforce codebase privacy, coding tasks are **never** allowed to fallback to cloud APIs.
* **Self-Healing Auto-Start**: If the local Ollama server is offline when requested, JARVIS automatically locates and launches the `ollama.exe` server in the background (hidden window) and polls the port (`11434`) for up to 15 seconds to ensure it is fully initialized before proceeding.
* **Bypass Key Rotation**: When completely offline, JARVIS detects network/DNS connection errors and immediately bypasses Gemini key rotation to prevent terminal log clutter, relying entirely on the local brain.
* **Offline Standby Controls**: System level overrides (like *"go to sleep"* or *"standby"*) bypass both local and cloud LLMs entirely, ensuring immediate execution.

### 🧠 Persistent Vector Memory (ChromaDB)
When commanded to *"Remember that..."*, JARVIS encodes the knowledge into vector embeddings using a local `SentenceTransformer` model and stores it inside ChromaDB. This permits semantic recall across desktop execution loops.

### 📹 Multi-Modal Recording Suite
Includes a background-threaded `RecorderAgent` capable of running video capture, audio recording, and screen captures on demand.

### 📨 Communication & Automation Controllers
* **Email Suite**: Drafts emails, launches file-picker dialogs for attachments, and sends them via SMTP SSL.
* **WhatsApp Linker**: Automatically targets numbers, encodes messages, and opens the native Windows WhatsApp app to send.

### ⚡ Performance, Diagnostics & Atomic Telemetry
* **Atomic Logs Database**: Employs atomic write transactions (`os.replace`) to prevent concurrency locks or JSON database corruption between the PyQt5 HUD threads, Proactive Monitor daemon, and the Streamlit dashboard server.
* **Fast Path Detection**: Dynamic `find_spec` scans bypass slow subprocess checks for optional heavy dependencies (e.g. PyTorch, ChromaDB, Silero VAD) on environments where they are not installed, maintaining instant start times.
* **API Key Pool Diagnostics**: Includes `fix_my_key.py` to recursively test connectivity, listing active generative model access scopes for each key in `config.API_KEYS_POOL`.

### 👤 Dynamic Operator Persona & Self-Improvement (Cognitive Engine)
* **Silent Self-Learning & Profile Tracking**: Analyzes conversational turns in the background to automatically classify the operator's style (brief, detailed, witty, formal, technical) and favorite topics (coding, shopping, system automation, etc.), persisting them silently to `memory.json`.
* **Complexity-Based Response Length Constraints**: Dynamically assesses query complexity. General chit-chat or simple facts are constrained to exactly 3–6 lines, while complex technical/programming queries are strictly restricted to less than 12 lines (max 11 lines total, excluding empty lines) using a post-generation compression or manual truncation step.
* **Streamlit HUD Persona Center**: Renders the detected operator style and a frequency chart of favorite topics on the STREAMLIT dashboard.
* **Vocal Persona & Identity Controls**:
  - *"tell me about yourself"* -> Speaks a butler-style introduction derived from codebase file scans and capabilities manual.
  - *"show my profile"* / *"who am i to you"* -> Speaks the operator style and favorite topics summary report.
  - Codebase structural self-awareness -> Answers questions about files, skill count, and capabilities manual dynamically.

### 🛍️ Indian Store Shopper Agent & Checkout Automation
* **Indian E-Commerce Target**: Suffixes search queries with `"price India"` and whitelists only Indian stores (`amazon.in`, `flipkart.com`, `croma.com`, `reliance-digital.in`, etc.).
* **Verified Safe Domain Filtering**: Filters website reputation using search and Gemini reviews analysis to exclude scam sites, formatting all prices in Rupees (Rs.).
* **Playwright Automated Checkout**: Automatically spawns a visible Playwright Chrome session, navigates to the cheapest verified retailer, adds the item to the cart, proceeds to checkout, and pauses at the payment screen for secure completion.

---

## 📂 Project Structure

```
assistent/
│
├── jarvis.py              # Main Orchestration Loop (The CEO)
├── jarvis_gui.py          # PyQt5 HUD Dashboard & User Interface Overlay
├── agent_module.py        # Workers: MemoryAgent, NewsAgent, ProjectAgent, BrowserAgent
├── ai_module.py           # Model Wrapper & Google GenAI API Router
├── speech_module.py       # SpeechRecognizer (optimized Voice ear)
├── automation_module.py   # Windows UI Automation (pywinauto, pyautogui)
├── contact_module.py      # Contact directory & phone/email lookups
├── config.py              # System Settings (DOTENV integration)
├── fix_my_key.py          # API Key Pools Diagnostics Tool
├── check_deps.py          # System Dependency Audit Script
├── wakeup_jarvis.bat      # Startup sequence bootloader
├── requirements.txt       # Project Dependencies
│
└── skills/                # 🔌 Plugin-based Dynamic Skills Engine
    ├── email_skill.py        # Secure SMTP Email & attachments
    ├── media_skill.py        # YouTube music & OS media controls
    ├── recorder_skill.py     # Video, audio, and screen recording
    └── whatsapp_skill.py     # WhatsApp Desktop messaging automation
```

### 🆕 Key Upgrades in Version 3.0
* **Plugin-based Dynamic Skills Architecture**: Heavy core modules extracted from `jarvis.py` into dynamically loaded skill plugins in `skills/`.
* **Zero-Lag Asynchronous Biometric Load**: Deferred SpeechBrain model loading and Pygame mixer initialization to background threads, dropping cold startup time significantly.
* **Import-Time Deadlock Prevention**: De-registered concurrent module imports at load-time to prevent PyQt5 and Pygame mixer thread deadlocks.
* **Global Regex Caching**: Cached compiled regular expression matching patterns for Indian scripts and user intents to save CPU cycles.


---

## 🚀 Setup & Installation

### Prerequisites
* **Windows OS**
* **Python 3.11** (recommended to match the virtual environment configuration)
* Google Gemini API Key

### Installation

1. **Clone the Repository:**
   ```powershell
   git clone https://github.com/jagadeesvarrao-design/JARVIS.git
   cd JARVIS
   ```

2. **Configure your Virtual Environment:**
   ```powershell
   python -m venv .venv
   .venv\Scripts\activate
   ```

3. **Install Requirements:**
   ```powershell
   pip install -r requirements.txt
   ```

4. **Setup Environment Variables:**
   Create a `.env` file in the root directory:
   ```env
   # Single or comma-separated list of Gemini API keys for auto-rotation
   GEMINI_API_KEY=first_key_here,second_key_here,third_key_here
   GITHUB_TOKEN=your_github_token_here
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_gmail_app_password
   ```

5. **Advanced Configuration (config.py):**
   Open [config.py](file:///c:/Users/DELL/OneDrive/Desktop/assistent/config.py) to customize your AI model settings:
    * `CONVERSATION_PROVIDER`: Set to `"gemini"` to use the cloud Gemini pool as the primary conversational brain (falling back to local Ollama on failure), or `"ollama"` to use local Ollama as the primary brain.
   * `CODING_PROVIDER`: Set to `"ollama"` to route all coding and website generation tasks strictly to local Ollama (no cloud fallback allowed), or `"gemini"` for cloud-based code generation.
   * `OLLAMA_MODEL`: The local model used for general-purpose conversation (defaults to `"llama3:latest"`).
   * `OLLAMA_CODING_MODEL`: The local model used for coding tasks (defaults to `"qwen2.5-coder:7b"`).

6. **Start JARVIS:**
   ```powershell
   .\wakeup_jarvis.bat
   ```

---

## 🛡️ License
This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

---


## Project: job-search-agent
* **Local Path:** `C:\Users\DELL\OneDrive\Desktop\PROJECTS\job-search-agent`

### Codebase Directory Structure:
```
- 📄 AGENTS.md
- 📄 CLAUDE.md
- 📄 next-env.d.ts
- 📄 next.config.ts
- 📄 package-lock.json
- 📄 package.json
- 📂 public/
    - 📂 resumes/
- 📄 README.md
- 📂 src/
    - 📂 app/
    - 📂 lib/
- 📄 tsconfig.json
```

### Project Documentation (README):
# 🚀 AI Job Search Agent Pipeline

An autonomous, end-to-end AI agent pipeline designed to automate the grueling process of finding, filtering, applying, and preparing for jobs. Built with Next.js, Tailwind CSS, Google Gemini, and SerpApi.

![Dashboard Preview](https://via.placeholder.com/1200x600.png?text=AI+Job+Search+Agent+Dashboard)

## ✨ Features & The 5-Agent Architecture

This application operates using five specialized AI agents that seamlessly hand off tasks to one another via an interactive Kanban Board:

1. **Agent A (Scout):** 
   - Scrapes Google Jobs in real-time via **SerpApi**.
   - Bypasses duplicates and pulls in live job postings tailored to your desired role and location.
   - Cleans and formats results natively into your "New Matches" column.

2. **Agent B (Filter):** 
   - Reads your uploaded **PDF Resume** and compares it against unscored Job Descriptions.
   - Uses **Google Gemini 2.5 Flash** to generate a highly accurate "Match Score" (%) to help you prioritize your applications.

3. **Agent C (Factory):** 
   - Dynamically writes highly compelling, professional **Cover Letters**.
   - Extracts your *actual* Name, Email, and Phone Number from your PDF resume (no `[Your Name]` placeholders).
   - Tailors the tone to be human-like, avoiding robotic AI clichés.

4. **Agent D (Submission):** 
   - Acts as a smart workflow manager. 
   - Automatically copies your tailored cover letter to your clipboard and opens the direct application portal. 
   - Falls back to a targeted Google search if the company hides their direct link.
   - Moves the job seamlessly across your Kanban board (e.g., from "New Matches" to "Applied").

5. **Agent E (Coach):** 
   - A fully interactive **Mock Interview Chatbot**.
   - Gemini adopts the persona of the Hiring Manager for the specific company you are applying to.
   - Context-aware: Asks you technical and behavioral questions based on *both* the Job Description and your Resume.
   - Evaluates your typed answers in real-time and provides feedback.

## 🔄 Agent Pipeline Workflow

The flowchart below demonstrates the autonomous execution, user data parsing, and sequential agent task handoffs that occur dynamically via the local Kanban Board:

```mermaid
graph TD
    %% Styling
    classDef scout fill:#eff6ff,stroke:#3b82f6,stroke-width:2px,color:#1e3a8a;
    classDef filter fill:#fef2f2,stroke:#ef4444,stroke-width:2px,color:#7f1d1d;
    classDef factory fill:#f0fdf4,stroke:#22c55e,stroke-width:2px,color:#064e3b;
    classDef submission fill:#faf5ff,stroke:#a855f7,stroke-width:2px,color:#581c87;
    classDef coach fill:#fffbeb,stroke:#f59e0b,stroke-width:2px,color:#78350f;
    classDef system fill:#f8fafc,stroke:#64748b,stroke-width:2px,color:#0f172a;

    %% Elements
    User["👤 User Profile<br/>(Desired Role, Location, Resume PDF)"]
    Kanban["📋 Interactive Kanban Board<br/>(Local Storage State)"]

    subgraph Pipeline ["5-Agent Pipeline & Kanban Flow"]
        AgentA["🔍 Agent A: Scout<br/>(SerpApi Google Jobs)"]
        AgentB["🎯 Agent B: Filter<br/>(Gemini 2.5 Flash Match Scoring)"]
        AgentC["🏭 Agent C: Factory<br/>(Gemini 2.5 Cover Letter Creator)"]
        AgentD["⚡ Agent D: Submission<br/>(Clipboard & Direct Link Redirect)"]
        AgentE["💬 Agent E: Coach<br/>(Gemini Mock Interview Bot)"]
    end

    %% Flow
    User -->|Define Targets & Upload Resume| Kanban
    Kanban -->|Trigger Scout| AgentA
    AgentA -->|Scrapes & Cleans Postings| Kanban

    Kanban -->|Trigger Filter| AgentB
    AgentB -->|Analyzes Resume & Job Details| AgentB
    AgentB -->|Calculates Match Score %| Kanban

    Kanban -->|Trigger Factory| AgentC
    AgentC -->|Extracts Personal Info & Drafts Tailored Cover Letter| Kanban

    Kanban -->|Apply for Job| AgentD
    AgentD -->|Auto-copies Cover Letter & Opens Portal| Kanban
    AgentD -->|Move Card to Applied Column| Kanban

    Kanban -->|Practice Interview| AgentE
    AgentE -->|Acts as Hiring Manager using Resume & Job Context| AgentE
    AgentE -->|Interactive Chat & Real-Time Feedback| User

    class AgentA scout;
    class AgentB filter;
    class AgentC factory;
    class AgentD submission;
    class AgentE coach;
    class User,Kanban system;
```

## 🛠️ Tech Stack

* **Frontend:** Next.js (App Router), React, TypeScript, Tailwind CSS
* **Backend:** Next.js Route Handlers (Serverless APIs)
* **AI Engine:** Google Gemini (`@google/genai` SDK)
* **Web Scraping:** SerpApi (Google Jobs API)
* **State Management:** React Hooks + LocalStorage
* **File Uploads:** Local file system handling for PDF parsing

## 🚀 Getting Started

### Prerequisites
* Node.js 18+
* A [Gemini API Key](https://aistudio.google.com/)
* A [SerpApi Key](https://serpapi.com/)

### Installation

1. Clone the repository:
   \`\`\`bash
   git clone https://github.com/jagadeesvarrao-design/ai-job-search-agent.git
   cd ai-job-search-agent
   \`\`\`

2. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

3. Set up environment variables:
   Create a \`.env.local\` file in the root directory and add your keys:
   \`\`\`env
   GEMINI_API_KEY=your_gemini_key_here
   SERP_API_KEY=your_serpapi_key_here
   \`\`\`

4. Run the development server:
   \`\`\`bash
   npm run dev
   \`\`\`

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 💡 How to Use

1. **Setup Profile:** Navigate to the `/profile` page, enter your desired role, location, and upload your PDF resume.
2. **Scout Jobs:** Go to the `/dashboard` and click **"Run Scout Agent"**.
3. **Filter & Score:** Click **"Run Filter Agent"** to score your matches.
4. **Prepare & Apply:** Click on any job card to generate a Cover Letter, practice an Interview, or directly Apply!

## 📜 License
This project is open-source and available under the MIT License.

---


## Project: Multi_Agent_Factory
* **Local Path:** `C:\Users\DELL\OneDrive\Desktop\PROJECTS\Multi_Agent_Factory`

### Codebase Directory Structure:
```
- 📂 .venv/
    - 📂 Lib/
    - 📂 Scripts/
- 📄 agents.py
- 📄 custom_tools.py
- 📄 main.py
- 📄 README.md
- 📄 tasks.py
```

### Project Documentation (README):
<div align="center">
  <h1>⚙️ Autonomous Multi-Agent Software Factory</h1>
  <p><strong>A CrewAI-Powered Automated Software Development Pipeline</strong></p>

  [![Python](https://img.shields.io/badge/Python-3.12-blue.svg)](https://www.python.org/)
  [![uv](https://img.shields.io/badge/uv-Lightning%20Fast-purple.svg)](https://github.com/astral-sh/uv)
  [![CrewAI](https://img.shields.io/badge/CrewAI-Multi--Agent-orange.svg)](https://github.com/joaomdmoura/crewAI)
  [![Gemini](https://img.shields.io/badge/Google-Gemini%202.5%20Flash-green.svg)](https://deepmind.google/technologies/gemini/)
</div>

<br>

This project is a state-of-the-art **Multi-Agent Orchestration System** built using the `CrewAI` framework. Instead of relying on single, zero-shot LLM prompts to write code, this factory utilizes a "Crew" of highly specialized AI agents that collaborate, research, write, and review code sequentially to produce production-ready software autonomously.

---

## 🌟 The AI Crew

The factory employs three distinct AI Agents, each with specific roles, goals, and tools:

1. **🧑‍💼 Senior Product Manager**
   * **Role:** Gathers requirements and writes the Software Requirements Specification (SRS).
   * **Tools Equipped:** `WebSearchTool` (Uses DuckDuckGo to browse the live internet for current 2026 trends, modern frameworks, and best practices).

2. **👨‍💻 Senior Python Engineer**
   * **Role:** Reads the PM's SRS and writes robust, PEP-8 compliant code.
   * **Tools Equipped:** `FileWriteTool` (Autonomously creates directories and writes the final `.py`, `.html`, or `.css` files directly to the local hard drive).

3. **🕵️‍♂️ QA Reviewer**
   * **Role:** Audits the engineer's code for edge cases, security vulnerabilities, and logic flaws before final deployment.

## 🔄 Sequential Collaboration Workflow

The multi-agent crew executes tasks sequentially. Requirements gathered by the Product Manager flow into the Python Engineer's workspace, and the output is audited by the QA reviewer before being deployed locally:

```mermaid
graph TD
    %% Styling
    classDef pm fill:#eff6ff,stroke:#3b82f6,stroke-width:2px,color:#1e3a8a;
    classDef eng fill:#f0fdf4,stroke:#22c55e,stroke-width:2px,color:#064e3b;
    classDef qa fill:#faf5ff,stroke:#a855f7,stroke-width:2px,color:#581c87;
    classDef storage fill:#ecfdf5,stroke:#10b981,stroke-width:2px,color:#064e3b;
    classDef interface fill:#f8fafc,stroke:#64748b,stroke-width:2px,color:#0f172a;

    %% Elements
    Trigger["🚀 CLI Trigger / Subprocess Call<br/>(e.g., JARVIS Voice Assistant)"]
    Args["📥 Input Parameters<br/>(--topic & --dir)"]

    subgraph Crew ["CrewAI Collaborative Execution"]
        PM["🧑‍💼 Senior Product Manager<br/>(Goal: Define requirements & write SRS)"]
        WebSearch["🔍 Web Search Tool<br/>(DuckDuckGo trend research)"]
        
        ENG["👨‍💻 Senior Python Engineer<br/>(Goal: Read SRS & write robust PEP-8 code)"]
        FileWriter["💾 File Write Tool<br/>(Writes source files to local drive)"]
        
        QA["🕵️‍♂️ QA Reviewer<br/>(Goal: Audit code for security, logic & style)"]
    end

    OutDir["📁 Destination Directory<br/>(Production-ready software)"]

    %% Flow
    Trigger --> Args
    Args --> PM
    PM <-->|Search current 2026 trends| WebSearch
    PM -->|Generates SRS Context| ENG
    ENG <-->|Writes files sequentially| FileWriter
    FileWriter -.->|Create files/directories| OutDir
    ENG -->|Submits Code Context| QA
    QA -->|Reviews & validates code| ENG
    QA -->|Approves final layout| OutDir

    class PM pm;
    class ENG eng;
    class QA qa;
    class WebSearch,FileWriter storage;
    class Trigger,Args,OutDir interface;
```

---

## 🏗️ Architecture

The project is highly modular, ensuring scalable and clean code:

*   **`main.py`:** The master orchestrator. It parses CLI arguments, initializes the environment, binds the agents to their tasks, and kicks off the sequential Crew execution.
*   **`agents.py`:** Defines the system prompts, backstories, and LLM bindings (LiteLLM / Gemini 2.5) for the agents.
*   **`tasks.py`:** Defines the sequential workflow. Output from the PM's task is automatically fed as context into the Engineer's task.
*   **`custom_tools.py`:** Contains custom Python functions decorated with `@tool` that give the agents their internet and file-system capabilities.

---

## 🚀 How to Run

This project relies on `uv`, a blazingly fast Python package manager, to maintain a strict Python 3.12 environment (bypassing native OS limitations).

### 1. Installation
Clone the repository and install the dependencies utilizing `uv`:
```bash
git clone https://github.com/jagadeesvarrao-design/Multi_Agent_Factory.git
cd Multi_Agent_Factory
uv sync
```

### 2. Configure API Keys
Create a `.env` file in the root directory:
```env
GEMINI_API_KEY=your_google_api_key_here
```

### 3. Execution
You can run the factory from the command line by passing in a project topic and an output directory.
```bash
uv run main.py --topic "Build a modern portfolio website" --dir "C:/Path/To/Output/Folder"
```
Sit back and watch the agents collaborate in your terminal!

---

## 🔌 Microservice Integration
This Factory is specifically designed to be called as an isolated subprocess. It can be integrated into larger Voice Assistants (like JARVIS) allowing them to offload heavy software engineering tasks to this dedicated Microservice without encountering dependency conflicts.

## 📄 License
This project is licensed under the MIT License - see the LICENSE file for details.

---


## Project: Multi_PDF_Chat_App
* **Local Path:** `C:\Users\DELL\OneDrive\Desktop\PROJECTS\Multi_PDF_Chat_App`

### Codebase Summary (Auto-Generated):
No documentation or README file found for this project.

---


## Project: NEW PROJECT2
* **Local Path:** `C:\Users\DELL\OneDrive\Desktop\PROJECTS\NEW PROJECT2`

### Codebase Directory Structure:
```
- 📄 app.js
- 📄 index.html
- 📄 mock-data.js
- 📄 styles.css
- 📄 templates.js
```

### Codebase Summary (Auto-Generated):
No documentation found. Main entry file `index.html` detected with codebase starting as:
```
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>InvoiceLite - Smart Invoice Manager</title>
  <meta name="description" content="A lightweight, premium invoice management app for micro and small businesses. Create, track, reconcile, and download searchable vector PDFs in minutes.">
  <link rel="stylesheet" href="styles.css">
</head>
<body>

  <div class="app-layout">
    
    <!-- UNIFIED RESPONSIVE
```

---


## Project: pdf-chatbot
* **Local Path:** `C:\Users\DELL\OneDrive\Desktop\PROJECTS\pdf-chatbot`

### Codebase Directory Structure:
```
- 📂 chroma_db/
    - 📂 756474ca-e80f-4555-a68f-cde146dff3ab/
- 📂 frontend/
    - 📄 index.html
    - 📄 script.js
    - 📄 style.css
- 📄 list_models.py
- 📄 main.py
- 📄 README.md
- 📂 temp_pdfs/
- 📄 test_api.py
- 📄 test_quota.py
- 📂 utils/
    - 📄 rag_engine.py
- 📄 vercel.json
```

### Project Documentation (README):
# Intellidoc: AI Document Assistant

A full-stack, AI-powered conversational assistant that allows you to upload, analyze, and chat with your documents (PDF, Word, Text). Built with FastAPI, LangChain, Google Gemini, and vanilla HTML/CSS/JS.

![UI Preview](./preview.png)

## 🌟 Key Features

- **Multi-Format Support**: Upload and analyze PDFs (`.pdf`), Word Documents (`.docx`), and Plain Text (`.txt`).
- **Conversational Memory & Persona**: The AI is programmed to act as a friendly, conversational assistant rather than a robotic Q&A machine, complete with rich HTML formatting and markdown integration.
- **Precise Image Cropping**: When asking questions about a PDF, the AI extracts the exact verbatim quote it used to answer you, physically scans the PDF to locate the coordinates of that text, and displays a perfectly cropped bounding-box snippet of the document alongside its answer.
- **Embedded Hyperlink Extraction**: Native text extraction often misses hidden hyperlinks. This engine uses PyMuPDF to physically extract embedded URIs from PDFs and feeds them into the AI context window, allowing the AI to generate clickable `<a>` tags in its responses.
- **Glassmorphism UI**: A gorgeous, modern, dark-mode user interface utilizing CSS backdrop-filters, micro-animations, and dynamic visual states.

## 🚀 Architecture

This application is split into two layers:
1. **Frontend**: Static HTML, CSS, and JS. Designed to be deployed on static hosting providers like Netlify or Vercel.
2. **Backend API**: A Python FastAPI server that handles document parsing, vector embedding, and LLM orchestration. Designed to be deployed on Python hosting providers like Render, Heroku, or Railway.

### Tech Stack
- **Backend Framework**: FastAPI & Uvicorn
- **AI & Orchestration**: LangChain, Google Gemini Pro 2.5 Flash, Gemini Embeddings
- **Vector Database**: FAISS (Local Persisted)
- **Document Processing**: PyMuPDF (`fitz`), `python-docx`
- **Frontend**: Vanilla JS, Vanilla CSS, FontAwesome

## 🔄 System Workflow

The following flowchart details how Intellidoc processes documents, indexes vector embeddings, handles user queries, and crops precise bounding box image snippets:

```mermaid
graph TD
    %% Styling
    classDef client fill:#eef2f7,stroke:#3b82f6,stroke-width:2px,color:#1e3a8a;
    classDef server fill:#f5f3ff,stroke:#8b5cf6,stroke-width:2px,color:#4c1d95;
    classDef storage fill:#ecfdf5,stroke:#10b981,stroke-width:2px,color:#064e3b;
    classDef model fill:#fffbeb,stroke:#f59e0b,stroke-width:2px,color:#78350f;

    subgraph Client ["Client Layer (HTML/CSS/JS)"]
        UI["💻 User Interface<br/>(Glassmorphism Web Page)"]
    end

    subgraph Server ["Server Layer (FastAPI API)"]
        Parser["📄 PyMuPDF & python-docx<br/>(Document Parser)"]
        Splitter["✂️ Text Splitter<br/>(RecursiveCharacterTextSplitter)"]
        Embedder["🔢 Gemini Embeddings API<br/>(models/gemini-embedding-2)"]
        RAG["🧠 RAG Orchestrator<br/>(LangChain Chain)"]
        Cropper["📷 Snippet Cropper<br/>(PyMuPDF get_pixmap)"]
    end

    subgraph Storage ["Storage Layer"]
        Faiss["🗄️ FAISS Vector Index<br/>(Local Persisted DB)"]
        TempPDF["📁 Temp Storage<br/>(Uploaded Documents)"]
    end

    subgraph Gemini ["Google Gemini AI"]
        LLM["🤖 Gemini 2.5 Flash<br/>(JSON Output Mode)"]
    end

    %% Document Upload Flow
    UI -->|1. Upload Files| Parser
    Parser -->|2. Store Temp Copies| TempPDF
    Parser -->|3. Extract Text & Hyperlinks| Splitter
    Splitter -->|4. Chunked Text| Embedder
    Embedder -->|5. Generate Vectors| Faiss

    %% Query Flow
    UI -->|6. Ask Question| RAG
    RAG -->|7. Vector Query| Faiss
    Faiss -->|8. Fetch Context Chunks| RAG
    RAG -->|9. Send Question & Context| LLM
    LLM -->|10. Return JSON Response - Answer and Exact Quote| RAG
    RAG -->|11. Locate Quote in PDF| Cropper
    TempPDF -->|12. Load PDF Page| Cropper
    Cropper -->|13. Render Cropped Snippet - Base64 PNG| RAG
    RAG -->|14. Complete JSON Response| UI

    class UI client;
    class Parser,Splitter,Embedder,RAG,Cropper server;
    class Faiss,TempPDF storage;
    class LLM model;
```

## 🛠️ Local Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/pdf-chatbot.git
cd pdf-chatbot
```

### 2. Setup the Python Environment
Install the required backend dependencies:
```bash
pip install -r requirements.txt
```

### 3. Add API Keys
Create a `.env` file in the root directory and add your Google Gemini API Key:
```env
GOOGLE_API_KEY="your-gemini-api-key-here"
```

### 4. Run the Backend Server
Start the FastAPI server using Uvicorn:
```bash
python -m uvicorn main:app --port 8002 --reload
```
The backend will be available at `http://127.0.0.1:8002`.

### 5. Run the Frontend
Simply open `frontend/index.html` in your web browser, or use a tool like VSCode Live Server. 
*Note: Make sure `API_URL` in `script.js` points to your active backend port (`8002`).*

## 📦 Deployment Guide

To put this website on the public internet, follow these steps:

### Backend Deployment (Render / Railway)
1. Push this repository to GitHub.
2. Create a new Web Service on [Render](https://render.com/).
3. Connect your GitHub repository.
4. Set the Build Command: `pip install -r requirements.txt`
5. Set the Start Command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
6. Add your `GOOGLE_API_KEY` to the Environment Variables settings.
7. Once deployed, copy the live Render URL (e.g., `https://pdf-chatbot-backend.onrender.com`).

### Frontend Deployment (Netlify)
1. Open `frontend/script.js` and change `const API_URL = 'http://127.0.0.1:8002';` to your new live backend URL.
2. Create an account on [Netlify](https://www.netlify.com/).
3. Drag and drop the `frontend` folder directly into Netlify's manual deploy dashboard (or link it via GitHub and set the publish directory to `frontend`).
4. Your beautiful website is now live!

---
*Developed with ❤️ using AI*

---


## Project: portfolio
* **Local Path:** `C:\Users\DELL\OneDrive\Desktop\PROJECTS\portfolio`

### Codebase Directory Structure:
```
- 📂 assets/
- 📄 index.html
- 📄 README.md
- 📄 script.js
- 📄 style.css
```

### Project Documentation (README):
# 💻 AI, Python & Data Specialist - Personal Portfolio

A sleek, responsive, and recruiter-friendly personal portfolio website designed with a **premium dark neon theme** and smooth micro-interactions. Tailored to represent skills in **Python Scripting, AI Prompt Engineering, Data Analytics, and SQL database systems**.

## ✨ Features & Upgrades

- **Premium Visual Theme**: Deep, modern `#030712` canvas utilizing a three-color neon gradient highlight (`Blue` ➔ `Purple` ➔ `Pink`) and customized system scrollbars.
- **Dynamic Subtitle Typewriter**: native JavaScript typing animation highlighting specialized roles.
- **Ambient Cursor Trail**: An interactive follower trail circle that smoothly tracks mouse coordinates and reacts dynamically to clickable targets.
- **Scroll Progress Tracker**: A visual horizontal bar at the top of the viewport indicating the user's scroll progression.
- **Recruiter Scannable layout**:
  - **Quick Stats Bar**: A 2-column details card on the *About Me* section showing immediate profile insights.
  - **Mini Technology Badges**: Organically organized skill sets grouped into Python, AI, Data, and SQL categories.
  - **Credentials Panel**: A dedicated grid card next to education to highlight certifications and academic milestones.
- **Particles Background**: Elegant drifting particles powered by lightweight `particles.js`.

---

## 🛠️ Project Showcases Included

1. **Prompt Labs**: An innovative platform designed for writing, tuning, and testing LLM instructions.
2. **Resume Builder**: A dynamic web application that formats clean, professional resume templates.
3. **QueryAI Text-to-SQL**: An NLP tool that translates natural language commands into executable SQL statements.
4. **Jarvis Virtual Assistant**: A Python-based, voice-controlled virtual helper communicating with external APIs.

---

## 🚀 Local Setup & Development

To open the project locally, you don't need any complex frameworks or build dependencies. Simply clone the repository and run:

1. **Clone the repository**:
   ```bash
   git clone https://github.com/jagadeesvarrao-design/portfolio.git
   ```
2. **Open index.html**:
   Double click the `index.html` file or run it via a local static server extension in your editor (e.g., Live Server in VS Code).

---

## 📬 Contact & Channels

- **Email**: [jagadeevarrao@gmail.com](mailto:jagadeevarrao@gmail.com)
- **LinkedIn**: [Jagadeeswara Rao Peddada](https://www.linkedin.com/in/jagadeeswara-rao-peddada-652724270)
- **GitHub**: [@jagadeesvarrao-design](https://github.com/jagadeesvarrao-design)

---


## Project: portfolio-jagadeesh
* **Local Path:** `C:\Users\DELL\OneDrive\Desktop\PROJECTS\portfolio-jagadeesh`

### Codebase Directory Structure:
```
- 📄 index.html
- 📄 script.js
- 📄 style.css
```

### Codebase Summary (Auto-Generated):
No documentation found. Main entry file `index.html` detected with codebase starting as:
```
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Jagadeesh Pisiniki | Portfolio</title>
    <meta name="description" content="Portfolio of Jagadeesh Pisiniki, B.Tech Computer Science Graduate.">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <!-- Background Blur 
```

---


## Project: prompt labs
* **Local Path:** `C:\Users\DELL\OneDrive\Desktop\PROJECTS\prompt labs`

### Codebase Summary (Auto-Generated):
No documentation or README file found for this project.

---


## Project: prompt-lab
* **Local Path:** `C:\Users\DELL\OneDrive\Desktop\PROJECTS\prompt-lab`

### Codebase Directory Structure:
```
- 📄 AGENTS.md
- 📂 app/
    - 📂 api/
    - 📄 globals.css
    - 📄 layout.tsx
    - 📂 login/
    - 📄 page.tsx
    - 📂 projects/
    - 📄 providers.tsx
    - 📂 settings/
- 📄 CLAUDE.md
- 📂 components/
    - 📄 api-integration-modal.tsx
    - 📂 charts/
    - 📄 diff-viewer.tsx
    - 📄 experiment-creator.tsx
    - 📄 modal.tsx
    - 📄 navbar.tsx
    - 📄 onboarding-tour.tsx
    - 📄 test-panel.tsx
    - 📄 version-sidebar.tsx
- 📄 implementation_plan.md
- 📂 lib/
    - 📄 csv-parser.ts
    - 📄 db.ts
... (additional files omitted for brevity)
```

### Project Documentation (README):
# 🧪 PromptLab

> **A Professional Prompt Engineering Workspace** · Version Control, Sandbox Playgrounds, Visual Diffs, Secure Multi-tenant Environments, and Scientific A/B Testing for AI Prompts.

---

[![Next.js](https://img.shields.io/badge/Next.js-16.2-blueviolet?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.0-blue?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/Prisma-5.22-teal?style=flat-square&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-v4-38bdf8?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![NextAuth](https://img.shields.io/badge/NextAuth.js-v4-cyan?style=flat-square&logo=nextauth&logoColor=white)](https://next-auth.js.org/)
[![Gemini](https://img.shields.io/badge/Gemini-API-orange?style=flat-square&logo=google&logoColor=white)](https://deepmind.google/technologies/gemini/)

PromptLab bridges the gap between ad-hoc prompt writing and systematic, data-backed prompt engineering. By bringing software engineering best practices—like Git-like version control, batch regression testing, multi-tenant workspace isolation, and automated quality grading—to prompt design, PromptLab gives AI engineers the workspace they need to build robust, predictable, and cost-effective LLM pipelines.

---

## ✨ Key Features

### 🕒 1. Git-like Version Control
*   **Decoupled Prompts:** Move your prompts out of your code files and manage them in a dedicated repository database.
*   **Systematic Commits:** Save every prompt template modification as a unique version with a descriptive commit log.
*   **State Tagging:** Manage your prompt lifecycles with tag states (`draft` ➔ `staging` ➔ `production`).
*   **Visual Side-by-Side Diffs:** Review exactly what changed between any two prompt versions using an elegant, color-coded visual diff viewer.

### 🎛️ 2. Dynamic Sandbox Playgrounds
*   **Auto-extracted Variables:** Automatically parses dynamic placeholders in curly braces `{variable_name}` inside user templates on keypress.
*   **Granular Parameter Adjustments:** Control temperature, max token limits, and system instruction overrides.
*   **Detailed Analytics:** Track latency (ms), prompt/completion token count, and estimated dollar costs instantly for every query execution.

### 🧪 3. Advanced A/B Regression Testing
*   **Scientific Comparisons:** Evaluate and compare two prompt versions side-by-side across a custom dataset.
*   **LLM-as-a-Judge Evaluation:** Uses `gemini-2.0-flash-lite` to automatically grade the output quality of both versions on a 1.0 to 5.0 scale.
*   **Custom Grading Rubrics:** Write specific grading rules per experiment (e.g. *"Grade 5 if output includes the word 'pirate', 1 if not"*).
*   **Dual Metrics Comparison:** View aggregated comparative graphs (averaging latency, token counts, costs, and quality scores) powered by Recharts.

### 🔒 4. Robust Multi-tenant Security
*   **NextAuth.js Integration:** Complete OAuth (Google) and Credential-based Guest Demo authentication layers.
*   **Object-Level Authorization (BOLA Protection):** Strict backend session validation prevents cross-tenant data leaks. Users can only access and modify their own projects, prompts, versions, and experiments.
*   **Token-Based API Keys:** Securely generate and revoke client secret keys to authorize external service integrations.

### 🚀 5. Dynamic Deployment API
*   **Live Injection:** Retrieve prompt templates at runtime via a lightweight API route.
*   **Dynamic Releases:** Instantly update prompts in your production backend applications by changing the `production` tag in the PromptLab dashboard—no code redeployments required!

## 🔄 Prompt Lifecycle & A/B Testing Workflow

The diagram below represents the end-to-end workflow of PromptLab, tracking how prompts are drafted, commited, dynamically deployed, and scientifically evaluated using LLM-as-a-Judge regression testing:

```mermaid
graph TD
    %% Styling
    classDef flowUser fill:#eff6ff,stroke:#3b82f6,stroke-width:2px,color:#1e3a8a;
    classDef flowEngine fill:#faf5ff,stroke:#a855f7,stroke-width:2px,color:#581c87;
    classDef flowDB fill:#ecfdf5,stroke:#10b981,stroke-width:2px,color:#064e3b;
    classDef flowAPI fill:#fffbeb,stroke:#f59e0b,stroke-width:2px,color:#78350f;
    classDef flowExternal fill:#fef2f2,stroke:#ef4444,stroke-width:2px,color:#7f1d1d;

    User["👤 Prompt Engineer"]

    subgraph Sandbox ["1. Sandbox Playground"]
        PromptEdit["✍️ Edit Prompt Template<br/>e.g. {variable_name}"]
        VarExtract["📋 Auto-Extract Variables"]
        TestRun["⚡ Run Single Evaluation"]
        Analytics["📊 Cost, Latency & Token Analytics"]
        
        PromptEdit --> VarExtract
        VarExtract --> TestRun
        TestRun --> Analytics
    end

    subgraph Versioning ["2. Git-like Version Control"]
        CommitPrompt["💾 Commit Version<br/>(System instructions, template, parameters)"]
        TagState["🏷️ Tag Lifecycle State<br/>(draft ➔ staging ➔ production)"]
        DiffViewer["🔍 Visual Diff Viewer<br/>(Compare any two commits)"]
        
        CommitPrompt --> TagState
        CommitPrompt --> DiffViewer
    end

    subgraph DbLayer ["Storage Layer"]
        DB[("🗄️ SQLite Database<br/>(Prisma Schema)")]
    end

    subgraph DevAPI ["3. Dynamic Deployment API"]
        APIEndpoint["📡 Deployment API Route<br/>(/api/prompts/deploy?tag=production)"]
    end

    subgraph ClientApps ["4. Production Clients"]
        ClientApp["💻 Backend / Frontend Apps<br/>(Fetches templates in real-time)"]
    end

    subgraph Evaluation ["5. A/B Regression Suite"]
        CreateSuite["🧪 Create A/B Test Suite"]
        DatasetUpload["📄 Upload Test Cases<br/>(CSV or manual input)"]
        Runner["⚙️ Experiment Runner<br/>(Executes both versions side-by-side)"]
        Judge["⚖️ LLM-as-a-Judge<br/>(Grades outputs via custom rubrics)"]
        Visuals["📉 Comparative Recharts Charts<br/>(Averages quality, cost, speed)"]

        CreateSuite --> DatasetUpload
        DatasetUpload --> Runner
        Runner --> Judge
        Judge --> Visuals
    end

    %% Global Connections
    User -->|Iterates on| PromptEdit
    User -->|Commits| CommitPrompt
    CommitPrompt -->|Saves Version| DB
    TagState -->|Saves Tag| DB
    DB -->|Reads config| APIEndpoint
    APIEndpoint -->|Delivers Prompt Config| ClientApp
    User -->|Triggers| CreateSuite
    DB -->|Loads version sources| Runner
    Visuals -->|Informs prompt tuning| User

    class User flowUser;
    class PromptEdit,VarExtract,TestRun,Analytics,CommitPrompt,TagState,DiffViewer,CreateSuite,DatasetUpload,Runner,Judge,Visuals flowEngine;
    class DB flowDB;
    class APIEndpoint flowAPI;
    class ClientApp flowExternal;
```

---

## 📂 Directory Layout

```
prompt-lab/
├── app/                              # Next.js App Router & Server API Routes
│   ├── api/                          # Backend API Routes
│   │   ├── auth/                     # NextAuth OAuth/Credentials handlers
│   │   ├── experiments/              # Experiment suites & runners
│   │   ├── keys/                     # Client API Key CRUD
│   │   ├── projects/                 # Projects CRUD & isolation
│   │   ├── prompts/                  # Prompts registry & deployments
│   │   ├── run/                      # Sandbox play runner (authenticated)
│   │   └── versions/                 # Commit versions & tags
│   ├── projects/                     # Client page dashboards
│   ├── globals.css                   # Theme configurations & custom scrollbars
│   └── layout.tsx                    # Shared page wrapper
├── components/                       # Premium Reusable React UI Elements
│   ├── charts/                       # Metric dual-bar charts
│   ├── api-integration-modal.tsx     # Clipboard client integration wizard
│   ├── diff-viewer.tsx               # Monaco-style visual diff modal
│   ├── experiment-creator.tsx        # A/B dataset configuration wizard
│   └── onboarding-tour.tsx           # Step-by-step interactive onboarding
├── lib/                              # Shared backend core utils
│   ├── csv-parser.ts                 # PapaParse-style CSV parser
│   └── llm.ts                        # Gemini SDK & Judge evaluator client
├── prisma/                           # Relational Prisma models configuration
│   └── schema.prisma                 # SQLite relational structure schemas
```

---

## 📊 Database Data Model

PromptLab uses a relational SQLite database. Below is the structure mapping the lifecycle of prompts, evaluations, and multi-tenant security:

| Table | Purpose | Primary Fields |
| :--- | :--- | :--- |
| **User** | Represents registered prompt engineers. | `id`, `name`, `email`, `image`, `createdAt` |
| **ApiKey** | Client secret tokens for Deployment API access. | `id`, `key`, `name`, `userId`, `lastUsed` |
| **Project** | Workspace for grouping related prompts. Owned by `User`. | `id`, `name`, `description`, `userId`, `createdAt` |
| **Prompt** | Represents a specific task or microservice prompt. | `id`, `name`, `projectId`, `createdAt` |
| **PromptVersion** | Immutable template "commits" with model parameters. | `id`, `versionNumber`, `userTemplate`, `model`, `tag` |
| **Experiment** | An A/B evaluation suite comparing two prompt versions. | `id`, `name`, `evaluationRubric`, `status` |
| **TestCase** | A test dataset row containing variable values. | `id`, `inputVariables` (JSON), `expectedOutput` |
| **Result** | Latency, cost, token, and grade results for a test case run. | `id`, `output`, `latencyMs`, `promptTokens`, `qualityScore` |

---

## 🛠️ Quick Local Installation

### Prerequisites
- Node.js (v18+)
- NPM or Yarn
- Google Gemini API Key ([Get one here](https://aistudio.google.com/))

### 1. Clone the repository and install dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Create a `.env.local` file in the root directory:
```env
DATABASE_URL="file:./dev.db"
GEMINI_API_KEY="your_actual_google_gemini_api_key_here"

# NextAuth Config
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="a-secure-random-32-character-secret"

# Optional Google OAuth Keys
GOOGLE_CLIENT_ID="your_google_oauth_client_id"
GOOGLE_CLIENT_SECRET="your_google_oauth_client_secret"
```

### 3. Initialize the database schema
Sync and push the relational database structures to the local SQLite database file:
```bash
npx prisma db push
```

### 4. Boot the Next.js development server
```bash
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser!

---

## 📡 Deployment API Example

To dynamically fetch your latest `production`-tagged prompt inside your own backend application:

```javascript
// Fetch prompt template from your PromptLab deployment route using an API Key
const response = await fetch('http://localhost:3000/api/prompts/deploy?promptId=PROMPT_ID_HERE&tag=production', {
  headers: {
    'Authorization': 'Bearer plab_your_api_key_here'
  }
});
const promptConfig = await response.json();

console.log(promptConfig);
/*
Output:
{
  "versionNumber": 3,
  "systemMessage": "You are a helpful assistant.",
  "userTemplate": "Summarize this email: {email}",
  "model": "gemini-2.5-flash",
  "temperature": 0.7,
  "maxTokens": 500,
  "tag": "production"
}
*/
```

---

## 🤝 Contribution Guidelines
Contributions to improve PromptLab are highly welcomed! If you find any issues, please create an Issue or submit a Pull Request.

1.  Fork the repository.
2.  Create your feature branch (`git checkout -b feature/AmazingUpgrade`).
3.  Commit your changes (`git commit -m 'feat: Add some amazing feature'`).
4.  Push to the branch (`git push origin feature/AmazingUpgrade`).
5.  Open a Pull Request!

---


## Project: resume-builder
* **Local Path:** `C:\Users\DELL\OneDrive\Desktop\PROJECTS\resume-builder`

### Codebase Directory Structure:
```
- 📂 .well-known/
    - 📄 assetlinks.json
- 📄 about.html
- 📄 app.js
- 📂 blog/
    - 📄 ats-resume-format-2026.html
    - 📄 career-change-resume.html
    - 📄 do-you-need-cover-letter.html
    - 📄 index.html
    - 📄 resume-action-verbs.html
    - 📄 resume-for-internship.html
    - 📄 resume-tips-for-freshers.html
    - 📄 software-engineer-resume-guide.html
- 📄 firebase-service.js
- 📄 fix.py
- 📄 googled0e700787c1c8972.html
- 📄 index.html
- 📄 lighthouse_report.json
- 📄 manifest.json
- 📄 package-lock.json
- 📄 package.json
- 📄 patch.py
- 📄 privacy.html
- 📄 README.md
- 📂 scratch/
... (additional files omitted for brevity)
```

### Project Documentation (README):
# ZenResume 🌿
> **Peaceful, Premium, and 100% ATS-Compliant Resume Builder**

🚀 **Live Website:** [https://resume-builder-swart-sigma-93.vercel.app/](https://resume-builder-swart-sigma-93.vercel.app/)

ZenResume is an elegant, client-side web application designed to help professionals build highly-approved, ATS-friendly resumes with a soothing user experience. Crafted with a beautiful **Sage & Slate HSL design palette**, ZenResume provides an interactive workspace, robust data management, and dynamic template engines.

---

## ✨ Features

### 1. 🤖 Gemini AI Magic Import (PDF / Text)
Instantly bootstrap your resume. Users can upload an existing PDF resume or paste raw text. The integrated Gemini AI parses the content and automatically populates all form fields in one click.

### 2. 🗃️ Complete Data Preservation (Auto-Save)
Never lose your work again. ZenResume reactively captures every keystroke, dynamic list addition, and section removal, instantly saving your state to local browser cache. Returning users are automatically restored exactly where they left off.

### 3. 📂 Local Backups (Import / Export JSON)
Take full ownership of your data.
*   **Backup**: Export your resume configuration as a `.json` backup file.
*   **Restore**: Re-upload your backup file to dynamically reconstruct your fields and rebuild repeating timeline sections instantly.

### 4. 🔀 Layout Hot-Swapping (Zero Data Loss)
Toggle between different elegant templates (*Minimalist Classic, Serene Modern, Technical Grid, Bold Executive, Academic Scholar, Minimalist Sans, Structured Linear*) instantly using the inline selector dropdown in the preview panel. Switching templates changes styling only—your active edits remain perfectly intact.

### 5. 📱 100% Seamless Responsiveness
Features a high-fidelity mobile tabbed navigation layout. On mobile and tablet devices, users can cleanly toggle between **Edit Details** (wizard form) and **Live Preview** (document preview), completely preventing screen overlap, scrolling exhaustion, and scaling clipping.

### 6. 🛡️ Secure API Key Obfuscation
Enforces client-side security using XOR obfuscation to prevent raw API keys from being scraped directly from the source code, securing the Gemini API client connection.

### 7. 💌 Sleek Support & Feedback Form
Includes a modern, glassmorphic contact form enabling users to leave feedback, report bugs, and rate the website. Handles submissions gracefully with automated animations and features a direct `mailto:` fallback.

### 8. 📈 SEO Resources Hub (Blog)
A fully responsive, statically generated blog directory (`/blog/`) designed to drive organic search traffic from Google. Contains 5 highly-targeted articles:
*   *How to Pass ATS Scanners in 2026*
*   *Zero Experience? Build a Winning Fresher Resume*
*   *How to Write a Top-Tier Developer Resume*
*   *100+ Powerful Action Verbs to Upgrade Your Resume*
*   *Do You Really Need a Cover Letter in 2026?*

---

## 🛠️ Architecture & Technology Stack

*   **Structure**: Semantic HTML5 (`index.html`, `/blog/index.html`)
*   **Styling**: Vanilla CSS3 (`styles.css`) using CSS variables, custom media queries, and high-fidelity print overrides.
*   **Logic**: Vanilla ES6 JavaScript (`app.js`, `firebase-service.js`) handling workspace states, LocalStorage synchronization, responsive tabs, and API obfuscation.
*   **Data Layout Engine**: Isolated templates module (`templates-data.js`) containing pre-populated industry profiles and rendering functions.

---

## 🚀 Getting Started

### Local Setup
Since ZenResume is a lightweight, pure client-side application, it requires no dependencies or build tools.

1.  **Clone / Download** this folder.
2.  Open `index.html` directly in any web browser (Chrome, Firefox, Safari, Edge).

### PDF Export & Print Engine
ZenResume features native A4 vector print formatting for 100% ATS readability. We have implemented a hybrid printing mechanism:
1.  **CSS `@page` Override:** Automatically forces Google Chrome and Microsoft Edge to hide default browser headers/footers.
2.  **Smart Browser Guessing:** Detects Safari and Firefox users, displaying a helpful warning dialog checklist with instructions to uncheck "Headers and Footers" before printing.

To export your PDF:
1.  Navigate to the final step in the wizard or click **Download Resume** in the preview bar.
2.  In the system print preview dialog, select **Destination: Save as PDF**.
3.  Click **Save**.

---


## Project: specialty_tea_shop_Webpage
* **Local Path:** `C:\Users\DELL\OneDrive\Desktop\PROJECTS\specialty_tea_shop_Webpage`

### Codebase Summary (Auto-Generated):
No documentation or README file found for this project.

---


## Project: tech-trend-scout
* **Local Path:** `C:\Users\DELL\OneDrive\Desktop\PROJECTS\tech-trend-scout`

### Codebase Directory Structure:
```
- 📂 backend/
    - 📄 analyzer.py
    - 📄 database.py
    - 📄 main.py
    - 📄 notifier.py
    - 📄 scraper.py
    - 📄 test_pipeline.py
- 📂 frontend/
    - 📄 app.js
    - 📄 index.html
    - 📄 style.css
- 📄 run.py
```

### Codebase Summary (Auto-Generated):
No documentation or README file found for this project.

---


## Project: text-to-sql
* **Local Path:** `C:\Users\DELL\OneDrive\Desktop\PROJECTS\text-to-sql`

### Codebase Directory Structure:
```
- 📄 app.py
- 📂 database/
    - 📄 setup_db.py
- 📄 database_setup_walkthrough.md
- 📄 README.md
- 📄 test_all.py
- 📄 test_website_flow.py
- 📂 utils/
    - 📄 connection_manager.py
    - 📄 db_handler.py
    - 📄 llm_handler.py
    - 📄 visualizer.py
    - 📄 __init__.py
- 📄 verification_walkthrough.md
```

### Project Documentation (README):
# 🧠 QueryAI — Universal Text-to-SQL AI Data Analyst

> **Talk to your database in plain English. Powered by Google Gemini, SQLAlchemy, and Streamlit.**

[![Python](https://img.shields.io/badge/Python-3.10%2B-blue.svg?logo=python&logoColor=white)](https://python.org)
[![Streamlit](https://img.shields.io/badge/Streamlit-1.35%2B-ff4b4b.svg?logo=streamlit&logoColor=white)](https://streamlit.io)
[![Gemini](https://img.shields.io/badge/Google_Gemini-2.5_Flash_/_2.5_Pro-blueviolet.svg?logo=google-gemini&logoColor=white)](https://aistudio.google.com)
[![SQLAlchemy](https://img.shields.io/badge/SQLAlchemy-2.0%2B-red.svg?logo=sqlalchemy&logoColor=white)](https://www.sqlalchemy.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

---

**QueryAI** is an advanced Generative AI-powered web application that acts as a natural language interface for databases. It enables non-technical users to query database servers, upload CSV data, or analyze pre-seeded mock records by typing questions in plain English—no SQL knowledge required.

QueryAI dynamically parses active schemas, translates human queries into optimized database-specific dialect statements (SQLite, MySQL, PostgreSQL, MS SQL Server, or Oracle SQL), executes them safely, displays interactive tabular results, and automatically determines and styles beautiful Plotly visualizations matching a premium dark glassmorphism dashboard theme.

---

## ✨ Outstanding Features

- 🤖 **Universal Text-to-SQL**: Auto-detects the active database dialect (MySQL, PostgreSQL, MS SQL, Oracle, SQLite) and structures the translation context accordingly.
- 📊 **Smart Auto-Visualization**: Intelligently inspects query result sets to choose, build, and style Plotly graphs (Bar, Line, Histograms, or Frequency Count charts).
- 📄 **Dynamic CSV Uploads**: Drag and drop multiple CSV sheets to instantly query them as virtual relational tables in-memory.
- 🏥 **Out-of-the-Box Demo**: Instantly provisions a mock hospital database with 150 patients, 20 doctors, and 300 appointments to experience the app in 1 click.
- 🔌 **Secure Connection Manager**: Supports custom connection parameters (e.g. SSL rules like `TrustServerCertificate=yes` or `sslmode=require`).
- 🤖 **AI Model Resiliency**: Multi-model fallback configuration (`gemini-2.5-flash`, `gemini-2.0-flash-lite`, `gemini-2.5-pro`) to ensure high availability.
- 🕐 **Analyst Audit Trace**: Transparently displays generated SQL alongside latency logs, row counts, and detailed column type schemas.

---

## 🏗️ Architecture & Processing Lifecycle

```mermaid
graph TD
    User([User English Question]) --> UI[Streamlit Frontend]
    UI --> LLM[utils/llm_handler.py]
    LLM -->|Prompt Injection| Gemini[Google Gemini API]
    
    %% Context feeding
    Schema[Schema Extractor] -.->|Inject Schema Context| Gemini
    DbConn[(Target Database)] -->|Reflect Schema| Schema
    
    Gemini -->|Returns Raw SQL| LLM
    LLM -->|Clean SQL| UI
    UI --> DB[utils/connection_manager.py]
    DB -->|Execute SQL| DbConn
    DbConn -->|Retrieve Data| DB
    DB -->|Pandas DataFrame| UI
    
    %% Visual outputs
    UI --> Table[Interactive Data Table]
    UI --> Chart[Plotly Auto-Visualization]
```

---

## 🗃️ Supported Databases

| Engine | Driver Package | Default Port | Connection URL Format |
| :--- | :--- | :--- | :--- |
| **🏥 Demo SQLite** | *None (Built-in)* | *None* | `sqlite:///database/hospital.db` |
| **📄 CSV Upload** | *None (Pandas)* | *None* | `sqlite:///:memory:` |
| **📁 SQLite File** | *None (Built-in)* | *None* | `sqlite:///path/to/database.db` |
| **🐬 MySQL** | `pymysql` | `3306` | `mysql+pymysql://user:pass@host:port/database` |
| **🐘 PostgreSQL** | `psycopg2-binary` | `5432` | `postgresql+psycopg2://user:pass@host:port/database` |
| **🪟 SQL Server** | `pymssql` | `1433` | `mssql+pymssql://user:pass@host:port/database` |
| **🔴 Oracle SQL** | `oracledb` | `1521` | `oracle+oracledb://user:pass@host:port/database` |

---

## 🚀 Setup & Installation

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/QueryAI-TextToSQL.git
cd QueryAI-TextToSQL
```

### 2. Install Dependencies
```bash
pip install -r requirements.txt
```

### 3. Get your Google Gemini API Key
1. Go to [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Click **Create API Key**
3. Copy the key

### 4. Create your `.env` File
```bash
cp .env.example .env
```
Open `.env` and assign your actual key:
```env
GEMINI_API_KEY=your_gemini_api_key_here
```

### 5. Launch the Application
```bash
streamlit run app.py
```
The app will automatically compile the local hospital database on first run and launch the browser panel! 🎉

---

## 🧪 Comprehensive Verification Tests

The repository is equipped with two testing modules to validate all components under different environments:

### 1. Unit & Module Integration Tests
Verifies local database builds, column mapping schemas, in-memory CSV connections, and Plotly layout generators:
```bash
python test_all.py
```

### 2. End-to-End Simulation Tests
Mocks the Streamlit framework to virtually test session states, database selector resets, and dialect-specific translation prompts:
```bash
python test_website_flow.py
```

---

## 📖 Setup Walkthrough Reference
For step-by-step credentials setups, SSL configurations, driver installation checklists, and firewalls troubleshooting for each database engine, view the walkthrough guide:
* 📁 [Database Setup Walkthrough](database_setup_walkthrough.md)

---

## 📄 License
This project is licensed under the MIT License — feel free to use it in your portfolio or modify it for your own systems!

---


## Project: ultron-by-sagar-builds
* **Local Path:** `C:\Users\DELL\OneDrive\Desktop\PROJECTS\ultron-by-sagar-builds`

### Codebase Directory Structure:
```
- 📂 app/
    - 📄 globals.css
    - 📄 layout.tsx
    - 📄 page.tsx
- 📂 components/
    - 📄 JarvisOrb.tsx
- 📂 docs/
- 📂 lib/
    - 📄 handTracker.ts
    - 📄 orbScene.ts
- 📄 next-env.d.ts
- 📄 next.config.ts
- 📄 package-lock.json
- 📄 package.json
- 📄 README.md
- 📄 tsconfig.json
```

### Project Documentation (README):
# ULTRON Orb UI

An Iron Man–inspired holographic orb built with **Next.js**, **Three.js**, and **MediaPipe** hand tracking — control it with your bare hands through your webcam.

> 🔮 This is the open-source **interface** of [ULTRON](https://sagartamang.com/projects/ultron) — my AI that talks in real time and controls Android devices by itself. **[Read the write-up](https://sagartamang.com/projects/ultron)** or **[the X post](https://x.com/sagar_builds/status/2077277583646101921)**

> 📱 **[Watch the demo on Instagram](https://www.instagram.com/p/DayJ17OTwvx/)**

![ULTRON orb UI](docs/screenshot.png)

https://github.com/user-attachments/assets/91578a83-9a27-44e8-84b0-96defcfd7366

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Controls

### Mouse / touch

| Input | Action |
| --- | --- |
| Drag | Spin the orb |
| Scroll / pinch | Zoom in & out |

### Hand gestures (webcam)

Click **GESTURES OFF** (or press `G`) and allow camera access, then:

| Gesture | Action |
| --- | --- |
| Pinch (thumb + index) one hand and move it | Spin the orb |
| Pinch with **both** hands, spread apart / bring together | Zoom in / out |

### Keyboard

| Key | Action |
| --- | --- |
| `G` | Toggle hand gestures |
| `R` | Reset the view |
| `+` / `−` | Zoom in / out |

## How it works

- **`lib/orbScene.ts`** — the Three.js scene: layered wireframe shells, a spiral
  inner core, floating code-text sprites, orbiting debris, dust particles, scan
  rings, and a bloom + chromatic-aberration post-processing stack.
- **`lib/handTracker.ts`** — MediaPipe HandLandmarker running on the webcam
  feed. Pinch detection with hysteresis: one pinched hand spins the orb, two
  pinched hands zoom by spreading apart or together.
- **`components/JarvisOrb.tsx`** — the HUD and glue between the scene, the
  tracker, and your inputs.

## License

MIT

---


## Project: using_the_above_inputs_create_a_web_page_using_the_above_inputs_Webpage
* **Local Path:** `C:\Users\DELL\OneDrive\Desktop\PROJECTS\using_the_above_inputs_create_a_web_page_using_the_above_inputs_Webpage`

### Codebase Directory Structure:
```
- 📄 index.html
```

### Codebase Summary (Auto-Generated):
No documentation found. Main entry file `index.html` detected with codebase starting as:
```
<!DOCTYPE html>
<html>
<head>
    <title>USING THE ABOVE INPUTS CREATE A WEB PAGE USING THE ABOVE INPUTS - JARVIS ARCHIVE</title>
    <style>
        body { background: #050505; color: #00f3ff; font-family: 'Courier New', Courier, monospace; text-align: center; margin-top: 50px; }
        h1 { font-size: 3em; text-shadow: 0 0 10px #00f3ff; }
        p { font-size: 1.2em; color: #00f3ff; max-width: 600px; margin: 20px auto; opacity: 0.85; }
        .container { border: 1px solid #00f3ff; padding:
```

---
