# Aegis OS: Advanced Agentic Core

Aegis OS is a high-security, multimodal agentic operating system designed for autonomous task execution with a focus on privacy, verification, and expert-level intelligence across multiple domains.

## 🚀 Core Agent Modules

- **🛡️ Aegis Sentinel (Security)**: Real-time threat detection and heuristic analysis using GPT-4 Turbo. Intercepts malicious scripts and ensures system integrity.
- **🏗️ Aegis Architect (Strategic Planning)**: Career optimization and project strategy. Features LinkedIn API synchronization and adaptive roadmap generation.
- **🌾 Aegis Harvest (Market Intelligence)**: Live price tracking for agricultural commodities (Tomato, Onion, Potato) with Bangalore Mandi live feeds and sparkline analytics.
- **🩺 Aegis Vitality (Health & Wellness)**: Clinical-grade screening (PHQ-2/GAD-2), real-time biometric simulation, and a local medical heuristic engine for fallback triage.
- **📚 Aegis Academy (Intelligence & EdTech)**: PDF processing library that generates Quizzes, Summaries, and Keypoints from imported documents. Includes a centralized eLibrary for viewing and downloading educational materials.

## 🔒 Security & Privacy Features

- **Neural Processing Modal**: Every agentic action undergoes a multi-layer validation flow including an Intent Gate (for prompt injection detection), Emergency Keyword Bypass (for critical safety), and strict Zod Schema Validation.
- **Privacy Mode**: A system-wide toggle that switches the OS to "Local-Only Mode," indicating that sensitive processing is remaining on the edge and disabling external data sync.
- **System Activity Sidebar**: A transparent terminal-style log providing total visibility into background autonomous agent actions, making the "autonomous" nature of the OS visible in real-time.
- **Source Citation**: Transparent "Vault" previews linked to the AI's internal medical/strategic library (e.g., WHO Triage Protocols) to prove that responses are retrieved from verified sources, not hallucinated.

## 🛠️ Technical Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS & Glassmorphism-inspired Vanilla CSS
- **Animations**: Framer Motion (Smooth transitions and pulsing status indicators)
- **Icons**: Lucide React
- **AI Core**: OpenAI GPT-4 Turbo (integrated with fallback mock logic for offline/limited connectivity demos)
- **Validation**: Zod (High-Security schemas for multimodal inputs)

## 🏁 Getting Started

1. **Clone the repository.**
2. **Install dependencies**: `npm install`
3. **Set environment variables**: Create a `.env.local` file with your `OPENAI_API_KEY`.
4. **Run the development server**: `npm run dev`
5. **Access the Dashboard**: Open [http://localhost:3000](http://localhost:3000) in your browser.

---
*Developed for the Midnighthack 2026 - Building the future of Autonomous Agentic Systems.*
