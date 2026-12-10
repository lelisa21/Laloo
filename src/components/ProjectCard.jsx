export default function ProjectCard({ project, navigate }) {
  const follow = (to) => (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    navigate(to);
  };

  const to = `/projects/${project.id}`;
  const image = project.images?.[0];
  const summary = project.cardSummary || project.summary;

  return (
    <article className="project-card">
      <a className="project-card-link" href={to} onClick={follow(to)} aria-label={`Open ${project.name} case study`}>
        <span className="sr-only">Open {project.name} case study</span>
      </a>

      {image && (
        <div className="project-card-media">
          <img src={image.src} alt={image.alt || `${project.name} preview`} loading="lazy" decoding="async" />
        </div>
      )}

      <div className="project-card-body">
        <div className="project-card-top">
          <span className="pd-kicker">{project.code} · {project.cardKind || project.kind}</span>
          <span className="project-card-status">{project.status || "Case study"}</span>
        </div>
        <h3>{project.name}</h3>
        {summary && <p className="project-card-summary">{summary}</p>}
        <div className="project-card-meta">
          <span>{project.role}</span>
          <span>{project.timeline}</span>
        </div>
        <div className="tags">
          {project.cardTags.map((tag) => <span key={tag}>{tag}</span>)}
        </div>
        <div className="project-card-actions">
          <span className="project-card-cta">View case study <span aria-hidden="true">→</span></span>
          {project.url && (
            <a
              className="l"
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(event) => event.stopPropagation()}
            >
              Live site ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
