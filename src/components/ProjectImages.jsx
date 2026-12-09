import { useRef, useState } from "react";

const MAX_IMAGES = 10;

export default function ProjectImages({ project }) {
  const images = (project.images || []).filter((image) => image?.src).slice(0, MAX_IMAGES);
  const dialogRef = useRef(null);
  const [active, setActive] = useState(0);
  const [broken, setBroken] = useState(() => new Set());
  const visibleImages = images.filter((_, index) => !broken.has(index));
  const current = images[active];
  const visibleIndex = visibleImages.indexOf(current);

  const open = (index) => {
    setActive(index);
    dialogRef.current?.showModal();
  };

  const close = () => dialogRef.current?.close();
  const step = (direction) => {
    if (images.length < 2) return;
    setActive((value) => (value + direction + images.length) % images.length);
  };

  return (
    <section className="pd-media" aria-labelledby={`media-title-${project.id}`}>
      <div className="pd-media-head">
        <div>
          <p className="pd-kicker">Visuals</p>
          <h2 id={`media-title-${project.id}`}>Project images</h2>
        </div>
        <span className="pd-media-count">
          {visibleImages.length} {visibleImages.length === 1 ? "image" : "images"}
        </span>
      </div>

      {images.length > 0 ? (
        <>
          <div className="pd-media-grid" data-count={images.length}>
            {images.map((image, index) => {
              if (broken.has(index)) return null;
              return (
                <figure className="pd-shot" data-fit={image.fit || "cover"} key={`${image.src}-${index}`}>
                  <button
                    type="button"
                    onClick={() => open(index)}
                    aria-label={`View ${image.alt || `${project.name} image ${index + 1}`} larger`}
                  >
                    <img
                      src={image.src}
                      alt={image.alt || `${project.name} project image ${index + 1}`}
                      loading="lazy"
                      decoding="async"
                      onError={() => setBroken((prev) => new Set(prev).add(index))}
                    />
                  </button>
                  {image.caption && (
                    <figcaption>
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      {image.caption}
                    </figcaption>
                  )}
                </figure>
              );
            })}
          </div>

          <dialog
            ref={dialogRef}
            className="pd-lightbox"
            aria-label={`${project.name} image viewer`}
            onClick={(event) => {
              if (event.target === dialogRef.current) close();
            }}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") step(1);
              if (event.key === "ArrowLeft") step(-1);
            }}
          >
            <button className="pd-lightbox-close" type="button" onClick={close} aria-label="Close image viewer">
              ×
            </button>
            {current && !broken.has(active) && (
              <img
                src={current.src}
                alt={current.alt || `${project.name} project image ${active + 1}`}
              />
            )}
            <div className="cp-lightbox-foot">
              <div>
                <span className="cp-issuer">{project.name}</span>
                <b>{current?.caption || `Image ${active + 1}`}</b>
              </div>
              {images.length > 1 && (
                <div className="cp-lightbox-nav">
                  <button type="button" onClick={() => step(-1)} aria-label="Previous image">←</button>
                  <span>{active + 1} / {images.length}</span>
                  <button type="button" onClick={() => step(1)} aria-label="Next image">→</button>
                </div>
              )}
            </div>
          </dialog>
        </>
      ) : (
        <div className="pd-media-empty">
          <div className="pd-media-empty-art" aria-hidden="true">
            <span>01</span>
            <span>02</span>
            <span>03</span>
          </div>
          <div className="pd-media-empty-copy">
            <b>Images coming soon</b>
            <p>
              Screenshots for this project will be added here. The gallery supports multiple images and adapts to the available set.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
