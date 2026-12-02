import ProjectCard from "@/components/ProjectCard/ProjectCard";
import styles from "./Projects.module.css";

export default function Projects() {
  return (
    <section id="projetos" className={styles.projects}>
      <div className={styles.header}>
        <span>TRABALHOS SELECIONADOS</span>

        <h2>Projetos</h2>

        <p>
          Aplicações, landing pages e interfaces que eu fiz durante minha
          jornada como desenvolvedor front-end.
        </p>
      </div>

      <div className={styles.grid}>
        <ProjectCard
          title="Portifólio para Fotógrafo"
          description="Portifólio criado para fotógrafo possa expor seus porjetos e conteúdo de trabalho."
          technologies=""
          image="/"
          link=""
        />
      
        <ProjectCard
          title="Catálogo para Loja de Móveis"
          description="Catálogo feito para facilitar os pedidos de produtos promocionais através do WhatsApp."
          technologies=""
          image="/catalogo.png"
          link="https://catalogo-equimapestudantes.vercel.app"
        />

        <ProjectCard
          title="Portfólio para Psicóloga"
          description="Página feita para profissional da área da psicologia, contando um pouco sobre a profissional e suas informações de contato."
          technologies=""
          image="/portifoliopsi.png"
          link="https://portifolio-psifernandaflores.vercel.app"
        />

        <ProjectCard
          title="Cadastro para ONG Ambiental"
          description="Landing page para conscientização de coleta de lixo na cidade."
          technologies=""
          image="/cadastro.png"
          link="https://cadastro-delmarolinda.vercel.app"
        />
      </div>
    </section>
  );
}