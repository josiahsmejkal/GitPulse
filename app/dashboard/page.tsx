import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { LogoutButton } from "@/components/auth/logout-button";

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/");
  }

  const { name, email, image, username, profileUrl } = session.user;
  const resolvedProfileUrl =
    profileUrl ?? (username ? `https://github.com/${username}` : undefined);

  return (
    <main className="dashboard-page">
      <section className="dashboard-card" aria-labelledby="dashboard-title">
        <div className="dashboard-heading">
          <div>
            <p className="section-kicker">GitHub account</p>
            <h1 id="dashboard-title">Dashboard</h1>
          </div>
          <LogoutButton />
        </div>

        <div className="dashboard-profile">
          {image ? (
            <img
              className="dashboard-avatar"
              src={image}
              alt={`${name ?? username ?? "GitHub"} avatar`}
              width={96}
              height={96}
            />
          ) : (
            <div className="dashboard-avatar dashboard-avatar-placeholder" aria-hidden="true">
              {username?.[0]?.toUpperCase() ?? "G"}
            </div>
          )}

          <dl className="dashboard-details">
            <div>
              <dt>Name</dt>
              <dd>{name ?? "Not provided"}</dd>
            </div>
            <div>
              <dt>Username</dt>
              <dd>{username ? `@${username}` : "Not provided"}</dd>
            </div>
            {email ? (
              <div>
                <dt>Email</dt>
                <dd>{email}</dd>
              </div>
            ) : null}
            <div>
              <dt>Profile URL</dt>
              <dd>
                {resolvedProfileUrl ? (
                  <a href={resolvedProfileUrl} target="_blank" rel="noopener noreferrer">
                    {resolvedProfileUrl}
                  </a>
                ) : (
                  "Not provided"
                )}
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </main>
  );
}
