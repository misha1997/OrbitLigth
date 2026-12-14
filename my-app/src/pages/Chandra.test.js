import { screen } from "@testing-library/react";
import Chandra from "./Chandra";
import { renderMissionPage } from "./renderMissionPage";

test("restores the Wolter optics section", () => {
  renderMissionPage(<Chandra />, "chandra");
  expect(screen.getByRole("heading", { name: /HRMA Optics.*Grazing Reflection/i })).toBeVisible();
});
