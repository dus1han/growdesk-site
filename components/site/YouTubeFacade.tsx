"use client";

import { useState } from "react";

/**
 * Shows the video's thumbnail and a play button; YouTube's player (~1.2 MB of
 * scripts, plus its ad and tracking requests) only loads when someone clicks.
 */
export function YouTubeFacade({ videoId, id, className, eager = false }: { videoId: string; id: string; className: string; eager?: boolean }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className={`${className} has-video`} id={id}>
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0&autoplay=1&playsinline=1`}
          title="GrowDesk CRM explainer video"
          allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button type="button" className="yt-btn" onClick={() => setPlaying(true)} aria-label="Play video: GrowDesk CRM explainer">
          {/* eslint-disable-next-line @next/next/no-img-element -- remote thumbnail, already sized by YouTube */}
          <img
            src={`https://i.ytimg.com/vi/${videoId}/sddefault.jpg`}
            alt=""
            width={640}
            height={480}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            fetchPriority={eager ? "high" : "auto"}
          />
          <span className="play" aria-hidden="true">
            ▶
          </span>
        </button>
      )}
    </div>
  );
}
