import { useEffect, useState } from "react";
import { PROJECTS } from "../data/projects";
import { EXPERIENCE, RECOGNITION } from "../data/experience";
import { SKILL_ROWS } from "../data/skills";
import { CERTIFICATE_PROOFS } from "../data/content";

function ProjectDetailPanel({ project, onSelect, navigate }) {
  const [imageIndex, setImageIndex] = useState(0);
  useEffect(() => setImageIndex(0), [project?.id]);
  if (!project) return null;
  const activeImage = project.images?.[imageIndex] || project.images?.[0];
  return (
    <div className="arrival-project">
      <div className="arrival-project-tabs" aria-label="Choose a project">
        {PROJECTS.map((item) => (
          <button
            key={item.id}
            className={item.id === project.id ? "is-active" : ""}
            onClick={() => onSelect(item.id)}
          >
            {item.name.replace("bikatTech · ", "")}
          </button>
        ))}
      </div>
      {activeImage && (
        <>
          <img
            className="arrival-project-image"
            src={activeImage.src}
            alt={activeImage.alt || `${project.name} interface`}
          />
          <div className="arrival-image-caption">{activeImage.caption}</div>
          <div className="arrival-image-rail">
            {project.images?.map((image, index) => (
              <button
                key={image.src}
                className={index === imageIndex ? "is-active" : ""}
                onClick={() => setImageIndex(index)}
                aria-label={`Show ${image.caption || `project image ${index + 1}`}`}
              >
                <img src={image.src} alt="" />
              </button>
            ))}
          </div>
        </>
      )}
      <div className="arrival-project-meta">
        <span>{project.kind}</span>
        <span>{project.timeline}</span>
        <span>{project.status}</span>
      </div>
      <h3>{project.name}</h3>
      <p>{project.overview || project.summary}</p>
      <div className="arrival-two-col">
        <div>
          <b>The problem</b>
          <p>{project.problem || project.cardSummary}</p>
        </div>
        <div>
          <b>What I built</b>
          <p>{project.solution || project.summary}</p>
        </div>
      </div>
      <div className="arrival-highlights">
        {(project.highlights || []).map((item) => (
          <span key={item}>↗ {item}</span>
        ))}
      </div>
      {project.features?.length > 0 && (
        <div className="arrival-detail-section">
          <b>HOW THE PRODUCT WORKS</b>
          <div className="arrival-feature-grid">
            {project.features.map((feature) => (
              <article key={feature.title}>
                <strong>{feature.title}</strong>
                <p>{feature.text}</p>
              </article>
            ))}
          </div>
        </div>
      )}
      {project.architecture?.length > 0 && (
        <div className="arrival-detail-section">
          <b>SYSTEM SHAPE</b>
          <div className="arrival-architecture">
            {project.architecture.map((part) => (
              <div key={part.label}>
                <span>{part.label}</span>
                <strong>{part.value}</strong>
              </div>
            ))}
          </div>
        </div>
      )}
      {project.outcome && (
        <div className="arrival-outcome">
          <b>WHAT SHIPPED</b>
          <p>{project.outcome}</p>
        </div>
      )}
      {project.lessons?.length > 0 && (
        <div className="arrival-detail-section">
          <b>ENGINEERING TAKEAWAYS</b>
          {project.lessons.map((lesson) => (
            <p className="arrival-lesson" key={lesson}>
              “{lesson}”
            </p>
          ))}
        </div>
      )}
      <div className="arrival-stack">
        {(project.stack || project.tags || []).map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
      <div className="arrival-actions">
        <button
          className="arrival-primary"
          onClick={() => navigate(`/projects/${project.id}`)}
        >
          Open full case study ↗
        </button>
        {project.live && project.url && (
          <a href={project.url} target="_blank" rel="noreferrer">
            Visit live product ↗
          </a>
        )}
      </div>
    </div>
  );
}

export default function ArrivalContent({ station, navigate }) {
  const [projectId, setProjectId] = useState(PROJECTS[0]?.id);
  useEffect(() => {
    if (station?.id === "work") setProjectId(PROJECTS[0]?.id);
  }, [station?.id]);
  if (!station) return null;
  const project = PROJECTS.find((item) => item.id === projectId) || PROJECTS[0];
  return (
    <div className="arrival-content">
      <div className="arrival-eyebrow">
        <span>DESTINATION REACHED</span>
        <span>FIELD NOTE / {station.id.toUpperCase()}</span>
      </div>
      {station.id === "work" && (
        <ProjectDetailPanel
          project={project}
          onSelect={setProjectId}
          navigate={navigate}
        />
      )}
      {station.id === "stack" && (
        <div className="arrival-stack-detail">
          <h3>The tools behind the products.</h3>
          <p>
            Not a logo wall: these are the technologies represented in the
            projects and engineering work across this portfolio.
          </p>
          {SKILL_ROWS.map((row) => (
            <div className="arrival-skill-row" key={row.id}>
              <b>
                {row.id === "build"
                  ? "BUILD & APPLICATIONS"
                  : "DATA, WORKFLOW & TOOLS"}
              </b>
              <div>
                {row.items.map((item) => (
                  <span key={item.name}>{item.name}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
      {station.id === "experience" && (
        <div className="arrival-experience">
          <h3>Responsibility grows through real delivery.</h3>
          <p>Roles, environments and the work attached to each one.</p>
          {EXPERIENCE.map((item, index) => (
            <article key={item.id}>
              <span>
                0{index + 1} / {item.period}
              </span>
              <h4>{item.role}</h4>
              <b>
                {item.org} · {item.location}
              </b>
              <p>{item.detail}</p>
              <div>
                {item.focus.map((focus) => (
                  <small key={focus}>{focus}</small>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}
      {station.id === "proof" && (
        <div className="arrival-proof">
          <h3>Evidence, not adjectives.</h3>
          <p>Selected certificates and milestones from the portfolio record.</p>
          <div className="arrival-proof-grid">
            {CERTIFICATE_PROOFS.slice(0, 6).map((item) => (
              <figure key={`${item.issuer}-${item.title}`}>
                <img src={item.src} alt={item.alt} />
                <figcaption>
                  <b>{item.title}</b>
                  <span>{item.issuer}</span>
                  <small>{item.caption}</small>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="arrival-recognition">
            {RECOGNITION.map((item) => (
              <div key={item.label}>
                <b>{item.label}</b>
                <span>{item.text}</span>
              </div>
            ))}
          </div>
          <button
            className="arrival-primary"
            onClick={() => navigate("/cert-blogs")}
          >
            Open all credentials & writing ↗
          </button>
        </div>
      )}
      {station.id === "about" && (
        <div className="arrival-about">
          <div className="arrival-about-photo">
            <img
              src="/hero-lelisa-editorial.jpg"
              alt="Lelisa working at his laptop"
            />
          </div>
          <div>
            <h3>Lelisa Hailu</h3>
            <span>Full-stack developer · Addis Ababa, Ethiopia</span>
            <p>
              I enjoy turning ideas into useful applications, working across
              frontend, backend and data, and taking products from early
              sketches through to delivery. My work spans client collaborations,
              internships, hackathons and community leadership.
            </p>
            <p>
              I care about clear interfaces, maintainable systems and solving
              the actual problem rather than decorating around it.
            </p>
            <div className="arrival-stack">
              <span>BSc Software Engineering · AASTU</span>
              <span>Expected May 2028</span>
              <span>English · Amharic · Afaan Oromo</span>
            </div>
            <button
              className="arrival-primary"
              onClick={() => navigate("/about")}
            >
              Read the full profile ↗
            </button>
          </div>
        </div>
      )}
      {station.id === "contact" && (
        <div className="arrival-contact">
          <h3>Have a meaningful problem to solve?</h3>
          <p>
            If you are hiring, building a product or looking for an engineering
            collaborator, start with a direct conversation.
          </p>
          <a className="arrival-primary" href="mailto:lelisahailu22@gmail.com">
            Email Lelisa ↗
          </a>
          <div className="arrival-contact-links">
            <a
              href="https://github.com/lelisa21"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
            <a
              href="https://linkedin.com/in/lelisa21"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
            <a
              href="https://leetcode.com/lelisa21"
              target="_blank"
              rel="noreferrer"
            >
              LeetCode ↗
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
