export type GitHubProfile = {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  company: string | null;
  location: string | null;
  blog: string | null;
  twitter_username: string | null;
  followers: number;
  following: number;
  public_gists: number;
  public_repos: number;
  created_at: string;
};
export type GitHubRepository = {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  watchers_count: number;
  open_issues_count: number;
  size: number;
  default_branch: string;
  visibility: string;
  archived: boolean;
  fork: boolean;
  created_at: string;
  updated_at: string;
  pushed_at: string | null;
  license: unknown;
};

export class GitHubApiError extends Error {
  constructor(message: string, public readonly status?: number, public readonly rateLimited = false) {
    super(message);
  }
}

async function githubFetch(url: string, accessToken?: string, revalidate = 300) {
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (accessToken) headers.Authorization = `Bearer ${accessToken}`;

  let response: Response;
  try {
    response = await fetch(url, { headers, next: { revalidate } });
  } catch {
    throw new GitHubApiError("GitHub could not be reached. Check your connection and try again.");
  }

  if (response.status === 403 || response.status === 429) {
    throw new GitHubApiError("GitHub API rate limit reached. Please try again later.", response.status, true);
  }
  if (!response.ok) {
    throw new GitHubApiError(
      response.status === 401
        ? "Your GitHub session is no longer authorized."
        : `GitHub request failed (${response.status}).`,
      response.status,
    );
  }
  return response;
}

export async function getAuthenticatedGitHubProfile(username: string, accessToken?: string) {
  const profileResponse = await githubFetch(
    accessToken ? "https://api.github.com/user" : `https://api.github.com/users/${encodeURIComponent(username)}`,
    accessToken,
  );
  const profile = await profileResponse.json() as GitHubProfile;
  return profile;
}

export async function getAuthenticatedGitHubRepositories(accessToken?: string, username?: string) {
  if (!accessToken && !username) return [];

  const repositories: GitHubRepository[] = [];
  const endpoint = accessToken
    ? "https://api.github.com/user/repos"
    : `https://api.github.com/users/${encodeURIComponent(username!)}/repos`;

  for (let page = 1; page <= 10; page += 1) {
    const separator = endpoint.includes("?") ? "&" : "?";
    const response = await githubFetch(
      `${endpoint}${separator}per_page=100&page=${page}&sort=updated&direction=desc`,
      accessToken,
    );
    const pageRepositories = await response.json() as GitHubRepository[];
    repositories.push(...pageRepositories.filter((repository) =>
      !repository.fork && (repository.visibility !== "private" && repository.visibility !== "internal"),
    ));
    if (pageRepositories.length < 100) break;
  }

  return repositories;
}

export async function getPinnedRepositories(accessToken: string | undefined, username: string) {
  if (!accessToken) return [];

  try {
    const query = `
      query($login: String!) {
        user(login: $login) {
          pinnedItems(first: 6, types: [REPOSITORY]) {
            nodes { ... on Repository { name } }
          }
        }
      }
    `;
    const pinnedResponse = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({ query, variables: { login: username } }),
      next: { revalidate: 300 },
    });
    if (!pinnedResponse.ok) return [];
    const data = await pinnedResponse.json() as {
      data?: { user?: { pinnedItems?: { nodes?: Array<{ name?: string }> } } };
    };
    return data.data?.user?.pinnedItems?.nodes?.map((node) => node.name).filter(Boolean) as string[];
  } catch {
    return [];
  }
}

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
  const repositories = (await reposResponse.json() as GitHubRepository[]).filter(repo => !repo.fork);
  return { user, repositories };
}
