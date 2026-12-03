# CLAUDE.md - Personal Portfolio Website

**Project:** Jason Li – AI & Data Architect Portfolio
**Tech Stack:** TanStack Start SPA, Vite, React, TypeScript, Tailwind CSS, Framer Motion
**Deployment:** GitHub Pages at https://jasonli0226.github.io/jason-li-portfolio-app/. Production `base` in `vite.config.ts` is `/jason-li-portfolio-app/`; the dev server serves from `/`. Deploy is handled by `.github/workflows/deploy.yml` on push to `main`.
**Goal:** A modern, fast, professional single-page portfolio that showcases Jason’s work as an AI & Data Architect. The site should stay clean, minimalist, dark/light mode enabled, fully responsive, and highlight Agentic AI, LLM, and GenAI work.

Public copy constraints: do not mention Monash University, climan, or a 40% cost reduction. Do not claim the team enables AI but does not own every use case.

## 1. Project Setup

This is an existing TanStack Start SPA (not a greenfield Vite-only app). Keep the current stack and GitHub Pages deploy. Use modern React patterns (functional components, hooks, TypeScript). The project must stay fully responsive (mobile-first).

## 2. Design & UI/UX Guidelines

- **Theme:** Modern tech aesthetic – clean, minimalist, professional.
- **Color Palette:** Dark mode default (deep navy/black background with cyan/blue accents). Light mode supported.
- **Typography:** Inter (or system sans). Large, bold headings.
- **Animations:** Subtle Framer Motion scroll animations (fade-in, slide-up on sections).
- **Navbar:** Sticky, transparent until scroll, short name on the left, numbered menu items (About, Experience, Projects, Skills, Research, Awards, Contact), GitHub link, and a dark/light toggle. There is no “Download CV” button until a PDF exists in the repo.
- **Mobile:** Hamburger menu.
- **Overall Feel:** Fast, scannable, premium – like a senior tech leader’s portfolio.

## 3. Page Sections (Single Page Application)

Copy lives in `src/data/*`. Keep the live title, DLI credential, and section wording unless a change is explicitly requested.

### Hero Section

- Full-width hero with name: **LI KWAN HO JASON**
- Title: **AI & Data Architect | Senior Data Scientist**
- Credential badge (shared constant `dliCredential` in `src/data/awards.ts`): **Certified Instructor, NVIDIA DLI: Fundamentals of Deep Learning**
- Short summary (from `src/data/profile.ts`):
  > I build AI agents and developer tools, from coding-agent harnesses to multi-agent platforms. Recent projects include jas-agent, a tiny coding-agent harness in Go; Clawix, a self-hosted platform that runs agent swarms in isolated Docker containers; and pi-slides-skill, a skill for research-backed, animated web slide decks.
- Portrait: the cat image in `src/assets/about-cat.webp` (not a personal headshot).
- Buttons: View Projects, Contact Me, and GitHub. Do not add a “Download CV” button until a PDF exists.

### About Me

- Short bio paragraph from `profile.about`.
- Education card for Chinese University of Hong Kong (MSc and Bachelor’s in Information Engineering).

### Skills

- Grouped skill cards from `src/data/skills.ts`, including the featured **Deep Learning** card with the DLI credential, plus:
  - **AI Data Architecture & GenAI**
  - **MLOps & Cloud Infrastructure**
  - **Data Governance & Enterprise**
  - **Programming & Tools**
- Use icon + tag style with hover effects.

### Experience

- Vertical timeline format, most recent first. Four roles:
  1. Manager, AI and Innovation – Airport Authority Hong Kong (Oct 2026 – Present)
  2. Data Team Lead, Data Scientist – XTRA Sensing Limited (Jan 2024 – Aug 2026)
  3. Deputy General Manager, Data Scientist – Tecky Academy (Jul 2019 – Dec 2023)
  4. Business Intelligence Analyst, Programmer – Myndar Co. (Jul 2015 – Jul 2019)
- Airport Authority Hong Kong bullets (current role, present tense):
  - Lead the Data Analytics Team in developing and operating the Enterprise Analytics Platform (EAP) on a bronze, silver, and gold medallion architecture, designing data pipelines that transform operational source data into trusted, curated datasets for analytics, machine learning, and generative and agentic AI use cases.
  - Oversee the transition of the enterprise analytics capability from Dataiku to Databricks on Azure and Delta Lake, strengthening data quality, reliability, and software and data engineering practices.
  - Lead delivery of data pipelines, analytics solutions, machine learning models, and generative and agentic AI solutions, including reusable delivery patterns that connect trusted enterprise data with Microsoft 365 Copilot, Databricks Genie, AI agents, and service layers such as APIs and MCP.
  - Establish engineering, governance, and production practices across data quality, security, monitoring, CI/CD, automated testing, and AI lifecycle management so analytics and AI solutions can be deployed, evaluated, and supported in production.
  - Partner with stakeholders across AI & Innovation, IT, and business departments to understand needs, prioritize use cases, and ensure solutions are adopted.
- Keep the existing bullets for the earlier three roles unless a change is explicitly requested.

### Projects, Research, Awards

- Project, research, award, and publication copy lives in `src/data/projects.ts`, `src/data/research.ts`, and `src/data/awards.ts`.
- Clawix should remain a prominent project.
- Awards include the DLI credential as a highlight, plus the other awards and two publications already on the site.

### Contact

- Email, LinkedIn, and GitHub links.
- Leave the Contact line about being open to senior AI/data architecture roles unchanged unless a change is explicitly requested.
- Footer with copyright and social icons.

## 4. Must-Have Features

- Dark / Light mode toggle (saved in localStorage)
- Smooth scroll navigation
- Fully responsive on all devices
- SEO-friendly meta title: "Jason Li – AI & Data Architect | Senior Data Scientist"
- Open Graph and Twitter tags with an absolute `og:image` (1200×630, `public/og-image.png`), `og:url`, canonical link, and favicon link that include the Pages origin and `/jason-li-portfolio-app/` base
- Performance: Lighthouse score > 95
- Clawix project must be the most prominent
- A “Download CV” button is a later item, only after a PDF exists in the repo

## 5. Folder Structure

```
src/
├── components/   # Header, Footer, shared UI, shadcn primitives in ui/
├── sections/     # Hero, About, Experience, Projects, Skills, Research, Awards, Contact
├── data/         # All public copy as TypeScript modules
├── assets/
├── routes/       # TanStack file-based routing (__root.tsx, index.tsx)
└── styles.css
```

## 6. Content Source

Edit copy in `src/data/*`. Do not invent new public claims, and do not regress the live title or DLI credential wording.

## 7. Deployment

- Deploy to GitHub Pages, not Vercel.
- Live URL: https://jasonli0226.github.io/jason-li-portfolio-app/
- Production base path: `/jason-li-portfolio-app/`
