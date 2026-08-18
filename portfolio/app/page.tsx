import TerminalCard from "./components/TerminalCard";
import ProjectCard from "./components/ProjectCard";
import ContactForm from "./components/ContactForm";
import { projects } from "./data/projects";

// The file being named `page.tsx` and living directly inside `app/` is
// what makes this the "/" route. Next.js's App Router maps folders to
// URL paths: app/page.tsx -> "/", app/about/page.tsx -> "/about", and
// so on. There's no separate router file to configure.
//
// This component runs on the server and renders to plain HTML by
// default (a "Server Component" — the App Router default, no
// directive needed). There's no client-side JavaScript shipped for
// this page at all, because nothing here needs to run in the browser:
// no state, no click handlers, no useEffect. That keeps the page fast.
// If you later add something interactive (a like button, a filter),
// you'd add "use client" to the top of *that specific component*, not
// this whole file.
export default function Home() {
  const skills = ["JavaScript", "TypeScript", "React", "Next.js", "Node.js", "SQL"];

  return (
    <>
      <main>
        <section aria-labelledby="hero-heading">
          <p className="muted" style={{ fontFamily: "var(--font-mono)", marginBottom: "0.5rem" }}>
            hello_world.ts
          </p>
          <h1 id="hero-heading">Ibrahim Mabrouk</h1>
          <p className="muted">
            Building my way to a Full Stack Developer role, one project at a
            time. This site is itself project #0.
          </p>
          <TerminalCard />
        </section>

        <section aria-labelledby="about-heading">
          <h2 id="about-heading">About</h2>
          <p>
            Replace this paragraph with a short, honest bio: where you're
            starting from, what draws you to development, and what you're
            working toward over the next 12 months.
          </p>
        </section>

        <section aria-labelledby="skills-heading">
          <h2 id="skills-heading">Skills</h2>
          <ul className="tag-list">
            {skills.map((skill) => (
              <li key={skill} className="tag">
                {skill}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="projects-heading">
          <h2 id="projects-heading">Projects</h2>
          {/* We map over the typed `projects` array from data/projects.ts.
            Add a new project by adding an object there — nothing here
            needs to change. */}
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </section>

        <section aria-labelledby="contact-heading">
          <h2 id="contact-heading">Contact</h2>
          <p>
            <a href="mailto:you@example.com">you@example.com</a>
            {" · "}
            <a href="https://github.com/yourusername">GitHub</a>
          </p>
          <ContactForm />
        </section>
      </main>

      {/* new Date() runs on the server when the page is built/rendered,
          so this "just works" without any client-side JavaScript. */}
      <footer>© {new Date().getFullYear()} Your Name. Built with Next.js.</footer>
    </>
  );
}
