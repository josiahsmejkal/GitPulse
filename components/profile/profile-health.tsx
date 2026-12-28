import type { CSSProperties } from "react";

type ProfileHealthProps = {
  completed: string[];
  missing: string[];
  percentage: number;
};

export function ProfileHealth({ completed, missing, percentage }: ProfileHealthProps) {
  return (
    <article className="panel profile-health">
      <div className="panel-heading">
        <div><p className="section-kicker">Profile health</p><h2>{percentage}% complete</h2></div>
        <span className="health-ring" style={{ "--health": `${percentage * 3.6}deg` } as CSSProperties}>
          {percentage}
        </span>
      </div>
      <div className="health-bar" aria-label={`${percentage}% profile completion`}>
        <span style={{ width: `${percentage}%` }} />
      </div>
      <div className="health-columns">
        <div><h3>Completed</h3><ul>{completed.map((item) => <li className="health-complete" key={item}>{item}</li>)}</ul></div>
        <div><h3>Missing</h3><ul>{missing.map((item) => <li className="health-missing" key={item}>{item}</li>)}</ul></div>
      </div>
    </article>
  );
}
