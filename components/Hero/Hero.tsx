import Image from "next/image";
import { existsSync } from "node:fs";
import { join } from "node:path";
import Lighthouse from "./Lighthouse";
import styles from "./Hero.module.css";

const portrait = "/perfil.webp";

export default function Hero() {
  const hasPortrait = existsSync(
    join(process.cwd(), "public", portrait.slice(1))
  );

  return (
    <section className={`container ${styles.hero}`} aria-labelledby="nome">
      <div>
        <div className={styles.portrait}>
          {hasPortrait ? (
            <Image
              src={portrait}
              alt="Retrato de Gabriel Goldoni Flores"
              fill
              sizes="112px"
            />
          ) : (
            <span aria-hidden="true">GF</span>
          )}
        </div>
        <p className={styles.title}>Desenvolvedor de Software</p>
        <h1 id="nome">Gabriel Goldoni Flores</h1>
        <p className={styles.subtitle}>
          Desenvolvimento Web • Dados • Inteligência Artificial e Automação
        </p>
        <div className={styles.actions}>
          <a className={styles.action} href="#projetos">
            Ver projetos
          </a>
          <a className={styles.mediaAction} href="#midias">
            Vídeos e conteúdo
          </a>
        </div>
      </div>
      <Lighthouse />
    </section>
  );
}
