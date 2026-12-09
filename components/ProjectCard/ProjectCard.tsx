import Image from "next/image";
import styles from "./ProjectCard.module.css";

type ProjectCardProps = {
  anchor: string;
  title: string;
  description: string;
  technologies: string[];
  image?: string;
  link?: string;
  github?: string;
  label?: string;
  featured?: boolean;
};

export default function ProjectCard({
  anchor,
  title,
  description,
  technologies,
  image,
  link,
  github,
  label,
  featured
}: ProjectCardProps) {
  return (
    <article
      id={anchor}
      className={`${styles.card} ${featured ? styles.featured : ""}`}
    >
      <div className={styles.preview}>
        {image ? (
          <Image
            src={image}
            alt={`Prévia de ${title}`}
            fill
            sizes={
              featured
                ? "(min-width: 1440px) 825px, (min-width: 900px) 58vw, 92vw"
                : "(min-width: 1440px) 625px, (min-width: 640px) 45vw, 92vw"
            }
            className={styles.image}
          />
        ) : (
          <div className={styles.placeholder} aria-label="Prévia indisponível">
            <span aria-hidden="true">&lt;/&gt;</span>
            <small>{title}</small>
          </div>
        )}
      </div>
      <div className={styles.content}>
        <h3>{title}</h3>
        <p>{description}</p>
        <ul className={styles.technologies} aria-label="Tecnologias">
          {technologies.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
        <div className={styles.actions}>
          {link && (
            <a
              className={styles.primary}
              href={link}
              target="_blank"
              rel="noopener noreferrer"
            >
              {label || "Ver projeto"} ↗
            </a>
          )}
          {github && (
            <a
              className={styles.secondary}
              href={github}
              target="_blank"
              rel="noopener noreferrer"
            >
              Código-fonte ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
