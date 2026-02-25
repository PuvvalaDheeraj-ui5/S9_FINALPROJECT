# Workflow Onboarding App

A guided multi-step onboarding UI built with **Vite + React**. Features an editorial magazine aesthetic with a live floating UI mockup preview panel.

## Quick Start

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── main.jsx                    # Entry point
├── index.css                   # Global CSS variables & base styles
├── App.jsx                     # Root component — state & routing
├── App.module.css              # Layout & main column styles
│
├── data/
│   ├── constants.js            # STEPS, AVATARS, ROLES, INTEGRATIONS, etc.
│   └── validation.js           # Form validation utilities
│
└── components/
    ├── Sidebar.jsx             # Step navigator sidebar
    ├── Sidebar.module.css
    │
    ├── MockupPanel.jsx         # Right-side live floating mockup scenes
    ├── MockupPanel.module.css
    │
    ├── CheckCard.jsx           # Reusable toggle card (memo)
    │
    ├── WelcomeStep.jsx         # Step 1 — Introduction
    ├── ProfileStep.jsx         # Step 2 — Identity form
    ├── PreferencesStep.jsx     # Step 3 — Theme & notifications
    ├── IntegrationsStep.jsx    # Step 4 — Tool connections
    ├── CompleteStep.jsx        # Step 5 — Completion summary
    ├── CompleteStep.module.css
    │
    └── ui.module.css           # Shared form & button primitives
```

## Features

- **5-step guided workflow** with controlled navigation
- **Form validation** on the profile step (name, email required)
- **Simulated async saves** with loading overlay between steps
- **Live mockup panel** — floating UI cards update in real time as you fill in the form
- **Editorial magazine aesthetic** — Playfair Display serif, ink/cream palette, typographic layout
- **CSS Modules** — zero class-name collisions, scoped per component
- **Accessible** — `aria-current`, `aria-pressed`, `aria-live`, `aria-disabled` throughout
- **Performance** — `memo` on all step components, `useCallback` on all handlers
