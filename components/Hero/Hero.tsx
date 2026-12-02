import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.left}>
        <p className={styles.tag}>PORTFÓLIO FRONT-END</p>

        <h1>
          GABRIEL
          <br />
          FLORES
        </h1>

        <p className={styles.description}>
          Desenvolvendo interfaces modernas, responsivas e com foco em
          experiência do usuário.
        </p>

      </div>

      <div className={styles.right}>
        <div className={styles.visual}>
          <div className={styles.visual}>
  
</div>
        </div>
      </div>
    </section>
  );
}