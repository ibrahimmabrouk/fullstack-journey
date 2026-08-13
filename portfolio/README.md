# Dev Portfolio

A minimal Next.js + TypeScript personal portfolio built by **Ibrahim Mabrouk** as part of a 12-month journey to becoming a professional Full Stack Developer.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000 in your browser.

## Featured Projects

### 1. Project #0 - Developer Portfolio
- **Description**: Personal portfolio showcasing projects, skills, and progress in the 12-month full-stack journey.
- **Stack**: HTML5, CSS3, JavaScript, React, Node.js, Git, GitHub, Next.js, TypeScript
- **Repo**: [GitHub Repository](https://github.com/ibrahimmabrouk/fullstack-journey.git)
- **Live Demo**: [ibrahimmabrouk.dev](https://ibrahimmabrouk.dev)

### 2. Project #1 - React Calculator
- **Description**: A simple calculator application built with React and TypeScript.
- **Stack**: HTML5, CSS3, JavaScript, React, Node.js, Git, GitHub, Next.js, TypeScript
- **Repo**: [GitHub Repository](https://github.com/ibrahimmabrouk/react-calculator.git)
- **Live Demo**: [ibrahimmabrouk.dev/calculator](https://ibrahimmabrouk.dev/calculator)

## Where things live

```
app/
  layout.tsx        # wraps every page — fonts, <html>, metadata, header nav
  page.tsx          # the "/" route — main portfolio landing page
  about/
    page.tsx        # the "/about" route — bio, goals, and current learning topics
  globals.css       # design tokens + all styles (plain CSS, no framework)
  components/
    TerminalCard.tsx # the hero's "code object" visual
    ProjectCard.tsx  # renders individual Project cards
  data/
    projects.ts      # project list + Project TypeScript type definition
```

## Architectural Choices

- **Next.js App Router**: File-based routing (`app/page.tsx` for `/`, `app/about/page.tsx` for `/about`), Server Components by default, and `metadata` exports for SEO.
- **TypeScript**: Ensures strict typing and shape enforcement for data structures like `Project`.
- **Plain CSS with Custom Properties**: Keeps styles simple, clear, and customizable without third-party utility frameworks.
- **Decoupled Data** (`data/projects.ts`): Keeps UI components separate from project content.

## Next steps

- [x] Add custom project entries with repository and live URLs.
- [x] Add an `/about` route (`app/about/page.tsx`).
- [ ] Add interactive elements (e.g. theme toggle, contact form).
- [ ] Deploy to production (e.g., Vercel).

