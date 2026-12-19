interface ProfileCardHeaderProps {
  initial: string;
  statusLabel: string;
}

export default function ProfileCardHeader({
  initial,
  statusLabel,
}: ProfileCardHeaderProps) {
  return (
    <div className="mb-5 flex items-center justify-between">
      <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface-hover)] text-sm font-bold text-blue-500">
        {initial}
      </span>

      <span className="text-xs text-[var(--muted)]">{statusLabel}</span>
    </div>
  );
}
