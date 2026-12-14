import { useTranslation } from "react-i18next";
import { useLang } from "../../context/LanguageContext";
import { useApi } from "../../hooks/useApi";
import { getNews } from "../../lib/api";
import { pathFor } from "../../lib/seo";
import NewsCard from "../NewsCard";
import NewsSkeleton from "../NewsSkeleton";
import SectionHead from "../primitives/SectionHead";
import "../../styles/news.css";

const QUERIES = { parker: "Parker Solar Probe", newhorizons: "New Horizons", chandra: "Chandra", tess: "TESS", europaclipper: "Europa Clipper", soho: "SOHO", sdo: "Solar Dynamics Observatory" };
const MISSION_SEARCHES = {
  voyager: { terms: ["Voyager", "Вояджер"], context: /voyager|вояджер/i },
  hubble: { terms: ["Hubble", "Габбл"] },
  jwst: { terms: ["James Webb", "Джеймса Вебба", "JWST"] },
  roman: { terms: ["Nancy Grace Roman", "Ненсі Грейс Роман", "Roman Space Telescope"] },
  juno: { terms: ["Juno", "Юнона"], context: /jupiter|юпітер|junocam|jpl/i },
  euclid: { terms: ["Euclid", "Евклід"], context: /telescope|survey|esa|телескоп|огляд|єка/i },
  fermi: { terms: ["Fermi Gamma-ray", "телескоп Fermi", "Fermi LAT"], context: /gamma|гамма|telescope|телескоп/i },
  spitzer: { terms: ["Spitzer", "Спітцер"], context: /spitzer|спітцер/i },
  cassini: { terms: ["Cassini", "Кассіні"], context: /saturn|titan|enceladus|сатурн|титан|енцелад/i },
  osirisrex: { terms: ["OSIRIS-REx", "Bennu"], context: /osiris.rex|bennu|бенну/i },
  gaia: { terms: ["Gaia", "Гая"], context: /esa|astrometr|catalog|milky way|єка|астрометр|каталог|чумацьк/i },
  kepler: { terms: ["Kepler Space Telescope", "телескоп Кеплер", "Kepler mission"], context: /kepler|кеплер/i },
  pioneer10: { terms: ["Pioneer 10", "Піонер-10"] },
  pioneer11: { terms: ["Pioneer 11", "Піонер-11"] },
  galileo: { terms: ["Galileo spacecraft", "зонд Галілео", "Galileo mission"], context: /jupiter|jovian|юпітер/i },
  rosetta: { terms: ["Rosetta", "Розетта"], context: /67p|churyumov|philae|comet|комет|чурюмов/i },
  dawn: { terms: ["Dawn spacecraft", "Dawn mission", "зонд Dawn"], context: /ceres|vesta|церер|вест/i },
  curiosity: { terms: ["Curiosity", "К'юріосіті"], context: /mars|марс|gale|rover|ровер/i },
  perseverance: { terms: ["Perseverance", "Персеверанс"], context: /mars|марс|jezero|rover|ровер/i },
  lro: { terms: ["Lunar Reconnaissance Orbiter", "LROC", "LRO"], context: /lunar|moon|місяц|місячн/i },
  change4: { terms: ["Chang'e 4", "Chang’e 4", "Yutu-2", "Чан'е-4"] },
  swift: { terms: ["Neil Gehrels Swift", "обсерваторія Swift", "Swift Observatory", "Swift telescope"] },
  hayabusa2: { terms: ["Hayabusa2", "Hayabusa 2", "Хаябуса-2"] },
  bepicolombo: { terms: ["BepiColombo", "БепіКоломбо", "Бепі Коломбо"] },
  magellan: { terms: ["Magellan", "Магеллан"], context: /venus|венер/i },
  messenger: { terms: ["MESSENGER", "Мессенджер"], context: /mercury|меркур/i },
};

async function getMissionNews(lang, search) {
  const responses = await Promise.allSettled(search.terms.map(q => getNews(lang, { pageSize: 8, q })));
  const pages = responses.filter(response => response.status === "fulfilled");
  if (!pages.length) throw responses[0].reason;
  const unique = new Map();
  for (const { value } of pages) {
    for (const article of value.items || []) {
      if (search.context && !search.context.test(`${article.title} ${article.excerpt} ${article.summary} ${article.url}`)) continue;
      unique.set(article.id || article.url, article);
    }
  }
  const byDate = (first, second) => Date.parse(second.published_at || second.date || "") - Date.parse(first.published_at || first.date || "");
  return { items: [...unique.values()].sort(byDate).slice(0, 3) };
}

export default function MissionNews({ mission, embedded = false, title, language }) {
  const { t } = useTranslation();
  const { lang: siteLanguage } = useLang();
  const lang = language || siteLanguage;
  const ui = t("missionDetail.ui.news", { returnObjects: true });
  const search = MISSION_SEARCHES[mission];
  const query = search?.terms[0] || QUERIES[mission];
  const { data, loading, error, refetch } = useApi(
    () => search ? getMissionNews(lang, search) : getNews(lang, { page: 0, pageSize: 3, q: query }),
    { deps: [lang, query, search] }
  );
  const Wrapper = embedded ? "div" : "section";
  return <Wrapper className={embedded ? "mission-news-feed" : "section"} id={embedded ? undefined : "news"}><div className={embedded ? undefined : "wrap"}>
    {(!embedded || title) && <SectionHead eyebrow={embedded ? undefined : ui.eyebrow} title={title || `${ui.title} · ${query}`} linkTo={`${pathFor("news", lang)}?q=${encodeURIComponent(query)}`} linkLabel={ui.all} />}
    {loading ? <NewsSkeleton /> : error ? <div className="news-feedback" role="alert"><p>{ui.error}</p><button type="button" className="btn ghost" onClick={refetch}>{ui.retry}</button></div> : !data?.items?.length ? <div className="news-feedback" role="status">{ui.empty}</div> : <div className="news-list view-cards">{data.items.map(item => <NewsCard key={item.id || item.url} item={item} />)}</div>}
  </div></Wrapper>;
}
