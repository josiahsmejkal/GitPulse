import type { GitHubRepository } from "@/lib/github";

export type LanguageStat = {
  name: string;
  count: number;
  percentage: number;
};

export function analyzeRepositories(repositories: GitHubRepository[]) {
  const visibleRepositories = repositories.filter((repository) => !repository.archived);
  const totalStars = repositories.reduce((sum, repository) => sum + repository.stargazers_count, 0);
  const totalForks = repositories.reduce((sum, repository) => sum + repository.forks_count, 0);

  const languageCounts = new Map<string, number>();
  for (const repository of visibleRepositories) {
    if (!repository.language) continue;
    languageCounts.set(repository.language, (languageCounts.get(repository.language) ?? 0) + 1);
  }

  const languages: LanguageStat[] = [...languageCounts.entries()]
    .map(([name, count]) => ({
      name,
      count,
      percentage: visibleRepositories.length
        ? Math.round((count / visibleRepositories.length) * 100)
        : 0,
    }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

  const newest = [...repositories].sort((a, b) => +new Date(b.created_at) - +new Date(a.created_at))[0];
  const oldest = [...repositories].sort((a, b) => +new Date(a.created_at) - +new Date(b.created_at))[0];
  const recentlyUpdated = [...repositories].sort((a, b) => +new Date(b.updated_at) - +new Date(a.updated_at))[0];
  const recentlyPushed = [...repositories]
    .filter((repository) => repository.pushed_at)
    .sort((a, b) => +new Date(b.pushed_at!) - +new Date(a.pushed_at!))[0];
  const mostForked = [...repositories].sort((a, b) => b.forks_count - a.forks_count)[0];
  const mostStarred = [...repositories].sort((a, b) => b.stargazers_count - a.stargazers_count)[0];
  const largest = [...repositories].sort((a, b) => b.size - a.size)[0];

  return {
    totalRepositories: repositories.length,
    totalStars,
    totalForks,
    averageStars: repositories.length ? totalStars / repositories.length : 0,
    averageForks: repositories.length ? totalForks / repositories.length : 0,
    languages,
    newest,
    oldest,
    recentlyUpdated,
    recentlyPushed,
    mostForked,
    mostStarred,
    largest,
  };
}
