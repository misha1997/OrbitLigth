import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import i18n from "../i18n";
import { pathFor } from "../lib/seo";

let canvasContext;
const intersectionObserver = window.IntersectionObserver;
beforeEach(() => {
  canvasContext = jest.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  // These page tests run without a viewport or WebGL.
  window.IntersectionObserver = jest.fn(() => ({ observe: jest.fn(), disconnect: jest.fn() }));
});
afterEach(() => {
  window.IntersectionObserver = intersectionObserver;
  canvasContext.mockRestore();
});

export function renderMissionPage(page, mission, lang = "en") {
  i18n.changeLanguage(lang);
  return render(<MemoryRouter initialEntries={[pathFor(mission, lang)]}>{page}</MemoryRouter>);
}
