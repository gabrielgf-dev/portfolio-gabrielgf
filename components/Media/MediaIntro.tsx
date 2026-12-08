import Link from "next/link";
import styles from "./MediaIntro.module.css";

export default function MediaIntro({ gallery = false }: { gallery?: boolean }) {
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
      <div className={styles.scene} aria-hidden="true">
        <div className={styles.sun} />
        <div className={styles.sea} />
        <div className={styles.foam} />
        <div className={styles.shore} />
      </div>
    </div>
  );
}
