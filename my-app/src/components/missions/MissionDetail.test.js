/* eslint-disable testing-library/no-node-access, testing-library/no-container -- Check SEO head metadata, section anchors and native dialog state. */
import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import i18next from "../../i18n";
import MissionDetail from "./MissionDetail";
import Spitzer from "../../pages/Spitzer";
import { MISSIONS } from "../../lib/missions";
import { MISSION_DETAILS } from "../../lib/missionDetails";
import { pathFor, nameFromPath, switchLangPath, SITE_URL } from "../../lib/seo";

let mockLang = "en";
jest.mock("../../context/LanguageContext", () => ({ useLang: () => ({ lang: mockLang }) }));
jest.mock("./MissionModelViewer", () => ({ __esModule: true, default: ({ name, ui }) => <button>{ui.open}: {name}</button> }));
jest.mock("../../hooks/useApi", () => ({ useApi: () => ({ data: null, loading: false, error: null, refetch: jest.fn() }) }));

beforeEach(() => {
  jest.clearAllMocks();
  HTMLDialogElement.prototype.showModal = jest.fn(function () { this.setAttribute("open", ""); });
  HTMLDialogElement.prototype.close = jest.fn(function () { this.removeAttribute("open"); });
  mockLang = "en";
  i18next.changeLanguage("en");
});

const mount = (mission) => render(
  <MemoryRouter initialEntries={[pathFor(mission, mockLang)]}>
    {mission === "spitzer" ? <Spitzer /> : <MissionDetail mission={mission} />}
  </MemoryRouter>
);

test.each(["newhorizons", "juno", "chandra", "tess", "europaclipper", "perseverance", "cassini", "osirisrex", "gaia", "kepler", "spitzer", "pioneer10", "pioneer11", "galileo", "curiosity", "rosetta", "dawn", "messenger", "magellan", "bepicolombo", "hayabusa2", "swift", "euclid"].flatMap((mission) => ["uk", "en"].map((lang) => [mission, lang])))
("%s renders translated content and SEO in %s, with working catalogue routes", async (mission, lang) => {
  mockLang = lang;
  i18next.changeLanguage(lang);
  const { container } = mount(mission);
  const content = i18next.t(`missionDetail.${mission}`, { returnObjects: true });
  expect(await screen.findByRole("button", { name: `${i18next.t("missionDetail.ui.model.open")}: ${content.name}` })).toBeInTheDocument();
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(content.name);
  expect(container).not.toHaveTextContent("missionDetail.");
  expect(container.querySelector("#quiz")).not.toBeInTheDocument();
  if (mission === "spitzer") {
    const navigation = container.querySelector(".mission-page-nav");
    const targets = [...navigation.querySelectorAll('a[href^="#"]')].map(link => link.hash);
    expect(targets).toEqual(expect.arrayContaining(["#trajectory", "#infrared", "#instruments", "#questions", "#mission-data", "#news"]));
    targets.forEach(target => expect(container.querySelectorAll(target)).toHaveLength(1));
    const parts = container.querySelectorAll(".mission-anatomy-marker");
    expect(parts).toHaveLength(4);
    fireEvent.click(parts[1]);
    expect(parts[1]).toHaveAttribute("aria-pressed", "true");
    expect(container.querySelectorAll("#gallery .mission-gallery-card--panorama img")).toHaveLength(1);
    expect(container.querySelectorAll("#timeline .mission-record-card")).toHaveLength(content.timeline.length);
    expect(container.querySelectorAll("#sources .mission-record-card")).toHaveLength(MISSION_DETAILS.spitzer.sources.length);
    expect(container.querySelector("#questions .mission-faq-card")).toBeInTheDocument();
    const instrument = within(container.querySelector("#instruments")).getByRole("button", { name: "IRS" });
    fireEvent.click(instrument);
    expect(instrument).toHaveAttribute("aria-pressed", "true");
    expect(container.querySelector("#instruments article h3")).toHaveTextContent("IRS");
  }
  for (const link of container.querySelectorAll(".mission-section-nav a")) {
    expect(container.querySelector(link.getAttribute("href"))).toBeInTheDocument();
  }
  if (mission === "spitzer") expect(within(container.querySelector("#gallery")).getAllByRole("button")).toHaveLength(MISSION_DETAILS[mission].gallery.length);
  else expect(screen.getAllByRole("button", { name: new RegExp(i18next.t("missionDetail.ui.enlarge")) })).toHaveLength(MISSION_DETAILS[mission].gallery.length);
  expect(container.querySelectorAll("#timeline li")).toHaveLength(i18next.t(`missionDetail.${mission}.timeline`, { returnObjects: true }).length);
  expect(container.querySelectorAll("#instruments article")).toHaveLength(mission === "spitzer" ? 1 : 4);
  const backLinks = mission === "spitzer" ? [container.querySelector(".mission-page-nav-back")] : screen.getAllByRole("link", { name: new RegExp(i18next.t("missionDetail.ui.back")) });
  backLinks.forEach((link) => expect(link).toHaveAttribute("href", pathFor("missions", lang)));
  expect(document.title).toBe(i18next.t(`title.${mission}`));
  expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute("href", SITE_URL + pathFor(mission, lang));
  expect(document.querySelector('meta[name="description"]')).toHaveAttribute("content", i18next.t(`seo.desc.${mission}`));
  const entry = MISSIONS.find((item) => item.key === mission);
  expect(entry.disabled).toBe(false);
  expect(nameFromPath(pathFor(entry.to, lang))).toEqual({ name: mission, lang });
  const otherLang = lang === "uk" ? "en" : "uk";
  expect(switchLangPath(pathFor(mission, lang), otherLang)).toBe(pathFor(mission, otherLang));
});

test("gallery navigates without closing, wraps with arrow keys, and restores scroll after Escape", () => {
  document.body.style.overflow = "auto";
  mount("newhorizons");
  fireEvent.click(screen.getByRole("button", { name: "Enlarge image: Pluto in colour" }));
  let modal = screen.getByRole("dialog");
  expect(document.body.style.overflow).toBe("hidden");
  fireEvent.click(within(modal).getByRole("button", { name: "Next image" }));
  expect(screen.getByRole("dialog")).toHaveAccessibleName("Charon's contrasting terrain");
  fireEvent.keyDown(modal, { key: "ArrowLeft" });
  fireEvent.keyDown(modal, { key: "ArrowLeft" });
  expect(screen.getByRole("dialog")).toHaveAccessibleName("A blue atmospheric haze");
  expect(HTMLDialogElement.prototype.showModal).toHaveBeenCalledTimes(1);
  expect(HTMLDialogElement.prototype.close).not.toHaveBeenCalled();
  fireEvent(modal, new Event("cancel", { bubbles: false }));
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  expect(document.body.style.overflow).toBe("auto");
  document.body.style.overflow = "";
});

test.each([["rosetta", 1], ["dawn", 2]].flatMap(([mission, index]) => ["uk", "en"].map(lang => [mission, index, lang])))
("%s retains distinct science result %s in %s", async (mission, index, lang) => {
  mockLang = lang;
  i18next.changeLanguage(lang);
  mount(mission);
  const item = i18next.t(`missionDetail.${mission}.science`, { returnObjects: true })[index];
  expect(await screen.findByRole("heading", { name: item.title })).toBeInTheDocument();
  expect(screen.getByText(item.body)).toBeInTheDocument();
});
