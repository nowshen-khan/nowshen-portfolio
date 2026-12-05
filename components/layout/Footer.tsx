interface FooterProps {
  currentYear: number | null;
  footer: string;
}

export default function Footer({ currentYear, footer }: FooterProps) {
  return (
    <footer className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3 border-t border-[var(--border)] px-5 py-6 text-sm text-[var(--muted)] sm:flex-row sm:px-6">
      <span className="font-semibold text-[var(--text)]">
        © {currentYear ?? ""} NOWSHEN.
      </span>

      <span className="text-center">{footer}</span>

      <a
        href="#home"
        className="font-medium text-[var(--text)] transition-colors hover:text-blue-500"
      >
        Back to top ↑
      </a>
    </footer>
  );
}
