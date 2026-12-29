import { cn } from "@/lib/utils";

/**
 * A YouTube video as wide as its column, at 16:9 so the player adds no bars.
 *
 * `id` is the 11-character video ID, not the share link. The `si=` on a share
 * link is a tracking token, and a player given one fails to load.
 */
export function YouTubeEmbed({
  id,
  title,
  className,
}: {
  id: string;
  /** What a screen reader calls the player. */
  title: string;
  className?: string;
}) {
  return (
    <div
      className={cn("overflow-hidden rounded-sm border border-ruling", className)}
    >
      <iframe
        className="aspect-video w-full"
        src={`https://www.youtube-nocookie.com/embed/${id}`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        loading="lazy"
      />
    </div>
  );
}
