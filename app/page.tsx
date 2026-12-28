import { Nav } from "@/components/brand";
import { Search } from "@/components/search";
export default function Home() {
  return <div className="shell"><Nav/><main>
    <section className="hero"><span className="eyebrow"><span className="dot"/> Developer activity badge</span>
      <h1>Your GitHub activity,<br/><span className="accent">at a glance.</span></h1>
      <p className="lead">Turn your public GitHub profile into a dynamic badge for your README. Simple, transparent, and always up to date.</p>
      <Search/>
    </section>
    <section className="preview"><span className="caption">Badge preview</span>
      <svg className="badge" viewBox="0 0 280 64" role="img" aria-label="Example GitPulse badge"><rect x="1" y="1" width="278" height="62" rx="12" fill="#111827" stroke="#344154"/><path d="M12 34h10l5-13 7 23 6-15 4 5h8" fill="none" stroke="#5eead4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/><g fontFamily="Verdana,Arial,sans-serif"><text x="64" y="28" fontSize="16" fontWeight="bold" fill="#f1f5f9">GitPulse</text><text x="64" y="45" fontSize="10" fill="#a5b4c7">Public activity</text><text x="263" y="36" textAnchor="end" fontSize="18" fontWeight="bold" fill="#5eead4">84/100</text></g></svg>
      <span className="caption">Dynamic SVG · README ready</span>
    </section>
    <section className="steps">{[["01","Enter your username","Start with any public GitHub profile."],["02","Explore your score","See how public repositories contribute to your score."],["03","Copy your Markdown","Add the dynamic badge to your GitHub README."]].map(([n,t,d])=><article className="step" key={n}><span className="number">{n}</span><h2>{t}</h2><p>{d}</p></article>)}</section>
  </main><footer className="footer">GitPulse · Built for developers</footer></div>;
}
