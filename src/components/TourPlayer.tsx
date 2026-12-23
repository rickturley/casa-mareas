"use client";

import { useRef, useState } from "react";

export function TourPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  async function playTour() {
    const video = videoRef.current;
    if (!video) return;
    video.muted = false;
    try {
      await video.play();
      setStarted(true);
    } catch {
      setStarted(true);
    }
  }

  return (
    <div className="tour-player">
      <video
        ref={videoRef}
        controls
        playsInline
        preload="metadata"
        poster="/videos/patio-tour-poster.jpg"
        aria-label="Vertical walkthrough of the Casa Mareas beachfront patio with coastal soundtrack"
        onPlay={() => setStarted(true)}
      >
        <source src="/videos/patio-tour.mp4" type="video/mp4" />
      </video>
      {started ? null : (
        <button className="tour-play" type="button" onClick={playTour}>
          <span aria-hidden="true">▶</span>
          Play the patio tour with soundtrack
        </button>
      )}
    </div>
  );
}
