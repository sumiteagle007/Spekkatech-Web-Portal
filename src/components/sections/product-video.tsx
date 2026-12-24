"use client";

import { useEffect, useRef, useState } from "react";

export function ProductVideo({
  src,
  poster,
  captions,
  title,
  caption,
}: {
  src: string;
  poster: string;
  captions: string;
  title: string;
  caption: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [cue, setCue] = useState("");

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const syncCue = () => {
      const track = video.textTracks[0];
      if (!track) {
        setCue("");
        return;
      }
      // Keep the WebVTT track, but paint captions below the player so they
      // cannot cover the product UI on a narrow video frame.
      track.mode = "hidden";
      const active = track.activeCues?.[0] as VTTCue | undefined;
      setCue(active?.text ?? "");
    };

    video.addEventListener("loadedmetadata", syncCue);
    video.addEventListener("timeupdate", syncCue);
    video.addEventListener("seeked", syncCue);
    video.addEventListener("play", syncCue);
    video.textTracks.addEventListener("cuechange", syncCue);
    syncCue();

    return () => {
      video.removeEventListener("loadedmetadata", syncCue);
      video.removeEventListener("timeupdate", syncCue);
      video.removeEventListener("seeked", syncCue);
      video.removeEventListener("play", syncCue);
      video.textTracks.removeEventListener("cuechange", syncCue);
    };
  }, [captions]);

  return (
    <figure className="overflow-hidden rounded-[1.5rem] border border-line bg-ink">
      <video
        ref={videoRef}
        className="aspect-video h-auto w-full bg-ink"
        controls
        playsInline
        preload="none"
        poster={poster}
        width={1920}
        height={1080}
        aria-label={title}
      >
        <source src={src} type="video/mp4" />
        <track kind="captions" src={captions} srcLang="en" label="English" default />
        Your browser does not support embedded video. Download the overview from {src}.
      </video>
      <p
        className="min-h-10 border-t border-white/10 px-4 py-2 text-center text-sm leading-snug text-white"
        aria-live="polite"
      >
        {cue || "\u00a0"}
      </p>
      <figcaption className="border-t border-white/10 px-4 py-3 text-sm text-fog">{caption}</figcaption>
    </figure>
  );
}
