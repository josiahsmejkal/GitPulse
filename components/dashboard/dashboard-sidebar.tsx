import { LogoutButton } from "@/components/auth/logout-button";

export function DashboardSidebar({ username }: { username?: string }) {
  return (
    <aside className="dashboard-sidebar" aria-label="Dashboard navigation">
      <a className="dashboard-brand" href="/">
        <span className="dashboard-brand-mark">GP</span>
        <span>GitPulse</span>
      </a>
      <nav className="dashboard-nav">
        <a className="dashboard-nav-item active" href="#overview" aria-current="page">
          Overview
        </a>
        <a className="dashboard-nav-item" href="#repositories">Repositories</a>
        <a className="dashboard-nav-item" href="#languages">Languages</a>
        <a className="dashboard-nav-item" href="#activity">Activity</a>
      </nav>
      <div className="dashboard-sidebar-footer">
        {username ? <p>@{username}</p> : null}
        <LogoutButton />
      </div>
    </aside>
  );
}
