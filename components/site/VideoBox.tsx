import { YouTubeFacade } from "./YouTubeFacade";

/** A video slot: an embed when a URL is set in lib/site.ts, otherwise the placeholder. */
export function VideoBox({ id, className, url, placeholder, eager }: { id: string; className: string; url: string; placeholder: string; eager?: boolean }) {
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/);
  const vm = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);

  if (!url) {
    return (
      <div className={className} id={id}>
        <div className="play" aria-hidden="true">
          ▶
        </div>
        <small>{placeholder}</small>
      </div>
    );
  }

  if (yt) return <YouTubeFacade videoId={yt[1]} id={id} className={className} eager={eager} />;

  return (
    <div className={`${className} has-video`} id={id}>
      {vm ? (
        <iframe src={`https://player.vimeo.com/video/${vm[1]}`} title="GrowDesk video" allow="fullscreen; picture-in-picture" allowFullScreen loading="lazy" />
      ) : (
        <video controls playsInline preload="metadata" src={url} />
      )}
    </div>
  );
}
