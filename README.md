# Pavan HA — Personal Developer Portfolio

Modern, dark-obsidian and electric-purple personal portfolio built with **React**, **Vite**, and **Tailwind CSS v4**.

## Run Locally

> Requires Node.js (v18+ recommended) and npm.

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
npm run preview
```

## Project Structure

- `src/data/portfolioData.js` — Centralized portfolio content, social links, skills, and project metadata
- `src/assets/` — Custom futuristic 3D avatar and project showcase visuals
- `src/components/` — Modular sections (`Navbar`, `Hero`, `About`, `Education`, `Skills`, `Projects`, `ProjectModal`, `Journey`, `Socials`, `Contact`, `Footer`)
- `src/hooks/useReveal.js` — IntersectionObserver scroll-reveal hook with `prefers-reduced-motion` support
