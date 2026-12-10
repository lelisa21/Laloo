import { useRef, useState } from "react";

function ProofCard({ item, index, onOpen, onFail }) {
  const [failed, setFailed] = useState(false);
  const label = `${item.issuer} — ${item.title}`;

  const meta = (
    <div className="cp-meta">
      <span className="cp-issuer">{item.issuer}</span>
      <b>{item.title}</b>
      {item.caption && <span className="cp-caption">{item.caption}</span>}
    </div>
  );

  if (!item.src || failed) {
    return (
      <div className="cp-card" data-state="pending">
        <div className="cp-pending" aria-hidden="true">
          <span className="cp-pending-mark">✦</span>
          <span className="cp-pending-label">Proof unavailable</span>
        </div>
        {meta}
      </div>
    );
  }

  return (
    <div className="cp-card" data-state="ready">
      <button
        type="button"
        onClick={() => onOpen(index)}
        aria-label={`View ${label} larger`}
      >
        <img
          src={item.src}
          alt={item.alt || label}
          loading="lazy"
          decoding="async"
          onError={() => {
            setFailed(true);
            onFail(index);
          }}
        />
        <span className="cp-zoom" aria-hidden="true">
          ↗
        </span>
      </button>
      {meta}
    </div>
  );
}

export default function CredentialGallery({
  items = [],
  id = "credentials",
  eyebrow = "Evidence",
  title = "Credential gallery",
  description = "",
  variant = "gallery",
}) {
  const dialogRef = useRef(null);
  const [failed, setFailed] = useState(() => new Set());
  const [active, setActive] = useState(0);

  const available = items
    .map((item, index) => ({ item, index }))
    .filter(({ item, index }) => item.src && !failed.has(index));

  const open = (index) => {
    const position = available.findIndex((entry) => entry.index === index);
    setActive(position >= 0 ? position : 0);
    dialogRef.current?.showModal();
  };

  const close = () => dialogRef.current?.close();

  const step = (direction) => {
    if (available.length < 2) return;
    setActive(
      (value) => (value + direction + available.length) % available.length,
    );
  };

  const markFailed = (index) =>
    setFailed((previous) => new Set(previous).add(index));
  const current = available[active]?.item;

  return (
    <section
      className={`cp-gallery  cp-gallery-${variant}`}
      aria-labelledby={`${id}-title`}
    >
      <div className="cp-head">
        <div>
          <p className="pd-kicker">{eyebrow}</p>
          <h2 id={`${id}-title`}>{title}</h2>
          {description && <p className="cp-desc">{description}</p>}
        </div>
      </div>

      <div className="cp-grid">
        {items.map((item, index) => (
          <ProofCard
            key={`${item.title}-${item.src}`}
            item={item}
            index={index}
            onOpen={open}
            onFail={markFailed}
          />
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="pd-lightbox cp-lightbox"
        aria-label={`${title} viewer`}
        onClick={(event) => {
          if (event.target === dialogRef.current) close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}
      >
        <button
          className="pd-lightbox-close"
          type="button"
          onClick={close}
          aria-label="Close viewer"
        >
          ×
        </button>
        {current && (
          <>
            <img
              src={current.src}
              alt={current.alt || `${current.issuer} — ${current.title}`}
            />
            <div className="cp-lightbox-foot">
              <div>
                <span className="cp-issuer">{current.issuer}</span>
                <b>{current.title}</b>
                {current.caption && (
                  <span className="cp-caption">{current.caption}</span>
                )}
              </div>
              {available.length > 1 && (
                <div className="cp-lightbox-nav">
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label="Previous proof"
                  >
                    ←
                  </button>
                  <span>
                    {active + 1} / {available.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="Next proof"
                  >
                    →
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
