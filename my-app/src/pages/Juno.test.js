import { screen } from "@testing-library/react";
import Juno from "./Juno";
import { renderMissionPage } from "./renderMissionPage";

test("keeps the polar orbit and radiation science accessible separately", () => {
  renderMissionPage(<Juno />, "juno");
  expect(screen.getByRole("heading", { name: "Flight trajectory" })).toBeVisible();
  expect(screen.getByRole("link", { name: /Explore Polar Orbit/i })).toHaveAttribute("href", "#trajectory");
  expect(screen.getByRole("heading", { name: /Titanium Radiation Vault/i })).toBeVisible();
});
