import Link from "next/link";
import { getMedia } from "@/lib/media";
import MediaCard from "./MediaCard";
import styles from "./Media.module.css";

export default async function MediaHighlights() {
  const { items } = await getMedia(true);
  if (items.length === 0) return null;

  return (
    <section
      id="midias"
      aria-labelledby="midias-titulo"
      className={`container ${styles.section}`}
    >
      <div className={styles.heading}>
        <h2 id="midias-titulo">Mídias</h2>
        <Link href="/midias">Ver todas as mídias</Link>
      </div>
      <div className={styles.grid}>
        {items.map((item) => (
          <MediaCard key={item.id} item={item} preview />
        ))}
      </div>
    </section>
  );
}
