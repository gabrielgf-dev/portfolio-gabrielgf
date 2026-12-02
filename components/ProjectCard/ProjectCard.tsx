"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import styles from "./ProjectCard.module.css";

type ProjectCardProps = {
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
  title,
  description,
  technologies,
  image,
  link,
  github,
  label,
  featured
}: ProjectCardProps) {
  const reducedMotion = useReducedMotion();
  return (
    <motion.article
      className={`${styles.card} ${featured ? styles.featured : ""}`}
      initial={false}
      whileHover={reducedMotion ? undefined : { y: -4 }}
    >
      <div className={styles.browser}>
        <div className={styles.bar}>
          <span className={styles.dots} aria-hidden="true">● ● ●</span>
          <span className={styles.domain}>{link ? new URL(link).hostname : "Código-fonte"}</span>
        </div>
        <div className={styles.preview}>
          {image ? (
            <Image
              src={image}
              alt={`Prévia de ${title}`}
              fill
              sizes={featured ? "(max-width: 768px) 100vw, 55vw" : "(max-width: 768px) 100vw, 45vw"}
              className={styles.image}
            />
          ) : (
            <div className={styles.placeholder} aria-label="Prévia indisponível">
              <span aria-hidden="true">&lt;/&gt;</span>
              <small>{title}</small>
            </div>
          )}
        </div>
      </div>
      <div className={styles.content}>
        <h3>{title}</h3>
        <p>{description}</p>
        <ul className={styles.technologies} aria-label="Tecnologias">
          {technologies.map((tech) => <li key={tech}>{tech}</li>)}
        </ul>
        <div className={styles.actions}>
          {link && <a className={styles.primary} href={link} target="_blank" rel="noopener noreferrer">{label || "Ver projeto"} ↗</a>}
          {github && <a className={styles.secondary} href={github} target="_blank" rel="noopener noreferrer">Código-fonte ↗</a>}
        </div>
      </div>
    </motion.article>
  );
}
