# Siddharth Singh Bora — Portfolio

A minimalist editorial portfolio built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS v4**, and **Framer Motion**.

## Modular Architecture

```text
src/
├── config/
│   └── features.ts                 # Toggle animations/features on or off
├── types/
│   └── portfolio.ts                # Shared TypeScript interfaces
├── data/
│   ├── index.ts                    # Barrel export
│   ├── profile.ts                  # Identity, section K4P26BH & portrait paths
│   ├── projects.ts                 # Selected work entries
│   ├── achievements.ts             # Football, NCC Alpha, CR & school leadership
│   └── socials.ts                  # Email, GitHub, LinkedIn & Instagram
├── components/
│   ├── ui/
│   │   └── CustomCursor.tsx        # Neutral hairline pointer (hidden over portraits)
│   ├── layout/
│   │   ├── Preloader.tsx           # Minimal monogram intro curtain
│   │   ├── Navbar.tsx              # Clean editorial nav + scroll line
│   │   └── CommandPalette.tsx      # Ctrl+K / Cmd+K quick launcher
│   └── sections/
│       ├── Hero.tsx                # Open 100vh hero with centered portrait
│       ├── HeroPortraitReveal.tsx  # Canvas fluid cursor-reveal (Suit -> Argentina #10)
│       ├── VelocityMarquee.tsx     # Subtle scroll-velocity marquee
│       ├── AboutPitchSplit.tsx     # Editorial bio & clean profile index
│       ├── ProjectsHallOfFame.tsx  # Architectural project index & filters
│       ├── ProjectModal.tsx        # Case-study detail modal
│       ├── TrophyCabinet.tsx       # Honors & leadership list
│       └── ContactSection.tsx      # Email, social links & contact form
└── App.tsx
```

## Commands

```bash
npm install
npm run dev
npm run typecheck
npm run build
```
