import { useState } from "react";
import { PROJECTS } from "../data/projects";

export default function ProjectsPage({ navigate }) {
  const [active, setActive] = useState("All");
  const categories = [
    "All",
    ...new Set(PROJECTS.map((p) => p.kind || p.category).filter(Boolean)),
  ];
  const visible = PROJECTS.filter(
    (p) => active === "All" || (p.kind || p.category) === active,
  );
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
    <main className="atelier-page work-index">
      <div className="atelier-shell">
        <header className="work-intro">
          <h1>
            Work that  <em>does something.</em>
          </h1>
          <p className="intro-note">
          Open a project to see the decisions behind the interface.
          </p>
        </header>
        <nav className="work-filters" aria-label="Filter projects">
          {categories.map((c) => (
            <button
              key={c}
              className={active === c ? "is-active" : ""}
              onClick={() => setActive(c)}
            >
              {c}
            </button>
          ))}
        </nav>
        <div className="work-ledger">
          {visible.map((p, i) => {
            const image = p.images?.[0];
            return (
              <a
                className={`work-entry work-entry-${i % 3}`}
                href={`/projects/${p.id}`}
                onClick={follow(`/projects/${p.id}`)}
                key={p.id}
              >
                <span className="entry-number">
                  {String(PROJECTS.indexOf(p) + 1).padStart(2, "0")}
                </span>
                <div className="entry-visual">
                  {image ? (
                    <img
                      src={image.src}
                      alt={image.alt || `${p.name} interface`}
                      loading="lazy"
                    />
                  ) : (
                    <div className="entry-placeholder">{p.code}</div>
                  )}
                  <span className="entry-open">Explore case ↗</span>
                </div>
                <div className="entry-copy">
                  <p className="eyebrow">
                    {p.kind || p.category || "Product"} <span>·</span>{" "}
                    {p.status || "Selected work"}
                  </p>
                  <h2>{p.name}</h2>
                  <p>{p.cardSummary || p.summary}</p>
                  <div className="entry-tags">
                    {(p.cardTags || p.tags || []).slice(0, 4).map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                  <span className="entry-arrow">↗</span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </main>
  );
}
