/* eslint-disable testing-library/no-container, testing-library/no-node-access */
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import i18next from "../i18n";
import { pathFor } from "../lib/seo";
import NewHorizons from "./NewHorizons";

jest.setTimeout(20000);

beforeAll(() => {
  HTMLCanvasElement.prototype.getContext = jest.fn(() => ({
    clearRect: jest.fn(),
    beginPath: jest.fn(),
    arc: jest.fn(),
    fill: jest.fn(),
    stroke: jest.fn(),
    moveTo: jest.fn(),
    lineTo: jest.fn(),
    setLineDash: jest.fn(),
    createRadialGradient: jest.fn(() => ({ addColorStop: jest.fn() })),
    createLinearGradient: jest.fn(() => ({ addColorStop: jest.fn() })),
  }));
});

let mockLang = "en";
jest.mock("../context/LanguageContext", () => ({
  useLang: () => ({ lang: mockLang }),
}));

jest.mock("../components/missions/MissionModelViewer", () => () => (
  <div>Mocked MissionModelViewer</div>
));

jest.mock("./newhorizons/NewHorizonsFullscreen3D", () => () => (
  <div>Mocked NewHorizonsFullscreen3D</div>
));

function mount(lang = "en") {
  mockLang = lang;
  i18next.changeLanguage(lang);
  return render(
    <MemoryRouter initialEntries={[pathFor("newhorizons", lang)]}>
      <NewHorizons />
    </MemoryRouter>
  );
}

test.each(["en", "uk"])("renders New Horizons immersive experience in %s", async (lang) => {
  const { container } = mount(lang);

  // Checks Hero
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("NEW HORIZONS");

  // Checks Sections exist
  expect(container.querySelector("#hero")).toBeInTheDocument();
  expect(container.querySelector("#trajectory")).toBeInTheDocument();
  expect(container.querySelector("#science")).toBeInTheDocument();
  expect(container.querySelector("#gallery")).toBeInTheDocument();
  expect(container.querySelector("#spacecraft-anatomy")).toBeInTheDocument();
  expect(container.querySelector("#news-archive")).toBeInTheDocument();
  expect(container.querySelector("#signals-vault")).toBeInTheDocument();
  expect(container.querySelector("#interstellar-heliopause")).toBeInTheDocument();
  expect(container.querySelector("#questions")).toBeInTheDocument();
  expect(container.querySelector("#sources")).toBeInTheDocument();

  // Check interactive instruments
  const instButtons = container.querySelectorAll(".nh-inst-btn");
  expect(instButtons.length).toBe(7);

  // Click Ralph instrument
  fireEvent.click(instButtons[1]);
  expect(container.querySelector(".nh-anatomy-grid")).toHaveTextContent("Ralph");

  // Check 3D Model viewer is rendered in Hero section next to headline (as in original version)
  expect(await screen.findByText("Mocked MissionModelViewer", {}, { timeout: 10000 })).toBeInTheDocument();
  expect(container.querySelector(".nh-hero-grid")).toContainElement(screen.getByText("Mocked MissionModelViewer"));
});
