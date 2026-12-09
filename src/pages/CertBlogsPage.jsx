import CredentialGallery from "../components/CredentialGallery";
import { BLOG_POSTS, CERTIFICATE_PROOFS, OTHER_PROOFS } from "../data/content";

export default function CertBlogsPage({ navigate }) {
  const follow = (to) => (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    navigate(to);
  };

  return (
    <main className="projects-page cert-page">
      <div className="wrap">
        <div className="pg-top">
          <a className="back" href="/" onClick={follow("/")}>← Home</a>
          <span className="pg-count">{CERTIFICATE_PROOFS.length} certificates · {BLOG_POSTS.length} writing notes</span>
        </div>

        <header className="inner-page-head cert-head">
          <p className="pd-kicker">Credentials & writing</p>
          <h1>Proof of learning, and notes from building.</h1>
          <p className="lead">Certificates, programme records, and short engineering notes — the evidence behind the work and the lessons learned along the way.</p>
        </header>

        <div className="cb-flow">
          <CredentialGallery
            id="certificate-proofs"
            eyebrow="Credentials"
            title="Certificates"
            description="Formal certificates from programmes, internships, and technical tracks."
            items={CERTIFICATE_PROOFS}
            variant="certificates"
          />
          <CredentialGallery
            id="other-proofs"
            eyebrow="Events & activities"
            title="Programme gallery"
            description="Hackathons, presentations, and community activities that shaped how I build and work with others."
            items={OTHER_PROOFS}
            variant="other"
          />

          <section className="cb-panel blog-panel" aria-labelledby="writing-title">
            <div className="cp-head">
              <div>
                <p className="pd-kicker">Writing</p>
                <h2 id="writing-title">Notes & case studies</h2>
                <p className="cp-desc">Practical notes I’m writing about product decisions, engineering trade-offs, and lessons from real projects.</p>
              </div>
              <span className="cp-count">{BLOG_POSTS.length} planned</span>
            </div>
            <div className="blog-grid">
              {BLOG_POSTS.map((post) => (
                <article className="blog-card" key={post.title}>
                  <div className="blog-card-top">
                    <span className="blog-topic">{post.topic}</span>
                    <span className="blog-status">{post.status}</span>
                  </div>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
