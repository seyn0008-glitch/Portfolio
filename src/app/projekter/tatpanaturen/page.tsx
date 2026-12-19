import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteNavigation } from "@/components/layout/site-navigation";
import { Container } from "@/components/ui/container";
import styles from "./tatpanaturen-page.module.css";

const laptopImage = "/images/taetpanaturen-case-study-laptop.png";

export const metadata: Metadata = {
  title: "TætPåNaturen — Seynab Ali",
  description:
    "En hjemmeside for begyndere, der ønsker at komme i gang med yoga i naturen på en enkel og budgetvenlig måde.",
};

const projectFacts = [
  { label: "Tema", value: "Tema 2" },
  { label: "Målgruppe", value: "Begyndere, der søger en enkel og budgetvenlig vej ind i yoga." },
  {
    label: "Min rolle og opgaver",
    value: "Projektets arbejdsområder er UX/UI, webdesign og responsivt design.",
  },
  { label: "Designområder", value: "UX/UI Design · Webdesign · Responsivt design" },
] as const;

const processSteps = [
  {
    number: "01",
    phase: "BEHOV",
    title: "En enkel start for begyndere",
    description: "Udgangspunktet er at fjerne praktiske og økonomiske barrierer for at prøve yoga udenfor.",
  },
  {
    number: "02",
    phase: "INDHOLD",
    title: "Guides, øvelser og inspiration",
    description:
      "Forsiden opdeler indholdet i tre spor, så man kan gå direkte til det, man har brug for.",
  },
  {
    number: "03",
    phase: "BRUGERFLADE",
    title: "Ro i form og indhold",
    description:
      "Naturfotos og en enkel hierarkisk opbygning giver øvelser og vejledning hver deres tydelige plads.",
  },
] as const;

const solutionDetails = [
  { title: "Handling", text: "Kom i gang giver begyndere et tydeligt sted at starte." },
  { title: "Information", text: "Guides, øvelser og inspiration præsenteres som separate indgange." },
  {
    title: "Visuel identitet",
    text: "Naturfotografier, grønne toner og lyse flader afspejler projektets fokus på ro.",
  },
] as const;

function SectionLabel({ children }: { children: string }) {
  return <p className={styles.label}>{children}</p>;
}

export default function TaetPaaNaturenProjectPage() {
  return (
    <div className={styles.page}>
      <SiteNavigation variant="case-study" />
      <main>
        <Container className={styles.hero}>
          <div className={styles.intro}>
            <div className={styles.titleBlock}>
              <SectionLabel>TEMA 02&nbsp; /&nbsp; CASE STUDY</SectionLabel>
              <h1 className={styles.title}>TætPåNaturen</h1>
            </div>
            <p className={styles.summary}>
              En hjemmeside for begyndere, der ønsker at komme i gang med yoga i naturen på en
              enkel og budgetvenlig måde. Projektet fokuserer på at gøre yoga tilgængeligt gennem
              overskuelige guides, enkle øvelser og inspiration til at finde mere ro og nærvær i
              naturen.
            </p>
          </div>
          <div className={styles.heroImageWell}>
            <div className={styles.heroImage}>
              <Image
                src={laptopImage}
                alt="TætPåNaturen-yogasiden vist på en bærbar computer"
                fill
                priority
                sizes="(max-width: 600px) 330px, (max-width: 1023px) 672px, 1008px"
              />
            </div>
          </div>
        </Container>

        <Container className={styles.sectionContainer}>
          <section className={styles.overview} aria-labelledby="overview-heading">
            <div className={styles.overviewIntro}>
              <SectionLabel>01&nbsp; /&nbsp; PROJEKTOVERSIGT</SectionLabel>
              <h2 id="overview-heading">Gør yoga i naturen tilgængelig for begyndere.</h2>
            </div>
            <dl className={styles.facts}>
              {projectFacts.map(({ label, value }) => (
                <div className={styles.fact} key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </Container>

        <Container className={styles.sectionContainer}>
          <section className={styles.process} aria-labelledby="process-heading">
            <div className={styles.sectionIntro}>
              <SectionLabel>02&nbsp; /&nbsp; DESIGNPROCES</SectionLabel>
              <h2 id="process-heading">Fra nysgerrighed til den første øvelse</h2>
              <p>
                Indholdet er organiseret omkring en enkel start, konkrete øvelser og inspiration til
                at finde mere ro i naturen.
              </p>
            </div>
            <div className={styles.steps}>
              {processSteps.map(({ number, phase, title, description }) => (
                <article className={styles.step} key={number}>
                  <div className={styles.stepMeta}>
                    <span className={styles.stepNumber}>{number}</span>
                    <span className={styles.phase}>{phase}</span>
                  </div>
                  <div className={styles.stepDivider} aria-hidden="true" />
                  <div className={styles.stepBody}>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </Container>

        <Container className={styles.sectionContainer}>
          <section className={styles.result} aria-labelledby="result-heading">
            <div className={styles.sectionIntro}>
              <SectionLabel>03&nbsp; /&nbsp; ENDELIGT RESULTAT</SectionLabel>
              <h2 id="result-heading">En rolig, overskuelig indgang til yoga i naturen</h2>
            </div>
            <div className={styles.resultContent}>
              <figure className={styles.detailFigure}>
                <div className={styles.detailWell}>
                  <div className={styles.detailCrop}>
                    <Image
                      src={laptopImage}
                      alt="Udsnit af TætPåNaturen-forsiden med yogaindhold og naturbilleder"
                      width={1630}
                      height={965}
                      sizes="(max-width: 600px) 332px, (max-width: 1023px) 406px, 796px"
                    />
                  </div>
                </div>
                <figcaption>Udsnit af projektets forside fra den eksisterende laptop-mockup.</figcaption>
              </figure>
              <dl className={styles.solutionDetails}>
                {solutionDetails.map(({ title, text }) => (
                  <div className={styles.solutionDetail} key={title}>
                    <dt>{title}</dt>
                    <dd>{text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        </Container>

        <Container className={styles.sectionContainer}>
          <footer className={styles.projectNavigation}>
            <Link className={styles.overviewLink} href="/projekter">
              ←&nbsp; Til projektoversigten
            </Link>
            <Link className={styles.nextLink} href="/projekter/den-last-dor">
              Næste projekt: Den Låste Dør&nbsp; →
            </Link>
          </footer>
        </Container>
      </main>
    </div>
  );
}
