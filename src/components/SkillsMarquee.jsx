import { SKILL_ROWS } from "../data/skills";

function SkillItem({ skill }) {
  return (
    <span className="skill">
      <span className="skill-logo" aria-hidden="true">
        <svg viewBox="0 0 24 24" focusable="false">
          <path d={skill.icon.path} />
        </svg>
      </span>
      <span className="skill-name">{skill.name}</span>
    </span>
  );
}

export default function SkillsMarquee() {
  const total = SKILL_ROWS.reduce((count, row) => count + row.items.length, 0);

  return (
    <section id="skills" className="skills-section" aria-labelledby="skills-title">
      <div className="wrap">
        <div className="skills-head">
          <div>
            <p className="pd-kicker">Technical skills</p>
            <h2 id="skills-title">Two tracks, one stack.</h2>
          </div>
          <p className="skills-note">
            {total} tools in daily use. Hover a row to pause it.
          </p>
        </div>
        <p className="sr-only">
          Frontend and backend: React, Next.js, TypeScript, JavaScript, Node.js, Express.js and Go.
          Databases and technology: MongoDB, PostgreSQL, MySQL, Supabase and Prisma. Tools and
          design: Git, GitHub, Docker, Postman and Figma.
        </p>
      </div>

      <div className="skills-marquee" aria-hidden="true">
        {SKILL_ROWS.map((row, index) => (
          <div
            className="skills-row"
            key={row.id}
            data-dir={index === 0 ? "right" : "left"}
            style={{ "--skill-speed": `${row.speed}s` }}
          >
            <div className="skills-track">
              {[0, 1, 2, 3].map((copy) => (
                <div className="skills-set" key={copy}>
                  {row.items.map((item) => (
                    <SkillItem key={`${copy}-${item.name}`} skill={item} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
