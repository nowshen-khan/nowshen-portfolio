type GitHubProfileData = {
  username: string;
  avatarUrl: string;
  languages: {
    name: string;
    repositories: number;
  }[];
  contributions: number | null;
};

type GitHubOverviewProps = {
  profile: GitHubProfileData | null;
  status: "loading" | "success" | "error";
  stats: {
    label: string;
    value: string | number;
  }[];
  developerLabel: string;
  loadingLabel: string;
  unavailableLabel: string;
  viewGitHubLabel: string;
  languagesLabel: string;
  repositoryLabel: string;
  contributionSetupLabel: string;
};

export default function GitHubOverview({
  profile,
  status,
  stats,
  developerLabel,
  loadingLabel,
  unavailableLabel,
  viewGitHubLabel,
  languagesLabel,
  repositoryLabel,
  contributionSetupLabel,
}: GitHubOverviewProps) {
  return (
    <article className="mb-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
      <div className="flex flex-wrap items-center gap-4">
        {profile ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={profile.avatarUrl}
            alt={`${profile.username} GitHub avatar`}
            width={60}
            height={60}
            loading="lazy"
            className="h-15 w-15 rounded-full border border-[var(--border)]"
          />
        ) : (
          <div className="h-15 w-15 rounded-full border border-[var(--border)] bg-[var(--surface-hover)]" />
        )}

        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-500">
            {developerLabel}
          </p>

          <h3 className="mt-1 text-xl font-semibold text-[var(--text)]">
            {profile?.username ?? "nowshen-khan"}
          </h3>

          <p className="mt-1 text-sm text-[var(--muted)]">
            {status === "loading"
              ? loadingLabel
              : status === "error"
                ? unavailableLabel
                : "GitHub · Software Development"}
          </p>
        </div>

        <a
          href="https://github.com/nowshen-khan"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] px-4 py-2 text-sm font-semibold text-[var(--text)] transition-colors hover:border-blue-500 hover:text-blue-500"
        >
          {viewGitHubLabel} <span aria-hidden="true">↗</span>
        </a>
      </div>

      {status === "success" && profile && (
        <>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border border-[var(--border)] bg-[var(--surface-hover)] p-3"
              >
                <p className="text-xs text-[var(--muted)]">{stat.label}</p>
                <p className="mt-1 text-2xl font-bold tabular-nums text-[var(--text)]">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-4 border-t border-[var(--border)] pt-4">
            <h4 className="text-sm font-semibold text-[var(--text)]">
              {languagesLabel}
            </h4>

            {profile.languages.length ? (
              <div className="mt-3 flex flex-wrap gap-2">
                {profile.languages.map((item) => (
                  <span
                    key={item.name}
                    className="rounded-full border border-[var(--border)] bg-[var(--surface-hover)] px-3 py-1.5 text-xs text-[var(--text)]"
                  >
                    {item.name} · {item.repositories} {repositoryLabel}
                  </span>
                ))}
              </div>
            ) : (
              <p className="mt-2 text-sm text-[var(--muted)]">—</p>
            )}

            {profile.contributions === null && (
              <p className="mt-3 text-xs text-[var(--muted)]">
                {contributionSetupLabel}
              </p>
            )}
          </div>
        </>
      )}
    </article>
  );
}
