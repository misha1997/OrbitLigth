import { useTranslation } from "react-i18next";
import { useApi } from "../../hooks/useApi";
import { getMarsRovers } from "../../lib/api";
import MissionGallery from "./MissionGallery";

export default function MissionRoverImages({ mission }) {
  const { i18n } = useTranslation();
  const uk = i18n.language === "uk";
  const { data, loading } = useApi(getMarsRovers);
  const slug = mission === "perseverance" ? "mars-2020-perseverance" : "msl-curiosity";
  const source = `https://science.nasa.gov/mission/${slug}/raw-images/`;
  const recent = (data?.[mission] || []).filter(photo => photo.img_src && photo.earth_date);
  const items = [...new Map(recent.map(photo => [photo.img_src, photo])).values()].slice(0, 3).map(photo => ({
    id: photo.img_src,
    src: photo.img_src,
    title: photo.camera || (uk ? "Камера ровера" : "Rover camera"),
    date: [photo.earth_date, photo.sol == null ? null : `${uk ? "сол" : "sol"} ${photo.sol}`].filter(Boolean).join(" · "),
    credit: "NASA / JPL-Caltech",
    source,
  }));
  return <div className="mission-rover-images">
    <h3>{uk ? "Останні доступні кадри з камер" : "Latest available camera images"}</h3>
    {items.length > 0 && <>
      <p>{uk ? "Під кожним кадром вказано дату зйомки, яку надав архів." : "Each image shows the capture date supplied by the archive."}</p>
      <MissionGallery items={items.map(item => ({ ...item, credit: `${item.date} · ${item.credit}` }))} showHeading={false} />
    </>}
    {(loading || items.length === 0) && <p role="status">{loading
      ? (uk ? "Завантажуємо каталог знімків…" : "Loading the image catalog…")
      : (uk ? "На сайті зараз немає кадрів із цього каналу. Доступні знімки дивіться в архіві NASA." : "No images from this feed are available here. Browse released images in the NASA archive.")}</p>}
    <a className="section-link" href={source} target="_blank" rel="noopener noreferrer">{uk ? "Архів знімків NASA" : "NASA raw image archive"} ↗</a>
  </div>;
}
