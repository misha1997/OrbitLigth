import { fireEvent, screen } from "@testing-library/react";
import BepiColombo from "./BepiColombo";
import { renderMissionPage } from "./renderMissionPage";

test("restores the composite spacecraft lab and both science orbiters", () => {
  renderMissionPage(<BepiColombo />, "bepicolombo");
  expect(screen.getByRole("heading", { name: "Anatomy of the BepiColombo Composite" })).toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: "Mio (MIO)" }));
  expect(screen.getByRole("heading", { name: /Mercury Magnetospheric Orbiter/i })).toBeVisible();
});
