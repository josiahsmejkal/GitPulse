const links = [
  { href: "/", label: "Home", path: "m3 11 9-8 9 8M6 9v11h12V9M10 20v-7h4v7" },
  { href: "/#how-it-works", label: "How it works", path: "M3 12h5l3-7 4 14 3-7h3" },
  { href: "/#score", label: "Scoring", path: "M5 19V9m7 10V4m7 15v-7" },
  { href: "/privacy", label: "Privacy", path: "M12 3 4 6v6c0 5 4 8 8 10 4-2 8-5 8-10V6l-8-3Z" },
  { href: "/support", label: "Support", path: "M9 8a3 3 0 1 1 5 2c-2 1-2 2-2 4m0 4h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z" }
];
export function Dock() {
  return <nav className="footer-console" aria-label="GitPulse quick links">
    {links.map(({href,label,path})=><a key={label} href={href} aria-label={label} title={label}>
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d={path} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
    </a>)}
  </nav>;
}
