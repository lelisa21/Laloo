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
    label: "Delivery tools",
    tools: ["Git", "Docker", "Postman", "Figma", "Vercel", "Render", "EthioDeploy"],
  },
];

const principles = [
  {
    title: "Useful first",
    text: "I care about products people can actually use, not demos that only look good in screenshots.",
  },
  {
    title: "Own the whole problem",
    text: "I’m comfortable moving from UI and UX decisions to APIs, data models, and deployment.",
  },
  {
    title: "Keep it clear",
    text: "I prefer clean systems, readable code, and interfaces that make the next step obvious.",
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
          <span>Curious by nature. Builder by practice.</span>
        </div>

        <section className="about-profile" aria-labelledby="about-title">
          <div className="about-profile-copy">
            <p className="pd-kicker">Full-stack developer</p>
            <h1 id="about-title">I build products that solve real problems.</h1>
            <p className="about-profile-lead">
              I’m Lelisa Hailu, a software engineering student and full-stack developer based in Addis Ababa.
              I work across the stack with React, Next.js, TypeScript, Node.js, and Go to turn rough ideas into
              products that feel clear, reliable, and useful.
            </p>
            <p className="about-profile-lead">
              My experience comes from real projects: internships, client work, hackathons, and community building.
              I enjoy understanding the problem, shaping the interface, and building the system behind it.
            </p>
            <div className="about-actions">
              <a className="btn p" href="/projects" onClick={follow("/projects")}>
                View work <span aria-hidden="true">→</span>
              </a>
              <a className="btn" href="/#contact" onClick={follow("/#contact")}>
                Get in touch
              </a>
              <a className="about-text-link" href="https://linkedin.com/in/lelisa21" target="_blank" rel="noopener noreferrer">
                LinkedIn ↗
              </a>
            </div>
          </div>
          <figure className="about-portrait">
            <img src="/hero-lelisa-editorial.jpg" alt="Portrait of Lelisa Hailu" width="900" height="1100" decoding="async" />
          </figure>
          <dl className="about-profile-facts">
            <div>
              <dt>Based in</dt>
              <dd>Addis Ababa, Ethiopia</dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>Full-stack product engineering</dd>
            </div>
            <div>
              <dt>Currently</dt>
              <dd>
                Technical Lead at <a className="about-inline-link" href="https://gdg.community.dev/gdg-on-campus-addis-ababa-science-and-technology-university-addis-ababa-ethiopia/" target="_blank" rel="noopener noreferrer">GDG AASTU</a>
              </dd>
            </div>
          </dl>
        </section>

        <section className="about-toolkit" aria-labelledby="about-principles-title">
          <div className="about-compact-heading">
            <p className="pd-kicker">How I work</p>
            <h2 id="about-principles-title">What I bring to a team</h2>
          </div>
          <div className="about-principles-grid">
            {principles.map((item) => (
              <article className="about-principle-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          className="about-toolkit"
          aria-labelledby="about-toolkit-title"
        >
          <div className="about-compact-heading">
            <p className="pd-kicker">Skills</p>
            <h2 id="about-toolkit-title">Core toolkit</h2>
            <p className="about-section-note">The tools I use most to design, build, and ship web products.</p>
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
              <span>Selected learning</span>
              <ul>
                <li>
                  <b>ALX Africa</b> — Professional Frontend Development & Training
                </li>
                <li>
                  <b>ALX</b> — Introduction to AI and Data Literacy
                </li>
                <li>
                  <b>Coursera</b> — Machine Learning
                </li>
              </ul>
              <a className="about-text-link about-proof-link" href="/cert-blogs" onClick={follow("/cert-blogs")}>View certificates & proof ↗</a>
            </div>
            <div className="about-languages">
              <span>Languages</span>
              <ul>
                <li>
                  <b>English</b>
                  <span>Professional working proficiency</span>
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
