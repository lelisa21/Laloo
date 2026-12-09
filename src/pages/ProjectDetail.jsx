import { getProject, PROJECTS } from "../data/projects";
import ProjectImages from "../components/ProjectImages";
import Certifications from "../components/Certifications";
import NotFound from "./NotFound";

export default function ProjectDetail({ projectId, navigate }) {
  const project = getProject(projectId);
  if (!project) return <NotFound navigate={navigate} kind="project" />;

  const kind = project.detailKind || project.kind;
  const status = project.detailStatus || project.status;
  const problem = project.detailProblem || project.problem;
  const solution = project.detailSolution || project.solution;
  const highlights = project.detailHighlights || project.highlights;
  const features = project.detailFeatures || project.features;
  const architecture = project.detailArchitecture || project.architecture;
  const stack = project.detailStack || project.stack;
  const metrics = project.detailMetrics || project.metrics;
  const outcome = project.detailOutcome || project.outcome;
  const lessons = project.detailLessons ?? project.lessons;
  const index = PROJECTS.findIndex((item) => item.id === project.id);
  const previous = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  const follow = (to) => (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    navigate(to);
  };

  return (
    <main className="project-page">
      <div className="wrap">
        <a className="back" href="/projects" onClick={follow("/projects")}>← All projects</a>

        <header className="pd-head">
          <p className="pd-kicker">{project.code} · {kind}</p>
          <div className="pd-head-title">
            <h1>{project.name}</h1>
            <p className="pd-summary">{project.summary}</p>
          </div>
          <div className="pd-head-facts">
            <div className="pd-meta">
              <div><span>Role</span><b>{project.role}</b></div>
              <div><span>Timeline</span><b>{project.timeline}</b></div>
              <div><span>Status</span><b className="status">{status}</b></div>
            </div>
            <div className="cta">
              {project.url && (
                <a className="btn p" href={project.url} target="_blank" rel="noopener noreferrer">
                  {project.linkLabel || "Visit live site"} <span aria-hidden="true">↗</span>
                </a>
              )}
              <a className="btn" href="/#contact" onClick={follow("/#contact")}>Discuss this project</a>
            </div>
          </div>
        </header>

        <ProjectImages project={project} />

        <div className="pd-body">
          {project.overview && (
            <section className="pd-overview">
              <h2>Overview</h2>
              <p>{project.overview}</p>
            </section>
          )}

          <div className="pd-two">
            <section>
              <h2>The problem</h2>
              <p>{problem}</p>
            </section>
            <section>
              <h2>The approach</h2>
              <p>{solution}</p>
            </section>
          </div>

          <section>
            <h2>{project.detailHighlightsTitle || "What I built"}</h2>
            <ul className="pd-list">
              {highlights.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>

          <section>
            <h2>{project.detailFeaturesTitle || "Key features"}</h2>
            <div className="pd-features">
              {features.map((feature) => (
                <div className="pd-feature" key={feature.title}>
                  <b>{feature.title}</b>
                  <p>{feature.text}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="pd-two">
            <section>
              <h2>{project.detailArchitectureTitle || "Architecture"}</h2>
              <div className="pd-arch">
                {architecture.map((layer) => (
                  <div key={layer.label}><span>{layer.label}</span><b>{layer.value}</b></div>
                ))}
              </div>
            </section>
            <section>
              <h2>Stack</h2>
              <div className="tags">
                {stack.map((item) => <span key={item}>{item}</span>)}
              </div>
              <p className="pd-stack-note">Built for a small-team workflow: clear interfaces, dependable APIs, and a stack that can be maintained after launch.</p>
            </section>
          </div>

          {project.detailCommercial && (
            <section className="pd-planned">
              <p className="pd-kicker">Planned / business model</p>
              <h2>{project.detailCommercialTitle || "Proposed commercial model"}</h2>
              <div className="pd-features">
                {project.detailCommercial.map((item) => (
                  <div className="pd-feature" key={item.title}>
                    <b>{item.title}</b>
                    <p>{item.text}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {project.detailRoadmap && (
            <section className="pd-planned">
              <p className="pd-kicker">Planned / next steps</p>
              <h2>{project.detailRoadmapTitle || "Future roadmap"}</h2>
              <ul className="pd-list">
                {project.detailRoadmap.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>
          )}

          <div className={lessons.length > 0 ? "pd-two" : ""}>
            <section>
              <h2>Outcome</h2>
              <p>{outcome}</p>
              <div className="pd-metrics">
                {metrics.map((metric) => (
                  <div key={metric.label}><b>{metric.value}</b><span>{metric.label}</span></div>
                ))}
              </div>
            </section>
            {lessons.length > 0 && (
              <section>
                <h2>What I learned</h2>
                <ul className="pd-list">
                  {lessons.map((lesson) => <li key={lesson}>{lesson}</li>)}
                </ul>
              </section>
            )}
          </div>

          <Certifications items={project.certifications} title="Related credentials" kicker="Credentials" />
        </div>

        <nav className="pd-pager" aria-label="Project navigation">
          <a href={`/projects/${previous.id}`} onClick={follow(`/projects/${previous.id}`)}>
            <small>← Previous · {previous.code}</small>
            <b>{previous.name}</b>
          </a>
          <a className="next" href={`/projects/${next.id}`} onClick={follow(`/projects/${next.id}`)}>
            <small>Next · {next.code} →</small>
            <b>{next.name}</b>
          </a>
        </nav>
      </div>
    </main>
  );
}
