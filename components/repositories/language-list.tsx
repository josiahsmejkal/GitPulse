import type { LanguageStat } from "@/lib/repositories";

export function LanguageList({ languages }: { languages: LanguageStat[] }) {
  if (!languages.length) {
    return <article className="panel" id="languages"><p className="section-kicker">Languages</p><h2>No language data</h2><p className="empty-copy">No public repository languages were found.</p></article>;
  }

  return (
    <article className="panel language-panel" id="languages">
      <div className="panel-heading"><div><p className="section-kicker">Language analysis</p><h2>Top languages</h2></div></div>
      <div className="language-list">
        {languages.slice(0, 8).map((language) => (
          <div className="language-row" key={language.name}>
            <div><strong>{language.name}</strong><span>{language.count} repositories</span></div>
            <div className="language-track"><span style={{ width: `${language.percentage}%` }} /></div>
            <b>{language.percentage}%</b>
          </div>
        ))}
      </div>
    </article>
  );
}
