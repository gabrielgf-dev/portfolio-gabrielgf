import Header from "@/components/Header/Header";
import Hero from "@/components/Hero/Hero";
import Projects from "@/components/Projects/Projects";
import MediaHighlights from "@/components/Media/MediaHighlights";
import Footer from "@/components/Footer/Footer";
import styles from "./page.module.css";

const skills = {
  "Front-End":
    "HTML, CSS, JavaScript, TypeScript, React, Next.js, Vite, Styled Components, PWA e Context API",
  "Back-End": "Node.js, Express, REST API, JWT, CRUD, Axios e Multer",
  "Banco de dados": "SQL, PostgreSQL, SQLite e Supabase",
  "IA e automação": "Gemini API, Playwright, Node Cron e Sharp",
  "Produção de conteúdo":
    "Criação de vídeos e conteúdo visual para projetos, produtos e processos",
  "Ferramentas e práticas":
    "Git, GitHub, Vercel, npm, ESLint, Prettier, testes automatizados, armazenamento em nuvem e gerenciamento de variáveis de ambiente"
};

export default function Home() {
  return (
    <>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <MediaHighlights />
        <Projects />
        <section
          id="sobre"
          className={`container ${styles.about}`}
          aria-labelledby="sobre-titulo"
        >
          <h2 id="sobre-titulo">Sobre mim</h2>
          <p>
            Sou desenvolvedor de software com formação em Psicologia e
            experiência em coordenação de equipes, gestão e análise
            administrativa. Essa trajetória me ajuda a entender as necessidades
            das pessoas, mapear processos e traduzi-los em soluções de software.
          </p>
          <h3>Competências técnicas</h3>
          <dl className={styles.skills}>
            {Object.entries(skills).map(([category, technologies]) => (
              <div key={category}>
                <dt>{category}</dt>
                <dd>{technologies}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
      <Footer />
    </>
  );
}
