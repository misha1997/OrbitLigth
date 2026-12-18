// Shared parser for the plain-text article body format used by both
// news_articles.body/body_uk and (without placeholders) apod_entries's
// explanation: paragraphs separated by a blank line, with ## headings and [IMG:n]/[VIDEO:n]
// placeholder lines standing in for inline media (news only). Pulled out of
// pages/NewsArticle.js so the admin editor's live preview renders exactly
// what the public page will — the two must never drift apart.
export function parseArticleBody(body) {
  return (body || "")
    .replace(/\r\n/g, "\n")
    .split("\n\n")
    .map((para) => para.trim())
    .filter(Boolean)
    .map((trimmed) => {
      const media = trimmed.match(/^\[(IMG|VIDEO):(\d+)\](?:\n([^\n]+))?$/);
      if (media) return { type: media[1] === "IMG" ? "img" : "video", position: media[2], caption: media[3] || "" };
      const heading = trimmed.match(/^## (.+)$/);
      if (heading) return { type: "heading", text: heading[1].trim() };
      return { type: "p", text: trimmed };
    });
}

// Self-hosted NASA clips are direct .mp4/.webm files, not a YouTube/Vimeo
// embed page — a real <video> element, not an <iframe>, is what plays them.
export function isVideoFile(src) {
  return /\.(mp4|webm|ogv|ogg)(?:[?#]|$)/i.test(src || "");
}
