import ProjectCard from "../components/ProjectCard";
import { PROJECTS } from "../data/projects";

export default function ProjectsPage({ navigate }) {
  const follow = (to) => (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    navigate(to);
  };

  return (
    <main className="projects-page">
      <div className="wrap">
        <div className="pg-top">
          <a className="back" href="/" onClick={follow("/")}>← Back home</a>
        </div>

        <header className="inner-page-head projects-head">
          <h1>Selected work</h1>
          <p className="lead">Selected products and full-stack builds.</p>
        </header>

        <div className="project-grid">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} navigate={navigate} />
          ))}
        </div>
      </div>
    </main>
  );
}
