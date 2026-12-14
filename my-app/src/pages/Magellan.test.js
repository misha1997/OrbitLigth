import { screen } from "@testing-library/react";
import Magellan from "./Magellan";
import { renderMissionPage } from "./renderMissionPage";

test("restores the radar laboratory with a credited view of Sif Mons", () => {
  renderMissionPage(<Magellan />, "magellan");
  expect(screen.getByRole("img", { name: "Sif Mons · radar reconstruction" })).toBeVisible();
  expect(screen.getByRole("link", { name: /Sif Mons.*NASA/i })).toHaveAttribute("href", expect.stringContaining("/photojournal/venus-3-d-perspective-view-of-sif-mons/"));
});
