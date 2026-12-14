import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import "../../styles/mission-shared.css";

// Native modal dialogs keep keyboard focus inside the overlay and make the
// background inert, including when a gallery is opened from another dialog.
export default function MissionDialog({ children, onClose, onClick, className = "", style, ...props }) {
  const ref = useRef(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    const dialog = ref.current;
    const previousFocus = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (dialog.showModal) dialog.showModal();
    else { dialog.setAttribute("open", ""); dialog.querySelector("button, [tabindex]")?.focus(); }
    return () => {
      if (dialog.open && dialog.close) dialog.close();
      document.body.style.overflow = overflow;
      if (previousFocus?.isConnected) previousFocus.focus();
    };
  }, []);
  return createPortal(
    <dialog {...props} ref={ref} className={`mission-dialog ${className}`} style={style}
      onCancel={event => { event.preventDefault(); closeRef.current?.(); }}
      onClick={event => { if (event.target === event.currentTarget) { if (onClick) onClick(event); else closeRef.current?.(); } }}>
      {children}
    </dialog>, document.body
  );
}
