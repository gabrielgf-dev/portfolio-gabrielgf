import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>DEV.GABRIEL</div>

      <nav className={styles.nav}>
        <a href="#projetos">Projetos</a>
        <a href="#contato">Contato</a>
        <a
          href="https://github.com/gabrielgf-dev"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>
      </nav>
    </header>
  );
}