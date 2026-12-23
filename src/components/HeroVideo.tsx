"use client";

import { useRef, useState } from "react";

export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [soundOn, setSoundOn] = useState(false);

  async function toggleSound() {
    const video = videoRef.current;
    if (!video) return;

    if (soundOn) {
      video.muted = true;
      setSoundOn(false);
      return;
    }

    const currentTime = video.currentTime;
    video.src = "/videos/ocean-view-scored.mp4";
    video.muted = false;
    video.currentTime = currentTime;
    try {
      await video.play();
      setSoundOn(true);
    } catch {
      video.muted = true;
      setSoundOn(false);
    }
  }

  return (
    <>
      <img
        className="hero-poster"
        src="/videos/ocean-view-poster.jpg"
        alt="Ocean view from the Casa Mareas upper deck over Playa Encanto"
      />
      <video
        ref={videoRef}
        className="hero-video"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/videos/ocean-view-poster.jpg"
      >
        <source src="/videos/ocean-view.mp4" type="video/mp4" />
      </video>
      <button className="hero-sound" type="button" onClick={toggleSound}>
        {soundOn ? "Mute coastal soundtrack" : "Hear the coastal soundtrack"}
      </button>
    </>
  );
}
