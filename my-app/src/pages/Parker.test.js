import { screen } from "@testing-library/react";
import Parker from "./Parker";
import { renderMissionPage } from "./renderMissionPage";

test("restores the heat shield laboratory and historical signal archive", () => {
  renderMissionPage(<Parker />, "parker");
  expect(screen.getByRole("heading", { name: /Thermal Gradient Map.*TPS Heat Shield/i })).toBeVisible();
  expect(screen.getByRole("heading", { name: "Parker signal archive" })).toBeVisible();
});
