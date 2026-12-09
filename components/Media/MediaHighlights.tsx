import { getMedia } from "@/lib/media";
import MediaCard from "./MediaCard";
import MediaIntro from "./MediaIntro";
import styles from "./Media.module.css";

export default async function MediaHighlights() {
  const [featured, videos] = await Promise.all([
    getMedia("featured"),
    getMedia("video-covers")
  ]);
  const images = featured.items.filter((item) => item.kind === "image");

  return (
    <section
      id="midias"
      aria-labelledby="midias-titulo"
      className={`container ${styles.section}`}
    >
      <MediaIntro videos={videos.items} />
      {images.length > 0 && (
        <div className={`${styles.grid} ${styles.highlights}`}>
          {images.map((item) => (
            <MediaCard key={item.id} item={item} preview />
          ))}
        </div>
      )}
    </section>
  );
}
