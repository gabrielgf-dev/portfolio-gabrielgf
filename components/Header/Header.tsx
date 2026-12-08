import Link from "next/link";
import styles from "./Header.module.css";

export default function Header({
  onMediaPage = false
}: {
  onMediaPage?: boolean;
}) {
  const home = onMediaPage ? "/" : "";

  return (
    <header className={`container ${styles.header}`}>
      <a href="#conteudo" className={styles.skip}>
        Pular para o conteúdo
      </a>
      <Link href={`${home}#nome`} className={styles.logo}>
        Gabriel GF
      </Link>

      <nav className={styles.nav} aria-label="Navegação principal">
        <Link href="/midias" aria-current={onMediaPage ? "page" : undefined}>
          Vídeos e conteúdo
        </Link>
        <Link href={`${home}#projetos`}>Projetos</Link>
        <Link href={`${home}#sobre`}>Sobre</Link>
        <a href="#contato">Contato</a>
      </nav>
    </header>
  );
}
