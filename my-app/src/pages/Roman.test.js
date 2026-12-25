/* eslint-disable testing-library/no-container, testing-library/no-node-access */
import { fireEvent, screen, within } from "@testing-library/react";
import Roman from "./Roman";
import { renderMissionPage } from "./renderMissionPage";

jest.mock("../hooks/useApi", () => ({ useApi: () => ({ data: null, loading: false, error: null, refetch: jest.fn() }) }));
jest.mock("./RomanHeroPreview", () => ({ onOpenFullscreen }) => (
  <button type="button" onClick={onOpenFullscreen}>Roman preview</button>
));
jest.mock("./RomanFullscreen", () => () => <div role="dialog">Roman fullscreen</div>);

test.each(["uk", "en"])("Roman renders OrbitLight hero, Dec 2026 milestones, 7-subsystem anatomy and first images in %s", async (lang) => {
  const { container } = renderMissionPage(<Roman />, "roman", lang);
  await screen.findByText("Roman preview");

  // Original OrbitLight hero layout (eyebrow + gold hero-title + primary button, no hero-facts box)
  const hero = container.querySelector("#hero");
  expect(hero.querySelector(".eyebrow")).toBeInTheDocument();
  expect(hero.querySelector("h1.hero-title")).toBeInTheDocument();
  expect(hero.querySelector(".btn.primary")).toBeInTheDocument();
  expect(hero.querySelector(".mission-hero-facts")).not.toBeInTheDocument();

  // Separate 4-card facts section
  expect(container.querySelectorAll("#facts .grid.cols-4 .card")).toHaveLength(4);

  // Actualized Dec 2026 status milestones
  expect(container.querySelector('#status time[datetime="2026-12-22"]')).toBeInTheDocument();
  expect(container.querySelector('#status time[datetime="2026-12-08"]')).toBeInTheDocument();
  expect(container.querySelector('#status time[datetime="2026-12-07"]')).toBeInTheDocument();

  // 7-subsystem observatory anatomy
  const anatomy = container.querySelector("#instruments");
  expect(anatomy.querySelector("img")).toHaveAttribute("src", "/roman/images/roman_observatory.jpg");
  expect(anatomy.querySelectorAll(".roman-pin")).toHaveLength(7);

  const tabs = within(anatomy.querySelector(".mission-anatomy-parts")).getAllByRole("button");
  expect(tabs).toHaveLength(7);
  expect(tabs[0]).toHaveAttribute("aria-pressed", "true");

  // Select Coronagraph (index 1) via pin and check dossier
  fireEvent.click(anatomy.querySelectorAll(".roman-pin")[1]);
  expect(tabs[1]).toHaveAttribute("aria-pressed", "true");
  expect(within(anatomy).getByRole("heading", { level: 3 }).textContent).toMatch(/Coronagraph|Коронограф/);

  // Gallery includes December 2026 first images + build photos
  const gallery = container.querySelector("#gallery");
  expect(gallery.querySelectorAll(".mission-gallery-card")).toHaveLength(8);

  if (lang === "en") {
    expect(/[А-Яа-яІіЇїЄєҐґ]/u.test(hero.textContent)).toBe(false);
    expect(/[А-Яа-яІіЇїЄєҐґ]/u.test(anatomy.textContent)).toBe(false);
  }
});
