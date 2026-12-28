import { Dock } from "@/components/dock";
export function SiteFooter() {
  return <footer className="site-footer">
    <div className="footer-inner">
      <Dock/>
      <div className="footer-links"><nav aria-label="Footer"><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/support">Support</a></nav>
        <p>Independent open-source project.<br/>Not affiliated with GitHub.</p>
      </div>
    </div>
  </footer>;
}
