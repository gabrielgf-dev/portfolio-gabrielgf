import ProjectCard from "@/components/ProjectCard/ProjectCard";
import projects from "@/data/projects.json";
import { existsSync } from "node:fs";
import { join } from "node:path";
import styles from "./Projects.module.css";

export default function Projects() {
  return (
    <section id="projetos" className={styles.projects}>
      <header className={styles.header}>
        <span>TRABALHOS SELECIONADOS</span>
        <h2>Projetos</h2>
        <p>Aplicações web, dados e automação para necessidades reais.</p>
      </header>
      <div className={styles.grid}>
        {projects.map((project, index) => {
          const preview = `/previews/${project.id}.png`;
          const image = existsSync(join(process.cwd(), "public", preview.slice(1)))
            ? preview
            : project.fallback;
          return (
            <ProjectCard
              key={project.id}
              {...project}
              image={image}
              featured={index === 0}
            />
          );
        })}
      </div>
    </section>
  );
}
