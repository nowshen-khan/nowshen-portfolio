interface ProfileStat {
  label: string;
  value: string | number;
}

interface ProfileStatGridProps {
  stats: ProfileStat[];
}

export default function ProfileStatGrid({ stats }: ProfileStatGridProps) {
  if (stats.length === 0) return null;

  return (
    <div className="mt-4 grid grid-cols-2 gap-3">
      {stats.map((stat) => (
        <div key={stat.label}>
          <p className="text-xs text-[var(--muted)]">{stat.label}</p>

          <p className="mt-1 break-words text-sm font-bold capitalize text-[var(--text)]">
            {stat.value}
          </p>
        </div>
      ))}
    </div>
  );
}
