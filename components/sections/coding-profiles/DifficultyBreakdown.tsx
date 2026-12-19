interface DifficultyBreakdownProps {
  solved: {
    total: number;
    easy: number;
    medium: number;
    hard: number;
  };
  labels: {
    easy: string;
    medium: string;
    hard: string;
  };
  accepted: number;
  totalSubmissions: number;
  acceptedLabel: string;
  totalSubmissionsLabel: string;
}

export default function DifficultyBreakdown({
  solved,
  labels,
  accepted,
  totalSubmissions,
  acceptedLabel,
  totalSubmissionsLabel,
}: DifficultyBreakdownProps) {
  const levels = [
    { key: "easy", count: solved.easy, color: "bg-emerald-500" },
    { key: "medium", count: solved.medium, color: "bg-amber-500" },
    { key: "hard", count: solved.hard, color: "bg-rose-500" },
  ] as const;

  return (
    <>
      <div
        className="mt-3 flex h-2 overflow-hidden rounded-full bg-[var(--surface-hover)]"
        aria-label={`${solved.easy} easy, ${solved.medium} medium, ${solved.hard} hard problems solved`}
      >
        {levels.map((level) => (
          <span
            key={level.key}
            className={level.color}
            style={{
              width: `${solved.total ? (level.count / solved.total) * 100 : 0}%`,
            }}
          />
        ))}
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        {levels.map((level) => (
          <div
            key={level.key}
            className="rounded-md bg-[var(--surface-hover)] p-2"
          >
            <p className="text-[10px] text-[var(--muted)]">
              {labels[level.key]}
            </p>
            <p className="mt-1 text-sm font-bold tabular-nums text-[var(--text)]">
              {level.count}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap justify-between gap-2 text-[10px] text-[var(--muted)]">
        <span>
          {acceptedLabel}: {accepted.toLocaleString()}
        </span>
        <span>
          {totalSubmissionsLabel}: {totalSubmissions.toLocaleString()}
        </span>
      </div>
    </>
  );
}
