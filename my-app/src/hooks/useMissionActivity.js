import { useEffect, useState } from "react";

export default function useMissionActivity(ref, enabled = true) {
  const [visible, setVisible] = useState(typeof IntersectionObserver === "undefined");
  const [documentVisible, setDocumentVisible] = useState(!document.hidden);
  const [reduced, setReduced] = useState(() => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches || false);
  useEffect(() => {
    const element = ref.current;
    const observer = typeof IntersectionObserver !== "undefined" && element
      ? new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: "100px" }) : null;
    observer?.observe(element);
    const media = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const motion = () => setReduced(media.matches);
    const visibility = () => setDocumentVisible(!document.hidden);
    media?.addEventListener("change", motion);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      observer?.disconnect();
      media?.removeEventListener("change", motion);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [ref]);
  return enabled && visible && documentVisible && !reduced;
}
