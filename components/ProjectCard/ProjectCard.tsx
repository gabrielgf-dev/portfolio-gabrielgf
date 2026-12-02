"use client";

import { motion } from "motion/react";
import Image from "next/image";
import styles from "./ProjectCard.module.css";

type ProjectCardProps = {
  title: string;
  description: string;
  technologies: string;
  image: string;
  link: string;
};

export default function ProjectCard({
  title,
  description,
  technologies,
  image,
  link,
}: ProjectCardProps) {
  return (
    <motion.article
      className={styles.card}
      initial={{
        opacity: 0.2,
        scale: 0.9,
      }}
      whileInView={{
        opacity: 1,
        scale: 1,
      }}
      viewport={{
        once: false,
        amount: 0.6,
      }}
      transition={{
        duration: 0.5,
      }}
    >
      <div className={styles.avatar}>
        <Image
          src={image}
          alt={title}
          fill
          className={styles.avatarImage}
        />
      </div>

      <div className={styles.content}>
        <h3>{title}</h3>

        <p>{description}</p>

        <div className={styles.footer}>
          <span>{technologies}</span>

          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
          >
            Ver projeto
          </a>
        </div>
      </div>
    </motion.article>
  );
}