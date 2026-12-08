import type { Metadata } from "next";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import MediaCard from "@/components/Media/MediaCard";
import MediaIntro from "@/components/Media/MediaIntro";
import styles from "@/components/Media/Media.module.css";
import { getMedia } from "@/lib/media";

export const metadata: Metadata = {
  title: "Vídeos e conteúdo | Gabriel Goldoni Flores",
  description:
    "Imagens, vídeos e demonstrações produzidos por Gabriel Goldoni Flores."
};

export default async function MediaPage() {
  const { status, items } = await getMedia();

  return (
    <>
      <Header onMediaPage />
      <main
        id="conteudo"
        tabIndex={-1}
        className={`container ${styles.section} ${styles.page}`}
      >
        <MediaIntro gallery />
        {items.length > 0 ? (
          <div className={styles.grid}>
            {items.map((item) => (
              <MediaCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <p className={styles.empty}>
            {status === "unavailable"
              ? "As mídias estão temporariamente indisponíveis."
              : "As mídias publicadas aparecerão aqui."}
          </p>
        )}
      </main>
      <Footer />
    </>
  );
}
