# Siddharth Bora — #10 Playmaker & BTech CSE Portfolio

A modular personal portfolio built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS v4**, and **Framer Motion** — blending `landonorris.com`-inspired kinetic choreography with Football / Lionel Messi / FC Barcelona energy and Siddharth's LPU (`K4P26BH`) BTech CSE Year 1 work.

## Modular Architecture

```text
src/
├── config/
│   └── features.ts                 # Toggle any feature/animation on or off cleanly
├── types/
│   └── portfolio.ts                # Shared TypeScript interfaces
├── data/
│   ├── index.ts                    # Barrel export for all portfolio content
│   ├── profile.ts                  # Identity, section K4P26BH, portraits & football bio
│   ├── projects.ts                 # Matchday projects list
│   ├── achievements.ts             # Football, NCC Alpha, Sem 1 CR, school sports & hackathons
│   ├── skills.ts                   # Technical stack & leadership metrics
│   └── socials.ts                  # Email & social links
├── components/
│   ├── ui/
│   │   ├── CustomCursor.tsx        # Pointer spotlight ring cursor
│   │   └── MagneticButton.tsx      # Spring magnetic button wrapper
│   ├── layout/
│   │   ├── Preloader.tsx           # Kickoff #10 signature curtain intro
│   │   ├── Navbar.tsx              # Floating pill nav + scroll progress bar
│   │   └── CommandPalette.tsx      # Ctrl+K / Cmd+K quick spotlight menu
│   └── sections/
│       ├── Hero.tsx                # Asymmetric hero + rotating telemetry
│       ├── HeroPortraitReveal.tsx  # Coat-pant -> Argentina 2022 #10 cursor-lens reveal
│       ├── VelocityMarquee.tsx     # Scroll-velocity reactive ticker
│       ├── AboutPitchSplit.tsx     # Chalk-white narrative + 4-3-3 tactical board
│       ├── ProjectsHallOfFame.tsx  # 3D tilt filterable project grid
│       ├── ProjectModal.tsx        # Project case-study modal
│       ├── TrophyCabinet.tsx       # Honors & skill progression bars
│       ├── TerminalWidget.tsx      # Interactive siddharth@k4p26bh:~#10 CLI
│       └── ContactSection.tsx      # Copy email, social links & contact form
└── App.tsx
```

## Quick Start & Build Verification

```bash
npm install
npm run dev
npm run typecheck
npm run build
```
