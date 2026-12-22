/* eslint-disable testing-library/no-container, testing-library/no-node-access */
import { fireEvent, within } from "@testing-library/react";
import Voyager from "./Voyager";
import { renderMissionPage } from "./renderMissionPage";

jest.mock("../hooks/useApi", () => ({ useApi: () => ({ data: null, loading: false, error: null, refetch: jest.fn() }) }));

test.each(["uk", "en"])("Voyager renders hero trajectory map and interactive 8-subsystem anatomy in %s", (lang) => {
  const { container } = renderMissionPage(<Voyager />, "voyager", lang);

  // Hero shows the trajectory SVG map + legend instead of a static hero photo
  const hero = container.querySelector("#hero");
  expect(hero.querySelector(".voyager-orbit-wrap svg")).toBeInTheDocument();
  expect(hero.querySelectorAll(".v-node")).toHaveLength(11);
  expect(hero.querySelector("img")).not.toBeInTheDocument();
  expect(hero.querySelectorAll(".voyager-hero-legend .legend-row")).toHaveLength(3);

  // Clicking a trajectory node opens the milestone popup and Escape closes it
  const nodes = hero.querySelectorAll(".v-node");
  fireEvent.click(nodes[1]);
  expect(within(hero).getByRole("dialog")).toBeInTheDocument();
  fireEvent.keyDown(window, { key: "Escape" });
  expect(within(hero).queryByRole("dialog")).not.toBeInTheDocument();

  // Spacecraft anatomy renders voyager_probe.jpg with 8 interactive pins and tabs
  const anatomy = container.querySelector("#instruments");
  const img = anatomy.querySelector("img");
  expect(img).toHaveAttribute("src", "/voyager/images/voyager_probe.jpg");
  expect(anatomy.querySelectorAll(".voyager-pin")).toHaveLength(8);

  const tabs = within(anatomy.querySelector(".mission-anatomy-parts")).getAllByRole("button");
  expect(tabs).toHaveLength(8);
  expect(tabs[0]).toHaveAttribute("aria-pressed", "true");

  // Select Golden Record (index 4) via pin and verify dossier updates
  fireEvent.click(anatomy.querySelectorAll(".voyager-pin")[4]);
  expect(tabs[4]).toHaveAttribute("aria-pressed", "true");
  expect(within(anatomy).getByRole("heading", { level: 3 }).textContent).toMatch(/Golden Record|Золота платівка/);

  // English mode contains no stray Cyrillic characters in hero or anatomy
  if (lang === "en") {
    expect(/[А-Яа-яІіЇїЄєҐґ]/u.test(hero.textContent)).toBe(false);
    expect(/[А-Яа-яІіЇїЄєҐґ]/u.test(anatomy.textContent)).toBe(false);
  }
});
