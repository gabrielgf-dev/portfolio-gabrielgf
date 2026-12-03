import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer id="contato" className={`container ${styles.footer}`}>
      <h2>Contato</h2>
      <ul className={styles.links}>
        <li>
          <a href="mailto:gabrielgoldonif@gmail.com">
            gabrielgoldonif@gmail.com
          </a>
        </li>
        <li>
          <a href="https://github.com/gabrielgf-dev">GitHub</a>
        </li>
        <li>
          <a href="https://www.linkedin.com/in/gabriel-goldoni-flores-99a9173b4/">
            LinkedIn
          </a>
        </li>
      </ul>
      <p>© {new Date().getFullYear()} Gabriel Goldoni Flores</p>
    </footer>
  );
}
