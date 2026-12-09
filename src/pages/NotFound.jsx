export default function NotFound({ navigate, kind = "page" }) {
  const follow = (to) => (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    navigate(to);
  };

  const isProject = kind === "project";

  return (
    <main className="project-page notfound-page">
      <div className="wrap">
        <div className="pd-empty">
          <p className="pd-kicker">404 · {isProject ? "Project not found" : "Page not found"}</p>
          <h1>{isProject ? "That project is not in the index." : "This page doesn’t exist."}</h1>
          <p>
            {isProject
              ? "The project link you followed doesn’t match a case study. You can browse the full work index or head back home."
              : "The link may be outdated, or the address may have a typo. Use one of the main pages below to get back on track."}
          </p>
          <div className="cta">
            <a className="btn p" href="/projects" onClick={follow("/projects")}>
              View all projects
            </a>
            <a className="btn" href="/about" onClick={follow("/about")}>
              About
            </a>
            <a className="btn" href="/" onClick={follow("/")}>
              Back home
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
