# Dev Portfolio

A minimal Next.js + TypeScript personal portfolio, built as project #0 of a
12-month path to full stack development.

## Run it locally

```bash
npm install
npm run dev
```

Then npm open http://localhost:3000.

## Where things live

```
app/
  layout.tsx        # wraps every page — fonts, <html>, metadata
  page.tsx           # the "/" route — assembles the sections below
  globals.css        # design tokens + all styles (plain CSS, no framework)
  components/
    TerminalCard.tsx # the hero's "code object" visual
    ProjectCard.tsx  # renders one Project
  data/
    projects.ts      # your project list + the Project TypeScript type
```

## Why these choices (short version — the code comments have the long version)

- **Next.js App Router**: file-based routing (a file at `app/page.tsx`
  becomes the `/` route), Server Components by default (no client-side
  JS shipped unless a component opts in with `"use client"`), and a
  built-in `metadata` export for `<title>`/`<meta>` tags.
- **TypeScript**: catches shape mistakes (a missing `title` on a
  project, a typo'd prop name) while you write code, not after you've
  shipped it.
- **Plain CSS with custom properties, no Tailwind/CSS framework**: at
  this stage the goal is to see every rule you're applying. Tailwind
  is a reasonable next step once you're comfortable with what it's
  abstracting away.
- **Data separated from components** (`data/projects.ts`): adding a
  project later means editing one array, not touching JSX.

## Next steps once this feels familiar

1. Swap in your real name, bio, and project links.
2. Add a second route, e.g. `app/about/page.tsx`, to see routing work
   for yourself.
3. Add one interactive component (a theme toggle, a contact form) and
   notice you need `"use client"` at the top of *that* file only.
4. Deploy it (Vercel is the path of least resistance for a Next.js app).
