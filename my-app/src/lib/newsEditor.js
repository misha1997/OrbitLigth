import { parseArticleBody } from "./articleBody";

const FORM_FIELDS = {
  title: "", title_uk: "", excerpt: "", excerpt_uk: "", image: "",
  category: "missions", source: "", published_date: "", slug: "", url: "",
};

let blockId = 0;

export function newsBlock(type, fields = {}) {
  return { type, id: ++blockId, ...(type === "p" || type === "heading" ? { text: "" } : {}), ...fields };
}

function readBlocks(body) {
  return parseArticleBody(body).map(({ type, ...fields }) => newsBlock(type, fields));
}

function readGeminiBlocks(body) {
  const normalized = (body || "").replace(
    /(\[(?:IMG|VIDEO):\d+\])/gi,
    "\n\n$1\n\n",
  );
  return readBlocks(normalized);
}

export function isMediaBlock(block) {
  return block.type === "img" || block.type === "video";
}

export function blockMedia(blocks, type, position) {
  return blocks.some((block) => block.type === type && block.position === String(position));
}

export function writeBlocks(blocks) {
  return blocks.map((block) => {
    if (isMediaBlock(block)) {
      const token = `[${block.type === "img" ? "IMG" : "VIDEO"}:${block.position}]`;
      const caption = (block.caption || "").replace(/\s+/g, " ").trim();
      return caption ? `${token}\n${caption}` : token;
    }

    if (block.type === "heading") {
      const heading = block.text.replace(/\s+/g, " ").trim();
      return heading ? `## ${heading}` : "";
    }
    return block.text.trim();
  }).filter(Boolean).join("\n\n");
}

export function geminiSource(editor, lang) {
  const other = lang === "en" ? "uk" : "en";
  const candidates = [editor[lang], editor[other]].filter((blocks) =>
    blocks.some((block) => !isMediaBlock(block) && block.text?.trim()));
  return candidates.map(writeBlocks).sort((a, b) => b.length - a.length)[0] || "";
}

export function editorFromArticle(article = {}) {
  const form = Object.fromEntries(Object.keys(FORM_FIELDS).map((key) => [key, article[key] ?? FORM_FIELDS[key]]));
  if (form.url.startsWith("manual:")) form.url = "";
  return {
    form,
    revision: article.editor_revision,
    en: readBlocks(article.body),
    uk: readBlocks(article.body_uk),
    img: article.body_images || [],
    video: article.body_videos || [],
  };
}

export function editorPayload(editor) {
  const fields = {
    ...editor.form,
    title: editor.form.title.trim(),
    body: writeBlocks(editor.en), body_uk: writeBlocks(editor.uk),
    images: editor.img.map((item) => ({ position: item.position, src: item.source_url || item.src })),
    videos: editor.video.map((item) => ({ position: item.position, src: item.src })),
    revision: editor.revision,
  };
  if (!fields.slug) delete fields.slug;
  return fields;
}

export function addMedia(items, src) {
  const existing = items.find((item) => src === (item.source_url || item.src));
  if (existing) return [items, existing.position];
  const position = items.reduce((max, item) => Math.max(max, item.position), -1) + 1;
  return [[...items, { position, src }], position];
}

export function withSourceDraft(editor, draft) {
  let img = editor.img;
  let video = editor.video;
  const imagePositions = (draft.body_images || []).map((src) => {
    if (!src) return undefined;
    let position;
    [img, position] = addMedia(img, src);
    return position;
  });
  const videoPositions = (draft.body_videos || []).map((src) => {
    if (!src) return undefined;
    let position;
    [video, position] = addMedia(video, src);
    return position;
  });
  const en = readBlocks(draft.body).flatMap((block) => {
    if (!isMediaBlock(block)) return [block];
    const position = (block.type === "img" ? imagePositions : videoPositions)[Number(block.position)];
    return position === undefined ? [] : [{ ...block, position: String(position) }];
  });
  const { form } = editor;
  return {
    ...editor, en, img, video,
    form: { ...form, title: form.title || draft.title || "", source: form.source || draft.source || "", image: form.image || draft.image || "" },
  };
}

export function withGeminiDraft(editor, draft) {
  const { title, title_uk, excerpt, excerpt_uk } = draft;
  const existing = (lang) => new Map(editor[lang].filter(isMediaBlock).map((block) =>
    [block.type + ":" + block.position, block]));
  const rewrite = (body, lang) => readGeminiBlocks(body).flatMap((block) => {
    if (!isMediaBlock(block)) return [block];
    const item = editor[block.type].find((asset) => String(asset.position) === block.position);
    if (!item) return [];
    const prior = existing(lang).get(block.type + ":" + block.position);
    return [{ ...block, caption: prior?.caption || "" }];
  });
  return {
    ...editor,
    form: { ...editor.form, title: title || editor.form.title, title_uk, excerpt, excerpt_uk },
    en: rewrite(draft.body, "en"),
    uk: rewrite(draft.body_uk, "uk"),
  };
}
