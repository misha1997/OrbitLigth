import { fireEvent, render, screen } from "@testing-library/react";
import StarSearch from "./StarSearch";
import { buildStarSearchIndex } from "../lib/starSearch";

const index = buildStarSearchIndex([
  { id: 32349, name: "Сіріус", name_en: "Sirius", mag: -1.44, const: "CMa" },
  { id: 91262, name: "Вега", name_en: "Vega", mag: 0.03, const: "Lyr" }
]);

test("offers bilingual results, keyboard selection, escape and clearing", () => {
  const select = jest.fn();
  render(<StarSearch index={index} lang="uk" onSelect={select} />);
  const input = screen.getByRole("combobox", { name: "Пошук зірки за назвою" });
  fireEvent.change(input, { target: { value: "sirius" } });
  expect(screen.getByRole("option")).toHaveTextContent("Сіріус · Sirius");
  fireEvent.keyDown(input, { key: "ArrowDown" });
  expect(screen.getByRole("option")).toHaveAttribute("aria-selected", "true");
  fireEvent.keyDown(input, { key: "Enter" });
  expect(select).toHaveBeenCalledWith(expect.objectContaining({ id: 32349, catalog: "HIP" }));
  expect(input).toHaveValue("Сіріус");
  expect(input).toHaveAttribute("aria-expanded", "false");
  fireEvent.change(input, { target: { value: "вег" } });
  fireEvent.keyDown(input, { key: "ArrowUp" });
  expect(screen.getByRole("option")).toHaveAttribute("aria-selected", "true");
  fireEvent.keyDown(input, { key: "Escape" });
  expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Очистити пошук зірки" }));
  expect(input).toHaveValue("");
});

test("shows a useful empty state and supports pointer selection", () => {
  const select = jest.fn();
  render(<StarSearch index={index} lang="en" onSelect={select} />);
  const input = screen.getByRole("combobox");
  fireEvent.change(input, { target: { value: "unknown" } });
  expect(screen.getByRole("status")).toHaveTextContent("No stars found");
  fireEvent.change(input, { target: { value: "Vega" } });
  fireEvent.click(screen.getByRole("option"));
  expect(select).toHaveBeenCalledWith(expect.objectContaining({ id: 91262 }));
});

test("a star without a proper name can be selected by its Ukrainian Bayer name", () => {
  const select = jest.fn();
  const tau = { id: 8102, ra: 26.017, dec: -15.938, mag: 3.49, name: "", name_en: "", bayer: "τ", const: "Cet" };
  render(<StarSearch index={buildStarSearchIndex([tau])} lang="uk" onSelect={select} />);
  const input = screen.getByRole("combobox");
  fireEvent.change(input, { target: { value: "Тау Кита" } });
  expect(screen.getByRole("option")).toHaveTextContent("Тау Кита · Tau Ceti");
  fireEvent.keyDown(input, { key: "Enter" });
  expect(input).toHaveValue("Тау Кита");
  expect(select).toHaveBeenCalledWith(expect.objectContaining({ id: 8102, catalog: "HIP", ra: 26.017, mag: 3.49 }));
});

test("an unnumbered query offers distinct numbered components and an explicit query selects the requested one", () => {
  const select = jest.fn();
  render(<StarSearch index={buildStarSearchIndex([
    [101, 0, 0, 0, null, "Alp1Cen", "Cen"],
    [102, 0, 0, 1, null, "Alp2Cen", "Cen"]
  ])} lang="uk" onSelect={select} />);
  const input = screen.getByRole("combobox");
  fireEvent.change(input, { target: { value: "Альфа Центавра" } });
  expect(screen.getAllByRole("option")).toHaveLength(2);
  expect(screen.getAllByRole("option")[0]).toHaveTextContent("Alp1Cen");
  expect(screen.getAllByRole("option")[1]).toHaveTextContent("Alp2Cen");
  fireEvent.change(input, { target: { value: "Alpha2 Centauri" } });
  fireEvent.keyDown(input, { key: "Enter" });
  expect(select).toHaveBeenCalledWith(expect.objectContaining({ id: 102, catalog: "HYG" }));
  expect(input).toHaveValue("Альфа2 Центавра");
});
