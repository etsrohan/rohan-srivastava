"use client";

import Image from "next/image";
import { useState } from "react";
import { PlayGlyph, VideoPlayButton } from "./portfolio-motion";
import type { videos } from "./portfolio-content";
import { ExternalLink } from "./external-link";

export default function VideoCard({ video }: { video: (typeof videos)[number] }) {
  const [playing, setPlaying] = useState(false);
  return (
    <article className="video-card">
      <div className="video-frame">
        {playing ? (
          <iframe
            ref={(frame) => { frame?.focus(); }}
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1`}
            title={video.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <VideoPlayButton className="video-play" aria-label={`Play: ${video.title}`} onClick={() => setPlaying(true)}>
            <Image src={`/images/talks/${video.id}.webp`} alt="" fill sizes="(max-width: 700px) calc(100vw - 40px), (max-width: 950px) 45vw, 30vw" />
            <PlayGlyph />
          </VideoPlayButton>
        )}
      </div>
      <div className="video-copy">
        <p className="eyebrow">{video.series} <span>{video.duration}</span></p>
        <h3>{video.title}</h3>
        <ExternalLink className="text-link" href={`https://www.youtube.com/watch?v=${video.id}`} aria-label={`Watch on YouTube: ${video.title}`}>
          Watch on YouTube <span aria-hidden="true">↗</span>
        </ExternalLink>
      </div>
    </article>
  );
}
