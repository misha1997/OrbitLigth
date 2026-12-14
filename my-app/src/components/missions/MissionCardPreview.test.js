import { fireEvent, render, screen } from "@testing-library/react";
import MissionCardPreview from "./MissionCardPreview";

test.each([undefined, "", "   "])("shows a placeholder for a missing preview (%s)", (src) => {
  render(<MissionCardPreview src={src} alt="Juno" icon="🛰️" />);
  expect(screen.queryByRole("img")).not.toBeInTheDocument();
  expect(screen.getByText("🛰️")).toBeVisible();
});

test("replaces a broken preview and can load a new source", () => {
  const { rerender } = render(<MissionCardPreview src="/missing.jpg" alt="Juno" icon="🛰️" />);
  fireEvent.error(screen.getByRole("img", { name: "Juno" }));
  expect(screen.queryByRole("img")).not.toBeInTheDocument();
  expect(screen.getByText("🛰️")).toBeVisible();

  rerender(<MissionCardPreview src="/juno.jpg" alt="Juno" icon="🛰️" />);
  expect(screen.getByRole("img", { name: "Juno" })).toHaveAttribute("src", "/juno.jpg");
});
