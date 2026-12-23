"use client";

import { useEffect, useMemo, useState } from "react";
import { PHOTOS, type PhotoCategory } from "@/lib/photos";

const FILTERS: { id: "all" | PhotoCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "aerial", label: "Beachfront & Aerial" },
  { id: "outdoor", label: "Outdoor Living" },
  { id: "interiors", label: "Interiors & Suites" },
  { id: "lifestyle", label: "Lifestyle" },
];

export function PhotoGallery() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");
  const [active, setActive] = useState<number | null>(null);

  const visible = useMemo(
    () => (filter === "all" ? PHOTOS : PHOTOS.filter((photo) => photo.category === filter)),
    [filter],
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") setActive((index) => (index === null ? index : (index + 1) % visible.length));
      if (event.key === "ArrowLeft") {
        setActive((index) => (index === null ? index : (index - 1 + visible.length) % visible.length));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, visible.length]);

  const current = active === null ? null : visible[active];

  return (
    <div>
      <div className="gallery-toolbar" role="tablist" aria-label="Gallery filters">
        {FILTERS.map((item) => (
          <button
            key={item.id}
            className="tab"
            type="button"
            role="tab"
            aria-selected={filter === item.id}
            onClick={() => {
              setFilter(item.id);
              setActive(null);
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="gallery-grid">
        {visible.map((photo, index) => (
          <button
            key={photo.src}
            className={`gallery-item ${photo.span}`}
            type="button"
            onClick={() => setActive(index)}
          >
            <img src={photo.src} alt={photo.alt} />
            <span>{photo.caption}</span>
          </button>
        ))}
      </div>
      {current ? (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={current.caption} onClick={() => setActive(null)}>
          <div className="lightbox-bar">
            <button type="button" aria-label="Close gallery" onClick={() => setActive(null)}>
              ×
            </button>
          </div>
          <button
            className="lightbox-nav prev"
            type="button"
            aria-label="Previous photo"
            onClick={(event) => {
              event.stopPropagation();
              setActive((index) => (index === null ? index : (index - 1 + visible.length) % visible.length));
            }}
          >
            ‹
          </button>
          <img src={current.src} alt={current.alt} onClick={(event) => event.stopPropagation()} />
          <button
            className="lightbox-nav next"
            type="button"
            aria-label="Next photo"
            onClick={(event) => {
              event.stopPropagation();
              setActive((index) => (index === null ? index : (index + 1) % visible.length));
            }}
          >
            ›
          </button>
          <p className="lightbox-caption">{current.caption}</p>
        </div>
      ) : null}
    </div>
  );
}
