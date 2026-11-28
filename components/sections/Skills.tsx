import type { SkillItem } from "@/types/portfolio";

interface SkillsProps {
  title: string;
  items: SkillItem[];
}

export default function Skills({ title, items }: SkillsProps) {
  return (
    <section
      id="skills"
      className="mx-auto w-full max-w-6xl border-t border-[var(--border)] px-5 py-10 sm:px-6 md:py-12"
    >
      <div className="mb-6">
        <p className="mb-3 text-xs font-bold tracking-[0.16em] text-blue-500">
          03 / EXPERTISE
        </p>

        <h2 className="text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
          {title}
        </h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((skill, index) => (
          <article
            key={skill.title}
            className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors hover:border-blue-500/50 sm:p-6"
          >
            <span className="mb-3 block text-xs font-semibold tracking-wider text-blue-500">
              {String(index + 1).padStart(2, "0")}
            </span>

            <h3 className="mb-4 text-lg font-semibold text-[var(--text)]">
              {skill.title}
            </h3>

            <ul className="space-y-2.5 text-sm leading-6 text-[var(--muted)] sm:text-base">
              {skill.items.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
