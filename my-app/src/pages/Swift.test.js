import { fireEvent, screen } from "@testing-library/react";
import Swift from "./Swift";
import { renderMissionPage } from "./renderMissionPage";

test("presents Swift with Euclid/SOHO/SDO HUD sections, interactive simulators, photo dossier and telemetry vault", () => {
  const { container } = renderMissionPage(<Swift />, "swift");
  expect(screen.getByText(/This archive explains the mission and its scientific legacy/)).toBeVisible();
  expect(screen.getByRole("heading", { name: /Swift Orbital Tracker: Low Earth Orbit Burst Hunting/i })).toBeVisible();
  expect(screen.getByRole("heading", { name: /Autonomous Rapid Slew.*Follow-up Simulator/i })).toBeVisible();
  expect(screen.getByRole("heading", { name: /Coded-Aperture Shadowgram.*Reconstruction Lab/i })).toBeVisible();
  expect(screen.getByRole("heading", { name: /Anatomy of the Swift Observatory: Three Co-Aligned Telescopes/i })).toBeVisible();
  expect(screen.getByRole("heading", { name: /Observational Masterpieces: Swift High-Energy Archive/i })).toBeVisible();
  expect(screen.getByRole("heading", { name: /TDRSS Alert Relay, Global GCN Network.*HEASARC Telemetry Vault/i })).toBeVisible();

  // Verify legacy generic research blocks are removed
  expect(container.querySelector(".mission-research-nav")).not.toBeInTheDocument();
  expect(container.querySelector("#mission-history")).not.toBeInTheDocument();
  expect(container.querySelector("#data-archive")).not.toBeInTheDocument();

  // Verify interactive XRT Afterglow Light Curves tab in DSN/HEASARC Vault
  fireEvent.click(screen.getByRole("button", { name: /XRT Afterglow Light Curves/i }));
  expect(screen.getByText(/XRT DECAY LIGHT CURVE/i)).toBeVisible();
});
