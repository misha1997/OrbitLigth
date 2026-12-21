// /admin/news — news list section of the admin dashboard (see
// AdminLayout.js for the shell/nav/gate this renders inside). Editing
// happens on its own full-page route (AdminNewsEditor.js) rather than a
// modal, so the body-text editors have room to breathe. A maintainer tool,
// not site content, so it's single-language (Ukrainian, matching the
// maintainer) rather than wired into i18n/seo.js.
//
// Gated twice: AdminLayout hides the UI client-side, and every /api/admin/*
// call is gated again server-side (web.auth.get_current_admin) — the client
// check is only ergonomics, never treat it as the real gate.
//
// Saving from the editor publishes the article to the site.
import { useCallback, useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { listNews, deleteNewsArticle } from "../../lib/adminApi";
import {
  SearchIcon, PencilIcon, TrashIcon, PlusIcon, ChevronLeftIcon, ChevronRightIcon,
  ImageIcon, ExternalLinkIcon,
} from "../../lib/adminIcons";
import "../../styles/admin.css";

const CATEGORIES = ["launches", "missions", "discoveries", "tech"];
const CATEGORY_LABELS = {
  launches: "Запуски", missions: "Місії", discoveries: "Відкриття", tech: "Технології",
};
const SOURCES = ["SpaceflightNow", "NASA", "ESA", "SpaceNews", "Universe Today", "OrbitLight"];
const STATUS_OPTIONS = [
  { value: "", label: "Усі статуси" },
  { value: "needs_translation", label: "Без перекладу UA" },
  { value: "short_body", label: "Порожній / короткий текст" },
  { value: "ai_pending", label: "Очікують ШІ" },
  { value: "ai_done", label: "Оброблені ШІ" },
];
const PAGE_SIZE = 30;

export default function AdminNews() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Math.max(1, Number(searchParams.get("page")) || 1);
  const q = searchParams.get("q") || "";
  const category = searchParams.get("category") || "";
  const source = searchParams.get("source") || "";
  const status = searchParams.get("status") || "";

  const [qInput, setQInput] = useState(q);
  const [rows, setRows] = useState([]);
  const [total, setTotal] = useState(0);
  const [listLoading, setListLoading] = useState(false);
  const [listError, setListError] = useState(null);
  const [busyId, setBusyId] = useState(null);

  const updateParams = useCallback((patch, { resetPage = true } = {}) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      for (const [key, val] of Object.entries(patch)) {
        if (val) next.set(key, String(val));
        else next.delete(key);
      }
      if (resetPage) next.delete("page");
      return next;
    }, { replace: true });
  }, [setSearchParams]);

  // Keep input in sync when navigating back/forward.
  useEffect(() => { setQInput(q); }, [q]);

  // Debounce typing into URL `q` param.
  useEffect(() => {
    const trimmed = qInput.trim();
    if (trimmed === q) return undefined;
    const id = setTimeout(() => updateParams({ q: trimmed }), 300);
    return () => clearTimeout(id);
  }, [qInput, q, updateParams]);

  const refresh = useCallback(() => {
    setListLoading(true);
    setListError(null);
    listNews({ page, pageSize: PAGE_SIZE, q, category, source, status })
      .then((data) => { setRows(data.articles); setTotal(data.total); })
      .catch((e) => setListError(e.message))
      .finally(() => setListLoading(false));
  }, [page, q, category, source, status]);

  useEffect(() => { refresh(); }, [refresh]);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const hasFilters = Boolean(q || category || source || status);

  const resetFilters = () => {
    setQInput("");
    setSearchParams({}, { replace: true });
  };

  const remove = async (id) => {
    if (!window.confirm("Видалити цю статтю назавжди?")) return;
    setBusyId(id);
    try {
      await deleteNewsArticle(id);
      refresh();
    } catch (e) {
      setListError(e.message);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="adm-page">
      <div className="adm-card adm-card-stack">
        <div className="adm-head">
          <div className="adm-head-title">
            <h1>Новини</h1>
            <span className="adm-hint">Знайдено: {total}</span>
          </div>
          <button className="btn primary" onClick={() => navigate("/admin/news/new")}>
            <PlusIcon size={15} /> Нова стаття
          </button>
        </div>

        <div className="adm-toolbar adm-toolbar-news">
          <div className="adm-search-wrap">
            <SearchIcon />
            <input
              className="adm-search"
              placeholder="Пошук за назвою, описом, slug, URL або #ID…"
              value={qInput}
              onChange={(e) => setQInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  updateParams({ q: qInput.trim() });
                } else if (e.key === "Escape" && qInput) {
                  setQInput("");
                  updateParams({ q: "" });
                }
              }}
            />
            {qInput && (
              <button
                type="button"
                className="adm-search-clear"
                title="Очистити пошук"
                aria-label="Очистити пошук"
                onClick={() => { setQInput(""); updateParams({ q: "" }); }}
              >
                ×
              </button>
            )}
          </div>
          <select aria-label="Категорія" value={category} onChange={(e) => updateParams({ category: e.target.value })}>
            <option value="">Усі категорії</option>
            {CATEGORIES.map((c) => <option key={c} value={c}>{CATEGORY_LABELS[c]}</option>)}
          </select>
          <select aria-label="Джерело" value={source} onChange={(e) => updateParams({ source: e.target.value })}>
            <option value="">Усі джерела</option>
            {SOURCES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          <select aria-label="Статус" value={status} onChange={(e) => updateParams({ status: e.target.value })}>
            {STATUS_OPTIONS.map((opt) => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
          </select>
          {hasFilters && (
            <button type="button" className="btn ghost adm-filter-reset" onClick={resetFilters}>
              Скинути
            </button>
          )}
        </div>

        {listError && <p className="adm-error">{listError}</p>}

        <div className="adm-list">
          {listLoading && <p className="adm-hint">Завантаження…</p>}
          {!listLoading && rows.length === 0 && <p className="adm-hint">Нічого не знайдено.</p>}
          {rows.map((a) => (
            <div className="adm-row" key={a.id}>
              {a.image
                ? <img className="adm-thumb" src={a.image} alt="" />
                : <div className="adm-thumb adm-thumb-ph adm-thumb-empty"><ImageIcon size={16} /></div>}
              <div className="adm-row-info">
                <button
                  type="button"
                  className="adm-row-title adm-row-title-btn"
                  onClick={() => navigate(`/admin/news/${a.id}`)}
                >
                  {a.title_uk || a.title}
                </button>
                <div className="adm-row-meta">
                  <span className="adm-slug">#{a.id}</span>
                  <span className={"adm-pill adm-cat-" + a.category}>{CATEGORY_LABELS[a.category] || a.category}</span>
                  {a.editorial_pending ? (
                    <span className="adm-pill adm-status-pending">Черга ШІ</span>
                  ) : a.has_ai ? (
                    <span className="adm-pill adm-status-ai">ШІ</span>
                  ) : null}
                  {a.has_full_body === false && <span className="adm-pill adm-status-warn">Короткий текст</span>}
                  {a.has_uk === false && <span className="adm-pill adm-status-warn">Без UA</span>}
                  <span>{a.source}</span>
                  {a.published_date && <span>{a.published_date}</span>}
                  <span className="adm-slug">/{a.slug}</span>
                </div>
              </div>
              <div className="adm-row-actions">
                {a.slug && (
                  <a
                    className="adm-icon-btn"
                    href={`/ua/novyny/${a.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Відкрити на сайті"
                  >
                    <ExternalLinkIcon />
                  </a>
                )}
                <button className="adm-icon-btn" title="Редагувати" disabled={busyId === a.id} onClick={() => navigate(`/admin/news/${a.id}`)}>
                  <PencilIcon />
                </button>
                <button className="adm-icon-btn adm-danger" title="Видалити" disabled={busyId === a.id} onClick={() => remove(a.id)}>
                  <TrashIcon />
                </button>
              </div>
            </div>
          ))}
        </div>

        {totalPages > 1 && (
          <div className="adm-pager">
            <button className="adm-icon-btn" disabled={page <= 1} onClick={() => updateParams({ page: page - 1 }, { resetPage: false })}><ChevronLeftIcon /></button>
            <span>Сторінка {page} з {totalPages} ({total})</span>
            <button className="adm-icon-btn" disabled={page >= totalPages} onClick={() => updateParams({ page: page + 1 }, { resetPage: false })}><ChevronRightIcon /></button>
          </div>
        )}
      </div>
    </div>
  );
}
