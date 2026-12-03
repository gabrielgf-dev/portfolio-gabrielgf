import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={`container ${styles.header}`}>
      <a href="#conteudo" className={styles.skip}>
        Pular para o conteúdo
      </a>
      <a href="#nome" className={styles.logo}>
        Gabriel GF
      </a>

      <nav className={styles.nav} aria-label="Navegação principal">
        <a href="#projetos">Projetos</a>
        <a href="#sobre">Sobre</a>
        <a href="#contato">Contato</a>
      </nav>
    </header>
  );
}
