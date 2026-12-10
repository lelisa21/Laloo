import {
  EXPERIENCE,
  RECOGNITION,
  EXPERIENCE_TAKEAWAYS,
} from "../data/experience";

export default function ExperiencePage({ navigate }) {
  const follow = (to) => (event) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    )
      return;
    event.preventDefault();
    navigate(to);
  };
  return (
    <main className="atelier-page experience-atlas">
      <div className="atelier-shell">
        <header className="experience-intro">
          <h1>
            Learning by <em>being useful.</em>
          </h1>
          <p className="intro-note">
            A running record of teams, responsibilities and the kind of problems
            I have been trusted to work on.
          </p>
        </header>
        <div className="experience-river">
          {EXPERIENCE.map((role, i) => (
            <article className="river-entry" key={role.id}>
              <div className="river-date">
                <span>0{i + 1}</span>
                <b>{role.period}</b>
                <small>{role.location}</small>
              </div>
              <div className="river-mark">
                {role.logo ? (
                  <img
                    src={role.logo}
                    alt={`${role.org} mark`}
                    loading="lazy"
                  />
                ) : (
                  role.org.slice(0, 2)
                )}
              </div>
              <div className="river-content">
                <p className="eyebrow">
                  {role.category} / {role.org}
                </p>
                <h2>{role.role}</h2>
                <p>{role.detail || role.short}</p>
                <div className="river-focus">
                  {role.focus.map((x) => (
                    <span key={x}>{x}</span>
                  ))}
                </div>
                <div className="river-links">
                  {role.website && (
                    <a href={role.website} target="_blank" rel="noreferrer">
                      Organization ↗
                    </a>
                  )}
                  {role.linkedin && (
                    <a href={role.linkedin} target="_blank" rel="noreferrer">
                      LinkedIn ↗
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
        <section className="recognition-orbit">
          <div>
            <p className="eyebrow">Signals of progress</p>
            <h2>
              Not just time spent.
              <br />
              <em>Things earned.</em>
            </h2>
          </div>
          <div className="recognition-notes">
            {RECOGNITION.map((r, i) => (
              <article key={r.label}>
                <span>0{i + 1}</span>
                <div>
                  <b>{r.label}</b>
                  <p>{r.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="practice-note">
          <p className="eyebrow">What stays with me</p>
          <h2>
            Practice becomes
            <br />
            <em>instinct.</em>
          </h2>
          <ul>
            {EXPERIENCE_TAKEAWAYS.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
