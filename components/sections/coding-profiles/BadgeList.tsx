interface Badge {
  name: string;
  stars: number | null;
  level: string | null;
  solved: number | null;
}

interface BadgeListProps {
  badges: Badge[];
  emptyLabel: string;
}

export default function BadgeList({ badges, emptyLabel }: BadgeListProps) {
  if (!badges.length) {
    return <p className="mt-2 text-xs text-[var(--muted)]">{emptyLabel}</p>;
  }

  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {badges.slice(0, 8).map((badge) => (
        <span
          key={badge.name}
          className="rounded-md border border-[var(--border)] bg-[var(--surface-hover)] px-2.5 py-2 text-xs text-[var(--text)]"
        >
          <span className="block font-medium">{badge.name}</span>
          <span className="mt-1 block text-[10px] text-[var(--muted)]">
            {badge.stars != null
              ? `${badge.stars} ★`
              : (badge.level ?? "Badge")}
          </span>
        </span>
      ))}
    </div>
  );
}
