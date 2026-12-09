import { EXPERIENCE, RECOGNITION } from "../data/experience";

export default function ExperiencePage({ navigate }) {
  const follow = (to) => (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    navigate(to);
  };

  return (
    <main className="projects-page experience-page">
      <div className="wrap">
        <div className="pg-top">
          <a className="back" href="/" onClick={follow("/")}>← Back home</a>
          <span className="pg-count">{EXPERIENCE.length} roles</span>
        </div>

        <header className="inner-page-head experience-head">
          <p className="pd-kicker">Experience</p>
          <h1>Where I’ve built, shipped, and led.</h1>
          <p className="lead">Hands-on engineering across product teams, a mapping platform, and developer community leadership.</p>
        </header>

        <div className="pd-body">
          <section aria-labelledby="roles-title">
            <div className="exp-list">
              {EXPERIENCE.map((role, index) => {
                const initials = role.org.split(/\s+/).map((word) => word[0]).join("").slice(0, 2);
                const companyUrl = role.website || role.linkedin;

                return (
                  <article className="exp-item" key={role.id}>
                    <div className="exp-item-index" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </div>
                    {companyUrl ? (
                      <a
                        className="exp-company-logo"
                        href={companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${role.org} website`}
                      >
                        <img src={role.logo} alt={`${role.org} logo`} />
                      </a>
                    ) : (
                      <div className="exp-company-logo exp-company-fallback" aria-label={`${role.org} logo`}>
                        {initials}
                      </div>
                    )}
                    <div className="exp-item-body">
                      <div className="exp-item-head">
                        <div>
                          <p className="pd-kicker">{role.category}</p>
                          <h3>{role.role}</h3>
                          <div className="exp-org-row">
                            <b className="exp-org">{role.org}</b>
                            <div className="exp-company-links">
                              {role.website && (
                                <a href={role.website} target="_blank" rel="noopener noreferrer">
                                  Website <span aria-hidden="true">↗</span>
                                </a>
                              )}
                              {role.linkedin && (
                                <a href={role.linkedin} target="_blank" rel="noopener noreferrer">
                                  LinkedIn <span aria-hidden="true">↗</span>
                                </a>
                              )}
                            </div>
                          </div>
                        </div>
                        <span className="exp-period">{role.period}</span>
                      </div>
                      <p className="exp-location">{role.location}</p>
                      <p className="exp-detail">{role.detail || role.short}</p>
                      <div className="tags">
                        {role.focus.map((tag) => <span key={tag}>{tag}</span>)}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          <section className="recognition-strip" aria-labelledby="recognition-title">
            <h2 id="recognition-title">Recognition</h2>
            <div className="recognition-grid">
              {RECOGNITION.map((item) => (
                <article key={item.label}>
                  <b>{item.label}</b>
                  <span>{item.text}</span>
                </article>
              ))}
            </div>
          </section>

          <section aria-label="Next steps">
            <div className="cta">
              <a className="btn p" href="/projects" onClick={follow("/projects")}>
                See the work <span className="ar" aria-hidden="true">→</span>
              </a>
              <a className="btn" href="/cert-blogs" onClick={follow("/cert-blogs")}>View credentials</a>
              <a className="btn" href="/#contact" onClick={follow("/#contact")}>Get in touch</a>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
