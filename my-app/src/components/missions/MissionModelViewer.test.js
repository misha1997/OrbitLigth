import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { StrictMode } from "react";
import "../../i18n";
import MissionModelViewer from "./MissionModelViewer";
import { MISSION_DETAILS } from "../../lib/missionDetails";
import baseContent from "../../i18n/mission-detail.en.json";
import additions from "../../i18n/mission-additions.en.json";
import kepler from "../../i18n/mission-kepler.en.json";

import spitzer from "../../i18n/mission-spitzer.en.json";
import pioneers from "../../i18n/mission-pioneers.en.json";
import worlds from "../../i18n/mission-worlds.en.json";

import smallWorlds from "../../i18n/mission-small-worlds.en.json";

const content = { ...smallWorlds, ...baseContent, ...additions, ...kepler, ...spitzer, ...pioneers, ...worlds };

jest.mock("@react-three/fiber", () => ({ Canvas: ({ frameloop }) => <div data-testid="model-canvas" data-frameloop={frameloop} />, useFrame: jest.fn(), useThree: jest.fn() }));
jest.mock("@react-three/drei", () => ({ OrbitControls: () => null, Stars: () => null, Environment: () => null, Lightformer: () => null, useGLTF: jest.fn() }));

beforeEach(() => {
  HTMLDialogElement.prototype.showModal = jest.fn(function () { this.setAttribute("open", ""); });
  HTMLDialogElement.prototype.close = jest.fn(function () { this.removeAttribute("open"); });
});

test.each(["newhorizons", "juno", "chandra", "tess", "europaclipper", "kepler", "spitzer", "pioneer10", "pioneer11", "galileo", "curiosity", "rosetta", "dawn"])("%s opens a fullscreen model, then restores focus and page scrolling", async (mission) => {
  document.body.style.overflow = "auto";
  render(<MissionModelViewer model={MISSION_DETAILS[mission].model} name={content[mission].name} stats={content[mission].stats} ui={content.ui.model} />);
  const trigger = screen.getByRole("button", { name: `Explore in 3D: ${content[mission].name}` });
  userEvent.click(trigger);
  const dialog = await screen.findByRole("dialog", { name: `${content[mission].name} · 3D` });
  expect(document.body.style.overflow).toBe("hidden");
  expect(within(dialog).getByRole("button", { name: /Reset view/ })).toBeInTheDocument();
  expect(within(dialog).getByText(content[mission].stats[0].value)).toBeInTheDocument();
  fireEvent(dialog, new Event("cancel", { bubbles: false }));
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  expect(document.body.style.overflow).toBe("auto");
  expect(trigger).toHaveFocus();
  userEvent.click(trigger);
  userEvent.click(screen.getByRole("button", { name: "Close 3D view" }));
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  document.body.style.overflow = "";
});

test("Chandra retains the model author's attribution and license", () => {
  render(<MissionModelViewer model={MISSION_DETAILS.chandra.model} name="Chandra" stats={content.chandra.stats} ui={content.ui.model} />);
  expect(screen.getByRole("link", { name: "uperesito" })).toHaveAttribute("href", MISSION_DETAILS.chandra.model.credit.source);
  expect(screen.getByRole("link", { name: "CC BY 4.0" })).toHaveAttribute("href", "https://creativecommons.org/licenses/by/4.0/");
});

test("the 3D dialog remains open through StrictMode effect replay", async () => {
  render(<StrictMode><MissionModelViewer model={MISSION_DETAILS.juno.model} name="Juno" stats={[]} ui={content.ui.model} /></StrictMode>);
  userEvent.click(screen.getByRole("button", { name: "Explore in 3D: Juno" }));
  expect(await screen.findByRole("dialog", { name: "Juno · 3D" })).toBeVisible();
  expect(screen.getAllByTestId("model-canvas")).toHaveLength(1);
  userEvent.click(screen.getByRole("button", { name: "Close 3D view" }));
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
});

test("an enabled hero preview renders inline and pauses when its page opens another view", async () => {
  const props = { model: MISSION_DETAILS.juno.model, name: "Juno", ui: content.ui.model, preview: true, fallbackImage: "/juno/images/preview.jpg" };
  const { rerender } = render(<MissionModelViewer {...props} />);
  expect(await screen.findByTestId("model-canvas")).toHaveAttribute("data-frameloop", "always");
  expect(screen.getByRole("img", { name: "Juno" })).toBeInTheDocument();
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  rerender(<MissionModelViewer {...props} previewActive={false} />);
  expect(screen.getByTestId("model-canvas")).toHaveAttribute("data-frameloop", "demand");
});
