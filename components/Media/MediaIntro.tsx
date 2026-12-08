import Image from "next/image";
import Link from "next/link";
import type { MediaItem } from "@/lib/media";
import styles from "./MediaIntro.module.css";

export default function MediaIntro({
  gallery = false,
  videos = []
}: {
  gallery?: boolean;
  videos?: MediaItem[];
}) {
  const Heading = gallery ? "h1" : "h2";

  return (
    <div className={styles.intro}>
      <div className={styles.copy}>
        <Heading id={gallery ? undefined : "midias-titulo"}>
          Vídeos e conteúdo
        </Heading>
        <p>
          Produzo vídeos e conteúdo visual para apresentar projetos, produtos e
          processos.
        </p>
        {!gallery && (
          <Link className={styles.action} href="/midias">
            Explorar a galeria <span aria-hidden="true">↗</span>
          </Link>
        )}
      </div>
      {videos.length > 0 && (
        <ul className={styles.thumbnails} aria-label="Vídeos da galeria">
          {videos.map((video) => (
            <li key={video.id}>
              <Link
                className={styles.thumbnail}
                href={`/midias#midia-${video.id}`}
                aria-label={`Ver vídeo: ${video.title}`}
              >
                <span className={styles.frame}>
                  <Image src={video.coverUrl} alt="" fill unoptimized />
                  <span className={styles.play} aria-hidden="true" />
                </span>
                <span className={styles.videoTitle}>{video.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
