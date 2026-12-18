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
  return {
    ...editor,
    form: { ...editor.form, title: title || editor.form.title, title_uk, excerpt, excerpt_uk },
    en: [...readBlocks(draft.body), ...editor.en.filter(isMediaBlock)],
    uk: [...readBlocks(draft.body_uk), ...editor.uk.filter(isMediaBlock)],
  };
}
