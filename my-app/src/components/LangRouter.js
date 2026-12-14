// Resolves a /:lang/<rest> URL to the right page component.
//
// The server (web/seo.py + web/app.py) already 301-redirects legacy unprefixed
// URLs and returns per-route meta + a real 404 for unknown slugs. This router
// runs only for /ua/... and /en/... paths: it maps the slug to the page by
// i18n name (via lib/seo.js nameFromPath), handles the news-article sub-route,
// and lazy-loads the page so heavy bundles (Leaflet/Chart.js/satellite.js)
// stay split per route.
import { useParams } from "react-router-dom";
import { lazy, Suspense } from "react";
import { nameFromPath } from "../lib/seo";
import NotFound from "../pages/NotFound";
import { getNewsBootstrap } from "../lib/news";
import NewsSkeleton from "./NewsSkeleton";
import { getConstellationBootstrap } from "../lib/constellationGuides";

const Home = lazy(() => import("../pages/Home"));
const Weather = lazy(() => import("../pages/Weather"));
const Iss = lazy(() => import("../pages/Iss"));
const Satellites = lazy(() => import("../pages/Satellites"));
const Meteors = lazy(() => import("../pages/Meteors"));
const Asteroids = lazy(() => import("../pages/Asteroids"));
const Events = lazy(() => import("../pages/Events"));
const DarkSky = lazy(() => import("../pages/DarkSky"));
const Launches = lazy(() => import("../pages/Launches"));
const Voyager = lazy(() => import("../pages/Voyager"));
const Comets = lazy(() => import("../pages/Comets"));
const Exoplanets = lazy(() => import("../pages/Exoplanets"));
const Constellations = lazy(() => import("../pages/Constellations"));
const ConstellationGuide = lazy(() => import("../pages/ConstellationGuide"));
const Mast = lazy(() => import("../pages/Mast"));
const Missions = lazy(() => import("../pages/Missions"));
const Hubble = lazy(() => import("../pages/Hubble"));
const Jwst = lazy(() => import("../pages/Jwst"));
const Roman = lazy(() => import("../pages/Roman"));
const Parker = lazy(() => import("../pages/Parker"));
const NewHorizons = lazy(() => import("../pages/NewHorizons"));
const Juno = lazy(() => import("../pages/Juno"));
const Chandra = lazy(() => import("../pages/Chandra"));
const Tess = lazy(() => import("../pages/Tess"));
const EuropaClipper = lazy(() => import("../pages/EuropaClipper"));
const Perseverance = lazy(() => import("../pages/Perseverance"));
const Cassini = lazy(() => import("../pages/Cassini"));
const OsirisRex = lazy(() => import("../pages/OsirisRex"));
const Gaia = lazy(() => import("../pages/Gaia"));
const Kepler = lazy(() => import("../pages/Kepler"));
const Spitzer = lazy(() => import("../pages/Spitzer"));
const Pioneer10 = lazy(() => import("../pages/Pioneer10"));
const Pioneer11 = lazy(() => import("../pages/Pioneer11"));
const Galileo = lazy(() => import("../pages/Galileo"));
const Curiosity = lazy(() => import("../pages/Curiosity"));
const Rosetta = lazy(() => import("../pages/Rosetta"));
const Dawn = lazy(() => import("../pages/Dawn"));
const Messenger = lazy(() => import("../pages/Messenger"));
const Magellan = lazy(() => import("../pages/Magellan"));
const BepiColombo = lazy(() => import("../pages/BepiColombo"));
const Hayabusa2 = lazy(() => import("../pages/Hayabusa2"));
const Swift = lazy(() => import("../pages/Swift"));
const Euclid = lazy(() => import("../pages/Euclid"));
const Soho = lazy(() => import("../pages/Soho"));
const Sdo = lazy(() => import("../pages/Sdo"));
const Fermi = lazy(() => import("../pages/Fermi"));
const LunarMission = lazy(() => import("../pages/LunarMission"));
const Gallery = lazy(() => import("../pages/Gallery"));
const Planetarium = lazy(() => import("../pages/Planetarium"));
const Mars = lazy(() => import("../pages/Mars"));
const Jupiter = lazy(() => import("../pages/Jupiter"));
const Mercury = lazy(() => import("../pages/Mercury"));
const Earth = lazy(() => import("../pages/Earth"));
const Venus = lazy(() => import("../pages/Venus"));
const Neptune = lazy(() => import("../pages/Neptune"));
const Saturn = lazy(() => import("../pages/Saturn"));
const Uranus = lazy(() => import("../pages/Uranus"));
const Galaxies = lazy(() => import("../pages/Galaxies"));
const Galaxy = lazy(() => import("../pages/Galaxy"));
const News = lazy(() => import("../pages/News"));
const NewsArticle = lazy(() => import("../pages/NewsArticle"));
const SolarSystem3D = lazy(() => import("../pages/SolarSystem3D"));
const Login = lazy(() => import("../pages/Login"));
const Register = lazy(() => import("../pages/Register"));
const Account = lazy(() => import("../pages/Account"));
const Deep = lazy(() => import("../pages/Deep"));

const PAGES = {
  home: Home,
  weather: Weather,
  iss: Iss,
  satellites: Satellites,
  meteors: Meteors,
  asteroids: Asteroids,
  events: Events,
  darksky: DarkSky,
  launches: Launches,
  voyager: Voyager,
  comets: Comets,
  exoplanets: Exoplanets,
  constellations: Constellations,
  mast: Mast,
  missions: Missions,
  hubble: Hubble,
  jwst: Jwst,
  roman: Roman,
  parker: Parker,
  newhorizons: NewHorizons,
  juno: Juno,
  chandra: Chandra,
  tess: Tess,
  europaclipper: EuropaClipper,
  perseverance: Perseverance,
  cassini: Cassini,
  osirisrex: OsirisRex,
  gaia: Gaia,
  kepler: Kepler,
  spitzer: Spitzer,
  pioneer10: Pioneer10,
  pioneer11: Pioneer11,
  galileo: Galileo,
  curiosity: Curiosity,
  rosetta: Rosetta,
  dawn: Dawn,
  messenger: Messenger,
  magellan: Magellan,
  bepicolombo: BepiColombo,
  hayabusa2: Hayabusa2,
  swift: Swift,
  euclid: Euclid,
  soho: Soho,
  sdo: Sdo,
  fermi: Fermi,
  lro: () => <LunarMission mission="lro" />,
  change4: () => <LunarMission mission="change4" />,
  gallery: Gallery,
  planetarium: Planetarium,
  mars: Mars,
  jupiter: Jupiter,
  mercury: Mercury,
  earth: Earth,
  venus: Venus,
  neptune: Neptune,
  saturn: Saturn,
  uranus: Uranus,
  galaxies: Galaxies,
  news: News,
  solarsystem3d: SolarSystem3D,
  login: Login,
  register: Register,
  account: Account,
  deep: Deep,
};

function NewsFallback({ article = false }) {
  const initial = getNewsBootstrap();
  return initial?.html ? <div dangerouslySetInnerHTML={{ __html: initial.html }} /> : <div className="wrap"><NewsSkeleton article={article} /></div>;
}

function Loading() {
  return <div style={{ height: "60vh" }} />;
}

function ConstellationFallback() {
  const initial = getConstellationBootstrap();
  return initial?.html ? <div dangerouslySetInnerHTML={{ __html: initial.html }} /> : <Loading />;
}

export default function LangRouter() {
  const { lang, "*": rest } = useParams();
  const resolved = nameFromPath(`/${lang || ""}/${rest || ""}`);

  if (resolved.name === "404") {
    return <NotFound />;
  }
  if (resolved.constellationSlug) {
    return <Suspense fallback={<ConstellationFallback />}>
      <ConstellationGuide key={resolved.constellationSlug} slug={resolved.constellationSlug} />
    </Suspense>;
  }
  if (resolved.name === "news" && resolved.articleSlug) {
    return (
      <Suspense fallback={<NewsFallback article />}>
        <NewsArticle key={`${lang}:${resolved.articleSlug}`} slug={resolved.articleSlug} />
      </Suspense>
    );
  }
  if (resolved.name === "galaxies" && resolved.galaxySlug) {
    return (
      <Suspense fallback={<Loading />}>
        <Galaxy slug={resolved.galaxySlug} />
      </Suspense>
    );
  }
  const Page = PAGES[resolved.name];
  if (!Page) return <NotFound />;
  return (
    <Suspense fallback={resolved.name === "news" ? <NewsFallback /> : resolved.name === "constellations" ? <ConstellationFallback /> : <Loading />}>
      <Page />
    </Suspense>
  );
}
