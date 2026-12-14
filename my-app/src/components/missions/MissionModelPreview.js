import { useCallback, useState } from "react";
import { ModelBoundary, ModelCanvas } from "./MissionModelDialog";

export default function MissionModelPreview({ model, ui, active, fallback }) {
  const [loaded, setLoaded] = useState(false);
  const onLoaded = useCallback(() => setLoaded(true), []);
  return <ModelBoundary fallback={fallback}>
    <ModelCanvas model={model} ui={ui} active={active} onLoaded={onLoaded} fallback={fallback} />
    {!loaded && <div className="tele3d-hero-loading" role="status" aria-label={ui.loading}>
      <span className="tele3d-spinner" aria-hidden="true" />
    </div>}
  </ModelBoundary>;
}
