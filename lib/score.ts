import type { GitHubProfile } from "@/lib/github";

export function calculateScore(user: GitHubProfile, repositories: { license: unknown; stargazers_count: number }[]) {
  const years = Math.max(0, (Date.now() - Date.parse(user.created_at)) / 31557600000);
  const licensed = repositories.filter(repo => repo.license).length;
  const stars = repositories.reduce((total, repo) => total + repo.stargazers_count, 0);
  const sampled = repositories.length;
  const score = Math.min(100, Math.round(
    Math.min(user.public_repos, 20) * 2 + Math.min(years, 5) * 4 +
    (sampled ? licensed / sampled * 20 : 0) + Math.min(stars, 20)
  ));
  return { score, years, licensed, sampled, stars };
}
