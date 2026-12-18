import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import AdminNewsEditor from "./AdminNewsEditor";
import {
  createNewsArticle, draftNewsArticle, getNewsArticle, readNewsSource,
  updateNewsArticle, uploadNewsMedia, validateNewsMediaLink,
} from "../../lib/adminApi";
import { editorFromArticle, geminiSource, withGeminiDraft, writeBlocks } from "../../lib/newsEditor";

jest.mock("../../lib/adminApi", () => ({
  createNewsArticle: jest.fn(), draftNewsArticle: jest.fn(), getNewsArticle: jest.fn(), readNewsSource: jest.fn(),
  updateNewsArticle: jest.fn(), uploadNewsMedia: jest.fn(), validateNewsMediaLink: jest.fn(),
}));

const clip = "https://www.youtube.com/embed/178AiyS7QXo";
const article = {
  id: 42, slug: "lunar-test", url: "https://www.nasa.gov/lunar-test", editor_revision: 3,
  title: "Lunar test", title_uk: "Місячне випробування",
  body: "A lunar spacecraft completed its communications check. The team verified the flight antenna and will publish the results in January.",
  body_uk: "Український текст.",
  image: "/news-cover-img/42.jpg", category: "missions", source: "NASA",
  body_images: [{ position: 0, src: "/news-img/lunar-test/0-full.jpg", source_url: "https://www.nasa.gov/original.jpg" }],
  body_videos: [],
};

function openEditor(path = "/admin/news/42") {
  render(<MemoryRouter initialEntries={[path]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
    <Routes>
      <Route path="/admin/news/new" element={<AdminNewsEditor />} />
      <Route path="/admin/news/:id" element={<AdminNewsEditor />} />
    </Routes>
  </MemoryRouter>);
}

beforeEach(() => {
  jest.clearAllMocks();
  getNewsArticle.mockResolvedValue({ article });
  updateNewsArticle.mockResolvedValue({ article: { ...article, editor_revision: 4 } });
});

test("adds a video link, captions and reorders it, then saves the body and media together", async () => {
  validateNewsMediaLink.mockResolvedValue({ src: clip });
  openEditor();
  await screen.findByLabelText("Заголовок EN");
  fireEvent.click(screen.getByRole("button", { name: "Відео 0" }));
  fireEvent.change(screen.getByLabelText("URL відео"), { target: { value: "https://youtu.be/178AiyS7QXo" } });
  fireEvent.click(screen.getByRole("button", { name: "Додати", exact: true }));
  fireEvent.click(await screen.findByRole("button", { name: "Вставити" }));
  fireEvent.change(screen.getByLabelText("Підпис"), { target: { value: "NASA footage" } });
  fireEvent.click(screen.getAllByTitle("Перемістити вище")[1]);
  fireEvent.click(screen.getByRole("button", { name: "Перегляд", exact: true }));
  expect(screen.getByText("NASA footage").tagName).toBe("FIGCAPTION");
  expect(screen.getByTitle("NASA footage")).toHaveAttribute("src", clip);
  fireEvent.click(screen.getByRole("button", { name: "Зберегти зміни" }));
  await waitFor(() => expect(updateNewsArticle).toHaveBeenCalledWith("42", expect.objectContaining({
    body: "[VIDEO:0]\nNASA footage\n\n" + article.body,
    body_uk: article.body_uk,
    images: [{ position: 0, src: "https://www.nasa.gov/original.jpg" }],
    videos: [{ position: 0, src: clip }],
    revision: 3,
  })));
});

test("previews a publisher refresh and a bilingual Gemini draft without publishing", async () => {
  const sourceBody = article.body + " A fresh report adds that the next test will last two hours.";
  readNewsSource.mockResolvedValue({ draft: {
    body: sourceBody + "\n\n[IMG:0]", title: "Publisher title", image: "https://www.nasa.gov/hero.jpg",
    body_images: ["https://www.nasa.gov/new.jpg"], body_videos: [],
  } });
  draftNewsArticle.mockResolvedValue({ draft: {
    title: "Fresh English headline", title_uk: "Новий заголовок", excerpt: "Deck", excerpt_uk: "Опис",
    body: "English lead.\n\n[IMG:0]\n\n## Next steps\n\nNew details.",
    body_uk: "Український вступ.\n\n## Далі\n\nНові деталі.",
  } });
  openEditor();
  await screen.findByLabelText("Заголовок EN");
  fireEvent.click(screen.getByRole("button", { name: "Оновити з джерела" }));
  expect(await screen.findByDisplayValue(sourceBody)).toBeInTheDocument();
  expect(screen.getByLabelText("URL обкладинки")).toHaveValue(article.image);
  fireEvent.click(screen.getByRole("button", { name: "Чернетка з Gemini" }));
  expect(await screen.findByRole("heading", { name: "Fresh English headline" })).toBeInTheDocument();
  expect(draftNewsArticle).toHaveBeenCalledWith(
    article.title, sourceBody + "\n\n[IMG:1]",
    [...article.body_images, { position: 1, src: "https://www.nasa.gov/new.jpg" }],
    [],
  );
  expect(document.querySelector(".news-editor-preview .article-inline-img"))
    .toHaveAttribute("src", "/news-img/lunar-test/0-full.jpg");
  fireEvent.click(screen.getByRole("button", { name: "UA", exact: true }));
  expect(screen.getByRole("heading", { name: "Далі" })).toBeInTheDocument();
  expect(document.querySelector(".news-editor-preview .article-inline-img")).not.toBeInTheDocument();
  expect(updateNewsArticle).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", { name: "Повернути попередню чернетку" }));
  expect(screen.getByLabelText("Заголовок UA")).toHaveValue(article.title_uk);
});

test("Gemini removes unused media blocks but keeps the media library", () => {
  const editor = editorFromArticle(article);
  const result = withGeminiDraft(editor, {
    title: "Fresh headline", title_uk: "Новий заголовок", excerpt: "Deck", excerpt_uk: "Опис",
    body: "English lead.", body_uk: "Український вступ.",
  });
  expect(writeBlocks(result.en)).toBe("English lead.");
  expect(result.img).toEqual(editor.img);
});

test("Gemini inline media markers become standalone media blocks", () => {
  const editor = editorFromArticle(article);
  const result = withGeminiDraft(editor, {
    title: "Fresh headline", title_uk: "Новий заголовок", excerpt: "Deck", excerpt_uk: "Опис",
    body: "The spacecraft confirmed the signal. [IMG:0]",
    body_uk: "Український вступ.",
  });

  expect(writeBlocks(result.en)).toBe(
    "The spacecraft confirmed the signal.\n\n[IMG:0]",
  );
});

test("Gemini uses the longest available language version", () => {
  const editor = editorFromArticle({
    ...article,
    body: "Short source.",
    body_uk: "A much longer Ukrainian source with additional reporting details.",
  });
  expect(geminiSource(editor, "en")).toBe(editor.uk.map((block) => block.text).join("\n\n"));
});

test("uploads and previews a cover before the article exists", async () => {
  const cover = "/news-cover-img/editorial/cover.webp";
  uploadNewsMedia.mockResolvedValue({ src: cover });
  createNewsArticle.mockResolvedValue({ article: { ...article, image: cover } });
  openEditor("/admin/news/new");
  const file = new File(["image"], "cover.png", { type: "image/png" });
  fireEvent.change(screen.getByLabelText("Файл обкладинки"), { target: { files: [file] } });
  expect(await screen.findByAltText("Обкладинка новини")).toHaveAttribute("src", cover);
  expect(uploadNewsMedia).toHaveBeenCalledWith("image", file);
  expect(createNewsArticle).not.toHaveBeenCalled();
  fireEvent.change(screen.getByLabelText("Заголовок EN"), { target: { value: "Our mission" } });
  fireEvent.click(screen.getByRole("button", { name: "Опублікувати", exact: true }));
  await waitFor(() => expect(createNewsArticle).toHaveBeenCalledWith(expect.objectContaining({
    title: "Our mission", image: cover, images: [{ position: 0, src: cover }], videos: [],
  })));
});

test("keeps the edited text when Gemini is unavailable", async () => {
  draftNewsArticle.mockRejectedValue({ code: "gemini_unavailable", status: 503 });
  openEditor();
  await screen.findByLabelText("Заголовок EN");
  const changed = article.body + " The editor added attribution.";
  fireEvent.change(screen.getByLabelText("Абзац"), { target: { value: changed } });
  fireEvent.click(screen.getByRole("button", { name: "Чернетка з Gemini" }));
  expect(await screen.findByRole("alert")).toHaveTextContent("Gemini зараз недоступний");
  expect(screen.getByLabelText("Абзац")).toHaveValue(changed);
  expect(updateNewsArticle).not.toHaveBeenCalled();
});
