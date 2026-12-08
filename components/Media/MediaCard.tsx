import Image from "next/image";
import Link from "next/link";
import projects from "@/data/projects.json";
import type { MediaItem } from "@/lib/media";
import styles from "./Media.module.css";

export default function MediaCard({
  item,
  preview = false
}: {
  item: MediaItem;
  preview?: boolean;
}) {
  const anchor = `midia-${item.id}`;
  const project = projects.find(({ id }) => id === item.projectId);

  return (
    <article id={preview ? undefined : anchor} className={styles.card}>
      <div className={styles.frame}>
        {item.kind === "video" && !preview ? (
          <video
            src={item.fileUrl}
            poster={item.coverUrl}
            aria-labelledby={`${anchor}-titulo`}
            controls
            playsInline
            preload="none"
            crossOrigin="anonymous"
          >
            {item.captionsUrl && (
              <track
                kind="captions"
                src={item.captionsUrl}
                srcLang="pt-BR"
                label="Português"
                default
              />
            )}
          </video>
        ) : (
          <Image
            src={preview ? item.coverUrl : item.fileUrl}
            alt={item.kind === "image" && !preview ? (item.altText ?? "") : ""}
            fill
            unoptimized
            className={preview ? styles.cover : styles.image}
          />
        )}
      </div>

      <div className={styles.content}>
        <h3 id={preview ? undefined : `${anchor}-titulo`}>{item.title}</h3>
        <p>{item.description}</p>
        {preview && (
          <Link href={`/midias#${anchor}`}>
            {item.kind === "video" ? "Ver vídeo" : "Ver imagem"}
            <span className={styles.srOnly}> de {item.title}</span>
          </Link>
        )}
        {!preview && project && (
          <Link href={`/#projeto-${project.id}`}>Projeto {project.title}</Link>
        )}
      </div>
    </article>
  );
}
