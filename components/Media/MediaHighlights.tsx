import { getMedia } from "@/lib/media";
import MediaCard from "./MediaCard";
import MediaIntro from "./MediaIntro";
import styles from "./Media.module.css";

export default async function MediaHighlights() {
  const { items } = await getMedia(true);

  return (
    <section
      id="midias"
      aria-labelledby="midias-titulo"
      className={`container ${styles.section}`}
    >
      <MediaIntro />
      {items.length > 0 && (
        <div className={`${styles.grid} ${styles.highlights}`}>
          {items.map((item) => (
            <MediaCard key={item.id} item={item} preview />
          ))}
        </div>
      )}
    </section>
  );
}
