"use client";

interface ContactProps {
  title: string;
  description: string;
  emailLabel: string;
}

export default function Contact({
  title,
  description,
  emailLabel,
}: ContactProps) {
  function openEmailClient() {
    const emailAddress = ["contact", "nowshen.com"].join("@");
    window.location.assign(`mailto:${emailAddress}`);
  }

  return (
    <section
      id="contact"
      className="mx-auto flex w-full max-w-6xl flex-col justify-between gap-6 border-t border-[var(--border)] px-5 py-12 sm:px-6 md:flex-row md:items-center md:py-16"
    >
      <div className="max-w-2xl">
        <p className="mb-3 text-xs font-bold tracking-[0.16em] text-blue-500">
          08 / CONTACT
        </p>

        <h2 className="text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
          {title}
        </h2>

        <p className="mt-4 text-sm leading-7 text-[var(--muted)] sm:text-base">
          {description}
        </p>
      </div>

      <button
        type="button"
        onClick={openEmailClient}
        className="inline-flex w-fit shrink-0 items-center justify-center gap-2 rounded-lg bg-blue-500 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
      >
        {emailLabel}
        <span aria-hidden="true">↗</span>
      </button>
    </section>
  );
}
