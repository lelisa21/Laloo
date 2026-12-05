import { EXPERIENCE, EXPERIENCE_TAKEAWAYS, RECOGNITION } from "../data/experience";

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
          <span className="pg-count">Experience · {EXPERIENCE.length} roles</span>
        </div>

        <p className="pd-kicker">Experience</p>
        <h1>Shipping while leading.</h1>
        <p className="lead">
          Production work across navigation, retail and HR products, plus a developer community I
          help run. Here is the fuller version of what each role actually involved.
        </p>

        <div className="pd-body">
          <section aria-labelledby="roles-title">
            <h2 id="roles-title">Roles in detail</h2>
            <div className="exp-list">
              {EXPERIENCE.map((role, index) => (
                <article className="exp-item" key={role.id}>
                  <div className="exp-item-index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <div className="exp-item-body">
                    <div className="exp-item-head">
                      <div>
                        <p className="pd-kicker">{role.category}</p>
                        <h3>{role.role}</h3>
                        <b className="exp-org">{role.org}</b>
                      </div>
                      <span className="exp-period">{role.period}</span>
                    </div>
                    <p className="exp-location">{role.location}</p>
                    <p className="exp-detail">{role.detail}</p>
                    <div className="tags">
                      {role.focus.map((tag) => <span key={tag}>{tag}</span>)}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <div className="pd-two">
            <section aria-labelledby="recognition-title">
              <h2 id="recognition-title">Recognition</h2>
              <ul className="ach">
                {RECOGNITION.map((item) => (
                  <li key={item.label}>
                    <b>{item.label}</b>
                    {item.text}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="takeaways-title">
              <h2 id="takeaways-title">What this adds up to</h2>
              <ul className="pd-list">
                {EXPERIENCE_TAKEAWAYS.map(item => <li key={item}>{item}</li>)}
              </ul>
            </section>
          </div>

          <section aria-label="Next steps">
            <div className="cta">
              <a className="btn p" href="/projects" onClick={follow("/projects")}>
                See the work <span className="ar" aria-hidden="true">→</span>
              </a>
              <a className="btn" href="/#contact" onClick={follow("/#contact")}>Get in touch</a>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
