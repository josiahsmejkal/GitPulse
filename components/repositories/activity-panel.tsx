import type { GitHubRepository } from "@/lib/github";
import { formatRelativeDate } from "@/lib/utils";

export function ActivityPanel({ repositories }: { repositories: GitHubRepository[] }) {
  const latestUpdated = [...repositories]
    .sort((a, b) => +new Date(b.updated_at) - +new Date(a.updated_at))
    .slice(0, 5);
  const recentlyPushed = [...repositories]
    .filter((repository) => repository.pushed_at)
    .sort((a, b) => +new Date(b.pushed_at!) - +new Date(a.pushed_at!))
    .slice(0, 5);

  const timeline = new Map<number, number>();
  for (const repository of repositories) {
    const year = new Date(repository.created_at).getUTCFullYear();
    if (!Number.isNaN(year)) timeline.set(year, (timeline.get(year) ?? 0) + 1);
  }
  const timelineRows = [...timeline.entries()].sort((a, b) => b[0] - a[0]).slice(0, 8);
  const maxTimelineCount = Math.max(1, ...timelineRows.map(([, count]) => count));

  return (
    <section className="activity-grid" id="activity">
      <article className="panel">
        <p className="section-kicker">Activity</p>
        <h2>Latest updated</h2>
        {latestUpdated.length ? (
          <ul className="activity-list">
            {latestUpdated.map((repository) => (
              <li key={repository.id}>
                <a href={repository.html_url} target="_blank" rel="noopener noreferrer">{repository.name}</a>
                <span>{formatRelativeDate(repository.updated_at)}</span>
              </li>
            ))}
          </ul>
        ) : <p className="empty-copy">No repository activity found.</p>}
      </article>

      <article className="panel">
        <p className="section-kicker">Timeline</p>
        <h2>Repository creation</h2>
        {timelineRows.length ? (
          <div className="timeline">
            {timelineRows.map(([year, count]) => (
              <div key={year}>
                <span>{year}</span>
                <div><i style={{ width: `${(count / maxTimelineCount) * 100}%` }} /></div>
                <strong>{count}</strong>
              </div>
            ))}
          </div>
        ) : <p className="empty-copy">No creation timeline available.</p>}
      </article>

      <article className="panel">
        <p className="section-kicker">Recent pushes</p>
        <h2>Recently pushed</h2>
        {recentlyPushed.length ? (
          <ul className="activity-list">
            {recentlyPushed.map((repository) => (
              <li key={repository.id}>
                <a href={repository.html_url} target="_blank" rel="noopener noreferrer">{repository.name}</a>
                <span>{formatRelativeDate(repository.pushed_at!)}</span>
              </li>
            ))}
          </ul>
        ) : <p className="empty-copy">No push activity found.</p>}
      </article>
    </section>
  );
}
