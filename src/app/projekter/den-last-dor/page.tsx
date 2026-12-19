import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteNavigation } from "@/components/layout/site-navigation";
import { Container } from "@/components/ui/container";
import styles from "./den-last-dor-page.module.css";

const laptopImage = "/images/den-last-dor-case-study-laptop.png";

export const metadata: Metadata = {
  title: "Den Låste Dør — Seynab Ali",
  description:
    "Et gruppeprojekt om et interaktivt horror-event i København, hvor besøgende bliver en del af en uhyggelig fortælling.",
};

const projectFacts = [
  { label: "Tema", value: "Tema 3" },
  {
    label: "Målgruppe",
    value: "Besøgende, der søger en interaktiv horroroplevelse i København.",
  },
  {
    label: "Min rolle og opgaver",
    value: "Gruppeprojekt. Min individuelle opgavefordeling er ikke dokumenteret her.",
  },
  { label: "Designområder", value: "UX/UI Design · Brugervenlighed · Tilgængelighed" },
] as const;

const processSteps = [
  {
    number: "01",
    phase: "IDÉ",
    title: "En fortælling, gæsten træder ind i",
    description:
      "Konceptet for det københavnske horror-event gør besøgende til deltagere i en interaktiv fortælling.",
  },
  {
    number: "02",
    phase: "VISUELT UDTRYK",
    title: "Uhygge uden at skjule information",
    description:
      "En mørk billedflade sætter tonen, mens lyse overskrifter og gule handlinger giver et klart hierarki.",
  },
  {
    number: "03",
    phase: "BRUGERFLADE",
    title: "Praktiske detaljer før valg",
    description:
      "Forsiden viser blandt andet deltagere, varighed og aldersgrænse, så gæsten kan orientere sig, inden de vælger.",
  },
] as const;

const solutionDetails = [
  { title: "Handling", text: "Vælg din oplevelse er tydeligt fremhævet i det mørke univers." },
  {
    title: "Information",
    text: "Praktiske detaljer om varighed, deltagerantal og alder er samlet under introduktionen.",
  },
  {
    title: "Visuel identitet",
    text: "Mørke blå toner og gule accenter adskiller fortælling og handling.",
  },
] as const;

function SectionLabel({ children }: { children: string }) {
  return <p className={styles.label}>{children}</p>;
}

export default function DenLastDorProjectPage() {
  return (
    <div className={styles.page}>
      <SiteNavigation variant="case-study" />
      <main>
        <Container className={styles.hero}>
          <div className={styles.intro}>
            <div className={styles.titleBlock}>
              <SectionLabel>TEMA 03&nbsp; /&nbsp; CASE STUDY</SectionLabel>
              <h1 className={styles.title}>Den Låste Dør</h1>
            </div>
            <p className={styles.summary}>
              Et gruppeprojekt om et interaktivt horror-event i København, hvor besøgende bliver en
              del af en uhyggelig fortælling. Projektet fokuserer på at skabe en engagerende digital
              oplevelse med særlig opmærksomhed på brugeroplevelse, kontraster og tilgængelighed.
            </p>
          </div>
          <div className={styles.heroImageWell}>
            <div className={styles.heroImage}>
              <Image
                src={laptopImage}
                alt="Den Låste Dør-horroroplevelse vist på en bærbar computer"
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
              <h2 id="overview-heading">Gør besøgende til en del af fortællingen.</h2>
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
              <h2 id="process-heading">Fra stemning til et tydeligt næste skridt</h2>
              <p>
                Projektet balancerer horrorfortællingen med et brugervenligt, overskueligt første møde
                med arrangementet.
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
              <h2 id="result-heading">En digital forside, der sætter scenen for eventet</h2>
            </div>
            <div className={styles.resultContent}>
              <figure className={styles.detailFigure}>
                <div className={styles.detailWell}>
                  <div className={styles.detailCrop}>
                    <Image
                      src={laptopImage}
                      alt="Udsnit af Den Låste Dørs mørke forside med den gule handlingsknap"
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
            <span className={styles.portfolioNote}>Seynab Ali · Portfolio</span>
          </footer>
        </Container>
      </main>
    </div>
  );
}
