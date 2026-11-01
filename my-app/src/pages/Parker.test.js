/* eslint-disable testing-library/no-container, testing-library/no-node-access */
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import i18next from "../i18n";
import { pathFor } from "../lib/seo";
import Parker from "./Parker";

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
    fillRect: jest.fn(),
    setLineDash: jest.fn(),
    createRadialGradient: jest.fn(() => ({ addColorStop: jest.fn() })),
    createLinearGradient: jest.fn(() => ({ addColorStop: jest.fn() })),
  }));
});

let mockLang = "en";
jest.mock("../context/LanguageContext", () => ({
  useLang: () => ({ lang: mockLang }),
}));

jest.mock("./ParkerHeroPreview", () => () => <div>Parker preview</div>);
jest.mock("../components/missions/MissionModelViewer", () => () => <div>Parker preview</div>);
jest.mock("./parker/ParkerFullscreen3D", () => () => <div>Parker 3D Lab</div>);
jest.mock("../components/parker/ParkerOrbitDiagram", () => () => <div>Parker orbit</div>);

function mount(lang = "en") {
  mockLang = lang;
  i18next.changeLanguage(lang);
  return render(
    <MemoryRouter initialEntries={[pathFor("parker", lang)]}>
      <Parker />
    </MemoryRouter>
  );
}

test.each(["en", "uk"])("renders Parker Solar Probe immersive experience in %s", async (lang) => {
  const { container } = mount(lang);

  // Check Hero
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Parker Solar Probe");

  // Check Sections strictly matching template
  expect(container.querySelector("#hero")).toBeInTheDocument();
  expect(container.querySelector("#trajectory")).toBeInTheDocument();
  expect(container.querySelector("#timeline")).toBeInTheDocument();
  expect(container.querySelector("#science")).toBeInTheDocument();
  expect(container.querySelector("#instruments")).toBeInTheDocument();
  expect(container.querySelector("#cooling-loop")).toBeInTheDocument();
  expect(container.querySelector("#tps-thermal")).toBeInTheDocument();
  expect(container.querySelector("#audio-synth")).toBeInTheDocument();
  expect(container.querySelector("#dsn")).toBeInTheDocument();
  expect(container.querySelector("#gallery")).toBeInTheDocument();
  expect(container.querySelector("#news")).toBeInTheDocument();
  expect(container.querySelector("#sources")).toBeInTheDocument();

  // Check interactive schematic pins
  const pins = container.querySelectorAll(".psp-pin");
  expect(pins.length).toBeGreaterThanOrEqual(5);

  // Click on FIELDS pin (pin 0 is FIELDS)
  fireEvent.click(pins[0]);
  expect(container.querySelector(".psp-instrument-panel")).toHaveTextContent("FIELDS");

  // Check TPS slider exists and changes
  const tpsSlider = container.querySelector("#tpsDepthSlider");
  expect(tpsSlider).toBeInTheDocument();
  fireEvent.change(tpsSlider, { target: { value: "5.7" } });
  expect(tpsSlider.value).toBe("5.7");

  // Check Thermocouple Array rendered in TPS
  expect(container.querySelector("#tps-thermal")).toHaveTextContent("TC-01");
  expect(container.querySelector("#tps-thermal")).toHaveTextContent("TC-06");

  // Check 3D Technical Cutaway rendered in Cooling Loop
  expect(container.querySelector("#cooling-loop")).toHaveTextContent("GaAs");

  // Check DSN stations rendered
  expect(container.querySelector("#dsn")).toHaveTextContent("DSS-43");
  expect(container.querySelector("#dsn")).toHaveTextContent("DSS-14");
  expect(container.querySelector("#dsn")).toHaveTextContent("DSS-63");

  // Check 3D hero preview is rendered
  expect(await screen.findByText("Parker preview")).toBeInTheDocument();
});
