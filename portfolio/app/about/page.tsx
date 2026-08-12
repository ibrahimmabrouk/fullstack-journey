import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "About - Ibrahim Mabrouk",
    description:
        "Learn more about Ibrahim Mabrouk, my journey to full stack engineering, goals, and what I'm learning.",
};

export default function AboutPage() {
    const learningTopics = [
        "Next.js App Router",
        "TypeScript",
        "Full Stack Architecture",
        "PostgreSQL & SQL",
        "UI/UX Design Systems",
    ];

    return (
        <main>
            <section aria-labelledby="about-heading">
                <p
                    className="muted"
                    style={{ fontFamily: "var(--font-mono)", marginBottom: "0.5rem" }}
                >
                    about_me.ts
                </p>
                <h1 id="about-heading">About Me</h1>
                <p>
                    Hi, I’m Ibrahim Mabrouk. I’m a Full Stack Engineer and design enthusiast.
                    I enjoy crafting clean code, intuitive user interfaces, and robust web applications.
                </p>
            </section>

            <section aria-labelledby="goal-heading">
                <h2 id="goal-heading">My Goal</h2>
                <p>
                    My goal over the next 12 months is to master full-stack software development by
                    building production-ready applications, contributing to real-world projects, and
                    refining both backend architecture and modern frontend interfaces.
                </p>
            </section>

            <section aria-labelledby="learning-heading">
                <h2 id="learning-heading">What I’m Learning</h2>
                <p className="muted">
                    Technologies and concepts I am currently focusing on:
                </p>
                <ul className="tag-list">
                    {learningTopics.map((topic) => (
                        <li key={topic} className="tag">
                            {topic}
                        </li>
                    ))}
                </ul>
            </section>
        </main>
    );
}