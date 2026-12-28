export type GitHubProfile = {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  created_at: string;
};
type Repository = { license: unknown; stargazers_count: number; fork: boolean };

export async function getPublicGitHubData(username: string) {
  if (!/^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/.test(username)) return null;
  const options = { headers: { Accept: "application/vnd.github+json" }, next: { revalidate: 900 } };
  const base = "https://api.github.com/users/" + encodeURIComponent(username);
  const response = await fetch(base, options);
  if (response.status === 404) return null;
  if (!response.ok) throw new Error("GitHub is temporarily unavailable.");
  const user = await response.json() as GitHubProfile;
  const reposResponse = await fetch(base + "/repos?per_page=100&sort=updated", options);
  if (!reposResponse.ok) throw new Error("GitHub repositories are temporarily unavailable.");
  const repositories = (await reposResponse.json() as Repository[]).filter(repo => !repo.fork);
  return { user, repositories };
}
