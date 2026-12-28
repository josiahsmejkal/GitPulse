export function PulseMark() {
  return <svg width="25" height="25" viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M2 17h7l4-11 6 21 4-13 3 3h4" stroke="currentColor" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}
export function Brand() {
  return <a className="brand" href="/"><span className="mark"><PulseMark/></span>GitPulse</a>;
}
export function Nav() {
  return <header className="nav"><Brand/><span className="navlink">Open source · v1.0</span></header>;
}
