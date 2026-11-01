import { useId, useMemo, useRef, useState } from "react";
import { searchStars, starName } from "../lib/starSearch";

export default function StarSearch({ index, lang, onSelect, loading = false }) {
  const id = useId();
  const input = useRef(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const results = useMemo(() => searchStars(index, query), [index, query]);
  const expanded = open && query.trim().length >= 2;
  const en = lang === "en";
  const choose = star => {
    setQuery(starName(star, lang));
    setOpen(false);
    setActive(-1);
    onSelect(star);
  };
  return <div className="star-search" onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
  }}>
    <label htmlFor={id}>{en ? "Find a star by name" : "Пошук зірки за назвою"}</label>
    <div className="star-search-field">
      <input id={id} ref={input} type="search" role="combobox" autoComplete="off" spellCheck={false}
        placeholder={en ? "Sirius, Vega, Betelgeuse…" : "Сіріус, Вега, Бетельгейзе…"}
        value={query} aria-autocomplete="list" aria-expanded={expanded} aria-controls={`${id}-results`}
        aria-activedescendant={expanded && active >= 0 && results[active] ? `${id}-${active}` : undefined}
        onFocus={() => setOpen(true)} onChange={event => { setQuery(event.target.value); setActive(-1); setOpen(true); }}
        onKeyDown={event => {
          if (event.key === "Escape") { event.preventDefault(); event.stopPropagation(); setOpen(false); setActive(-1); }
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault(); setOpen(true);
            setActive(previous => !results.length ? -1 : previous < 0
              ? (event.key === "ArrowDown" ? 0 : results.length - 1)
              : (previous + (event.key === "ArrowDown" ? 1 : -1) + results.length) % results.length);
          }
          if (event.key === "Enter" && expanded && results.length) { event.preventDefault(); choose(results[active >= 0 ? active : 0]); }
        }} />
      {query && <button type="button" aria-label={en ? "Clear star search" : "Очистити пошук зірки"}
        onClick={() => { setQuery(""); setActive(-1); setOpen(false); input.current?.focus(); }}>×</button>}
    </div>
    {expanded && <div className="star-search-dropdown">
      <ul id={`${id}-results`} role="listbox" aria-label={en ? "Stars found" : "Знайдені зірки"}>
        {results.map((star, position) => <li key={`${star.catalog}-${star.id}`} id={`${id}-${position}`}
          role="option" aria-selected={position === active} onMouseDown={event => event.preventDefault()} onClick={() => choose(star)}>
          <span>{starName(star, lang)}{lang !== "en" && star.name_en && star.name_en !== star.name && <small> · {star.name_en}</small>}</span>
          <small>{star.bayer ? `${star.bayer} · ` : ""}{star.const} · {star.mag.toFixed(2)}m</small>
        </li>)}
      </ul>
      {!results.length && <p role="status">{loading ? (en ? "Loading stars…" : "Завантаження зірок…") :
        (en ? "No stars found. Try another name or spelling." : "Зірок не знайдено. Спробуй іншу назву або написання.")}</p>}
    </div>}
  </div>;
}
