/* eslint-disable testing-library/no-container, testing-library/no-node-access */
import { fireEvent, render, screen, within } from "@testing-library/react";
import i18next from "../i18n";
import Parker from "./Parker";
import Juno from "./Juno";
import Chandra from "./Chandra";
import Tess from "./Tess";
import Messenger from "./Messenger";
import Magellan from "./Magellan";
import BepiColombo from "./BepiColombo";
import Hayabusa2 from "./Hayabusa2";
import Swift from "./Swift";
import Euclid from "./Euclid";
import TessOrbitSimulator from "./tess/TessOrbitSimulator";
import MissionGallery from "../components/missions/MissionGallery";
import { MISSIONS } from "../lib/missions";
import { renderMissionPage } from "./renderMissionPage";
import { pathFor } from "../lib/seo";

jest.mock("../components/missions/MissionModelViewer", () => ({ model, preview, fallbackImage }) =>
  <div data-testid="mission-model-viewer" data-model={model?.url} data-preview={Boolean(preview)} data-poster={fallbackImage} />);

const ellipse = jest.fn();
beforeEach(() => {
  i18next.changeLanguage("en");
  const gradient = { addColorStop: jest.fn() };
  const ctx = new Proxy({ ellipse }, {
    get: (object, key) => object[key] || (String(key).startsWith("create") ? () => gradient : jest.fn()),
    set: (object, key, value) => { object[key] = value; return true; },
  });
  jest.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(ctx);
  jest.spyOn(window, "requestAnimationFrame").mockReturnValue(1);
  jest.spyOn(window, "cancelAnimationFrame").mockImplementation(() => {});
  HTMLDialogElement.prototype.showModal = jest.fn(function () { this.setAttribute("open", ""); this.querySelector("button")?.focus(); });
  HTMLDialogElement.prototype.close = jest.fn(function () { this.removeAttribute("open"); });
  ellipse.mockClear();
});
afterEach(() => jest.restoreAllMocks());

const pages = { parker: Parker, juno: Juno, chandra: Chandra, tess: Tess, messenger: Messenger, magellan: Magellan, bepicolombo: BepiColombo, hayabusa2: Hayabusa2, swift: Swift, euclid: Euclid };
const noHeroPreviewPages = new Set(["bepicolombo", "magellan", "messenger"]);
const sohoStylePages = new Set(["swift", "hayabusa2", "bepicolombo", "magellan", "messenger"]);
const scienceSections = {
  parker: ["flight-path", "timeline", "science", "cooling-loop", "tps-thermal", "signals"],
  juno: ["flight-path", "radiation-vault", "atmosphere"],
  chandra: ["flight-path", "optics"],
  tess: ["lightcurve", "archive", "flight-path", "cameras"],
  messenger: ["trajectory", "thermal-shield", "polar-ice"],
  magellan: ["radar-vault", "aerobraking", "trajectory"],
  bepicolombo: ["flight-path", "modules", "thermal"],
  hayabusa2: ["flight-path", "simulator", "rovers", "samples", "extended"],
  swift: ["simulator", "coded-mask", "discoveries"],
  euclid: ["flight-path", "simulator", "focal-plane", "ero", "survey"],
};
test.each(Object.entries(pages).flatMap(([key, Page]) => ["en", "uk"].map(lang => [key, lang, Page])))(
  "%s in %s has its science sections and a 3D entry point in the hero", (key, lang, Page) => {
    const { container } = renderMissionPage(<Page />, key, lang);
    const model = within(container.querySelector(".mission-hero-model")).getByTestId("mission-model-viewer");
    expect(model).toHaveAttribute("data-model", `/${key}/models/${key}.glb`);
    expect(model).toHaveAttribute("data-preview", String(!noHeroPreviewPages.has(key)));
    expect(model.getAttribute("data-poster")).toEqual(noHeroPreviewPages.has(key) ? null : expect.stringMatching(/\.jpg$/));
    expect(container.querySelector("#hero .mission-reference-note, #hero .mission-hero-badge")).not.toBeInTheDocument();
    for (const id of [...scienceSections[key], "gallery", "dsn", "news", "sources"]) {
      expect(container.querySelector(`section#${id}`)).toBeInTheDocument();
    }
    if (scienceSections[key].includes("flight-path")) {
      expect(container.querySelectorAll(".mission-orbit-workbench")).toHaveLength(1);
      expect(container.querySelector("#flight-path .mission-anchor-alias")).toBeInTheDocument();
    }
    expect(container.querySelectorAll("#questions details, #faq details").length).toBeGreaterThanOrEqual(3);
    expect(container.querySelector("#audio-synth, #sonification, audio")).not.toBeInTheDocument();
    expect(container.textContent).not.toMatch(/LIVE .*TELEMETRY STREAM|HORIZONS SYNCED/);
    expect(/[А-Яа-яІіЇїЄєҐґ]/u.test(container.textContent)).toBe(lang === "uk");
    expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute("href", `https://orbitlight.space${pathFor(key, lang)}`);
  });

test.each([...sohoStylePages])("%s shares the SOHO FAQ and citation cards", (key) => {
  const Page = pages[key];
  const { container } = renderMissionPage(<Page />, key);
  expect(container.querySelectorAll("#questions .psp-faq-card summary .psp-faq-toggle").length).toBeGreaterThanOrEqual(3);
  expect(container.querySelector("#questions .mission-faq-source a")).toHaveAttribute("href", expect.stringMatching(/^https:\/\//));
  expect(container.querySelectorAll("#sources .psp-source-card").length).toBeGreaterThanOrEqual(3);
  expect(container.querySelector("#sources .psp-source-card .psp-source-doi")).toHaveAttribute("href", expect.stringMatching(/^https:\/\/doi\.org\//));
});

test("Swift is listed as a completed mission", () => {
  expect(MISSIONS.find(mission => mission.key === "swift")).toMatchObject({ status: "ended", year: "2004–2026" });
});

test("TESS orbit fits the canvas and phase selection reaches physical endpoints", () => {
  const { container } = render(<TessOrbitSimulator />);
  const canvas = container.querySelector("canvas");
  expect(ellipse).toHaveBeenCalled();
  ellipse.mock.calls.forEach(([x, y, a, b]) => {
    expect(x - a).toBeGreaterThanOrEqual(0);
    expect(x + a).toBeLessThanOrEqual(canvas.width);
    expect(y - b).toBeGreaterThanOrEqual(0);
    expect(y + b).toBeLessThanOrEqual(canvas.height);
  });
  expect(container).toHaveTextContent("373,000");
  fireEvent.click(screen.getByRole("button", { name: /Perigee/i }));
  expect(container).toHaveTextContent("108,000");
});

test("gallery opens with a button, supports Escape, and restores focus", () => {
  render(<MissionGallery title="Test gallery" items={[{ id: "test", src: "/euclid/images/perseus.jpg", titleEn: "Perseus", descEn: "Cluster" }]} />);
  const trigger = screen.getByRole("button", { name: "Open image: Perseus" });
  trigger.focus();
  fireEvent.click(trigger);
  const dialog = screen.getByRole("dialog", { name: "Perseus" });
  expect(within(dialog).getByRole("img")).toHaveAttribute("src", expect.stringMatching(/display\.webp$/));
  expect(document.body.style.overflow).toBe("hidden");
  fireEvent(dialog, new Event("cancel", { bubbles: false, cancelable: true }));
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  expect(trigger).toHaveFocus();
});
