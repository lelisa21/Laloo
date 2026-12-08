const toolGroups = [
  {
    label: "Languages",
    tools: ["JavaScript", "TypeScript", "Go", "C++", "Python"],
  },
  {
    label: "Interfaces",
    tools: ["React", "Next.js", "Redux", "Tailwind CSS", "shadcn/ui"],
  },
  {
    label: "Backend & data",
    tools: [
      "Node.js",
      "Express",
      "Socket.io",
      "MongoDB",
      "PostgreSQL",
      "MySQL",
      "Redis",
    ],
  },
  {
    label: "Tools",
    tools: [
      "Git",
      "Docker",
      "Postman",
      "Figma",
      "Vercel",
      "Render",
      "EthioDeploy",
    ],
  },
];

export default function AboutPage({ navigate }) {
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
    <main className="about-page">
      <div className="wrap">
        <div className="about-topline">
          <a className="back" href="/" onClick={follow("/")}>
            ← Home
          </a>
          <span>I am Curious by nature. Builder by practice</span>
        </div>

        <section className="about-profile" aria-labelledby="about-title">
          <div className="about-profile-copy">
            <p className="pd-kicker">Full-stack developer</p>
            <h1 id="about-title">Lelisa Hailu</h1>
            <p className="about-profile-lead">
               I'm <span>Lelisa Hailu</span>, a Full-Stack Developer who enjoys
              turning ideas into real, useful applications. I mainly work with
              the MERN Stack, Next.js, TypeScript, and Go (Golang) to build
              modern and scalable web solutions. Over time, I've had the
              opportunity to work on different real-world projects through
              client collaborations, internships, and hackathons. These
              experiences have helped me grow not only as a developer but also
              as a problem-solver, teammate, and someone who enjoys taking on
              new challenges.
            </p>
            <br />
            <p className="lead">
              I enjoy learning how things work, finding better
              ways to solve problems, and writing clean, maintainable code. For
              me, development is more than just making things work — it's about
              building solutions that make a difference, continuously improving
              my skills, and turning challenging ideas into something real.
            </p>
            <div className="about-actions">
              <a
                className="btn p"
                href="/projects"
                onClick={follow("/projects")}
              >
                View work <span aria-hidden="true">→</span>
              </a>
              <a
                className="about-text-link"
                href="/experience"
                onClick={follow("/experience")}
              >
                Experience ↗
              </a>
            </div>
          </div>
          <figure className="about-portrait">
            <img src="/hero-lelisa-editorial.jpg" alt="Lelisa Hailu" />
          </figure>
          <dl className="about-profile-facts">
            <div>
              <dt>Location</dt>
              <dd>Addis Ababa, Ethiopia</dd>
            </div>
            <div>
              <dt>Study</dt>
              <dd>BSc Software Engineering · AASTU</dd>
            </div>
            <div>
              <dt>Community</dt>
              <dd>Technical Lead · GDG AASTU</dd>
            </div>
          </dl>
        </section>

        <section
          className="about-toolkit"
          aria-labelledby="about-toolkit-title"
        >
          <div className="about-compact-heading">
            <p className="pd-kicker">Skills</p>
            <h2 id="about-toolkit-title">Core toolkit</h2>
          </div>
          <div className="about-tool-grid">
            {toolGroups.map((group) => (
              <div className="about-tool-group" key={group.label}>
                <h3>{group.label}</h3>
                <ul>
                  {group.tools.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section
          className="about-outside"
          aria-labelledby="about-outside-title"
        >
          <div className="about-compact-heading">
            <p className="pd-kicker">Background</p>
            <h2 id="about-outside-title">Education & learning</h2>
          </div>
          <div className="about-outside-grid">
            <div className="about-education">
              <span>Degree</span>
              <b>BSc Software Engineering</b>
              <p>
                Addis Ababa Science and Technology University · Expected May
                2028
              </p>
            </div>
            <div className="about-learning">
              <span>Other study</span>
              <ul>
                <li>
                  <b>ALX Africa</b> — Professional Frontend Development &
                  Training
                </li>
                <li>
                  <b>ALX</b> — Introduction to AI and Data Literacy
                </li>
                <li>
                  <b>Coursera</b> — Machine Learning
                </li>
              </ul>
            </div>
            <div className="about-languages">
              <span>Languages</span>
              <ul>
                <li>
                  <b>English</b>
                  <span>Fluent</span>
                </li>
                <li>
                  <b>Amharic</b>
                  <span>Native</span>
                </li>
                <li>
                  <b>Afaan Oromo</b>
                  <span>Native</span>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
