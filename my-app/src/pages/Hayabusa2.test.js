import { screen } from "@testing-library/react";
import Hayabusa2 from "./Hayabusa2";
import { renderMissionPage } from "./renderMissionPage";

test("restores the detailed sample science archive and Euclid/SOHO/SDO HUD sections", () => {
  const { container } = renderMissionPage(<Hayabusa2 />, "hayabusa2");
  expect(screen.getByRole("heading", { name: /Ryugu Sample Science.*Prebiotic Chemistry/i })).toBeVisible();
  for (const id of [
    "hero",
    "trajectory",
    "simulator",
    "rovers",
    "samples",
    "extended",
    "instruments",
    "gallery",
    "dsn",
    "news",
    "chronology",
    "questions",
    "sources"
  ]) {
    expect(container.querySelector(`#${id}`)).toBeInTheDocument();
  }
});
