import type { GitHubRepository } from "@/lib/github";
import { formatBytes, formatRelativeDate } from "@/lib/utils";

export function RepositoryTable({ repositories }: { repositories: GitHubRepository[] }) {
  const latest = [...repositories]
    .sort((a, b) => +new Date(b.updated_at) - +new Date(a.updated_at))
    .slice(0, 10);

  if (!latest.length) {
    return <article className="panel"><p className="section-kicker">Repositories</p><h2>No repositories found</h2><p className="empty-copy">This GitHub account has no public repositories.</p></article>;
  }

  return (
    <article className="panel repository-panel" id="repositories">
      <div className="panel-heading"><div><p className="section-kicker">Repository directory</p><h2>Public repositories</h2></div><span>{repositories.length} total</span></div>
      <div className="repository-table-wrap">
        <table className="repository-table">
          <thead><tr><th>Repository</th><th>Language</th><th>Stars</th><th>Forks</th><th>Size</th><th>Updated</th></tr></thead>
          <tbody>
            {latest.map((repository) => (
              <tr key={repository.id}>
                <td><a href={repository.html_url} target="_blank" rel="noopener noreferrer">{repository.name}</a>{repository.description ? <p>{repository.description}</p> : null}</td>
                <td>{repository.language ?? "Unknown"}</td>
                <td>{repository.stargazers_count}</td>
                <td>{repository.forks_count}</td>
                <td>{formatBytes(repository.size)}</td>
                <td>{formatRelativeDate(repository.updated_at)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </article>
  );
}
