import { screen } from "@testing-library/react";
import Euclid from "./Euclid";
import { renderMissionPage } from "./renderMissionPage";

test("restores the lensing simulator controls", () => {
  renderMissionPage(<Euclid />, "euclid");
  expect(screen.getByRole("heading", { name: /Cosmic Shear Simulator/i })).toBeVisible();
  expect(screen.getByRole("slider", { name: "Dark matter halo mass" })).toBeVisible();
  expect(screen.getByRole("slider", { name: "Redshift" })).toBeVisible();
});
