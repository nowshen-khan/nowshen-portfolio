import Image from "next/image";

interface HeroProps {
  greeting: string;
  name: string;
  role: string;
  intro: string;
  projectsButton: string;
  contactButton: string;
  location: string;
}

export default function Hero({
  greeting,
  name,
  role,
  intro,
  projectsButton,
  contactButton,
  location,
}: HeroProps) {
  return (
    <section
      id="home"
      className="grid min-h-[470px] grid-cols-1 items-center gap-5 border-b border-[var(--border)] py-8 md:grid-cols-[minmax(0,1fr)_300px] md:gap-11"
    >
      <div className="order-2 min-w-0 md:order-1">
        <p className="mb-3 text-[11px] font-bold tracking-[1.8px] text-[var(--accent)]">
          {greeting}
        </p>

        <h1 className="max-w-[650px] text-[clamp(34px,5vw,58px)] leading-[1.1] font-bold tracking-[-2px]">
          {name}
        </h1>

        <h2 className="mt-4 mb-3 text-[19px] font-semibold tracking-tight md:text-[21px]">
          {role}
        </h2>

        <p className="max-w-[570px] text-base leading-[1.75] text-[var(--muted)]">
          {intro}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="#projects"
            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-[var(--accent)] bg-[var(--accent)] px-4 text-sm font-bold text-[var(--accent-text)] transition-transform hover:-translate-y-0.5"
          >
            {projectsButton}
            <span aria-hidden="true">↗</span>
          </a>

          <a
            href="#contact"
            className="inline-flex min-h-[42px] items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 text-sm font-bold transition-colors hover:bg-[var(--surface-hover)]"
          >
            {contactButton}
          </a>
        </div>

        <div className="mt-7 flex flex-wrap gap-x-4 gap-y-3 text-[13px] text-[var(--muted)]">
          <span>
            <span className="mr-1.5 inline-block h-[7px] w-[7px] rounded-full bg-[#36c98f]" />
            {location}
          </span>

          <a
            href="https://github.com/nowshen-khan"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[var(--accent)]"
          >
            GitHub ↗
          </a>

          <a
            href="https://www.linkedin.com/in/nowshen-khan/"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[var(--accent)]"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>

      <div className="order-1 w-[180px] justify-self-start md:order-2 md:w-full md:max-w-[300px] md:justify-self-end">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[14px] border border-[var(--border)] bg-[var(--surface)]">
          <Image
            src="/images/profile.webp"
            alt="Nowshen Anjuman Khan — Warehouse, Inventory and Sales Data Analysis Professional"
            fill
            priority
            sizes="(max-width: 767px) 180px, 300px"
            className="object-cover object-[center_30%]"
          />
        </div>

        <span className="mt-2 block text-right text-[10px] tracking-[1.6px] text-[var(--muted)]">
          GAZIPUR, BANGLADESH
        </span>
      </div>
    </section>
  );
}
