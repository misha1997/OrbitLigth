import { useRef } from "react";
import { act, render, screen } from "@testing-library/react";
import useMissionActivity from "./useMissionActivity";

function ActivityProbe() {
  const ref = useRef(null);
  const active = useMissionActivity(ref);
  return <div ref={ref} role="status">{active ? "animating" : "paused"}</div>;
}

test("animation pauses outside the viewport, in hidden documents, and for reduced motion", () => {
  let intersect;
  let changeMotion;
  let hidden = false;
  const disconnect = jest.fn();
  const originalObserver = global.IntersectionObserver;
  global.IntersectionObserver = class {
    constructor(callback) { intersect = callback; }
    observe() {}
    disconnect() { disconnect(); }
  };
  const media = { matches: false, addEventListener: (_, fn) => { changeMotion = fn; }, removeEventListener: jest.fn() };
  const originalMatchMedia = window.matchMedia;
  window.matchMedia = jest.fn(() => media);
  const visibility = jest.spyOn(document, "hidden", "get").mockImplementation(() => hidden);
  try {
    const view = render(<ActivityProbe />);
    expect(screen.getByRole("status")).toHaveTextContent("paused");
    act(() => intersect([{ isIntersecting: true }]));
    expect(screen.getByRole("status")).toHaveTextContent("animating");
    act(() => { hidden = true; document.dispatchEvent(new Event("visibilitychange")); });
    expect(screen.getByRole("status")).toHaveTextContent("paused");
    act(() => { hidden = false; document.dispatchEvent(new Event("visibilitychange")); });
    act(() => { media.matches = true; changeMotion(); });
    expect(screen.getByRole("status")).toHaveTextContent("paused");
    view.unmount();
    expect(disconnect).toHaveBeenCalled();
    expect(media.removeEventListener).toHaveBeenCalled();
  } finally {
    window.matchMedia = originalMatchMedia; visibility.mockRestore(); global.IntersectionObserver = originalObserver;
  }
});
