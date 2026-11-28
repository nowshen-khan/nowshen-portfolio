import type { ExperienceItem } from "@/types/portfolio";

interface ExperienceProps {
  title: string;
  items: ExperienceItem[];
}

export default function Experience({ title, items }: ExperienceProps) {
  return (
    <section
      id="experience"
      className="mx-auto w-full max-w-6xl border-t border-[var(--border)] px-5 py-10 sm:px-6 md:py-12"
    >
      <div className="mb-6">
        <p className="mb-3 text-xs font-bold tracking-[0.16em] text-blue-500">
          02 / CAREER JOURNEY
        </p>
        <h2 className="text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
          {title}
        </h2>
      </div>

      <div className="grid gap-4">
        {items.map((item, index) => (
          <article
            key={`${item.company}-${item.role}`}
            className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors hover:border-blue-500/50 sm:p-6"
          >
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
              <div>
                <span className="mb-2 block text-xs font-semibold tracking-wider text-blue-500">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3 className="text-lg font-semibold text-[var(--text)]">
                  {item.role}
                </h3>

                <p className="mt-1 text-sm font-medium text-[var(--muted)]">
                  {item.company}
                </p>
              </div>

              <span className="w-fit shrink-0 rounded-full border border-[var(--border)] px-3 py-1.5 text-xs font-medium text-[var(--muted)]">
                {item.period}
              </span>
            </div>

            <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-6 text-[var(--muted)] marker:text-blue-500 sm:text-base">
              {item.responsibilities.map((responsibility) => (
                <li key={responsibility}>{responsibility}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
