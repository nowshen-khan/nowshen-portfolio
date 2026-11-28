import type { ProjectItem } from "@/types/portfolio";

interface ProjectsProps {
  title: string;
  items: ProjectItem[];
}

export default function Projects({ title, items }: ProjectsProps) {
  return (
    <section
      id="projects"
      className="mx-auto w-full max-w-6xl border-t border-[var(--border)] px-5 py-10 sm:px-6 md:py-12"
    >
      <div className="mb-6">
        <p className="mb-3 text-xs font-bold tracking-[0.16em] text-blue-500">
          04 / SELECTED WORK
        </p>

        <h2 className="text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
          {title}
        </h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {items.map((project, index) => (
          <article
            key={project.name}
            className="flex flex-col rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors hover:border-blue-500/50 sm:p-6"
          >
            <div className="mb-4 flex items-center justify-between gap-3">
              <span className="text-xs font-semibold tracking-wider text-blue-500">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className="rounded-full border border-[var(--border)] px-3 py-1 text-xs text-[var(--muted)]">
                {project.type}
              </span>
            </div>

            <h3 className="text-xl font-semibold text-[var(--text)]">
              {project.name}
            </h3>

            <p className="mt-3 flex-1 text-sm leading-6 text-[var(--muted)] sm:text-base">
              {project.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-[var(--border)] px-2.5 py-1 text-xs text-[var(--muted)]"
                >
                  {tag}
                </span>
              ))}
            </div>

            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-semibold text-blue-500 transition-colors hover:text-blue-400"
              >
                {project.linkText}
                <span aria-hidden="true">↗</span>
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
