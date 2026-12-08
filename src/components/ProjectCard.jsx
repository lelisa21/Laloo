export default function ProjectCard({ project, navigate }) {
  const follow = (to) => (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    navigate(to);
  };

  const to = `/projects/${project.id}`;
  const image = project.images?.[0];

  return (
    <article className="project-card">
      <a className="project-card-link" href={to} onClick={follow(to)} aria-label={`Open the ${project.name} project page`}>
        <span className="sr-only">Open the {project.name} project page</span>
      </a>

      {image && (
        <div className="project-card-media">
          <img src={image.src} alt={image.alt || `${project.name} preview`} loading="lazy" decoding="async" />
        </div>
      )}

      <div className="project-card-body">
        <div className="project-card-top">
          <span className="pd-kicker">{project.code} · {project.cardKind || project.kind}</span>
          <span className="project-card-arrow" aria-hidden="true">↗</span>
        </div>
        <h3>{project.name}</h3>
        <div className="tags">
          {project.cardTags.map((tag) => <span key={tag}>{tag}</span>)}
        </div>
        {project.url && (
          <a
            className="l"
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(event) => event.stopPropagation()}
          >
            {project.linkLabel || `Visit ${project.urlText}`} ↗
          </a>
        )}
      </div>
    </article>
  );
}
