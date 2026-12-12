# Nova AI — AI Web & Presentation Builder (`ia_Moncef`)

An Arabic AI landing page and web/presentation creation showcase for **نوفا لتطبيقات الذكاء الاصطناعي (Nova AI)**. Built with TypeScript, React, Vite, and a `server.ts` module, the platform presents AI-powered website and interactive presentation generation along with structured sections including features, metrics, pricing plans, testimonials, FAQ, and contact.

## Live Demo

* **Web Application:** [https://ia-moncef.vercel.app](https://ia-moncef.vercel.app)

## Key Features

* **AI Website & Presentation Pitch:** Showcases turning text ideas into web pages and interactive presentations (`ابنِ مواقعك وعروضك التقديمية في ثوانٍ مع نوفا AI`).
* **7-Section Structured Layout:** Organized across core showcase sections including hero/overview, key capabilities (`قدرات لا تضاهى`), real stats & metrics (`أرقام وإحصائيات`), pricing plans (`خطط الأسعار`), testimonials (`آراء العملاء`), FAQ (`الأسئلة الشائعة`), and contact (`تواصل معنا`).
* **Responsive Preview Modes:** Designed with responsive desktop, tablet, and mobile viewports and modern TypeScript architecture (`99.1%`).
* **Server Entry Point:** Includes `server.ts` alongside client application code (`src/`) and Vite configuration.

## Tech Stack

* **Frontend & Runtime:** TypeScript (99.1%), React, Vite
* **Server / Backend:** `server.ts`
* **Tooling & Package Manager:** Bun (`bun.lock`), npm, TypeScript (`tsconfig.json`)
* **Deployment:** Vercel

## Project Structure

```text
ia_Moncef/
├── src/                # Frontend application source code and UI sections
├── server.ts           # Server / API entry file
├── .env.example        # Example environment variables template
├── .gitignore          # Git ignored files and folders
├── bun.lock            # Bun dependency lockfile
├── index.html          # HTML entry point
├── metadata.json       # Project metadata
├── package.json        # Dependencies and scripts
├── tsconfig.json       # TypeScript configuration
└── vite.config.ts      # Vite build and development server configuration
```
## Getting Started
 # Prerequisites
   Node.js (v18+ recommended) or Bun

## 1. Environment Variables
  # Copy .env.example to .env and add any required environment keys:
    cp .env.example .env
## 2. Installation & Development
 # Using Bun:
    bun install
    bun run dev
 # Or using npm:
    npm install
    npm run dev
## 3. Production Build
    bun run build
# or
    npm run build
## Author
   Moncef Boucheloukh — GitHub @Moncefnl
