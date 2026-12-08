import CredentialGallery from "../components/CredentialGallery";
import { CERTIFICATE_PROOFS, OTHER_PROOFS } from "../data/content";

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
          <span className="pg-count">{CERTIFICATE_PROOFS.length} certificates</span>
        </div>

        <header className="inner-page-head cert-head">
          <p className="pd-kicker">Credentials / 2024—2026</p>
          <h1>Certificates & proof</h1>
          <p className="lead">Programs, internships and technical events.</p>
        </header>

        <div className="cb-flow">
          <CredentialGallery
            id="certificate-proofs"
            eyebrow="Credentials"
            title="Certificates"
            items={CERTIFICATE_PROOFS}
            variant="certificates"
          />
          <CredentialGallery
            id="other-proofs"
            eyebrow="Events"
            title="Programme gallery"
            description=""
            items={OTHER_PROOFS}
            variant="other"
          />
        </div>
      </div>
    </main>
  );
}
