import { fireEvent, screen } from "@testing-library/react";
import Tess from "./Tess";
import { renderMissionPage } from "./renderMissionPage";

test("changing the modelled planet radius changes the transit depth", () => {
  renderMissionPage(<Tess />, "tess");
  const radius = screen.getByRole("slider", { name: "Planet radius" });
  const depth = screen.getByText(/Transit Depth ΔF = /);
  const before = depth.textContent;
  fireEvent.change(radius, { target: { value: "3" } });
  expect(depth.textContent).not.toBe(before);
});
