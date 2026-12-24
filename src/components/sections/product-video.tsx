export function ProductVideo({
  src,
  poster,
  captions,
  title,
}: {
  src: string;
  poster: string;
  captions: string;
  title: string;
}) {
  return (
    <figure className="overflow-hidden rounded-[1.5rem] border border-line bg-ink">
      <video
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
      <figcaption className="border-t border-white/10 px-4 py-3 text-sm text-fog">
        {title}. Sample records in the video are fictional.
      </figcaption>
    </figure>
  );
}
