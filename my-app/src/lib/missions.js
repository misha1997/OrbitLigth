// Space-probe/telescope registry for the Missions hub (/missions). Mirrors
// lib/planets.js's shape for the Planetarium hub: `labelKey`/`blurbKey`
// resolve via i18next; `to` is the i18n route name (only set for missions
// that already have a dedicated page); `disabled`
// entries render as non-clickable "coming soon" tiles. `status` is the
// mission's own real-world state (independent of whether this site has a
// page for it yet) — "active" | "ended" | "upcoming" | "unconfirmed".
export const MISSIONS = [
  {
    key: "voyager", labelKey: "nav.voyager", to: "voyager",
    disabled: false, type: "probe", status: "active", year: "1977",
    icon: "🛰️", accent: "#4FD1C5", img: "/voyager/images/voyager_probe.jpg",
    blurbKey: "missions.blurbs.voyager",
  },
  {
    key: "hubble", labelKey: "nav.hubble", to: "hubble",
    disabled: false, type: "telescope", status: "active", year: "1990",
    icon: "🔭", accent: "#E8B94D", img: "/hubble/images/hubble_telescope.jpg",
    blurbKey: "missions.blurbs.hubble",
  },
  {
    key: "jwst", labelKey: "nav.jwst", to: "jwst",
    disabled: false, type: "telescope", status: "active", year: "2021",
    icon: "🔭", accent: "#D9A066", img: "/jwst/images/jwst_telescope.jpg",
    blurbKey: "missions.blurbs.jwst",
  },
  {
    key: "roman", labelKey: "nav.roman", to: "roman",
    disabled: false, type: "telescope", status: "active", year: "2026",
    icon: "🔭", accent: "#9C8AD9", img: "/roman/images/roman_telescope.jpg",
    blurbKey: "missions.blurbs.roman",
  },
  {
    key: "newhorizons", labelKey: "missions.names.newhorizons", to: "newhorizons",
    disabled: false, type: "probe", status: "active", year: "2006",
    icon: "🛰️", accent: "#7FA8D9", img: "/newhorizons/images/newhorizons_probe.jpg",
    blurbKey: "missions.blurbs.newhorizons",
  },
  {
    key: "parker", labelKey: "missions.names.parker", to: "parker",
    disabled: false, type: "probe", status: "active", year: "2018",
    icon: "☀️", accent: "#E8834D", img: "/parker/images/parker_probe.jpg",
    blurbKey: "missions.blurbs.parker",
  },
  {
    key: "juno", labelKey: "missions.names.juno", to: "juno",
    disabled: false, type: "probe", status: "active", year: "2011",
    icon: "🛰️", accent: "#E8A374", img: "/juno/images/juno_probe.jpg",
    blurbKey: "missions.blurbs.juno",
  },
  {
    key: "chandra", labelKey: "missions.names.chandra", to: "chandra",
    disabled: false, type: "telescope", status: "active", year: "1999",
    icon: "🔭", accent: "#6A9CF2", img: "/chandra/images/chandra_probe.jpg",
    blurbKey: "missions.blurbs.chandra",
  },
  {
    key: "tess", labelKey: "missions.names.tess", to: "tess",
    disabled: false, type: "telescope", status: "active", year: "2018",
    icon: "🔭", accent: "#4FD1C5", img: "/tess/images/tess_probe.jpg",
    blurbKey: "missions.blurbs.tess",
  },
  {
    key: "europaclipper", labelKey: "missions.names.europaclipper", to: "europaclipper",
    disabled: false, type: "probe", status: "active", year: "2024",
    icon: "🛰️", accent: "#7FD9E8", img: "/europaclipper/images/europaclipper_probe.jpg",
    blurbKey: "missions.blurbs.europaclipper",
  },
  {
    key: "perseverance", labelKey: "missions.names.perseverance", to: "perseverance",
    disabled: false, type: "rover", status: "active", year: "2020",
    icon: "🚙", accent: "#E25C5C", img: "/perseverance/images/perseverance_rover.jpg",
    blurbKey: "missions.blurbs.perseverance",
  },
  {
    key: "cassini", labelKey: "missions.names.cassini", to: "cassini",
    disabled: false, type: "probe", status: "ended", year: "1997–2017",
    icon: "🛰️", accent: "#D9C29B", img: "/cassini/images/cassini_probe.jpg",
    blurbKey: "missions.blurbs.cassini",
  },
  {
    key: "osirisrex", labelKey: "missions.names.osirisrex", to: "osirisrex",
    disabled: false, type: "probe", status: "ended", year: "2016–2023",
    icon: "🛰️", accent: "#C9A876", img: "/osirisrex/images/preview.jpg",
    blurbKey: "missions.blurbs.osirisrex",
  },
  {
    // No `img` — Gaia is ESA, not NASA, so it isn't in images-api.nasa.gov
    // (the source every other entry's photo is mirrored from). Falls back
    // to the icon tile until an admin sets one via /admin/missions.
    key: "gaia", labelKey: "missions.names.gaia", to: "gaia",
    disabled: false, type: "telescope", status: "ended", year: "2013–2025",
    icon: "🔭", accent: "#B08FE0", img: "/gaia/images/gaia_telescope.jpg",
    blurbKey: "missions.blurbs.gaia",
  },
  {
    key: "kepler", labelKey: "missions.names.kepler", to: "kepler",
    disabled: false, type: "telescope", status: "ended", year: "2009–2018",
    icon: "🔭", accent: "#8A7DB0", img: "/kepler/images/preview.jpg",
    blurbKey: "missions.blurbs.kepler",
  },
  {
    key: "spitzer", labelKey: "missions.names.spitzer", to: "spitzer",
    disabled: false, type: "telescope", status: "ended", year: "2003–2020",
    icon: "🔭", accent: "#C46B4D", img: "/spitzer/images/preview.jpg",
    blurbKey: "missions.blurbs.spitzer",
  },
  {
    key: "pioneer10", labelKey: "missions.names.pioneer10", to: "pioneer10",
    disabled: false, type: "probe", status: "ended", year: "1972–2003",
    icon: "🛰️", accent: "#9C948B", img: "/pioneer10/images/preview.jpg",
    blurbKey: "missions.blurbs.pioneer10",
  },
  {
    key: "pioneer11", labelKey: "missions.names.pioneer11", to: "pioneer11",
    disabled: false, type: "probe", status: "ended", year: "1973–1995",
    icon: "🛰️", accent: "#9C948B", img: "/pioneer11/images/preview.jpg",
    blurbKey: "missions.blurbs.pioneer11",
  },
  {
    key: "galileo", labelKey: "missions.names.galileo", to: "galileo",
    disabled: false, type: "probe", status: "ended", year: "1989–2003",
    icon: "🛰️", accent: "#E8A374", img: "/galileo/images/preview.jpg",
    blurbKey: "missions.blurbs.galileo",
  },
  {
    key: "curiosity", labelKey: "missions.names.curiosity", to: "curiosity",
    disabled: false, type: "rover", status: "active", year: "2012",
    icon: "🚙", accent: "#E25C5C", img: "/curiosity/images/selfie.jpg",
    blurbKey: "missions.blurbs.curiosity",
  },
  {
    key: "rosetta", labelKey: "missions.names.rosetta", to: "rosetta",
    disabled: false, type: "probe", status: "ended", year: "2004–2016",
    icon: "🛰️", accent: "#9CCFD2", img: "/rosetta/images/comet.jpg",
    blurbKey: "missions.blurbs.rosetta",
  },
  {
    key: "dawn", labelKey: "missions.names.dawn", to: "dawn",
    disabled: false, type: "probe", status: "ended", year: "2007–2018",
    icon: "🛰️", accent: "#B8A5E3", img: "/dawn/images/ceres.jpg",
    blurbKey: "missions.blurbs.dawn",
  },
  {
    key: "messenger", labelKey: "missions.names.messenger", to: "messenger",
    disabled: false, type: "probe", status: "ended", year: "2004–2015",
    icon: "🛰️", accent: "#FCD34D", img: "/messenger/images/preview.jpg",
    blurbKey: "missions.blurbs.messenger",
  },
  {
    key: "magellan", labelKey: "missions.names.magellan", to: "magellan",
    disabled: false, type: "probe", status: "ended", year: "1989–1994",
    icon: "🛰️", accent: "#FBBF24", img: "/magellan/images/preview.jpg",
    blurbKey: "missions.blurbs.magellan",
  },
  {
    key: "bepicolombo", labelKey: "missions.names.bepicolombo", to: "bepicolombo",
    disabled: false, type: "probe", status: "active", year: "2018",
    icon: "🛰️", accent: "#38BDF8", img: "/bepicolombo/images/preview.jpg",
    blurbKey: "missions.blurbs.bepicolombo",
  },
  {
    key: "hayabusa2", labelKey: "missions.names.hayabusa2", to: "hayabusa2",
    disabled: false, type: "probe", status: "active", year: "2014–",
    icon: "🛰️", accent: "#F59E0B", img: "/hayabusa2/images/preview.jpg",
    blurbKey: "missions.blurbs.hayabusa2",
  },
  {
    key: "swift", labelKey: "missions.names.swift", to: "swift",
    disabled: false, type: "telescope", status: "ended", year: "2004–2026",
    icon: "🔭", accent: "#F43F5E", img: "/swift/images/preview.jpg",
    blurbKey: "missions.blurbs.swift",
  },
  {
    key: "euclid", labelKey: "missions.names.euclid", to: "euclid",
    disabled: false, type: "telescope", status: "active", year: "2023",
    icon: "🔭", accent: "#818CF8", img: "/euclid/images/preview.jpg",
    blurbKey: "missions.blurbs.euclid",
  },
  {
    key: "soho", labelKey: "missions.names.soho", to: "soho",
    disabled: false, type: "telescope", status: "active", year: "1995",
    icon: "☀️", accent: "#FCD34D", img: "/soho/images/preview.jpg",
    blurbKey: "missions.blurbs.soho",
  },
  {
    key: "sdo", labelKey: "missions.names.sdo", to: "sdo",
    disabled: false, type: "telescope", status: "active", year: "2010",
    icon: "☀️", accent: "#F59E0B", img: "/sdo/images/preview.jpg",
    blurbKey: "missions.blurbs.sdo",
  },
  {
    key: "fermi", labelKey: "missions.names.fermi", to: "fermi",
    disabled: false, type: "telescope", status: "active", year: "2008",
    icon: "🔭", accent: "#C084FC", img: "/fermi/images/preview.jpg",
    blurbKey: "missions.blurbs.fermi",
  },
  {
    key: "planck", labelKey: "missions.names.planck",
    disabled: true, type: "telescope", status: "ended", year: "2009–2013",
    icon: "🔭", accent: "#60A5FA", img: "/planck/images/preview.jpg",
    blurbKey: "missions.blurbs.planck",
  },
  {
    key: "wmap", labelKey: "missions.names.wmap",
    disabled: true, type: "probe", status: "ended", year: "2001–2010",
    icon: "🛰️", accent: "#3B82F6", img: "/wmap/images/preview.jpg",
    blurbKey: "missions.blurbs.wmap",
  },
  {
    key: "wise", labelKey: "missions.names.wise",
    disabled: true, type: "telescope", status: "ended", year: "2009–2024",
    icon: "🔭", accent: "#F87171", img: "/wise/images/preview.jpg",
    blurbKey: "missions.blurbs.wise",
  },
  {
    key: "opportunity", labelKey: "missions.names.opportunity",
    disabled: true, type: "rover", status: "ended", year: "2004–2018",
    icon: "🚙", accent: "#EF4444", img: "/opportunity/images/preview.jpg",
    blurbKey: "missions.blurbs.opportunity",
  },
  {
    key: "spirit", labelKey: "missions.names.spirit",
    disabled: true, type: "rover", status: "ended", year: "2004–2010",
    icon: "🚙", accent: "#DC2626", img: "/spirit/images/preview.jpg",
    blurbKey: "missions.blurbs.spirit",
  },
  {
    key: "viking", labelKey: "missions.names.viking",
    disabled: true, type: "probe", status: "ended", year: "1976–1982",
    icon: "🛰️", accent: "#FCA5A5", img: "/viking/images/preview.jpg",
    blurbKey: "missions.blurbs.viking",
  },
  {
    key: "huygens", labelKey: "missions.names.huygens",
    disabled: true, type: "probe", status: "ended", year: "2005",
    icon: "🛰️", accent: "#D9C29B", img: "/huygens/images/preview.jpg",
    blurbKey: "missions.blurbs.huygens",
  },
  {
    key: "lro", labelKey: "missions.names.lro", to: "lro",
    disabled: false, type: "probe", status: "active", year: "2009",
    icon: "🛰️", accent: "#D1D5DB", img: "/lro/images/preview.jpg",
    blurbKey: "missions.blurbs.lro",
  },
  {
    key: "akatsuki", labelKey: "missions.names.akatsuki",
    disabled: true, type: "probe", status: "ended", year: "2010–2025",
    icon: "🛰️", accent: "#FBBF24", img: "/akatsuki/images/preview.jpg",
    blurbKey: "missions.blurbs.akatsuki",
  },
  {
    key: "giotto", labelKey: "missions.names.giotto",
    disabled: true, type: "probe", status: "ended", year: "1985–1992",
    icon: "🛰️", accent: "#9CA3AF", img: "/giotto/images/preview.jpg",
    blurbKey: "missions.blurbs.giotto",
  },
  {
    key: "change4", labelKey: "missions.names.change4", to: "change4",
    disabled: false, type: "rover", status: "unconfirmed", year: "2018",
    icon: "🚙", accent: "#D1D5DB", img: "/change4/images/preview.jpg",
    blurbKey: "missions.blurbs.change4",
  },
  {
    key: "change6", labelKey: "missions.names.change6",
    disabled: true, type: "probe", status: "ended", year: "2024",
    icon: "🛰️", accent: "#E5E7EB", img: "/change6/images/preview.jpg",
    blurbKey: "missions.blurbs.change6",
  },
];


