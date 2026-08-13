import type { Project } from "@/data/projects";

// The `{ project }: { project: Project }` syntax is destructuring a
// single `props` object and typing it inline. It means: "this component
// takes one prop, called project, and it must match the Project shape
// we defined in data/projects.ts." If a parent ever passes something
// that doesn't match — say, forgets `title` — TypeScript flags it
// before the app runs, not after a user hits a broken page.
export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <h3 className="project-card__title">{project.title}</h3>
      <p className="muted">{project.description}</p>

      <ul className="tag-list">
        {/* React needs a stable `key` on every item in a list so it can
            tell items apart when the list changes. We use the tag text
            itself since tags are unique within one project's stack. */}
        {project.stack === null ? (
          <p>No stack information available.</p>
        ) : (
          project.stack.map((tech) => (
            <li key={tech} className="tag">
              {tech}
            </li>
          ))
        )}
      </ul>

      {(project.repoUrl || project.liveUrl) && (
        <div className="project-card__links">
          {project.repoUrl && <a href={project.repoUrl}>Code →</a>}
          {project.liveUrl && <a href={project.liveUrl}>Live →</a>}
        </div>
      )}
    </article>
  );
}
