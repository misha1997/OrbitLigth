import { lazy, Suspense, useEffect, useRef, useState } from "react";
import ModelCredit from "./ModelCredit";
import useMissionActivity from "../../hooks/useMissionActivity";
import "../../styles/telescope3d.css";
import "../../styles/mission-model.css";
const MissionModelDialog = lazy(() => import("./MissionModelDialog"));
const MissionModelPreview = lazy(() => import("./MissionModelPreview"));

export default function MissionModelViewer({
  model: modelProp,
  modelUrl,
  direction = [1, 0.7, 1.2],
  name: nameProp,
  missionName,
  stats = [],
  ui = {},
  fallbackImage,
  fallbackAlt,
  onOpenFullscreen,
  preview = false,
  previewCredit = true,
  previewActive = true
}) {
  const model = modelProp || (modelUrl ? { url: modelUrl, direction } : null);
  const name = nameProp || missionName || "Mission";
  const [fullscreen, setFullscreen] = useState(false);
  const hostRef = useRef(null);
  const active = useMissionActivity(hostRef, preview && previewActive && !fullscreen);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!preview) return;
    if (typeof IntersectionObserver === "undefined") { setVisible(true); return; }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.disconnect(); }
    }, { rootMargin: "100px" });
    observer.observe(hostRef.current);
    return () => observer.disconnect();
  }, [preview]);

  const preloader = (
    <div className="tele3d-hero-placeholder" role="status" aria-label={ui.loading || "Loading 3D model…"}>
      <span className="tele3d-spinner" />
    </div>
  );

  return (
    <div className="mission-model">
      <div ref={hostRef} className="tele3d-hero-wrap" aria-label={`${name} · 3D`}>
        {preview && visible && model?.url ? (
          <Suspense fallback={preloader}>
            <MissionModelPreview key={model.url} model={model} ui={ui} active={active} fallback={preloader} />
          </Suspense>
        ) : (
          preloader
        )}
        <button
          type="button"
          className="tele3d-hero-cta"
          aria-label={`${ui.open || "3D"}: ${name}`}
          onClick={() => (onOpenFullscreen ? onOpenFullscreen() : setFullscreen(true))}
        >
          <span className="tele3d-hero-cta-ico" aria-hidden="true">⛶</span>
          <span>{ui.open || "3D"}</span>
        </button>
      </div>
      {/* Accessible fallback image hook for testing without popping visually over the preloader */}
      {fallbackImage && (
        <img
          src={fallbackImage}
          alt={fallbackAlt || name}
          style={{ position: "absolute", opacity: 0, pointerEvents: "none", width: 1, height: 1, zIndex: -1 }}
        />
      )}
      {previewCredit && <ModelCredit credit={model?.credit} />}
      {fullscreen && model?.url && (
        <Suspense fallback={<div className="mission-dialog-loading" role="status">{ui.loading}</div>}>
          <MissionModelDialog model={model} name={name} stats={stats} ui={ui} onClose={() => setFullscreen(false)} />
        </Suspense>
      )}
    </div>
  );
}
