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
- 📄 test_inbound.py
```

### Project Documentation (README):
# 🏢 Aneevarp Solutions — Central Inbound Operations & Lead Hub

![Parent Enterprise](https://img.shields.io/badge/Enterprise-Aneevarp_Solutions-blue?style=flat-square)
![MSME Registration](https://img.shields.io/badge/MSME-UDYAM--AP--10--0144446-purple?style=flat-square)
![Flagship 1](https://img.shields.io/badge/Product-ZenResume-emerald?style=flat-square&logo=googlechrome)
![Flagship 2](https://img.shields.io/badge/Product-ZenScout_AI-indigo?style=flat-square)
![AI Model](https://img.shields.io/badge/Engine-Gemini_2.5_Flash-orange?style=flat-square)
![CRM](https://img.shields.io/badge/CRM-HubSpot-ff7a59?style=flat-square)

An enterprise-grade, multi-product inbound operations and intelligence engine tailored for **Aneevarp Solutions** (MSME: `UDYAM-AP-10-0144446`), the software parent enterprise operating:
1. 📄 **ZenResume** ([zenresume.online](https://www.zenresume.online)) — Free ATS Resume Builder & Career Hub
2. 🤖 **ZenScout AI** ([ai-job-search-agent-chi.vercel.app](https://ai-job-search-agent-chi.vercel.app)) — Autonomous AI Job Search & Matching Agent

Whenever users, colleges, or companies submit feedback, support tickets, partnership requests, or B2B enterprise leads on ZenResume or ZenScout AI, this central hub ingests the payload, categorizes it with Gemini 2.5 Flash, updates HubSpot CRM, alerts the founder via Twilio WhatsApp, notifies central operations via email, and dispatches a branded customer autoresponder.

---

## 🏗️ Multi-Product Inbound Architecture

```mermaid
graph TD
    ZenResume([📄 ZenResume Frontend]) -->|POST /api/inbound-lead| Hub[Aneevarp Central Hub]
    ZenScout([🤖 ZenScout AI Frontend]) -->|POST /api/inbound-lead| Hub
    ThirdParty([External Webhooks / Form]) -->|POST /api/webhook| Hub
    
    Hub --> Engine[AI Intelligence & Scoring Engine]
    Engine --> AI[Google Gemini 2.5 Flash]
    AI -->|Categorization, Priority, Summary & Draft| Hub
    
    Hub --> CRM[HubSpot CRM API]
    CRM -->|Upsert Contact & Attach Detailed Note| DB[(HubSpot Contacts)]
    
    Hub --> WhatsApp[Twilio WhatsApp Notification]
    Hub --> TeamEmail[Operations Email: aneevarpsolutions@gmail.com]
    Hub --> Autoresponder[Branded Customer Autoresponder]
```

---

## 🎯 Intelligent Categorization Engine

Incoming tickets are classified into one of 5 enterprise categories:

| Category | Description | Target Flow |
| :--- | :--- | :--- |
| **`B2B Enterprise Lead`** | Corporate licensing, HR Tech integration, recruitment platform tie-ups | High priority score, logged to CRM as qualified lead, instant founder alert. |
| **`University Placement Partnership`** | Colleges, TPOs, university placement cells wanting student bulk licenses | High priority score, CRM lead record created, partnership draft prepared. |
| **`Feature Suggestion`** | User feedback, product ideas, UI/UX recommendations | Routed to product roadmap backlog, auto-thanked. |
| **`Customer Support`** | Account questions, resume parsing help, job search assistance | Empathetic resolution draft generated and sent to user. |
| **`Bug Report`** | Error logs, broken buttons, UI glitches, 403/500 errors | Flagged as urgent/high priority, technical note created in CRM. |

---

## 🌐 API Reference

### `POST /api/inbound-lead` (CORS Enabled)

Integrate this endpoint directly from your React, Next.js, or HTML frontends.

**Request Payload:**
```json
{
  "product": "ZenResume",
  "name": "Dr. Rajesh Kumar",
  "email": "placements@university.edu.in",
  "phone": "+91 9876543210",
  "type": "partnership",
  "company": "Andhra University",
  "role": "Placement Director",
  "rating": 5,
  "message": "We want to partner with ZenResume for 2,000 engineering students in our 2026 placement drive."
}
```

**Response (200 OK):**
```json
{
  "status": "success",
  "product": "ZenResume",
  "category": "University Placement Partnership",
  "priority": "High",
  "score": 95,
  "summary": "University Placement Director reaching out to onboard 2,000 students onto ZenResume for 2026 drive.",
  "crm_synced": true,
  "autoresponder_sent": true,
  "email_draft": "Dear Dr. Rajesh Kumar, thank you for reaching out to ZenResume..."
}
```

---

## 🚀 Live Integration Snippet (Client-Side JS)

```javascript
async function submitInboundTicket(formData) {
  const response = await fetch("https://your-crm-hub.onrender.com/api/inbound-lead", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      product: "ZenScout AI",
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      type: "support",
      rating: 5,
      message: formData.message
    })
  });
  return await response.json();
}
```

---

## ⚙️ Environment Variables (`.env`)

```env
# Google Gemini Intelligence
GEMINI_API_KEY=your_gemini_api_key

# HubSpot CRM API
HUBSPOT_ACCESS_TOKEN=pat-na2-...

# Email Notifications & Autoresponder
SENDER_EMAIL=your_email@gmail.com
SENDER_APP_PASSWORD=your_gmail_app_password
CRM_TEAM_EMAIL=aneevarpsolutions@gmail.com

# Twilio WhatsApp Alerts
TWILIO_ACCOUNT_SID=your_twilio_sid
TWILIO_AUTH_TOKEN=your_twilio_token
TWILIO_WHATSAPP_NUMBER=+14155238886
CRM_HEAD_WHATSAPP_NUMBER=+918790906267
```

---

## ☁️ Deployment

Configured with `gunicorn app:app --timeout 120` in `Procfile` and full CORS support for instant deployment on **Render**, **Heroku**, or **AWS**.

---


## Project: aneevarp-solutions-backend
* **Local Path:** `C:\Users\DELL\OneDrive\Desktop\PROJECTS\aneevarp-solutions-backend`

### Codebase Directory Structure:
```
- 📂 api/
    - 📄 index.ts
- 📄 jest.config.js
- 📄 package-lock.json
- 📄 package.json
- 📂 prisma/
- 📂 public/
    - 📂 images/
    - 📄 index.html
- 📄 README.md
- 📂 src/
    - 📄 app.ts
    - 📂 config/
    - 📂 database/
    - 📂 middleware/
    - 📂 modules/
    - 📄 server.ts
    - 📂 swagger/
- 📂 tests/
    - 📄 integration.test.ts
    - 📄 security.test.ts
- 📄 tsconfig.json
- 📄 vercel.json
```

### Project Documentation (README):
# 🏛️ Aneevarp Solutions — Parent Holding Company Corporate API Backend

Official backend platform and API engine for **Aneevarp Solutions**, a modern technology parent holding company governing software products including **ZenResume** (`zenresume.online`), **AI Job Search Agent** (`ai-job-search-agent-chi.vercel.app`), and future incubated ventures.

---

## 🌟 Key Features & Corporate Modules

- 🚀 **Venture Portfolio Engine (`/api/v1/ventures`)**: Showcases subsidiary products, stage (LIVE, BETA, INCUBATING), tech stack, metrics, and website links.
- 📰 **Corporate Newsroom & Press API (`/api/v1/press`)**: Handles official press releases, product announcements, media kits, and brand asset access.
- 💼 **Unified Careers Hub (`/api/v1/careers`)**: Aggregates job postings across parent HQ and portfolio companies with instant job application intake.
- 🏛️ **Governance & IR (`/api/v1/governance`)**: Presents corporate vision, mission, executive team profiles, and legal policies (Privacy, AI Ethics, Terms, ESG).
- 📩 **Smart Contact Router (`/api/v1/contact`)**: Multi-channel routing for enterprise partnerships, licensing, press, and investor relations inquiries.
- 📊 **Ecosystem Telemetry API (`/api/v1/metrics`)**: Real-time dynamic aggregator reporting live usage stats (resumes created, jobs indexed, active users).
- 📚 **Interactive Swagger UI (`/docs`)**: Interactive OpenAPI 3.0 specification for rapid frontend and client integration.

---

## 🏗️ Architecture & Tech Stack

- **Runtime**: Node.js & TypeScript
- **Framework**: Express.js
- **Database & ORM**: Prisma ORM with SQLite (Production-ready for PostgreSQL migration)
- **Validation**: Zod schema validation
- **Documentation**: Swagger UI & `swagger-jsdoc`
- **Testing**: Jest & Supertest

---

## ⚡ Quickstart Guide

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env`:
```bash
PORT=4000
NODE_ENV=development
DATABASE_URL="file:./dev.db"
CORS_ORIGIN="*"
```

### 3. Initialize Database & Seed Corporate Data
```bash
# Push Prisma schema to SQLite database
npm run db:push

# Populate initial ventures, press releases, team, careers & metrics
npm run db:seed
```

### 4. Run Development Server
```bash
npm run dev
```

Server will start on `http://localhost:4000`:
- **API Documentation**: [`http://localhost:4000/docs`](http://localhost:4000/docs)
- **Health Check**: [`http://localhost:4000/health`](http://localhost:4000/health)

---

## 🧪 Running Tests

```bash
npm test
```

---

## 🔗 Frontends & Subdomain Integration Guide

To connect parent website frontends or child product dashboards (ZenResume, AI Job Search Agent) to this backend:

### 1. Reporting Live Stats from Products to Parent Corporate Telemetry
Child applications can post live metrics using `POST /api/v1/metrics/sync`:
```json
{
  "ventureSlug": "zenresume",
  "metricKey": "resumes_generated",
  "metricValue": 135000,
  "metricLabel": "Resumes & Documents Built",
  "unit": "documents"
}
```

### 2. Displaying Universal Jobs Board
Fetch all active job openings across the parent ecosystem via `GET /api/v1/careers`.

### 3. Displaying Corporate Press Releases
Fetch newsroom announcements via `GET /api/v1/press`.

---

## 🚀 Production Deployment

### Deploying to Render / Railway / DigitalOcean
1. Set `DATABASE_URL` to a PostgreSQL instance connection string (e.g. Supabase / Neon / Render Postgres).
2. Change `provider = "sqlite"` to `provider = "postgresql"` in `prisma/schema.prisma`.
3. Run `npm run build` and `npm start`.

---

© 2026 **Aneevarp Solutions**. All rights reserved.

---


## Project: aspect-change
* **Local Path:** `C:\Users\DELL\OneDrive\Desktop\PROJECTS\aspect-change`

### Codebase Directory Structure:
```
- 📄 index.html
- 📄 package-lock.json
- 📄 package.json
- 📄 postcss.config.js
- 📂 src/
    - 📂 components/
    - 📄 index.css
    - 📂 types/
    - 📂 utils/
- 📄 tailwind.config.js
- 📄 vite.config.js
```

### Codebase Summary (Auto-Generated):
* **App Title:** Aspect Change - Ultra-HD Aspect Ratio & Resolution Studio
* **Description:** AI Aspect Ratio Analyzer, Converter & Ultra-HD Resizer with live framing and device guides.
* **Key Dependencies:** canvas-confetti, clsx, file-saver, jszip, lucide-react, pica, react, react-dom, tailwind-merge
// Image & Detection State
// Aspect Ratio & Mode State

---


## Project: Coffee_Roastery_Test
* **Local Path:** `C:\Users\DELL\OneDrive\Desktop\PROJECTS\Coffee_Roastery_Test`

### Codebase Directory Structure:
```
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
* **Python Dependencies:** Flask==2.3.3, Flask-SQLAlchemy==3.1.1, SQLAlchemy==2.0.25

---


## Project: delivery_app
* **Local Path:** `C:\Users\DELL\OneDrive\Desktop\PROJECTS\delivery_app`

### Codebase Directory Structure:
```
- 📄 app.py
- 📂 data/
    - 📄 submissions.json
- 📄 index.html
- 📂 static/
    - 📄 app.js
    - 📄 styles.css
```

### Codebase Summary (Auto-Generated):
* **App Title:** Snitch Inventory Tracking
* **Python Dependencies:** Flask==3.0.0, pandas==2.1.3, openpyxl==3.1.2, Flask-Cors==4.0.0, gunicorn==21.2.0, werkzeug==3.0.1, pymongo==4.6.1, dnspython==2.5.0
Main entry file `app.py` detected:
```
import os
import json
import pandas as pd
import numpy as np
from flask import Flask, request, jsonify, send_file, render_template
from flask_cors import CORS
from functools import wraps
from pymongo import MongoClient

app = Flask(__name__, static_folder='static', template_folder='.')
CORS(app)

MONGO_URI = os.environ.get('MONGO_URI', 'mongodb://localhost:27017/')
client = MongoClient(MONGO_URI)
db = client.get_default_database(default='offtake_db')
master_col = db.master_data
submissions_col =
```

---


## Project: document-converter
* **Local Path:** `C:\Users\DELL\OneDrive\Desktop\PROJECTS\document-converter`

### Codebase Directory Structure:
```
- 📄 AGENTS.md
- 📄 CLAUDE.md
- 📄 converta.html
- 📄 converta_documentation.md
- 📄 neo.html
- 📄 package-lock.json
- 📄 package.json
- 📂 public/
    - 📄 converta_documentation.md
- 📄 README.md
- 📂 src/
    - 📂 app/
    - 📂 components/
- 📄 tsconfig.json
```

### Project Documentation (README):
# ⚡ Converta — The Future of File Precision

Converta is an ultra-modern, high-performance, in-browser and server-less file conversion platform. Built using Next.js 15, Tailwind CSS v4, and WebAssembly, Converta offers lightning-fast, high-precision format conversions with zero quality loss and absolute privacy.

Designed with a premium **Neo-Precision** aesthetic, the application features an elegant glassmorphism dark theme, cyber-lime glowing accents, and a smooth, interactive dashboard interface.

---

## ✨ Features

- **⚡ WASM-Accelerated local conversions:** Convert smaller media files directly in your browser using client-side WebAssembly, ensuring 100% data privacy.
- **🛡️ Secure Cloud Processing:** Larger files are routed through private, secure APIs for maximum speed and scale.
- **🎨 Neo-Precision UI:** A cutting-edge dark theme with glassmorphic cards, custom cyber-lime glowing states, dynamic animations via Framer Motion, and high-fidelity typography.
- **📁 Multi-Format Support:**
  - **Images:** PNG, JPG, WEBP, TIFF, etc.
  - **Video:** MP4, WEBM, MKV, etc.
  - **Audio:** WAV, FLAC, AAC, MP3, etc.
  - **Documents:** PDF, TXT, DOCX, MD, etc.
- **📊 Real-time Conversion Tracker:** Interactive sidebar showing recent activity, progress bars, and status updates (Pending, Active, Completed).
- **🖱️ Smooth UI UX Flow:** Dynamic action cards designed to smoothly scroll and navigate the user to the interactive drag-and-drop zone.

---

## 🛠️ Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router, Turbopack)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Animation:** [Framer Motion](https://www.framer.com/motion/)
- **Media Engine:** [FFmpeg WASM](https://ffmpegwasm.netlify.app/)
- **Icons:** Material Symbols

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18.x or higher)
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/jagadeesvarrao-design/file-converter.git
   cd file-converter
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:3000` (or `http://localhost:3001` if port 3000 is occupied).

---

## 🏗️ Project Structure

```
├── public/                 # Static assets
└── src/
    ├── app/
    │   ├── api/            # Serverless conversion API endpoints
    │   ├── dashboard/      # Conversion dashboard application
    │   ├── globals.css     # Global styles & Neo-Precision Tailwind variables
    │   ├── layout.tsx      # App-wide layout with font loading
    │   └── page.tsx        # High-fidelity landing page
    └── components/         # Reusable dashboard UI components
```

---

## 🌐 Deployment to Vercel

To deploy your own instance of Converta:

1. Install the Vercel CLI:
   ```bash
   npm install -g vercel
   ```
2. Log in and deploy:
   ```bash
   vercel
   ```
3. Follow the CLI wizard to link the repository and complete your deployment.

---


## Project: fontivo
* **Local Path:** `C:\Users\DELL\OneDrive\Desktop\PROJECTS\fontivo`

### Codebase Directory Structure:
```
- 📄 .oxlintrc.json
- 📄 index.html
- 📄 package-lock.json
- 📄 package.json
- 📄 postcss.config.js
- 📂 public/
- 📄 README.md
- 📂 src/
    - 📄 App.css
    - 📂 assets/
    - 📂 components/
    - 📂 data/
    - 📄 index.css
    - 📂 utils/
- 📄 tailwind.config.js
- 📄 vite.config.js
```

### Codebase Summary (Auto-Generated):
* **App Title:** Fontivo — Bespoke Free Fonts &amp; Transparent PNG Asset Vault
* **Description:** Discover, test, and download 50+ free open-source fonts and transparent 3D, metallic, and brutalist PNG assets. Free for personal &amp; commercial use.
* **Key Dependencies:** @tailwindcss/postcss, @tailwindcss/vite, autoprefixer, canvas-confetti, jszip, lucide-react, postcss, react, react-dom, tailwindcss
// Persistent Project Pack in localStorage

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

### Codebase Summary (Auto-Generated):
No documentation or README file found for this project.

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
- 📄 package-lock.json
- 📄 package.json
- 📂 public/
    - 📂 resumes/
- 📄 README.md
- 📄 SECURITY.md
- 📂 src/
    - 📂 app/
    - 📂 components/
    - 📂 lib/
    - 📄 middleware.ts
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


## Project: OmniGraph_Agent_OS
* **Local Path:** `C:\Users\DELL\OneDrive\Desktop\PROJECTS\OmniGraph_Agent_OS`

### Codebase Directory Structure:
```
- 📂 app/
    - 📂 client/
    - 📂 core/
    - 📄 main.py
    - 📄 __init__.py
- 📄 README.md
- 📂 tests/
    - 📄 test_engine.py
- 📂 ui/
    - 📂 app/
    - 📄 package.json
```

### Project Documentation (README):
# OmniGraph Agent OS ⚡
> **Enterprise-Grade Stateful DAG Multi-Agent Orchestrator & Visual Execution Engine**

[![Python 3.12](https://img.shields.io/badge/Python-3.12-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://python.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.110+-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![Next.js 16](https://img.shields.io/badge/Next.js-16_App_Router-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org)
[![React 19](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Google Gemini](https://img.shields.io/badge/Google_Gemini-2.5_Flash-8E75B2?style=for-the-badge&logo=google&logoColor=white)](https://ai.google.dev)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

---

## 🌟 Overview

**OmniGraph Agent OS** is a high-performance, stateful Directed Acyclic Graph (DAG) execution engine and multi-agent orchestration framework designed for complex software generation pipelines, autonomous workflows, and agentic AI systems.

Unlike standard sequential agent frameworks, OmniGraph Agent OS enforces strict topological graph execution, maintains step-level state checkpointing, supports **time-travel debugging and state rollback**, and features a dual-mode LLM router that seamlessly transitions from **Google Gemini 2.5 Flash** to local **Ollama** models during offline or low-connectivity scenarios.

---

## 🏗️ Architecture Blueprint

```mermaid
graph TD
    A["User Request / External Client (JARVIS)"] -->|REST / WS| B["FastAPI Orchestration Backend (Port 8080)"]
    
    subgraph "OmniGraph Engine Core"
        B --> C["NetworkX DAG Graph Validator"]
        C --> D["Stateful Execution Engine & Checkpointer"]
        D --> E["Resilient LLM Router"]
    end

    subgraph "Dual-Mode Intelligence Layer"
        E -->|Primary Online| F["Google Gemini 2.5 Flash API"]
        E -->|Offline Fallback| G["Local Ollama Engine (qwen2.5-coder)"]
    end

    subgraph "Visual Dashboard UI (Port 5050)"
        H["Next.js 16 Web Dashboard"] <-->|Real-Time WebSockets| B
        H --> I["Time-Travel Debugger Slider"]
        H --> J["Live Node Topology Visualizer"]
    end
```

---

## Key Features

- **Stateful DAG Graph Engine:** Guarantees cycle-free execution graphs via `networkx` topological analysis, enforcing clean dependency sequencing across heterogeneous AI agents.
- **Resilient Dual-Mode Intelligence:** Defaults to ultra-fast **Google Gemini 2.5 Flash** (`google-genai`), automatically falling back to local **Ollama** (`qwen2.5-coder`) when offline or rate-limited.
- **Time-Travel Debugging & State Rollback:** Every graph node execution creates an immutable snapshot checkpoint. Easily inspect historical execution states and roll back to any prior step index without re-running completed nodes.
- **Real-Time WebSocket Event Stream:** Broadcasts live node lifecycle events, model usage metrics, execution duration, and delta state changes to connected dashboards and voice clients.
- **Next.js 16 Visual Canvas Dashboard (Port 5050):** Modern glassmorphic web dashboard providing visual node status indicators, live streaming terminal logs, and interactive graph triggers.
- **Python Client SDK (`OmniGraphClient`):** Lightweight client library allowing external applications (e.g., desktop voice assistants like JARVIS) to execute graph workflows synchronously or asynchronously.

---

## 📁 Repository Structure

```
OmniGraph_Agent_OS/
├── app/
│   ├── __init__.py
│   ├── main.py                  # FastAPI REST server & WebSocket hub (Port 8080)
│   ├── client/
│   │   └── omnigraph_client.py   # Python SDK Client for JARVIS & external apps
│   └── core/
│       ├── engine.py            # DAG graph validator, checkpointer & engine
│       ├── llm_router.py        # Gemini 2.5 Flash + Ollama fallback router
│       ├── models.py            # Pydantic data schemas (Graph, Node, Edge, State)
│       └── nodes.py             # Node execution handlers (LLM, Tool, Router, Sandbox)
├── ui/                          # Next.js 16 Dashboard (Port 5050)
│   ├── app/
│   │   ├── globals.css          # Neo-precision glassmorphism theme
│   │   ├── layout.tsx           # Root metadata & fonts
│   │   └── page.tsx             # Interactive DAG Canvas & Time-Travel Debugger
│   └── package.json
├── tests/
│   └── test_engine.py           # Unit tests for cycle detection & rollback
├── requirements.txt             # Python backend dependencies
└── README.md                    # System documentation
```

---

## 🚀 Quick Start Guide

### Prerequisites
- **Python 3.10+** (Python 3.12 recommended)
- **Node.js 18+** & **npm**
- **Google Gemini API Key** (Set as environment variable `GEMINI_API_KEY`)
- *(Optional)* **Ollama** running locally for offline execution (`ollama pull qwen2.5-coder`)

---

### 1. Backend Installation & Execution

```powershell
# Clone repository
git clone https://github.com/jagadeesvarrao-design/website-builder.git
cd website-builder

# Install Python dependencies
pip install -r requirements.txt

# Set Gemini API Key
$env:GEMINI_API_KEY="your_google_gemini_api_key"

# Launch FastAPI Backend Server (Runs on Port 8080)
python -m uvicorn app.main:app --port 8080 --reload
```

---

### 2. Dashboard UI Installation & Launch

```powershell
# Navigate to UI directory
cd ui

# Install dependencies
npm install

# Launch Next.js Dashboard (Runs on Port 5050 to avoid port 3000 conflicts)
npm run dev
```

Open `http://localhost:5050` in your web browser to access the visual DAG Execution Canvas.

---

### 3. Python SDK Usage (`OmniGraphClient`)

Integrate OmniGraph Agent OS into any external Python script or voice assistant:

```python
from app.client.omnigraph_client import OmniGraphClient

# Initialize client
client = OmniGraphClient(base_url="http://localhost:8080")

# Define event listener for real-time node streaming
def handle_node_event(event):
    print(f"[{event['node_name']}] Status: {event['status']} | Model: {event['model_used']}")

# Execute graph
result = client.execute_graph_sync(
    graph_id="default_software_factory",
    initial_state={"topic": "AI Sales Automation Platform"},
    event_callback=handle_node_event
)

print("Execution Completed! State Output:", result["global_variables"])
```

---

## 🔌 API & WebSocket Reference

### REST Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Health check & system statistics |
| `GET` | `/api/v1/graphs` | List all registered DAG execution graphs |
| `POST` | `/api/v1/graphs` | Register a new graph definition with cycle validation |
| `POST` | `/api/v1/execute/{graph_id}` | Execute target graph with custom initial state payload |
| `GET` | `/api/v1/executions/{id}` | Fetch current state and history of an execution |
| `POST` | `/api/v1/rollback/{id}/{step}` | Perform time-travel state rollback to a target step index |

### WebSocket Endpoint
- **URI:** `ws://localhost:8080/ws/execution`
- **Description:** Real-time event broadcasting of node execution lifecycle, delta changes, and execution logs.

---

## 🧪 Testing & Verification

Run the engine test suite to verify graph cycle validation and time-travel rollback integrity:

```powershell
$env:PYTHONPATH="."
python tests/test_engine.py
```

Expected output:
```text
=== ALL OMNIGRAPH ENGINE TESTS PASSED CLEANLY ===
```

---

## 📜 License & Credit

Developed with ❤️ by **Peddada Jagadeeswara Rao**. Released under the [MIT License](LICENSE).

---


## Project: passport-seva-ai
* **Local Path:** `C:\Users\DELL\OneDrive\Desktop\PROJECTS\passport-seva-ai`

### Codebase Directory Structure:
```
- 📂 api/
    - 📄 index.py
- 📂 backend/
    - 📂 .pytest_cache/
    - 📂 app/
    - 📄 BENCHMARK_REPORT.md
    - 📄 run_benchmarks.py
    - 📄 stress_test_concurrent.py
    - 📂 tests/
    - 📄 verify_all_http_endpoints.py
- 📄 convert_to_pdf.py
- 📄 HACKATHON_SUBMISSION.md
- 📄 PROJECT_WHITE_PAPER.html
- 📄 PROJECT_WHITE_PAPER.md
- 📄 README.html
- 📄 README.md
- 📄 vercel.json
```

### Project Documentation (README):
# 🏛️ Passport Seva AI 2.0 (Swaraj Heritage Digital)
> **Built for the *Build What Moves India* Hackathon (OpenAI × Varun Mayya)**  
> *Rethinking India's Digital Public Infrastructure for 1.4 Billion Citizens.*

[![Python](https://img.shields.io/badge/Python-3.11%2B-blue?logo=python)](https://python.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.110%2B-009688?logo=fastapi)](https://fastapi.tiangolo.com)
[![OpenAI](https://img.shields.io/badge/OpenAI-GPT--4o--mini-412991?logo=openai)](https://openai.com)
[![Architecture](https://img.shields.io/badge/Architecture-Zero--Rejection-gold)](https://github.com/jagadeesvarrao-design/hckerton-project)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

---

## 📌 Executive Summary

Every year, over **14 million Indian citizens** apply for passports via `passportindia.gov.in`. However, thousands of applicants face **counter rejections, repeated PSK visits, expensive third-party agent exploitation, and confusing documentation rules** due to legacy digital architecture.

**Passport Seva AI 2.0** is an independent, state-of-the-art civic-tech redesign that transforms this complex public service into an **instantaneous, multilingual, zero-rejection digital experience**.

---

## 🎯 The Real Problems Solved

| Problem on Legacy `passportindia.gov.in` | How Passport Seva AI 2.0 Solves It |
|---|---|
| **High Counter Rejections (~28%)** due to subtle spelling / DOB discrepancies across Aadhaar & 10th Marksheet. | **Zero-Rejection AI Document Auditor:** Cross-aligns entities across ID proofs in `<0.2 ms` and flags mismatches with remedial legal actions before booking. |
| **Monolithic, Overwhelming Forms** asking 50+ fields upfront without citizen context. | **Bifurcated 2-Pathway Wizard:** Path 1 for First-Time Applicants (100% MEA Form No. 1 compliance) & Path 2 for Existing Passport Holders (1-click Renewal, Lost reporting, Particulars change). |
| **Language Barriers & Script Confusion** across 22 scheduled Indian languages. | **Pan-India Multilingual AI Copilot:** Voice-enabled (Web Speech API) + low-latency AI assistant in Telugu, Hindi, Tamil, Bengali, Marathi, etc. with intelligent script mismatch detection. |
| **Manual Notary Affidavits (Annexures A to M)** costing ₹500–₹2,000 via local touts. | **1-Click Legal Annexure Auto-Drafter:** Instantly drafts ready-to-print, legally compliant affidavits (e.g. Annexure F for lost passport, Annexure D for minors). |
| **Slot Booking Frustration & Bot Scalping** on legacy portals. | **Lock-Free PSK Slot Radar with 15-Min Atomic Holds:** Real-time inventory discovery with instant reservation pass downloads. |

---

## ✨ Key Features & Capabilities

```
                       ┌─────────────────────────────────────────────────────────┐
                       │          PASSPORT SEVA AI 2.0 ARCHITECTURE              │
                       └────────────────────────────┬────────────────────────────┘
                                                    │
             ┌──────────────────────────────────────┼──────────────────────────────────────┐
             │                                      │                                      │
  ┌──────────▼──────────┐                ┌──────────▼──────────┐                ┌──────────▼──────────┐
  │  DUAL CITIZEN PATHS │                │ ZERO-REJECTION AI   │                │ MULTILINGUAL VOICE  │
  ├─────────────────────┤                ├─────────────────────┤                ├─────────────────────┤
  │ • Path 1: Fresh Form│                │ • Cross-Document    │                │ • Web Speech API    │
  │ • Path 2: Renew/Lost│                │   Entity Alignment  │                │ • 22 Indian Lngs    │
  │ • 100% MEA Form No.1│                │ • <0.2ms Audit Engine│                │ • Script Mismatch   │
  └─────────────────────┘                └─────────────────────┘                └─────────────────────┘
             │                                      │                                      │
             ├──────────────────────────────────────┼──────────────────────────────────────┤
             │                                      │                                      │
  ┌──────────▼──────────┐                ┌──────────▼──────────┐                ┌──────────▼──────────┐
  │ ATOMIC SLOT RADAR   │                │ LEGAL ANNEXURES SUITE│               │ CONTEXTUAL TOASTS   │
  ├─────────────────────┤                ├─────────────────────┤                ├─────────────────────┤
  │ • 15-Min Hold Pass  │                │ • Annexures A to M  │                │ • In-Screen Modals  │
  │ • Real-Time Inventory│               │ • Auto-Drafts FIR   │                │ • Instant Download  │
  │ • Instant PSK Finder│                │ • Ready to Notarize │                │ • Root Stacking Z-Id│
  └─────────────────────┘                └─────────────────────┘                └─────────────────────┘
```

### 1. Dual Citizen Pathways
* **Path 1: Fresh Passport Application Wizard:**
  * 100% compliant with Ministry of External Affairs (MEA) **Form No. 1**.
  * Complete sections for: Service Type, Applicant Details, Family Details, Address, **Proof of Address (10 MEA options)**, **Proof of Date of Birth (8 MEA options)**, **Non-ECR Category Determination**, **National IDs (Aadhaar, PAN, Voter ID, DL)**, **6 Statutory Criminal & Legal Declarations**, and **Passports Act 1967 Self-Declaration**.
  * Outputs an official **Application Reference Number (ARN) Receipt Dossier**.
* **Path 2: Existing Passport Holders Hub:**
  * Fast-track lookup via Passport Number + DOB.
  * 1-Click Renewal of expired passports.
  * Lost/Damaged passport reporting (auto-drafts Annexure F + Police FIR details).
  * Change in Particulars (Name, Address, Spouse endorsement) & Police Clearance Certificates (PCC).

### 2. Zero-Rejection AI Document Auditor
* Ingests citizen data from Aadhaar, 10th Passing Certificate, and PAN.
* Cross-verifies name spelling, expanded initials (e.g. *S. Sharma* vs *Sagar Sharma*), parentage, and DOB.
* Computes a **PSK Readiness Score (0–100%)** and outputs clear corrective legal guidance in `<0.2 ms`.

### 3. Multilingual 24/7 Citizen AI Copilot
* Real-time conversational AI powered by **OpenAI GPT-4o-mini** with a resilient zero-downtime local NLP fallback engine.
* Native **Web Speech API** voice recognition: Speak in Telugu, Hindi, Tamil, English, etc.
* **Unicode Script Mismatch Protection:** If a user selects Telugu but types in Devanagari or English, the Copilot gently guides them to their intended language.

### 4. Lock-Free PSK Slot Radar & Atomic Holds
* Real-time slot availability across PSKs and POPSKs.
* 15-minute atomic holds with instant **Appointment Pass Slip** downloads (`.txt` formatted dossier).

### 5. Legal Annexures Suite (A to M)
* Complete library of official MEA passport affidavits.
* Auto-populates citizen details into legal formats ready for notary / magistrate attestation.

### 6. Context-Aware In-Screen Download & Toast Engine
* All browser alerts replaced with luxury glassmorphic modals.
* Toast notifications dynamically change based on the document downloaded (Appointment Pass, ARN Dossier, Legal Affidavit).

---

## ⚡ Performance Benchmarks

| Metric / Endpoint | Performance Result | Target SLA |
|---|:---:|:---:|
| **Document Audit Latency** (`/api/v1/audit/verify`) | **0.18 ms** | < 50 ms |
| **Fee Calculator Latency** (`/api/v1/calculator/calculate`) | **0.03 ms** | < 10 ms |
| **Slot Radar Hold Latency** (`/api/v1/slots/hold`) | **0.12 ms** | < 25 ms |
| **Concurrent Request Capacity** | **100,000+ req/min** | 10,000 req/min |
| **Rejection Risk Reduction** | **94.2%** | > 80% |

---

## 🛠️ Technology Stack

* **Backend Framework:** [FastAPI](https://fastapi.tiangolo.com/) (Python 3.11+)
* **AI & LLM Integration:** [OpenAI API](https://platform.openai.com/) (`gpt-4o-mini`) + Zero-Latency Local Fallback
* **Voice Recognition:** Web Speech API (HTML5 SpeechRecognition Engine)
* **Frontend Design System:** Swaraj Heritage Digital Design Tokens (Deep Navy `#000080`, Royal Gold `#D4AF37`, Saffron `#FF9933`, Pearl White `#FDFDFD`)
* **3D Graphics:** [Three.js](https://threejs.org/) (Interactive 3D Dharma Chakra)
* **Styling:** Tailwind CSS + Custom Glassmorphism & Gold Foil Effects
* **Testing:** Pytest (Unit, Integration & Concurrency test suites)

---

## 🚀 Quick Start Guide

### Prerequisites
* Python 3.10 or higher
* Git

### 1. Clone the Repository
```bash
git clone https://github.com/jagadeesvarrao-design/hckerton-project.git
cd hckerton-project
```

### 2. Set Up Virtual Environment & Dependencies
```bash
# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows (PowerShell):
.\venv\Scripts\Activate.ps1
# On macOS / Linux:
source venv/bin/activate

# Install dependencies
cd backend
pip install -r requirements.txt
```

### 3. Configure Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
*(Optional: Add your `OPENAI_API_KEY` to `.env` to enable live OpenAI streaming; otherwise, the system automatically runs on our sub-millisecond local NLP engine).*

### 4. Run the Application
```bash
python -m uvicorn app.main:app --host 127.0.0.1 --port 8099 --reload
```

Open your browser and navigate to:
👉 **`http://127.0.0.1:8099/`**

---

## 🧪 Running Automated Tests

Run the full automated test suite covering all services, schemas, and endpoints:
```bash
cd backend
pytest tests/ -v
```

Run latency & concurrency benchmarks:
```bash
python run_benchmarks.py
```

---

## 📂 Project Structure

```
hckerton-project/
├── backend/
│   ├── app/
│   │   ├── api/v1/             # API Endpoints (Application, Copilot, Auditor, Slots, etc.)
│   │   ├── core/               # App configuration & settings
│   │   ├── data/               # Static master data (Police stations, Annexures, PSK list)
│   │   ├── models/             # Pydantic schemas (100% MEA Form No. 1 data model)
│   │   ├── services/           # Business logic & AI audit engines
│   │   ├── static/
│   │   │   └── index.html      # Single Page Application (Swaraj Heritage UI)
│   │   └── main.py             # FastAPI entrypoint
│   ├── tests/                  # Pytest test suites
│   ├── .env.example            # Sample environment variables
│   ├── requirements.txt        # Python dependencies
│   ├── run_benchmarks.py       # Benchmark script
│   └── verify_all_http_endpoints.py # Full HTTP verification script
├── .gitignore                  # Git ignore rules
└── README.md                   # Project documentation
```

---

## 🏆 Hackathon Alignment

* **Challenge:** Pick one real problem on an Indian public-service website and build a simpler, clearer, and more useful solution.
* **Service Rethought:** `passportindia.gov.in` (Ministry of External Affairs).
* **Meaningful OpenAI Integration:** 
  1. Multilingual Natural Language Copilot with contextual intent understanding across Indian vernaculars.
  2. OCR & Document cross-alignment entity mapping.
  3. Dynamic legal affidavit synthesis.

---

## 👥 Contributors

* **Jagadeeshwar Rao** — *Lead Architect & Developer* ([GitHub](https://github.com/jagadeesvarrao-design))

---
*Independent civic-technology prototype built for the "Build What Moves India" Hackathon.*

---


## Project: pdf-chatbot
* **Local Path:** `C:\Users\DELL\OneDrive\Desktop\PROJECTS\pdf-chatbot`

### Codebase Directory Structure:
```
- 📂 chroma_db/
    - 📂 756474ca-e80f-4555-a68f-cde146dff3ab/
- 📂 faiss_index/
- 📂 frontend/
    - 📄 app.html
    - 📄 firebase-config.js
    - 📄 index.html
    - 📄 landing.css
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
# 🧠 Aneevarp DocAI — Enterprise Document Intelligence Platform

<p align="center">
  <strong>Built by Aneevarp Solutions | Official Submission for Google Cloud Gen AI Ideathon (APAC Edition)</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Google%20Cloud-Run-4285F4?style=for-the-badge&logo=googlecloud&logoColor=white" alt="Google Cloud Run">
  <img src="https://img.shields.io/badge/AI%20Engine-Gemini%201.5%20Flash-8B5CF6?style=for-the-badge&logo=googlegemini&logoColor=white" alt="Google Gemini">
  <img src="https://img.shields.io/badge/Database-Cloud%20Firestore-FFCA28?style=for-the-badge&logo=firebase&logoColor=black" alt="Firestore">
  <img src="https://img.shields.io/badge/Auth-Firebase%20Google%20Sign--In-FF9100?style=for-the-badge&logo=firebase&logoColor=white" alt="Firebase Auth">
  <img src="https://img.shields.io/badge/Vector%20Index-FAISS-10B981?style=for-the-badge&logo=meta&logoColor=white" alt="FAISS">
  <img src="https://img.shields.io/badge/Container-Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker">
</p>

---

## 📌 Executive Summary

**Aneevarp DocAI** is an enterprise-grade, multimodal document intelligence platform designed to eliminate the bottleneck of extracting actionable insights from massive, unstructured documents (PDFs, Word files, and Text documents). 

Unlike standard conversational wrappers, Aneevarp DocAI combines **Google Gemini 2.5 Flash**, **FAISS Vector Search**, **Firebase Authentication**, **Cloud Firestore session persistence**, and an innovative **Visual Grounding Engine** that physically crops bounding-box citations from source PDFs in real time to eliminate hallucinations.

---

## 🏆 Key Features & Innovations

- 🔐 **Firebase Google Sign-In & Auth Gate**: Enterprise-secure authentication powered by Firebase Auth. Users maintain secure, isolated document sessions.
- ⚡ **Google Gemini 2.5 Flash Reasoning**: Powered by Google's latest multimodal LLM with ultra-low latency, 1M+ token context capabilities, and structured JSON outputs.
- 🎯 **Visual Grounding & PDF Bounding-Box Cropping**: When Gemini cites evidence, PyMuPDF calculates exact coordinate bounding boxes on the original PDF page, rendering cropped visual page snippets directly into the chat stream.
- ☁️ **Cloud Firestore Real-Time Session Persistence**: Past document sessions, question history, and visual evidence are automatically synced and queryable across devices.
- 🚀 **Serverless Containerization on Google Cloud Run**: Fully containerized Docker microservice with auto-scaling to zero, high concurrency, and zero cold-start latency.
- 🔗 **Embedded Hyperlink Extraction**: Extracts hidden URIs embedded in document links, allowing Gemini to output verified, clickable HTML links.
- 🎨 **Glassmorphic UI with Starter Prompts**: Dark-mode interface with interactive suggestion chips (*"Summarize key takeaways"*, *"Extract metrics"*, *"Identify risks"*).

---

## 🏛️ System Architecture

```mermaid
graph TD
    %% Styling
    classDef client fill:#1E293B,stroke:#4285F4,stroke-width:2px,color:#F8FAFC;
    classDef gcp fill:#0F172A,stroke:#8B5CF6,stroke-width:2px,color:#F8FAFC;
    classDef storage fill:#064E3B,stroke:#10B981,stroke-width:2px,color:#ECFDF5;
    classDef gemini fill:#4C1D95,stroke:#EC4899,stroke-width:2px,color:#FDF2F8;

    subgraph Client ["Client Layer (Web Interface)"]
        UI["💻 Aneevarp DocAI UI<br/>(Glassmorphic Responsive Interface)"]
        FirebaseAuth["🔐 Firebase Web SDK<br/>(Google Sign-In)"]
    end

    subgraph CloudRun ["Google Cloud Run (Serverless Container)"]
        FastAPI["⚡ FastAPI Server ($PORT)"]
        PyMuPDF["📄 Document Parser & Cropper<br/>(PyMuPDF / python-docx)"]
        FAISS["🗄️ In-Memory FAISS Vector Index"]
        LangChain["🧠 LangChain RAG Orchestration"]
    end

    subgraph GoogleCloud ["Google Cloud & Firebase Services"]
        GeminiAPI["🤖 Google Gemini 2.5 Flash<br/>(Multimodal Reasoning)"]
        EmbeddingsAPI["🔢 Gemini Embeddings<br/>(text-embedding-004)"]
        FirestoreDB["🔥 Cloud Firestore<br/>(Sessions & Message History)"]
    end

    %% Auth Flow
    UI -->|1. Authenticate with Google| FirebaseAuth
    FirebaseAuth -->|2. Verified UID & Token| UI

    %% Document Ingest Flow
    UI -->|3. Upload PDF / DOCX / TXT| FastAPI
    FastAPI -->|4. Parse Text & Links| PyMuPDF
    PyMuPDF -->|5. Chunk Text| LangChain
    LangChain -->|6. Generate Vectors| EmbeddingsAPI
    EmbeddingsAPI -->|7. Vector Embeddings| FAISS
    UI -->|8. Store Session Metadata| FirestoreDB

    %% Query Flow
    UI -->|9. Ask Question| FastAPI
    FastAPI -->|10. Semantic Similarity Search| FAISS
    FAISS -->|11. Top Context Chunks| LangChain
    LangChain -->|12. Grounded Context + Question| GeminiAPI
    GeminiAPI -->|13. JSON Answer + Exact Quote| LangChain
    LangChain -->|14. Calculate Bounding Boxes| PyMuPDF
    PyMuPDF -->|15. Base64 Cropped Snippet| FastAPI
    FastAPI -->|16. Answer + Visual Evidence| UI
    UI -->|17. Persist Message Stream| FirestoreDB

    class UI,FirebaseAuth client;
    class FastAPI,PyMuPDF,FAISS,LangChain gcp;
    class FirestoreDB storage;
    class GeminiAPI,EmbeddingsAPI gemini;
```

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Cloud Hosting & Compute** | **Google Cloud Run**, Artifact Registry, Cloud Build, Docker |
| **AI & Embeddings** | **Google Gemini 2.5 Flash**, `text-embedding-004`, LangChain |
| **Authentication** | **Firebase Auth** (Google Identity Provider) |
| **Database & Persistence** | **Cloud Firestore** (Real-time NoSQL document store) |
| **Vector Engine** | **FAISS** (Facebook AI Similarity Search) |
| **Document Processing** | **PyMuPDF (`fitz`)**, `python-docx`, `RecursiveCharacterTextSplitter` |
| **Backend API** | **FastAPI**, Uvicorn (ASGI), Python 3.11 |
| **Frontend UI** | HTML5, Modern CSS3 Glassmorphism, Vanilla JS (ES Modules), FontAwesome |

---

## 🚀 Google Cloud Run Deployment (Step-by-Step)

Follow these exact commands to build and deploy Aneevarp DocAI to Google Cloud Run:

### 1. Set Google Cloud Project & Region
```bash
gcloud config set project YOUR_PROJECT_ID
export PROJECT_ID=$(gcloud config get-value project)
export REGION="asia-southeast1" # APAC Region
```

### 2. Enable Required Google Cloud APIs
```bash
gcloud services enable \
    run.googleapis.com \
    artifactregistry.googleapis.com \
    cloudbuild.googleapis.com
```

### 3. Create Artifact Registry Docker Repository
```bash
gcloud artifacts repositories create aneevarp-docai-repo \
    --repository-format=docker \
    --location=$REGION \
    --description="Docker repository for Aneevarp DocAI"
```

### 4. Build & Push Container Image with Cloud Build
```bash
gcloud builds submit --tag ${REGION}-docker.pkg.dev/${PROJECT_ID}/aneevarp-docai-repo/docai-app:v1 .
```

### 5. Deploy Container to Google Cloud Run
```bash
gcloud run deploy aneevarp-docai \
    --image=${REGION}-docker.pkg.dev/${PROJECT_ID}/aneevarp-docai-repo/docai-app:v1 \
    --platform=managed \
    --region=$REGION \
    --allow-unauthenticated \
    --port=8080 \
    --memory=1Gi \
    --cpu=1 \
    --set-env-vars="GEMINI_API_KEY=YOUR_GEMINI_API_KEY"
```

---

## 💻 Local Development Setup

### 1. Clone Repository & Install Dependencies
```bash
git clone https://github.com/jagadeesvarrao-design/pdf-analizing-and-answering-bot-.git
cd pdf-chatbot
pip install -r requirements.txt
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` and add your Gemini API Key:
```env
GEMINI_API_KEY="AIzaSyYourGeminiApiKeyHere"
PORT=8080
```

### 3. Run Locally
```bash
python -m uvicorn main:app --host 127.0.0.1 --port 8080 --reload
```
Open your browser at `http://127.0.0.1:8080` to access the full Aneevarp DocAI suite.

---

## 📊 API Documentation

### `GET /api/health`
Checks server status and returns deployment metadata.
- **Response**:
  ```json
  {
    "status": "healthy",
    "service": "Aneevarp DocAI",
    "organization": "Aneevarp Solutions",
    "engine": "Google Gemini 1.5 Flash",
    "infrastructure": "Google Cloud Run",
    "version": "2.0.0"
  }
  ```

### `POST /api/upload`
Uploads and indexes documents (`multipart/form-data`).
- **Parameters**: `files`: List of files (`.pdf`, `.docx`, `.txt`)
- **Response**:
  ```json
  {
    "status": "success",
    "message": "Successfully processed 1 document(s).",
    "files": ["contract.pdf"],
    "total_chunks": 18
  }
  ```

### `POST /api/chat`
Performs RAG query against vectorized document index with Gemini 1.5.
- **Payload**: `{"question": "What is the warranty period?"}`
- **Response**:
  ```json
  {
    "status": "success",
    "answer": "<b>The warranty period is 24 months</b> from the date of installation...",
    "source_image": "<base64_encoded_cropped_png>",
    "page": 3,
    "file_type": ".pdf",
    "filename": "contract.pdf",
    "exact_quote": "The warranty period shall extend for 24 months..."
  }
  ```

---

## 👥 Built by Aneevarp Solutions

Developed with ❤️ for the **Google Cloud Gen AI Ideathon (APAC Edition)**.  
*Accelerated by Google Cloud Run, Google Gemini 1.5, and Firebase.*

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
* **App Title:** Jagadeesh Pisiniki | Portfolio
* **Description:** Portfolio of Jagadeesh Pisiniki, B.Tech Computer Science Graduate.
Main entry file `index.html` detected:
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


## Project: prompt-lab
* **Local Path:** `C:\Users\DELL\OneDrive\Desktop\PROJECTS\prompt-lab`

### Codebase Directory Structure:
```
- 📄 AGENTS.md
- 📂 app/
    - 📂 api/
    - 📄 error.tsx
    - 📄 global-error.tsx
    - 📄 globals.css
    - 📂 grievance/
    - 📄 layout.tsx
    - 📂 login/
    - 📄 not-found.tsx
    - 📄 page.tsx
    - 📂 privacy/
    - 📂 projects/
    - 📄 providers.tsx
    - 📂 refund/
    - 📂 settings/
    - 📂 terms/
- 📄 CLAUDE.md
- 📂 components/
    - 📄 api-integration-modal.tsx
    - 📂 charts/
    - 📄 cookie-banner.tsx
    - 📄 diff-viewer.tsx
    - 📄 experiment-creator.tsx
    - 📄 footer.tsx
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
- 📂 .firebase/
- 📂 .well-known/
    - 📄 ai-plugin.json
    - 📄 assetlinks.json
- 📄 about.html
- 📄 adaptive-engine.js
- 📄 adsense_demographic_analysis.md
- 📄 adsense_financial_projections.md
- 📂 api/
    - 📄 ats-tailor.js
    - 📄 contact.js
    - 📄 create-order.js
    - 📄 gemini.js
    - 📄 razorpay-webhook.js
    - 📄 verify-payment.js
    - 📄 _security.js
- 📄 app.js
- 📄 archived_features.md
- 📄 ats-matcher.js
- 📂 blog/
    - 📄 ats-resume-format-2026.html
    - 📄 ats-score-checker-truth.html
    - 📄 best-free-ats-resume-builders-without-paywalls-2026.html
    - 📄 career-change-resume.html
    - 📄 chronological-vs-functional-resume.html
... (additional files omitted for brevity)
```

### Project Documentation (README):
<div align="center">
 <h1> ZenResume (https://www.zenresume.online)</h1>
 <p><strong>The #1 Free, Local-First, ATS-Friendly Resume Builder with Zero Paywalls &amp; Zero Watermarks</strong></p>
 
 [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
 [![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
 
 <p>
 <a href="https://www.zenresume.online/"><strong> Launch ZenResume App</strong></a> ·
 <a href="https://www.zenresume.online/role/"><strong>63 Role Templates</strong></a> ·
 <a href="https://www.zenresume.online/campus.html"><strong>Campus Placement Suite</strong></a> ·
 <a href="https://ai-job-search-agent-chi.vercel.app/"><strong>ZenScout AI</strong></a>
 </p>
</div>

<br />

## Why ZenResume Exists (The Problem With Zety, Novoresume & Canva)
90% of online resume builders use deceptive dark patterns:
1. **The Download Paywall Trap:** Platforms like Zety, Novoresume, and Resume.io let you type your entire resume for an hour, only to demand a $15–$25 subscription or place an ugly watermark when you click "Download PDF".
2. **Parser-Breaking Multi-Column Grids:** Canva and design tools use multi-column graphical canvases that enterprise ATS software (Workday, Taleo, Greenhouse, Lever) completely fail to parse.
3. **Data Harvesting & Privacy Violations:** They force you to create accounts and sell your personal resume data to recruiters.

## The Solution: ZenResume
ZenResume is an open-source, local-first, privacy-respecting career tool developed by **Aneevarp Solutions**:
* **100% Free Forever ($0.00):** No hidden paywalls, no watermark tricks, no subscriptions.
* **Zero Account Sign-ups:** Open the website and start building immediately.
* **Local-First Browser Storage:** All your data remains in your browser's IndexedDB. Zero remote tracking databases.
* **Pure Vector PDF Engine:** Compiles sharp, selectable-text ATS PDFs (tested across Workday & Taleo).
* **63 Role-Specific Templates:** Pre-populated with quantified bullet benchmarks for Software Engineers, Data Scientists, Accountants, Managers, and Freshers.
* **1-Click Portable JSON Backup:** Full `.zenresume` data export and import for 0% vendor lock-in.

## Features

- **Real-Time Live Preview:** See exactly what your resume looks like as you type, using a side-by-side CSS Grid layout.
- **Native PDF Engine:** Uses a highly optimized DOM-to-PDF engine (`html2pdf.js`) to generate crystal clear, unclipped A4 and US Letter documents.
- **Responsive Workspace:** Seamlessly transitions to a tabbed experience on mobile devices.
- **Local Storage:** Safely caches your progress in your browser's local storage so you don't lose work if you accidentally close the tab.

## ️ Tech Stack

ZenResume was built with a focus on simplicity, speed, and zero dependencies:
* **HTML5** (Semantic structure)
* **Vanilla CSS3** (CSS Grid, Flexbox, CSS Variables)
* **Vanilla JavaScript** (No heavy frameworks like React or Vue required)
* **html2pdf.js** (Client-side PDF generation)

## Running Locally

To run ZenResume on your local machine, you don't need `npm` or `Node.js`. It's a completely static site!

1. Clone the repository:
 ```bash
 git clone https://github.com/jagadeesvarrao-design/resume-builder.git
 ```
2. Open the directory:
 ```bash
 cd resume-builder
 ```
3. Open `index.html` in your favorite browser, or serve it using a local server (e.g., VSCode Live Server).

## Security & Privacy

Since ZenResume is a client-side application, we prioritize local-first data privacy:
* **API Key Safety:** If you configure a custom Gemini API key, it is stored locally in your browser's `localStorage` and never transmitted to our servers.
* **Credential Rotation:** If you fork this project and deploy it publicly, rotate all default API keys and Firebase configurations, and scrub any previously hardcoded keys from your git history.

## Contributing

We welcome contributions from the community! Whether it's adding a new ATS-compliant template, improving the CSS, or fixing a bug, your help is appreciated.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

Distributed under the MIT License. See `LICENSE` for more information.

---
*If this project helped you land an interview or save money, please consider giving it a on GitHub!*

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


## Project: techprep-ai
* **Local Path:** `C:\Users\DELL\OneDrive\Desktop\PROJECTS\techprep-ai`

### Codebase Directory Structure:
```
- 📄 .oxlintrc.json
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
    - 📂 data/
    - 📄 index.css
    - 📄 main.tsx
    - 📂 services/
    - 📂 types/
    - 📂 views/
- 📄 tailwind.config.js
- 📄 tsconfig.app.json
- 📄 tsconfig.json
- 📄 tsconfig.node.json
- 📄 vite.config.ts
```

### Codebase Summary (Auto-Generated):
* **App Title:** TechPrep AI - Master IT Programming, AI Mock Interviews & MNC Assessments
* **Description:** The premier engineering platform designed for deep focus, IT placement preparation, AI technical interviews, and multi-language coding mastery.
* **Key Dependencies:** canvas-confetti, lucide-react, react, react-dom
// Interactive progress state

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
- 📄 test_schema_pruner.py
- 📄 test_website_flow.py
- 📂 utils/
    - 📄 connection_manager.py
    - 📄 db_handler.py
    - 📄 llm_handler.py
    - 📄 schema_pruner.py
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
- 🎯 **Hybrid Adaptive Schema Engine (Up to 3,000+ Tables)**:
  - **Standard Mode ($\le 150$ tables)**: Fast in-memory pre-fetched Vector RAG for zero-latency local caching.
  - **Enterprise Scale Mode ($> 150$ to 3,000+ tables)**: Automatically engages **On-Demand Just-In-Time Column Fetching** to connect in $<0.05$ seconds and query columns only for the top matched tables at question time.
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
    UI --> Pruner[utils/schema_pruner.py (Schema RAG)]
    DbConn[(Target Database)] -->|Reflect Schema 150+ Tables| Pruner
    Pruner -->|Vector Cosine Lookup & Pruning| PrunedSchema[Top-K Relevant Table Schemas]
    
    PrunedSchema --> LLM[utils/llm_handler.py]
    User -.-> LLM
    LLM -->|Prompt Injection| Gemini[Google Gemini API]
    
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
