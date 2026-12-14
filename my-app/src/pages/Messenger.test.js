import { screen } from "@testing-library/react";
import Messenger from "./Messenger";
import { renderMissionPage } from "./renderMissionPage";

test("shows the original source for the polar ice radar map", () => {
  renderMissionPage(<Messenger />, "messenger");
  expect(screen.getByRole("img", { name: "Mercury’s northern polar region" })).toBeVisible();
  expect(screen.getByRole("link", { name: /Mercury.*NASA/i })).toHaveAttribute("href", expect.stringContaining("/photojournal/water-ice-on-mercury/"));
});
