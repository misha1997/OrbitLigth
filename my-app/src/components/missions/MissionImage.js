import media from "../../data/missionMedia.json";

export default function MissionImage({ src, thumbnail = false, alt, loading = "lazy", ...props }) {
  const image = media[src];
  return <img {...props} alt={alt} src={image ? (thumbnail ? image.thumbnail : image.display) : src}
    srcSet={thumbnail && image ? `${image.thumbnail} ${image.thumbnailWidth || 480}w, ${image.display} ${image.displayWidth || 1280}w` : undefined}
    sizes={thumbnail ? "(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 360px" : undefined}
    loading={loading} decoding="async" width={image?.width} height={image?.height} />;
}
