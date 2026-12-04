# Lester — Full-Stack Developer Portfolio

Personal developer portfolio deployed at **[rwsta.dev](https://rwsta.dev/)**.

## Highlights

- **360° 3D Avatar Intro:** Custom pre-rendered turntable (`public/media/hero.mp4`) that plays solo on pure black, then smoothly shrinks into its hero slot via pure GPU FLIP transform.
- **Interactive Project Reel:** Seamless horizontal marquee of monochrome Smoked Obsidian project cards (`Villa POS`, `AURA`, `Survival Nexus`) with hover pop-up and card-expand-morph case-study modals.
- **Single-File Content Config:** Edit `src/data/portfolio.ts` to update profile info, projects, capabilities, bio, and links.
- **Accessibility First:** Full `prefers-reduced-motion` support, keyboard focus trap in modals, and `scrollbar-gutter: stable`.

## Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4 + Geist / Geist Mono
- Framer Motion + Lucide Icons

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run lint
```
