import type { GitHubRepository } from "@/lib/github";
import { formatDate, formatRelativeDate } from "@/lib/utils";

type InsightProps = {
  title: string;
  repository?: GitHubRepository;
  metric: (repository: GitHubRepository) => string;
};

function InsightCard({ title, repository, metric }: InsightProps) {
  return (
    <article className="insight-card">
      <p>{title}</p>
      {repository ? (
        <>
          <a href={repository.html_url} target="_blank" rel="noopener noreferrer">{repository.name}</a>
          <strong>{metric(repository)}</strong>
        </>
      ) : <span>No repository data</span>}
    </article>
  );
}

export function RepositoryInsights({ repositories, analysis }: {
  repositories: GitHubRepository[];
  analysis: {
    newest?: GitHubRepository;
    oldest?: GitHubRepository;
    recentlyUpdated?: GitHubRepository;
    mostForked?: GitHubRepository;
    mostStarred?: GitHubRepository;
  };
}) {
  const newest = analysis.newest;
  void repositories;
  return (
    <section className="insight-grid" aria-label="Repository insights">
      <InsightCard title="Top Repository" repository={analysis.mostStarred} metric={(repo) => `${repo.stargazers_count} stars`} />
      <InsightCard title="Newest Repository" repository={newest} metric={(repo) => formatDate(repo.created_at)} />
      <InsightCard title="Oldest Repository" repository={analysis.oldest} metric={(repo) => formatDate(repo.created_at)} />
      <InsightCard title="Recently Updated" repository={analysis.recentlyUpdated} metric={(repo) => formatRelativeDate(repo.updated_at)} />
      <InsightCard title="Most Forked" repository={analysis.mostForked} metric={(repo) => `${repo.forks_count} forks`} />
      <InsightCard title="Most Starred" repository={analysis.mostStarred} metric={(repo) => `${repo.stargazers_count} stars`} />
    </section>
  );
}
