const principles = [
  {
    number: "01",
    title: "Start with the real problem.",
    text: "Understand who needs the product and why before reaching for a framework or feature.",
  },
  {
    number: "02",
    title: "Think across the whole system.",
    text: "Connect the interface, APIs and data so the complete experience feels considered—not just one layer.",
  },
  {
    number: "03",
    title: "Make it clear, then make it work.",
    text: "Favor readable code, useful interfaces and steady improvement over complexity for its own sake.",
  },
];

const interests = [
  {
    label: "PRODUCT ENGINEERING",
    title: "From first sketch to something people can use.",
    text: "I enjoy moving between interface, backend and the small decisions that make a product feel complete.",
  },
  {
    label: "REAL-TIME SYSTEMS",
    title: "Software that stays in sync with the real world.",
    text: "Working with live traffic and location features has made reliability and thoughtful system design especially interesting to me.",
  },
  {
    label: "APPLIED AI",
    title: "Learning where data can make a product more useful.",
    text: "I’m building on my AI and data-literacy studies through practical work, including job-match and ATS analysis features.",
  },
];

const toolGroups = [
  { label: "LANGUAGES", tools: ["JavaScript", "TypeScript", "Go", "C++", "Python"] },
  { label: "INTERFACES", tools: ["React", "Next.js", "Redux", "Tailwind CSS", "shadcn/ui"] },
  { label: "BACKEND & DATA", tools: ["Node.js", "Express", "Socket.io", "MongoDB", "PostgreSQL", "MySQL", "Redis"] },
  { label: "TOOLS & DEPLOY", tools: ["Git", "Docker", "Postman", "Figma", "Vercel", "Render", "EthioDeploy"] },
];

const languages = [
  { name: "English", level: "Fluent" },
  { name: "Amharic", level: "Native" },
  { name: "Afaan Oromo", level: "Native" },
];

export default function AboutPage({ navigate }) {
  const follow = (to) => (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    navigate(to);
  };

  return (
    <main className="about-page">
      <div className="wrap">
        <div className="about-topline">
          <a className="back" href="/" onClick={follow("/")}>← Back home</a>
          <span>ABOUT / A LITTLE CONTEXT</span>
        </div>

        <section className="about-hero" aria-labelledby="about-title">
          <div className="about-hero-copy">
            <p className="about-eyebrow"><i /> THE PERSON BEHIND THE PROJECTS</p>
            <h1 id="about-title">Curious by nature.<br /><em>Builder by practice.</em></h1>
            <p className="about-hero-lead">
              I’m Lelisa Hailu, a software engineering student and full-stack developer in Addis
              Ababa. I like turning challenging ideas into clear, useful software—and learning
              from every step of making it real.
            </p>
            <div className="about-actions">
              <a className="btn p" href="/projects" onClick={follow("/projects")}>Explore my work <span className="ar" aria-hidden="true">→</span></a>
              <a className="about-text-link" href="/experience" onClick={follow("/experience")}>How I got here <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <figure className="about-portrait">
            <img src="/hero-lelisa-editorial.jpg" alt="Lelisa working at his laptop" />
            <figcaption>
              <span>BASED IN</span>
              <b>Addis Ababa, Ethiopia</b>
            </figcaption>
            <span className="about-portrait-index" aria-hidden="true">LH / 01</span>
          </figure>
        </section>

        <div className="about-facts" aria-label="At a glance">
          <div><span>RIGHT NOW</span><b>Building, studying, sharing</b></div>
          <div><span>AT UNIVERSITY</span><b>Software Engineering · AASTU</b></div>
          <div><span>ALSO</span><b>Technical Lead · GDG AASTU</b></div>
        </div>

        <section className="about-story" aria-labelledby="about-story-title">
          <div className="about-section-label"><span>01</span><span>THE THROUGH-LINE</span></div>
          <div className="about-story-content">
            <h2 id="about-story-title">I learn fastest when I’m building something real.</h2>
            <div className="about-story-copy">
              <p>
                My path so far has been shaped by a mix of university, internships, client
                collaborations and hackathons. Each one has given me a different view of what it
                takes to turn an idea into software people can rely on.
              </p>
              <p>
                I’ve worked across the stack—from shaping an interface and building APIs to
                thinking through data and deployment. The variety is what I enjoy: understanding
                the bigger picture, then getting into the details that make it work.
              </p>
              <p className="about-mantra">Good software should make a hard thing feel a little simpler.</p>
            </div>
          </div>
        </section>

        <section className="about-interests" aria-labelledby="about-interests-title">
          <div className="about-section-heading">
            <div className="about-section-label"><span>02</span><span>WHAT KEEPS ME CURIOUS</span></div>
            <h2 id="about-interests-title">The parts of building I keep coming back to.</h2>
          </div>
          <div className="about-interest-grid">
            {interests.map((interest, index) => (
              <article className="about-interest-card" key={interest.label}>
                <span className="about-card-index">0{index + 1}</span>
                <p>{interest.label}</p>
                <h3>{interest.title}</h3>
                <span className="about-interest-text">{interest.text}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="about-principles" aria-labelledby="about-principles-title">
          <div className="about-section-heading">
            <div className="about-section-label"><span>03</span><span>HOW I LIKE TO WORK</span></div>
            <h2 id="about-principles-title">A few principles I try to bring to every project.</h2>
          </div>
          <div className="about-principle-list">
            {principles.map((principle) => (
              <article className="about-principle" key={principle.number}>
                <span>{principle.number}</span>
                <h3>{principle.title}</h3>
                <p>{principle.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="about-toolkit" aria-labelledby="about-toolkit-title">
          <div className="about-section-heading">
            <div className="about-section-label"><span>04</span><span>TOOLS I REACH FOR</span></div>
            <h2 id="about-toolkit-title">A toolkit, not a checklist.</h2>
            <p>I choose tools to fit the product and the problem. These are some I’ve used to build and ship real projects.</p>
          </div>
          <div className="about-tool-grid">
            {toolGroups.map((group) => (
              <div className="about-tool-group" key={group.label}>
                <h3>{group.label}</h3>
                <ul>
                  {group.tools.map((tool) => <li key={tool}>{tool}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="about-outside" aria-labelledby="about-outside-title">
          <div className="about-section-label"><span>05</span><span>THE WIDER PICTURE</span></div>
          <div className="about-outside-grid">
            <div>
              <h2 id="about-outside-title">Learning is part of the work.</h2>
              <p className="about-outside-intro">
                I’m studying Software Engineering at Addis Ababa Science and Technology University,
                alongside learning through teams, community and hands-on projects.
              </p>
              <div className="about-education">
                <span>EDUCATION</span>
                <b>BSc Software Engineering</b>
                <p>Addis Ababa Science and Technology University · Expected May 2028</p>
              </div>
              <div className="about-learning">
                <span>LEARNING ALONG THE WAY</span>
                <ul>
                  <li><b>ALX Africa</b> · Professional Frontend Development &amp; Training</li>
                  <li><b>ALX</b> · Introduction to AI and Data Literacy</li>
                  <li><b>Coursera</b> · Machine Learning</li>
                </ul>
                <a className="about-text-link" href="/cert-blogs" onClick={follow("/cert-blogs")}>Explore credentials <span aria-hidden="true">↗</span></a>
              </div>
              <a className="about-text-link" href="/experience" onClick={follow("/experience")}>More about my experience <span aria-hidden="true">↗</span></a>
            </div>
            <div className="about-languages">
              <h3>At home in three languages.</h3>
              <p>Language is one more way to connect, learn and work together.</p>
              <ul>
                {languages.map((language) => (
                  <li key={language.name}><b>{language.name}</b><span>{language.level}</span></li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="about-contact" aria-labelledby="about-contact-title">
          <div>
            <span>HAVE SOMETHING GOOD TO BUILD?</span>
            <h2 id="about-contact-title">Let’s make it useful.</h2>
            <p>I’m always glad to meet thoughtful people and talk through interesting problems.</p>
          </div>
          <div className="about-actions">
            <a className="btn p" href="/#contact" onClick={follow("/#contact")}>Start a conversation <span className="ar" aria-hidden="true">→</span></a>
            <a className="about-text-link" href="/projects" onClick={follow("/projects")}>See what I’ve built <span aria-hidden="true">↗</span></a>
          </div>
        </section>
      </div>
    </main>
  );
}
