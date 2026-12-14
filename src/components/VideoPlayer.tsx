import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";

type Props = { src: string; poster: string; title: string; duration?: string; w: number; h: number; className?: string; caption?: React.ReactNode };

/** A real field film. Nothing loads until play is pressed (preload="none"), then native controls take over. */
export function VideoPlayer({ src, poster, title, duration, w, h, className = "", caption }: Props) {
  const [playing, setPlaying] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (playing) ref.current?.play().catch(() => {});
  }, [playing]);
  const portrait = h > w;
  return (
    <figure className={`video ${portrait ? "video--portrait" : ""} ${className}`} data-reveal="clip">
      <div className="video__frame" style={{ aspectRatio: `${w}/${h}` }}>
        <video ref={ref} src={playing ? src : undefined} poster={poster} preload="none" controls={playing} playsInline title={title} />
        {!playing ? (
          <button type="button" className="video__play" onClick={() => setPlaying(true)} aria-label={`Play video: ${title}`}>
            <span className="video__play-disc">
              <Icon name="play" size={26} />
            </span>
            {duration ? <span className="video__dur tabular">{duration}</span> : null}
          </button>
        ) : null}
      </div>
      {caption ? <figcaption className="video__caption">{caption}</figcaption> : null}
    </figure>
  );
}
