type RatingHistoryItem = {
  contestName: string;
  oldRating: number;
  newRating: number;
  ratingUpdateTimeSeconds: number;
};

type RatingHistoryProps = {
  history: RatingHistoryItem[];
  title: string;
  countLabel: string;
  submissionsNote: string;
};

export default function RatingHistory({
  history,
  title,
  countLabel,
  submissionsNote,
}: RatingHistoryProps) {
  const ratingValues = history.flatMap((item) => [
    item.oldRating,
    item.newRating,
  ]);

  const minRating = ratingValues.length ? Math.min(...ratingValues) : 0;

  const maxRating = ratingValues.length ? Math.max(...ratingValues) : 0;

  const ratingRange = Math.max(maxRating - minRating, 1);

  const chartPoints = history
    .map((item, index) => {
      const x =
        history.length === 1 ? 50 : (index / (history.length - 1)) * 100;

      const y = 36 - ((item.newRating - minRating) / ratingRange) * 30;

      return `${x},${y}`;
    })
    .join(" ");

  return (
    <div className="mt-4 border-t border-[var(--border)] pt-4">
      <div className="flex items-center justify-between gap-2">
        <h4 className="text-xs font-semibold text-[var(--text)]">{title}</h4>
        <span className="text-[10px] text-[var(--muted)]">
          {history.length} {countLabel}
        </span>
      </div>

      {history.length > 0 ? (
        <>
          <svg
            viewBox="0 0 100 40"
            role="img"
            aria-label={title}
            className="mt-3 h-16 w-full overflow-visible text-blue-500"
          >
            <polyline
              points={chartPoints}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <div className="mt-2 space-y-2">
            {history
              .slice(-3)
              .reverse()
              .map((item) => (
                <div
                  key={`${item.ratingUpdateTimeSeconds}-${item.contestName}`}
                  className="flex items-center justify-between gap-3 text-xs"
                >
                  <span className="min-w-0 truncate text-[var(--muted)]">
                    {item.contestName}
                  </span>

                  <span
                    className={`shrink-0 font-semibold tabular-nums ${
                      item.newRating >= item.oldRating
                        ? "text-emerald-500"
                        : "text-rose-500"
                    }`}
                  >
                    {item.newRating >= item.oldRating ? "+" : ""}
                    {item.newRating - item.oldRating} · {item.newRating}
                  </span>
                </div>
              ))}
          </div>
        </>
      ) : (
        <p className="mt-2 text-xs text-[var(--muted)]">—</p>
      )}

      <p className="mt-3 text-[10px] leading-4 text-[var(--muted)]">
        {submissionsNote}
      </p>
    </div>
  );
}
