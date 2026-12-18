import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import LangRouter from "../components/LangRouter";
import { LanguageProvider } from "../context/LanguageContext";

afterEach(() => localStorage.removeItem("neowatch.lang"));

test.each([
  ["uk", "/ua/dalniy-kosmos", "Дальній космос", [
    ["Супутники", "/ua/suputnyky"],
    ["Події", "/ua/podiyi"],
    ["Астероїди", "/ua/asteroidy"],
  ]],
  ["en", "/en/deep", "Deep space", [
    ["Satellites", "/en/satellites"],
    ["Events", "/en/events"],
    ["Asteroids", "/en/asteroids"],
  ]],
])("opens the %s page with links to the relocated sections", async (lang, url, heading, links) => {
  localStorage.setItem("neowatch.lang", lang);
  render(
    <MemoryRouter initialEntries={[url]}>
      <LanguageProvider>
        <Routes>
          <Route path="/:lang/*" element={<LangRouter />} />
        </Routes>
      </LanguageProvider>
    </MemoryRouter>
  );

  expect(await screen.findByRole("heading", { level: 1, name: heading })).toBeVisible();
  for (const [label, href] of links) {
    expect(screen.getByRole("link", { name: `${label} →` })).toHaveAttribute("href", href);
  }
});
