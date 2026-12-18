import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  createNewsArticle, draftNewsArticle, getNewsArticle, readNewsSource,
  updateNewsArticle, uploadNewsMedia, validateNewsMediaLink,
} from "../../lib/adminApi";
import {
  addMedia, blockMedia, editorFromArticle, editorPayload, isMediaBlock,
  newsBlock, withGeminiDraft, withSourceDraft, writeBlocks,
} from "../../lib/newsEditor";
import { pathFor } from "../../lib/seo";
import {
  ChevronLeftIcon, ExternalLinkIcon, ImageIcon, PlusIcon, RefreshIcon, SparkleIcon, TrashIcon, UploadIcon,
} from "../../lib/adminIcons";
import ArticleMedia from "../../components/ArticleMedia";
import "../../styles/admin.css";
import "../../styles/news.css";
import "../../styles/news-editor.css";

const CATEGORIES = { launches: "Запуски", missions: "Місії", discoveries: "Відкриття", tech: "Технології" };
const ERRORS = {
  invalid_url: "Введіть коректне посилання.",
  unsupported_source: "Імпорт доступний з NASA, ESA, Spaceflight Now, SpaceNews та Universe Today.",
  unsupported_video: "Додайте посилання YouTube, Vimeo або пряме посилання на MP4, WebM чи Ogg.",
  fetch_failed: "Першоджерело недоступне. Спробуйте ще раз або вставте текст вручну.",
  empty_body: "На сторінці першоджерела не вдалося знайти текст статті.",
  source_too_long: "Текст першоджерела завеликий. Вставте потрібну частину в редактор.",
  insufficient_source_text: "Додайте більше тексту, щоб Gemini міг підготувати матеріал.",
  gemini_not_configured: "На сервері не налаштовано ключ Gemini.",
  gemini_unavailable: "Gemini зараз недоступний. Спробуйте пізніше.",
  invalid_gemini_draft: "Gemini повернув неповну чернетку. Спробуйте ще раз.",
  invalid_media: "Gemini повернув медіа, якого немає в медіатеці.",
  file_too_large: "Файл завеликий. Максимум 8 МБ для фото і 24 МБ для відео.",
  invalid_image: "Файл не вдалося прочитати як зображення.",
  image_dimensions: "Зображення завелике за роздільною здатністю.",
  invalid_video: "Для завантаження потрібен файл MP4 або WebM.",
  title_required: "Заповніть англійський заголовок.",
  edit_conflict: "Статтю вже змінили на сервері. Скопіюйте незбережені правки або завантажте свіжу версію.",
  invalid_slug: "Для адреси статті використовуйте малі латинські літери, цифри й дефіси.",
  missing_media: "У тексті є блок без медіафайлу. Замініть або приберіть його.",
  create_failed: "Не вдалося створити новину. Перевірте, чи це джерело вже є в архіві.",
  update_failed: "Не вдалося зберегти новину. Перевірте, чи URL джерела й адреса статті унікальні.",
  not_found: "Новину не знайдено.",
};

const EDITIONS = { en: "EN", uk: "UA" };
const TYPES = { p: "Абзац", heading: "Підзаголовок", img: "Фото", video: "Відео" };

function isCover(item, cover) {
  return !!cover && (item.src === cover || item.source_url === cover);
}

function MediaLibrary({ editor, lang, onInsert, onCover, onDelete, onMedia, working }) {
  const [kind, setKind] = useState("img");
  const [url, setUrl] = useState("");
  const [replace, setReplace] = useState(null);
  const [over, setOver] = useState(false);
  const picker = useRef(null);
  const accept = kind === "img" ? "image/*" : "video/mp4,video/webm,.mp4,.webm";

  const add = async (files) => {
    if (!files?.length && !url.trim()) return;
    if (await onMedia(kind, files, url.trim(), replace)) {
      setUrl("");
      setReplace(null);
    }
  };

  return (
    <section className="adm-card news-editor-library" aria-labelledby="news-media-title">
      <div className="news-editor-section-head">
        <h2 id="news-media-title" tabIndex={-1}>Медіатека</h2>
        <div className="adm-lang-toggle" aria-label="Тип медіа" role="group">
          {["img", "video"].map((type) => (
            <button key={type} type="button" className={type === kind ? "active" : ""} aria-pressed={type === kind}
              onClick={() => { setKind(type); setReplace(null); setUrl(""); }}>
              {TYPES[type]} {editor[type].length}
            </button>
          ))}
        </div>
      </div>
      <div className={"news-editor-drop" + (over ? " is-over" : "")}
        onDragOver={(e) => { e.preventDefault(); if (!working) setOver(true); }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); if (!working) add([...e.dataTransfer.files]); }}>
        {replace !== null && (
          <div className="news-editor-replace">
            <span>Заміна медіа зі збереженням позицій у тексті</span>
            <button type="button" className="news-editor-text-btn" onClick={() => setReplace(null)}>Скасувати</button>
          </div>
        )}
        <button type="button" className="btn ghost" disabled={working} onClick={() => picker.current?.click()}>
          <UploadIcon size={15} /> {replace === null ? "Вибрати файли" : "Вибрати новий файл"}
        </button>
        <input ref={picker} type="file" aria-label="Файли медіатеки" accept={accept} multiple={replace === null} hidden
          onChange={(e) => { const files = [...e.target.files]; e.target.value = ""; add(files); }} />
        <span className="adm-hint">
          {kind === "img" ? "Або перетягніть фото до 8 МБ" : "MP4 або WebM до 24 МБ"}
        </span>
        <div className="news-editor-url-row">
          <input aria-label={kind === "img" ? "URL фото" : "URL відео"} value={url} placeholder={kind === "img" ? "https://…/photo.jpg" : "YouTube, Vimeo або URL файла"}
            onChange={(e) => setUrl(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); add(); } }} />
          <button type="button" className="btn ghost" disabled={!url.trim() || working} onClick={() => add()}>
            {replace === null ? "Додати" : "Замінити"}
          </button>
        </div>
      </div>
      <ul className="news-editor-assets">
        {editor[kind].map((item, index) => {
          const cover = kind === "img" && isCover(item, editor.form.image);
          const inEdition = blockMedia(editor[lang], kind, item.position);
          const label = TYPES[kind] + " " + (index + 1);
          return (
            <li key={item.position} className="news-editor-asset">
              {kind === "img"
                ? <img src={item.thumb || item.src} alt="" loading="lazy" referrerPolicy="no-referrer" />
                : <span className="news-editor-video-icon" aria-hidden="true">▶</span>}
              <div className="news-editor-asset-content">
                <div className="news-editor-asset-title">{label}{cover && <span>Обкладинка</span>}</div>
                <div className="news-editor-asset-actions">
                  <button type="button" className="news-editor-text-btn" disabled={cover} onClick={() => onInsert(kind, item.position)}>
                    {inEdition ? "До блока" : "Вставити"}
                  </button>
                  {kind === "img" && !cover && <button type="button" className="news-editor-text-btn" onClick={() => onCover(item.src)}>На обкладинку</button>}
                  <button type="button" className="news-editor-text-btn" onClick={() => { setReplace(item.position); setUrl(""); }}>Замінити</button>
                </div>
              </div>
              <button type="button" className="adm-icon-btn adm-danger" title={"Вилучити " + label.toLowerCase()} onClick={() => onDelete(kind, item)}>
                <TrashIcon size={15} />
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function BlockEditor({ block, index, total, selected, item, cover, onSelect, onChange, onMove, onDelete }) {
  const media = isMediaBlock(block);
  return (
    <div className={"news-editor-block" + (selected ? " is-selected" : "")} id={"news-block-" + block.id} onFocus={onSelect}>
      <div className="news-editor-block-tools">
        <button type="button" className="news-editor-text-btn news-editor-block-label" aria-pressed={selected} onClick={onSelect}>{TYPES[block.type]}</button>
        <div className="news-editor-inline">
          <button type="button" className="adm-icon-btn" title="Перемістити вище" disabled={index === 0} onClick={() => onMove(-1)}>↑</button>
          <button type="button" className="adm-icon-btn" title="Перемістити нижче" disabled={index + 1 === total} onClick={() => onMove(1)}>↓</button>
          <button type="button" className="adm-icon-btn adm-danger" title="Прибрати блок" onClick={onDelete}><TrashIcon size={14} /></button>
        </div>
      </div>
      {media ? (
        <>
          {item ? <ArticleMedia type={block.type} src={item.src} videoTitle={block.caption || "Відео в статті"} />
            : <p className="adm-error">Медіа для цього блока відсутнє.</p>}
          {item && isCover(item, cover) && <p className="adm-hint">Це фото вже показується в обкладинці.</p>}
          <label className="adm-field">Підпис
            <input maxLength={500} value={block.caption || ""} onChange={(e) => onChange({ caption: e.target.value })} placeholder="Що на фото або відео, авторство" />
          </label>
        </>
      ) : block.type === "heading" ? (
        <input className="news-editor-block-input" aria-label="Підзаголовок" maxLength={200}
          value={block.text} onChange={(e) => onChange({ text: e.target.value })} placeholder="Напишіть підзаголовок" />
      ) : (
        <textarea className="news-editor-block-input" aria-label="Абзац" rows={Math.max(2, Math.min(12, Math.ceil(block.text.length / 90)))}
          value={block.text} onChange={(e) => onChange({ text: e.target.value })} placeholder="Текст абзацу" />
      )}
    </div>
  );
}

function StoryPreview({ editor, lang }) {
  const { form } = editor;
  const suffix = lang === "uk" ? "_uk" : "";
  const blocks = lang === "uk" && !writeBlocks(editor.uk) ? editor.en : editor[lang];
  return (
    <article className="adm-card news-editor-preview">
      <span className={"adm-pill adm-cat-" + form.category}>{CATEGORIES[form.category]}</span>
      <h2>{form["title" + suffix] || form.title || "Без заголовка"}</h2>
      <p className="news-editor-preview-meta">{[form.source, form.published_date].filter(Boolean).join(" · ")}</p>
      {form.image && <img className="news-editor-preview-cover" src={form.image} alt="" referrerPolicy="no-referrer" />}
      <div className="article-body">
        {blocks.length ? blocks.map((block) => {
          if (isMediaBlock(block)) {
            const item = editor[block.type].find((asset) => String(asset.position) === block.position);
            if (!item) return <p key={block.id} className="adm-error">Медіа для цього блока відсутнє.</p>;
            return isCover(item, form.image) ? null :
              <ArticleMedia key={block.id} type={block.type} src={item.src} caption={block.caption} videoTitle={block.caption || "Відео в статті"} />;
          }
          return block.type === "heading" ? <h2 key={block.id}>{block.text}</h2> : <p key={block.id}>{block.text}</p>;
        }) : <p>{form["excerpt" + suffix] || form.excerpt || "Додайте текст для перегляду."}</p>}
      </div>
    </article>
  );
}

export default function AdminNewsEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isNew = !id;
  const [editor, setEditor] = useState(editorFromArticle);
  const [saved, setSaved] = useState(editor);
  const [undo, setUndo] = useState(null);
  const [lang, setLang] = useState("en");
  const [preview, setPreview] = useState(false);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(!isNew);
  const [loadFailed, setLoadFailed] = useState(false);
  const [loadAttempt, setLoadAttempt] = useState(0);
  const [operation, setOperation] = useState("");
  const [feedback, setFeedback] = useState(null);
  const coverInput = useRef(null);
  const { form } = editor;
  const blocks = editor[lang];
  const suffix = lang === "uk" ? "_uk" : "";
  const dirty = editor !== saved;

  useEffect(() => {
    let active = true;
    setLoadFailed(false);
    setFeedback(null);
    setUndo(null);
    setPreview(false);
    setSelected(null);
    if (!id) {
      const empty = editorFromArticle();
      setEditor(empty);
      setSaved(empty);
      setLoading(false);
      return undefined;
    }
    setLoading(true);
    getNewsArticle(id).then(({ article }) => {
      if (!active) return;
      const next = editorFromArticle(article);
      setEditor(next);
      setSaved(next);
    }).catch((err) => {
      if (!active) return;
      setLoadFailed(true);
      setFeedback({ error: true, text: ERRORS[err.code] || "Не вдалося завантажити новину." });
    }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id, loadAttempt]);

  useEffect(() => {
    if (!dirty) return undefined;
    const warn = (event) => { event.preventDefault(); event.returnValue = true; };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  function changeForm(key, value) {
    setEditor((current) => ({ ...current, form: { ...current.form, [key]: value } }));
  }

  function setBlocks(change) {
    setEditor((current) => ({ ...current, [lang]: change(current[lang]) }));
  }

  function selectBlock(block) {
    setSelected(block.id);
    setPreview(false);
    requestAnimationFrame(() => {
      const element = document.getElementById("news-block-" + block.id);
      element?.scrollIntoView?.({ block: "nearest" });
      (element?.querySelector("textarea, input") || element?.querySelector("button"))?.focus({ preventScroll: true });
    });
  }

  function insertBlock(block) {
    setBlocks((current) => {
      const active = current.findIndex(({ id: blockId }) => blockId === selected);
      const at = active < 0 ? current.length : active + 1;
      return [...current.slice(0, at), block, ...current.slice(at)];
    });
    selectBlock(block);
  }

  function insertMedia(type, position) {
    const existing = blocks.find((block) => block.type === type && block.position === String(position));
    if (existing) selectBlock(existing);
    else insertBlock(newsBlock(type, { position: String(position), caption: "" }));
  }

  function moveBlock(index, delta) {
    setBlocks((current) => {
      const next = [...current];
      [next[index], next[index + delta]] = [next[index + delta], next[index]];
      return next;
    });
  }

  function deleteMedia(type, item) {
    const used = blockMedia(editor.en, type, item.position) || blockMedia(editor.uk, type, item.position);
    if ((used || isCover(item, form.image)) && !window.confirm("Вилучити медіа з чернетки, включно з його блоками та обкладинкою?")) return;
    const without = (list) => list.filter((block) => block.type !== type || block.position !== String(item.position));
    setEditor((current) => ({
      ...current,
      [type]: current[type].filter((asset) => asset.position !== item.position),
      en: without(current.en), uk: without(current.uk),
      form: isCover(item, current.form.image) ? { ...current.form, image: "" } : current.form,
    }));
  }

  async function run(label, callback) {
    if (operation) return false;
    setOperation(label);
    setFeedback(null);
    try {
      await callback();
      return true;
    } catch (err) {
      setFeedback({ error: true, text: ERRORS[err.code] || (err.status === 413 ? ERRORS.file_too_large : "Не вдалося виконати дію. Спробуйте ще раз.") });
      return false;
    } finally {
      setOperation("");
    }
  }

  const sourceDraft = () => run("Читаю першоджерело…", async () => {
    const { draft } = await readNewsSource(form.url.trim());
    setUndo(editor);
    setEditor((current) => withSourceDraft(current, draft));
    setLang("en");
    setSelected(null);
    setPreview(false);
    setFeedback({ text: "Текст EN і медіа імпортовано в чернетку. Перевірте також версію UA." });
  });

  const sourceBlocks = blocks.some((block) => !isMediaBlock(block) && block.text.trim())
    ? blocks : editor[lang === "en" ? "uk" : "en"];
  const prose = writeBlocks(sourceBlocks);

  const geminiDraft = () => run("Gemini готує версії EN і UA…", async () => {
    const { draft } = await draftNewsArticle(
      form.title || form.title_uk, prose, editor.img, editor.video,
    );
    setUndo(editor);
    setEditor((current) => withGeminiDraft(current, draft));
    setSelected(null);
    setPreview(true);
    setFeedback({ text: "Обидві мовні версії готові. Gemini розмістив релевантні медіа та прибрав зайві з тексту." });
  });

  const handleMedia = (type, files, url, replacement = null, cover = false) => run("Додаю медіа…", async () => {
    const kind = type === "img" ? "image" : "video";
    const picked = replacement === null ? files?.slice(0, 12) : files?.slice(0, 1);
    const sources = [];
    let failure;
    if (picked?.length) {
      for (const [index, file] of picked.entries()) {
        setOperation("Завантажую файл " + (index + 1) + " з " + picked.length + "…");
        try {
          sources.push((await uploadNewsMedia(kind, file)).src);
        } catch (err) {
          failure ||= err;
        }
      }
      if (!sources.length) throw failure;
    } else {
      sources.push((await validateNewsMediaLink(kind, url)).src);
    }
    setEditor((current) => {
      let library = current[type];
      let image = current.form.image;
      if (replacement !== null) {
        library = library.map((item) => {
          if (item.position !== replacement) return item;
          if (type === "img" && isCover(item, image)) image = sources[0];
          return { position: item.position, src: sources[0] };
        });
      } else {
        for (const src of sources) [library] = addMedia(library, src);
      }
      return { ...current, [type]: library, form: { ...current.form, image: cover ? sources[0] : image } };
    });
    if (failure || (files && files.length > 12)) {
      const detail = failure ? ERRORS[failure.code] || "Деякі файли не вдалося завантажити." : "За раз можна додати до 12 файлів.";
      setFeedback({ error: true, text: "Додано " + sources.length + " з " + files.length + ". " + detail });
    }
  });

  function save(e) {
    e.preventDefault();
    if (!form.title.trim()) {
      setLang("en");
      setPreview(false);
      setFeedback({ error: true, text: ERRORS.title_required });
      return;
    }
    run(isNew ? "Публікую новину…" : "Зберігаю зміни…", async () => {
      const fields = editorPayload(editor);
      const { article } = isNew ? await createNewsArticle(fields) : await updateNewsArticle(id, fields);
      const next = editorFromArticle(article);
      setEditor(next);
      setSaved(next);
      setUndo(null);
      setSelected(null);
      if (isNew) navigate("/admin/news/" + article.id, { replace: true });
      else setFeedback({ text: "Зміни збережено." });
    });
  }

  function back() {
    if (!dirty || window.confirm("Вийти з редактора й скасувати незбережені зміни?")) navigate("/admin/news");
  }

  if (loading || loadFailed) return (
    <div className="adm-page">
      {loading ? <p className="adm-hint">Завантажую новину…</p> : <>
        <p className="adm-error" role="alert">{feedback?.text}</p>
        <button type="button" className="btn ghost" onClick={() => setLoadAttempt((value) => value + 1)}>Повторити</button>
        <button type="button" className="btn ghost" onClick={back}>До новин</button>
      </>}
    </div>
  );

  const activeProse = blocks.filter((block) => !isMediaBlock(block)).map((block) => block.text.trim()).filter(Boolean).join(" ");
  const wordCount = activeProse ? activeProse.split(/\s+/).length : 0;

  return (
    <form className="adm-page news-editor" onSubmit={save}>
      <header className="news-editor-header">
        <div className="news-editor-breadcrumb">
          <button type="button" className="adm-editor-back" onClick={back}><ChevronLeftIcon size={15} /> Новини</button>
          {!isNew && saved.form.slug && (
            <a className="news-editor-text-btn" href={pathFor("news", lang) + "/" + saved.form.slug} target="_blank" rel="noreferrer">
              На сайті <ExternalLinkIcon />
            </a>
          )}
        </div>
        <div className="news-editor-main-bar">
          <div>
            <h1>{isNew ? "Нова стаття" : "Редактор новини"}</h1>
            <span className={"news-editor-status" + (dirty ? " is-dirty" : "")}>{dirty ? "Є незбережені зміни" : isNew ? "Ще не опубліковано" : "Опубліковано"}</span>
          </div>
          <div className="news-editor-main-actions">
            <button type="button" className="btn ghost" disabled={!!operation} onClick={() => setPreview(!preview)}>
              {preview ? "До редагування" : "Перегляд"}
            </button>
            <button type="submit" className="btn primary" disabled={!!operation || (!isNew && !dirty)}>
              {isNew ? "Опублікувати" : "Зберегти зміни"}
            </button>
          </div>
        </div>
        <div className="news-editor-shortcuts" role="group" aria-label="Перейти до інструментів">
          <button type="button" className="news-editor-text-btn" onClick={() => document.getElementById("news-source-title")?.focus()}>Джерело й Gemini</button>
          <button type="button" className="news-editor-text-btn" onClick={() => document.getElementById("news-media-title")?.focus()}>Медіатека</button>
          <button type="button" className="news-editor-text-btn" onClick={() => document.getElementById("news-cover-title")?.focus()}>Обкладинка</button>
        </div>
      </header>

      {(feedback || operation || undo) && <div className={"news-editor-feedback" + (feedback?.error ? " is-error" : "")}>
        <span role={feedback?.error ? "alert" : "status"}>{operation || feedback?.text}</span>
        {undo && <button type="button" className="news-editor-text-btn" disabled={!!operation} onClick={() => {
          setEditor(undo); setUndo(null); setPreview(false); setSelected(null); setFeedback({ text: "Попередню версію чернетки відновлено." });
        }}>Повернути попередню чернетку</button>}
        {feedback?.error && feedback.text === ERRORS.edit_conflict && (
          <button type="button" className="news-editor-text-btn" onClick={() => {
            if (window.confirm("Завантажити свіжу версію і скасувати незбережені зміни?")) setLoadAttempt((value) => value + 1);
          }}>Завантажити свіжу версію</button>
        )}
      </div>}

      <fieldset className="news-editor-workspace" disabled={!!operation}>
        <div className="news-editor-column">
          <section className="adm-card news-editor-edition">
            <div className="news-editor-section-head">
              <h2>{preview ? "Перегляд матеріалу" : "Матеріал"}</h2>
              <div className="adm-lang-toggle" role="group" aria-label="Мова матеріалу">
                {Object.entries(EDITIONS).map(([key, label]) => (
                  <button key={key} type="button" className={key === lang ? "active" : ""} aria-pressed={key === lang} onClick={() => { setLang(key); setSelected(null); }}>{label}</button>
                ))}
              </div>
            </div>
            {!preview && <>
              <label className="adm-field">Заголовок {EDITIONS[lang]}
                <textarea className="news-editor-title" rows={2} maxLength={500} value={form["title" + suffix]} onChange={(e) => changeForm("title" + suffix, e.target.value)} />
              </label>
              <label className="adm-field">Короткий опис {EDITIONS[lang]}
                <textarea rows={2} maxLength={900} value={form["excerpt" + suffix]} onChange={(e) => changeForm("excerpt" + suffix, e.target.value)} />
              </label>
            </>}
          </section>

          {preview ? <StoryPreview editor={editor} lang={lang} /> : (
            <section className="adm-card news-editor-body">
              <div className="news-editor-section-head">
                <h2>Текст статті</h2>
                <span className="adm-hint">{wordCount} слів</span>
              </div>
              {!blocks.length && <p className="adm-hint">Додайте абзац або вставте фото чи відео з медіатеки.</p>}
              {blocks.map((block, index) => <BlockEditor key={block.id} block={block} index={index} total={blocks.length}
                selected={block.id === selected} cover={form.image}
                item={isMediaBlock(block) ? editor[block.type].find((item) => String(item.position) === block.position) : null}
                onSelect={() => setSelected(block.id)} onMove={(delta) => moveBlock(index, delta)}
                onDelete={() => { setSelected(null); setBlocks((current) => current.filter((item) => item.id !== block.id)); }}
                onChange={(fields) => setBlocks((current) => current.map((item) => item.id === block.id ? { ...item, ...fields } : item))} />)}
              <div className="news-editor-block-add">
                <button type="button" className="btn ghost" onClick={() => insertBlock(newsBlock("p"))}><PlusIcon /> Абзац</button>
                <button type="button" className="btn ghost" onClick={() => insertBlock(newsBlock("heading"))}><PlusIcon /> Підзаголовок</button>
                <button type="button" className="btn ghost" onClick={() => document.getElementById("news-media-title")?.focus()}><ImageIcon /> Медіатека</button>
                {selected && <button type="button" className="news-editor-text-btn" onClick={() => setSelected(null)}>Додавати в кінець</button>}
              </div>
            </section>
          )}
        </div>

        <aside className="news-editor-column">
          <section className="adm-card news-editor-side">
            <h2 id="news-source-title" tabIndex={-1}>Джерело й Gemini</h2>
            <label className="adm-field">URL першоджерела
              <input value={form.url} onChange={(e) => changeForm("url", e.target.value)} placeholder="https://…" maxLength={500} />
            </label>
            <div className="news-editor-inline">
              <button type="button" className="btn ghost" disabled={!form.url.trim()} onClick={sourceDraft}>
                <RefreshIcon size={15} /> Оновити з джерела
              </button>
              <button type="button" className="btn ghost news-editor-ai" disabled={prose.length < 120} onClick={geminiDraft}>
                <SparkleIcon size={15} /> Чернетка з Gemini
              </button>
            </div>
          </section>

          <section className="adm-card news-editor-side">
            <h2 id="news-cover-title" tabIndex={-1}>Обкладинка</h2>
            {form.image
              ? <img className="news-editor-cover" src={form.image} alt="Обкладинка новини" referrerPolicy="no-referrer" />
              : <button type="button" className="news-editor-cover-empty" onClick={() => coverInput.current?.click()}><ImageIcon /> Вибрати обкладинку</button>}
            <div className="news-editor-inline">
              <button type="button" className="btn ghost" onClick={() => coverInput.current?.click()}><UploadIcon size={15} /> Завантажити фото</button>
              {form.image && <button type="button" className="news-editor-text-btn" onClick={() => changeForm("image", "")}>Прибрати</button>}
            </div>
            <input type="file" aria-label="Файл обкладинки" accept="image/*" hidden ref={coverInput} onChange={(e) => {
              const files = [...e.target.files]; e.target.value = "";
              if (files.length) handleMedia("img", files, "", null, true);
            }} />
            <label className="adm-field">URL обкладинки
              <input value={form.image} onChange={(e) => changeForm("image", e.target.value)} placeholder="Або виберіть фото з медіатеки" maxLength={500} />
            </label>
          </section>

          <MediaLibrary editor={editor} lang={lang} onInsert={insertMedia} onCover={(src) => changeForm("image", src)}
            onDelete={deleteMedia} onMedia={handleMedia} working={!!operation} />

          <section className="adm-card news-editor-side">
            <h2>Деталі публікації</h2>
            <div className="adm-form-row">
              <label className="adm-field">Категорія
                <select value={form.category} onChange={(e) => changeForm("category", e.target.value)}>
                  {Object.entries(CATEGORIES).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                </select>
              </label>
              <label className="adm-field">Дата
                <input value={form.published_date} maxLength={60} placeholder="ДД.ММ.РРРР" onChange={(e) => changeForm("published_date", e.target.value)} />
              </label>
            </div>
            <label className="adm-field">Назва джерела<input value={form.source} maxLength={120} onChange={(e) => changeForm("source", e.target.value)} /></label>
            {!isNew && <label className="adm-field">Адреса статті<input value={form.slug} maxLength={200} onChange={(e) => changeForm("slug", e.target.value)} /></label>}
            {dirty && <button type="button" className="btn ghost" onClick={() => {
              if (window.confirm("Скасувати всі незбережені зміни?")) {
                setEditor(saved); setUndo(null); setSelected(null); setFeedback(null);
              }
            }}>Скасувати незбережені зміни</button>}
          </section>
        </aside>
      </fieldset>
    </form>
  );
}
