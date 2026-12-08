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
          <a className="back" href="/" onClick={follow("/")}>← Back home</a>
        </div>

        <header className="inner-page-head">
          <p className="pd-kicker">Evidence / 2024—2026</p>
          <h1>Proof of practice.</h1>
          <p className="lead">Credentials, events and technical work kept with their context.</p>
        </header>
        

        <div className="cb-flow">
          <CredentialGallery
            id="certificate-proofs"
            eyebrow="Certifications"
            title="Certificates"
            description=""
            items={CERTIFICATE_PROOFS}
            variant="certificates"
          />

          <section className="cb-panel" aria-labelledby="blog-list-title">
            <div className="cp-head">
              <div>
                <p className="pd-kicker">Writing</p>
                <h2 id="blog-list-title">Notes in progress</h2>
                <p className="cp-desc">
                  Engineering notes planned from the projects on this site. Nothing is published yet,
                  so these cards show the topic instead of a dead link.
                </p>
              </div>
              <span className="cp-count">{BLOG_POSTS.length} planned</span>
            </div>
            <div className="pd-features cb-posts">
              {BLOG_POSTS.map((post) => (
                <article className="pd-feature" key={post.title}>
                  <span className="pd-kicker">{post.topic} · {post.status}</span>
                  <b>{post.title}</b>
                  <p>{post.excerpt}</p>
                </article>
              ))}
            </div>
          </section>

          <CredentialGallery
            id="other-proofs"
            eyebrow="Gallery"
            title=""
            description="Events, scans and project presentations kept separate from the certificates."
            items={OTHER_PROOFS}
            variant="other"
          />
        </div>

        <section aria-label="Next steps" className="cb-next">
          <div className="cta">
            <a className="btn p" href="/projects/bikattech" onClick={follow("/projects/bikattech")}>
              See CV Studio <span className="ar" aria-hidden="true">→</span>
            </a>
            <a className="btn" href="/#contact" onClick={follow("/#contact")}>Get in touch</a>
          </div>
        </section>
      </div>
    </main>
  );
}
