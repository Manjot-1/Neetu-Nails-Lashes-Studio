# Neetu Nails & Lashes Studio — Doorstep Luxury Aesthetics

A lightweight, performance-tuned customer experience engine built with **React 19**, **Vite**, **Tailwind CSS v4**, and **Framer Motion**. Designed for *Neetu Nails & Lashes Studio*, a premium mobile spa offering doorstep aesthetic sessions, custom gel extensions, and eyelash art across Rishikesh, Dehradun, and Haridwar.

---

## Key Product Features

### 📍 Intelligent Region Routing
- Seamlessly filters and alerts guests on treatment availability based on the doorstep service sector selected (Dehradun, Rishikesh, Haridwar).
- Dynamic availability triggers with optional out-of-region custom travel request flows.

### 📋 Interactive 24h Preparatory Assistant
- Real-time pre-appointment checklist guidelines.
- Guides customers through canvas preparation, flat-surface workstation configurations, ventilation, and contact parameters.
- Built-in status tracking using a reactive check system with responsive state progress alerts.

### 💳 Bespoke Treatments & Wedding Packages
- Fully structured categorization across Premium Gel Extensions, Lash Contouring, and Elite Bridal Packages.
- Side-by-side Before/After sliders and multi-tab luxury lookbooks.

### 🗳️ Offline-First Client Backing
- Booking request forms with instant validation.
- Automatically saves entries locally to keep guest data available across network sessions, combined with deep-linked WhatsApp notification prompts.

---

## Architecture & Technical Decisions

- **React 19 & Vite**: Optimized for sub-second cold starts, fast bundle times, and responsive state rendering.
- **Tailwind CSS v4**: Built entirely with atomic CSS styling tokens, customizable themes (Slate, Amber, and Gold palettes), and zero extra CSS file noise.
- **Micro-Animations (`motion`)**: Interactive panels, route transitions, and modal check items powered by Framer Motion.
- **Local Persistence Layer**: Integrated fallback storage routines to safeguard guest reservations.

---

## Getting Started

Follow these steps to run the application locally on your computer:

### 1. Installation
Clone this repository and install the development dependencies using npm:
```bash
npm install
```

### 2. Live Development Dev Server
Start the high-performance local dev server with hot reload:
```bash
npm run dev
```
Open your browser to `http://localhost:3000` or the terminal's provided address.

### 3. Production Build Compilation
Compile and optimize assets for deployment (Vite generates standard static HTML/JS output in `/dist`):
```bash
npm run build
```

---

## File Architecture

```text
├── src/
│   ├── components/
│   │   ├── BookingReminderModal.tsx  # Interactive doorstep preparatory helper
│   │   ├── LoyaltyBundles.tsx         # Tiered packages & curated combo-deals 
│   │   ├── ReviewCard.tsx             # Elegant client endorsement rendering
│   │   ├── Footer.tsx                 # Tailored contact layout handles the global navigation
│   │   └── ...
│   ├── data.ts                        # Static treatment menus, coordinates & city settings
│   ├── types.ts                       # Shared TypeScript definitions
│   ├── App.tsx                        # Main application flow & local state manager
│   └── main.tsx                       # React application mount entrypoint
├── index.html                         # Document root with SEO-optimized metadata
└── package.json                       # Scripts and module dependencies
```

---

*Crafted for luxury customer service experiences.*
