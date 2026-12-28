import { getPublicGitHubData } from "@/lib/github";
import { calculateScore } from "@/lib/score";

export async function getProfile(username: string) {
  const data = await getPublicGitHubData(username);
  if (!data) return null;
  return {
    user: data.user,
    ...calculateScore(data.user, data.repositories),
    date: new Date().toISOString().slice(0, 10)
  };
}
