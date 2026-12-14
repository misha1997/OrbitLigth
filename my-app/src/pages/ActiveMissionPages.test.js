/* eslint-disable testing-library/no-container, testing-library/no-node-access -- Audit links and document structure across the catalog. */
import { fireEvent, within } from "@testing-library/react";
import { MISSIONS } from "../lib/missions";
import { MISSION_PAGE_SECTIONS } from "../lib/activeMissionSections";
import MissionDetail from "../components/missions/MissionDetail";
import { renderMissionPage } from "./renderMissionPage";
import BepiColombo from "./BepiColombo";
import Chandra from "./Chandra";
import Euclid from "./Euclid";
import Fermi from "./Fermi";
import Hayabusa2 from "./Hayabusa2";
import Hubble from "./Hubble";
import Juno from "./Juno";
import Jwst from "./Jwst";
import LunarMission from "./LunarMission";
import NewHorizons from "./NewHorizons";
import Parker from "./Parker";
import Roman from "./Roman";
import Sdo from "./Sdo";
import Soho from "./Soho";
import Tess from "./Tess";
import Voyager from "./Voyager";

jest.mock("../hooks/useApi", () => ({ useApi: () => ({ data: null, loading: false, refetch: jest.fn() }) }));
jest.mock("../components/missions/MissionModelViewer", () => () => <div />);
jest.mock("./HubbleHeroPreview", () => () => <div />);
jest.mock("./JwstHeroPreview", () => () => <div />);
jest.mock("./RomanHeroPreview", () => () => <div />);

const pages = {
  bepicolombo: <BepiColombo />, chandra: <Chandra />, euclid: <Euclid />,
  fermi: <Fermi />, hayabusa2: <Hayabusa2 />, hubble: <Hubble />,
  juno: <Juno />, jwst: <Jwst />, newhorizons: <NewHorizons />,
  parker: <Parker />, roman: <Roman />, sdo: <Sdo />, soho: <Soho />,
  tess: <Tess />, voyager: <Voyager />,
  change4: <LunarMission mission="change4" />, lro: <LunarMission mission="lro" />,
  curiosity: <MissionDetail mission="curiosity" />,
  europaclipper: <MissionDetail mission="europaclipper" />,
  perseverance: <MissionDetail mission="perseverance" />,
};

const active = MISSIONS.filter(item => item.status === "active" && item.to && !item.disabled);

test.each(active.flatMap(({ key }) => ["en", "uk"].map(lang => [key, lang])))("%s in %s links to a single instance of each mission section", (key, lang) => {
  expect(pages[key]).toBeDefined();
  const { container } = renderMissionPage(pages[key], key, lang);
  const navigation = container.querySelector(".mission-page-nav");
  const links = [...navigation.querySelectorAll('a[href^="#"]')];
  const ids = [...container.querySelectorAll("[id]")].map(element => element.id);
  expect(ids.filter((id, index) => id && ids.indexOf(id) !== index)).toEqual([]);
  for (const link of links) {
    const id = link.hash.slice(1);
    expect(container.querySelectorAll(`[id="${id}"]`)).toHaveLength(1);
  }
  const sections = MISSION_PAGE_SECTIONS[key];
  expect(links.map(link => link.hash)).toEqual(expect.arrayContaining([
    `#${sections.instruments}`, "#questions", `#${sections.timeline}`, "#gallery", "#news", "#sources",
  ]));
  expect(container.querySelectorAll(".mission-orbit-workbench")).toHaveLength(sections.flight ? 1 : 0);
  const questions = container.querySelector("#questions");
  expect(questions.textContent.trim().length).toBeGreaterThan(100);
  expect(container.querySelectorAll("#sources a[href^='https:']").length).toBeGreaterThanOrEqual(2);
  const anatomy = container.querySelector(".mission-anatomy-parts");
  if (anatomy) {
    const choices = within(anatomy).getAllByRole("button");
    expect(choices.length).toBeGreaterThan(1);
    fireEvent.click(choices[1]);
    expect(choices[1]).toHaveAttribute("aria-pressed", "true");
  }
});
