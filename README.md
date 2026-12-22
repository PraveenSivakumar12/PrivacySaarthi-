# PrivacySaarthi AI

**Understand Before You Accept.**

PrivacySaarthi AI is an AI-powered privacy policy, terms & conditions, and subscription agreement explainer designed to help ordinary people understand what they are agreeing to in simple, clear language.

## Architecture Overview

- **`frontend/`**: React 18 + TypeScript + Vite + Tailwind CSS + Lucide React + React Router
- **`backend/`**: Node.js + Express + TypeScript with configurable LLM provider (`gemini`, `openai`, or `openai-compatible`) and a clearly labelled Demo Fallback mode when no API key is configured.

## Quick Start

### 1. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Optionally add AI_API_KEY in .env (runs in Demo Fallback mode if omitted)
npm run dev
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.
