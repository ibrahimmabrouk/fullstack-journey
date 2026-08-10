// This file has no React, no Next.js — it's plain TypeScript.
// Keeping data separate from components is a habit worth building early:
// components render things, data files describe things. When your portfolio
// grows, this is the file you'll edit most often, and you won't need to
// touch any JSX to do it.

export interface Project {
  /** Short, unique key. Used as the React `key` prop when we map over projects. */
  id: string;
  title: string;
  description: string;
  /** Tech tags shown as small chips on the card. */
  stack: string[];
  /** Optional links — both are optional because a project might not have both yet. */
  repoUrl?: string;
  liveUrl?: string;
}

// TypeScript checks this array against the `Project` interface above.
// Try deleting "title" from one entry below and running `npm run build` —
// the compiler will refuse to build until you fix it. That's the whole
// point of TypeScript: it catches this kind of mistake before a user does.
export const projects: Project[] = [
  {
    id: "project-one",
    title: "Project One",
    description:
      "Replace this with your first real project — even a small one. A to-do app or a weather widget is a perfectly good start.",
    stack: ["Next.js", "TypeScript"],
  },
  {
    id: "project-two",
    title: "Project Two",
    description:
      "A second project slot. As you build things during your 12 months, add an entry here instead of writing a new component.",
    stack: ["React"],
  },
];
