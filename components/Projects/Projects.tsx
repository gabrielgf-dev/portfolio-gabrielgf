import ProjectCard from "@/components/ProjectCard/ProjectCard";
import projects from "@/data/projects.json";
import { existsSync } from "node:fs";
import { join } from "node:path";
import ProjectGrid from "./ProjectGrid";
import styles from "./Projects.module.css";

export default function Projects() {
  return (
    <section id="projetos" className={styles.projects}>
      <header className={styles.header}>
        <span>TRABALHOS SELECIONADOS</span>
        <h2>Projetos</h2>
        <p>Aplicações web, dados e automação para necessidades reais.</p>
      </header>
      <ProjectGrid>
        {projects.map((project, index) => {
          const preview = `/previews/${project.id}.png`;
          const image = [preview, project.fallback].find(
            (candidate) =>
              candidate &&
              existsSync(join(process.cwd(), "public", candidate.slice(1)))
          );
          return (
            <ProjectCard
              key={project.id}
              {...project}
              anchor={`projeto-${project.id}`}
              image={image}
              featured={index === 0}
            />
          );
        })}
      </ProjectGrid>
    </section>
  );
}
