# Cadence — Local-First Daily Habit Tracker & Consistency Studio

![Next.js](https://img.shields.io/badge/Next.js-App%20Router-000000?style=flat-square&logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-38B2AC?style=flat-square&logo=tailwind-css)
![PWA Ready](https://img.shields.io/badge/PWA-Offline%20Ready-059669?style=flat-square)
![Privacy](https://img.shields.io/badge/Storage-100%25%20Local--First-10b981?style=flat-square)

**Cadence** is a fast, 100% free, local-first Daily Habit Tracker built with Next.js, Tailwind CSS, and a clean shadcn/ui-inspired aesthetic. Designed for desktop and mobile (PWA), it helps you turn daily intentions into lasting routines—without accounts, subscriptions, or cloud tracking.

> **Live Demo:** `[Add your Vercel URL here]`

---

## Key Features

### Daily Tracking & Behavioral Science
- **Today Workspace:** Dynamic time-of-day greeting, 4-card KPI strip (Today's Progress, Active Streak, 30-Day Consistency, Total Check-ins), search, category pills, and sorting.
- **Yes/No & Quantifiable Habits:** Track simple binary check-ins or measurable goals (e.g., *8 glasses of water*, *20 pages read*) with quick `+/-` steppers and progress bars.
- **Rest Day Streak Protection:** Mark intentional recovery days to preserve active streaks without penalizing your 30-day consistency score.
- **XP, Levels & Milestones:** Earn XP based on habit difficulty (`Easy +10 XP`, `Medium +20 XP`, `Hard +30 XP`), level up every 250 XP, and unlock permanent achievement badges.
- **Daily Mood & Micro-Journal:** 1-tap mood check-in (`Great`, `Good`, `Okay`, `Tough`) paired with a daily reflection input.
- **Focus Micro-Timer:** Built-in timer with **2-Minute Rule**, **15-Min Sprint**, and **25-Min Deep Focus (Pomodoro)** presets plus a subtle Web Audio API completion chime.

### Visual Consistency & Deep Analytics
- **Weekly Habit Matrix:** Interactive 7-day grid with week navigation and configurable week start (Monday or Sunday).
- **12-Week Consistency Heatmap:** GitHub-style 84-day heatmap dynamically tinted to your active accent palette.
- **Recharts Analytics Dashboard:**
  - **30-Day Momentum** area chart
  - **Best Day of the Week** bar chart
  - **Category Balance** & **Time-of-Day** performance breakdowns
  - **Mood vs. Completion Correlation**
  - **Per-Habit Performance** table (current streak, best streak, 30-day rate, all-time completions)

### Personalization Studio & Privacy
- **Identity Customization:** Edit your welcome name and personal motto.
- **6 Classy Accent Palettes:** *Classic Noir, Emerald Sage, Royal Indigo, Warm Terracotta, Velvet Rose, Ocean Slate*.
- **6 Light & Dark Surface Themes:** *Pure Crisp White, Warm Alabaster Paper, Cool Mist Slate, Midnight Zinc, Deep Obsidian, Nordic Pine Dark*.
- **100% Local-First Storage:** All habits, logs, mood entries, and settings stay strictly on your device with a live storage meter and one-click **JSON Export / Import** backups.

### Modern Web Standards (PWA, SEO, GEO & AEO)
- **Progressive Web App:** Installable on iOS and Android Home Screens with an offline Service Worker and Web App Manifest.
- **SEO / GEO / AEO Ready:** Semantic HTML5 landmarks, ARIA accessibility attributes, `robots.ts`, `sitemap.ts`, an interactive Guide & FAQ section, and structured `WebApplication` + `FAQPage` JSON-LD metadata.

---

## Tech Stack

- **Framework:** Next.js (App Router) & React
- **Styling:** Tailwind CSS (shadcn/ui Zinc/Slate design system)
- **Icons:** Lucide React
- **Charts:** Recharts
- **Storage:** Local-First Browser Storage (`localStorage` + JSON Export/Import)
- **Hosting:** Vercel

---

## Getting Started Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/cadence-habits.git
   cd cadence-habits
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Deploy on Vercel

1. Push this repository to your GitHub account.
2. Go to [vercel.com/new](https://vercel.com/new) and import `cadence-habits`.
3. Keep the default Next.js build settings and click **Deploy**.

---

## Credits

Designed & built by **[Vetri Suriya](https://vetrisuriya.in/)**.