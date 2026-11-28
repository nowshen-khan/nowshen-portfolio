interface AboutProps {
  title: string;
  description: string;
}

export default function About({ title, description }: AboutProps) {
  return (
    <section id="about" className="border-t border-[var(--border)] py-6">
      <div className="mb-4">
        <p className="mb-3 text-[11px] font-bold tracking-[1.8px] text-[var(--accent)]">
          01 / INTRODUCTION
        </p>

        <h2 className="text-[27px] font-semibold tracking-tight md:text-[30px]">
          {title}
        </h2>
      </div>

      <p className="max-w-[800px] text-base leading-[1.75] text-[var(--muted)]">
        {description}
      </p>
    </section>
  );
}
