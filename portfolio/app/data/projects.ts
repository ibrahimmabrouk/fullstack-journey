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
    title: "Project #0 - Developer Portfolio",
    description:
      "My first project in a 12-month journey to become a professional Full Stack Developer. A personal portfolio built with Next.js and TypeScript.",
    stack: ["HTML5", "CSS3", "JavaScript", "React", "Node.js", "Git", "GitHub", "Next.js", "TypeScript"],
    repoUrl: "https://github.com/ibrahimmabrouk/fullstack-journey.git",
    liveUrl: "https://ibrahimmabrouk.dev"
  },
  {
    id: "project-two",
    title: "Project #1 - React Calculator",
    description:
      "A simple calculator built with React and TypeScript.",
    stack: ["HTML5", "CSS3", "JavaScript", "React", "Node.js", "Git", "GitHub", "Next.js", "TypeScript"],
    repoUrl: "https://github.com/ibrahimmabrouk/react-calculator.git",
    liveUrl: "https://ibrahimmabrouk.dev/calculator"
  },
];
