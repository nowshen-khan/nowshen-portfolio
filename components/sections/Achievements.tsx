import type { AchievementItem } from "@/types/portfolio";

interface AchievementsProps {
  title: string;
  items: AchievementItem[];
}

export default function Achievements({ title, items }: AchievementsProps) {
  return (
    <section
      id="achievements"
      className="mx-auto w-full max-w-6xl border-t border-[var(--border)] px-5 py-10 sm:px-6 md:py-12"
    >
      <div className="mb-6">
        <p className="mb-3 text-xs font-bold tracking-[0.16em] text-blue-500">
          07 / ACHIEVEMENTS
        </p>

        <h2 className="text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
          {title}
        </h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <article
            key={item.title}
            className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors hover:border-blue-500/50 sm:p-6"
          >
            <p className="mb-3 text-3xl font-bold tracking-tight text-blue-500 sm:text-4xl">
              {item.value}
            </p>

            <h3 className="mb-2 text-base font-semibold text-[var(--text)]">
              {item.title}
            </h3>

            <p className="text-sm leading-6 text-[var(--muted)]">
              {item.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
