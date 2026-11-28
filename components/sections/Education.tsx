import type { EducationItem } from "@/types/portfolio";

interface EducationProps {
  title: string;
  items: EducationItem[];
}

export default function Education({ title, items }: EducationProps) {
  return (
    <section
      id="education"
      className="mx-auto w-full max-w-6xl border-t border-[var(--border)] px-5 py-10 sm:px-6 md:py-12"
    >
      <div className="mb-6">
        <p className="mb-3 text-xs font-bold tracking-[0.16em] text-blue-500">
          06 / EDUCATION
        </p>
        <h2 className="text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
          {title}
        </h2>
      </div>

      <div className="grid gap-4">
        {items.map((item) => (
          <article
            key={`${item.institution}-${item.year}`}
            className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors hover:border-blue-500/50 sm:p-6"
          >
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
              <div>
                <h3 className="text-lg font-semibold text-[var(--text)]">
                  {item.degree}
                </h3>

                <p className="mt-1 text-sm text-[var(--muted)]">
                  {item.institution}
                </p>
              </div>

              {item.year && (
                <span className="w-fit shrink-0 rounded-full border border-[var(--border)] px-3 py-1.5 text-xs font-medium text-[var(--muted)]">
                  {item.year}
                </span>
              )}
            </div>

            {item.result && (
              <p className="mt-3 text-sm text-[var(--muted)]">{item.result}</p>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
