import { getProfile } from "@/lib/profile";

export async function GET(_request: Request, { params }: { params: Promise<{ username: string }> }) {
  try {
    const profile = await getProfile((await params).username);
    if (!profile) return Response.json({ error: "User not found" }, { status: 404 });
    return Response.json(profile, { headers: { "Cache-Control": "public, max-age=300, s-maxage=900" } });
  } catch {
    return Response.json({ error: "GitHub data unavailable" }, { status: 503 });
  }
}
