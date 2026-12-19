import Image from "next/image";
import Link from "next/link";
import { SiteNavigation } from "@/components/layout/site-navigation";
import { Container } from "@/components/ui/container";
import styles from "./projects-page.module.css";

const projects = [
  {
    title: "NaboNær",
    href: "/projekter/nabonaer",
    image: "/images/nabonaer-featured-mockup.png",
    imageAlt: "NaboNær website vist på en bærbar computer",
    tags: ["UX/UI Design", "Konceptudvikling", "Prototyping"],
    description:
      "En digital platform, der gør det lettere for familier i lokalområdet at koordinere børneafhentning og hjælpe hinanden i hverdagen. Projektet har fokus på tryghed, samarbejde og stærkere lokale fællesskaber.",
  },
  {
    title: "TætPåNaturen",
    href: "/projekter/tatpanaturen",
    image: "/images/taetpanaturen-project-mockup.png",
    imageAlt: "TætPåNaturen website vist på en bærbar computer",
    tags: ["UX/UI Design", "Webdesign", "Responsivt design"],
    description:
      "En hjemmeside for begyndere, der ønsker at komme i gang med yoga i naturen på en enkel og budgetvenlig måde. Projektet fokuserer på at gøre yoga tilgængeligt gennem overskuelige guides, enkle øvelser og inspiration til at finde mere ro og nærvær i naturen.",
  },
  {
    title: "Den Låste Dør",
    href: "/projekter/den-last-dor",
    image: "/images/den-last-dor-project-mockup.png",
    imageAlt: "Den Låste Dør website vist på en bærbar computer",
    tags: ["UX/UI Design", "Brugervenlighed", "Tilgængelighed"],
    description:
      "Et gruppeprojekt om et interaktivt horror-event i København, hvor besøgende bliver en del af en uhyggelig fortælling. Projektet fokuserer på at skabe en engagerende digital oplevelse med særlig opmærksomhed på brugeroplevelse, kontraster og tilgængelighed.",
  },
] as const;

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  return (
    <article className={styles.projectCard}>
      <div className={styles.projectImage}>
        <Image
          src={project.image}
          alt={project.imageAlt}
          width={364}
          height={216}
          sizes="(max-width: 600px) 320px, (max-width: 1023px) 308px, 364px"
        />
      </div>
      <div className={styles.projectInfo}>
        <div className={styles.projectCopy}>
          <h2 className={styles.projectTitle}>{project.title}</h2>
          <div className={styles.tags} aria-label={`${project.title} fagområder`}>
            {project.tags.map((tag) => (
              <span className={styles.tag} key={tag}>{tag}</span>
            ))}
          </div>
          <p className={styles.description}>{project.description}</p>
        </div>
        <Link className={styles.projectLink} href={project.href}>
          Se projektet →
        </Link>
      </div>
    </article>
  );
}

export function ProjectsPage() {
  return (
    <div className={styles.page}>
      <SiteNavigation activeHref="/projekter" variant="projects" />
      <main>
        <Container className={styles.intro}>
          <span className={styles.accent} aria-hidden="true" />
          <h1 className={styles.heading}>Mine projekter</h1>
          <p className={styles.introduction}>
            Et udvalg af projekter, hvor jeg har arbejdet med digitalt design, brugeroplevelser og visuel formidling – fra idé og research til prototype og færdigt design.
          </p>
        </Container>
        <Container className={styles.projectGrid}>
          {projects.map((project) => <ProjectCard key={project.href} project={project} />)}
        </Container>
      </main>
    </div>
  );
}
