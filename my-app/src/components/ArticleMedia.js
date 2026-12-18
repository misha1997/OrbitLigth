import { isVideoFile } from "../lib/articleBody";

function canEmbed(src) {
  try {
    const url = new URL(src);
    if (url.protocol !== "https:" && url.protocol !== "http:") return false;
    if (["youtube.com", "www.youtube.com", "m.youtube.com", "youtube-nocookie.com", "www.youtube-nocookie.com"].includes(url.hostname)) {
      return url.pathname.startsWith("/embed/");
    }
    return url.hostname === "player.vimeo.com" && url.pathname.startsWith("/video/");
  } catch {
    return false;
  }
}

export default function ArticleMedia({ type, src, caption, videoTitle = "video" }) {
  if (!src) return null;
  const direct = type === "video" && isVideoFile(src);
  if (type === "video" && !direct && !canEmbed(src)) return null;

  return (
    <figure className="article-media">
      {type === "img" ? (
        <img className="article-inline-img" src={src} alt="" loading="lazy" referrerPolicy="no-referrer" />
      ) : (
        <div className="article-inline-video">
          {direct ? (
            <video src={src} controls preload="metadata" playsInline />
          ) : (
            <iframe
              src={src}
              title={videoTitle}
              loading="lazy"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          )}
        </div>
      )}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
