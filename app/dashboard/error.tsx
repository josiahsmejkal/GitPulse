"use client";

export default function DashboardError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="dashboard-shell">
      <div className="dashboard-main">
        <section className="dashboard-error" role="alert">
          <p className="section-kicker">Unexpected error</p>
          <h1>Profile analysis failed</h1>
          <p>Your GitHub data could not be rendered. Please try again.</p>
          <button className="secondary" type="button" onClick={reset}>Try again</button>
        </section>
      </div>
    </main>
  );
}
