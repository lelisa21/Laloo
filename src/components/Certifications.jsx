import { useId, useState } from "react";

export default function Certifications({ items, title = "Certifications", kicker = "Credentials" }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  if (!items?.length) return null;

  return (
    <section className="pd-certs" aria-labelledby={panelId + "-title"}>
      <div className="pd-certs-head">
        <div>
          <p className="pd-kicker">{kicker}</p>
          <h2 id={panelId + "-title"}>{title}</h2>
        </div>
        <span className="pd-certs-count">{items.length} items</span>
      </div>

      <button
        type="button"
        className="pd-certs-toggle"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        <span>{open ? `Hide ${title.toLowerCase()}` : `Show ${items.length} ${title.toLowerCase()}`}</span>
        <span className="pd-certs-chev" aria-hidden="true">
          {open ? "−" : "+"}
        </span>
      </button>

      <div id={panelId} className="pd-certs-panel" hidden={!open}>
        <ul className="pd-certs-grid">
          {items.map((cert) => (
            <li className="pd-cert" key={`${cert.issuer}-${cert.title}`}>
              <span className="pd-cert-issuer">{cert.issuer}</span>
              <b>{cert.title}</b>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
