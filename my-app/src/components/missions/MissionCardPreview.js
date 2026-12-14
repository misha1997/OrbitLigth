import { useState } from "react";

export default function MissionCardPreview({ src, alt, icon, accent }) {
  const [failedSrc, setFailedSrc] = useState(null);
  const hasImage = typeof src === "string" && src.trim() && src !== failedSrc;

  return <div className="mission-visual-wrap">
    {hasImage ? (
      <img className="mission-photo" src={src} alt={alt} loading="lazy" decoding="async"
        onError={() => setFailedSrc(src)} />
    ) : (
      <span className="mission-icon" style={{ color: accent }} aria-hidden="true">{icon || "🛰️"}</span>
    )}
  </div>;
}
