export default function DashboardLoading() {
  return (
    <main className="dashboard-shell">
      <aside className="dashboard-sidebar" aria-label="Loading navigation">
        <div className="skeleton skeleton-brand" />
        <div className="dashboard-nav">
          {[0, 1, 2, 3].map((item) => <div className="skeleton skeleton-nav" key={item} />)}
        </div>
      </aside>
      <div className="dashboard-main" aria-label="Loading profile analysis">
        <div className="profile-card skeleton-profile">
          <div className="skeleton skeleton-avatar" />
          <div className="skeleton-copy"><div className="skeleton skeleton-line wide" /><div className="skeleton skeleton-line" /><div className="skeleton skeleton-line short" /></div>
        </div>
        <div className="stats-grid">
          {[0, 1, 2, 3, 4].map((item) => <div className="stat-card" key={item}><div className="skeleton skeleton-line short" /><div className="skeleton skeleton-number" /></div>)}
        </div>
        <div className="dashboard-two-column">
          <div className="panel skeleton-panel"><div className="skeleton skeleton-line" /><div className="skeleton skeleton-block" /></div>
          <div className="panel skeleton-panel"><div className="skeleton skeleton-line" /><div className="skeleton skeleton-block" /></div>
        </div>
      </div>
    </main>
  );
}
