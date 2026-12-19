import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteNavigation } from "@/components/layout/site-navigation";
import { Container } from "@/components/ui/container";
import styles from "./nabonaer-page.module.css";

const laptopImage = "/images/nabonaer-featured-mockup.png";

export const metadata: Metadata = {
  title: "NaboNær — Seynab Ali",
  description:
    "En digital platform, der gør det lettere for familier i lokalområdet at koordinere børneafhentning og hjælpe hinanden i hverdagen.",
};

const projectFacts = [
  { label: "Tema", value: "Tema 1" },
  {
    label: "Målgruppe",
    value: "Familier i lokalområdet, der har brug for fleksibel hjælp til børneafhentning.",
  },
  { label: "Min rolle og opgaver", value: "Konceptudvikling, UX/UI-design og prototyping." },
  { label: "Designområder", value: "UX/UI Design · Konceptudvikling · Prototyping" },
] as const;

const processSteps = [
  {
    number: "01",
    phase: "BEHOV",
    title: "Et praktisk behov tæt på hjemmet",
    description:
      "Udgangspunktet er børneafhentning i hverdagen: Hvem i nærområdet kan hjælpe, når familiens aftaler ikke går op?",
  },
  {
    number: "02",
    phase: "KONCEPT",
    title: "Tryghed gennem lokale fællesskaber",
    description:
      "NaboNær samler idéen om at finde lokale forældre og organisere hjælp omkring et fælles behov.",
  },
  {
    number: "03",
    phase: "BRUGERFLADE",
    title: "En tydelig vej ind",
    description:
      "Forsiden kombinerer et genkendeligt hverdagsscenarie med to indgange: Kom i gang og Læs mere.",
  },
] as const;

const solutionDetails = [
  { title: "Handling", text: "Kom i gang er den fremhævede indgang til platformen." },
  { title: "Information", text: "Læs mere giver plads til at orientere sig, før man går videre." },
  {
    title: "Visuel identitet",
    text: "Grønne flader, varme accenter og et hverdagsfoto understreger tryghed og fællesskab.",
  },
] as const;

function SectionLabel({ children }: { children: string }) {
  return <p className={styles.label}>{children}</p>;
}

export default function NaboNaerProjectPage() {
  return (
    <div className={styles.page}>
      <SiteNavigation variant="case-study" />
      <main>
        <Container className={styles.hero}>
          <div className={styles.intro}>
            <div className={styles.titleBlock}>
              <SectionLabel>TEMA 01&nbsp; /&nbsp; CASE STUDY</SectionLabel>
              <h1 className={styles.title}>NaboNær</h1>
            </div>
            <p className={styles.summary}>
              En digital platform, der gør det lettere for familier i lokalområdet at koordinere
              børneafhentning og hjælpe hinanden i hverdagen. Projektet har fokus på tryghed,
              samarbejde og stærkere lokale fællesskaber.
            </p>
          </div>
          <div className={styles.heroImageWell}>
            <div className={styles.heroImage}>
              <Image
                src={laptopImage}
                alt="NaboNær-platformens forside vist på en bærbar computer"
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
              <h2 id="overview-heading">Gør det lettere at hjælpe hinanden i hverdagen.</h2>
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
              <h2 id="process-heading">Fra lokal hjælp til fælles aftaler</h2>
              <p>
                Tre designvalg knytter projektets idé om et trygt lokalt fællesskab til det, familier
                møder på forsiden.
              </p>
            </div>
            <div className={styles.steps}>
              {processSteps.map(({ number, phase, title, description }) => (
                <article className={styles.step} key={number}>
                  <div className={styles.stepMeta}>
                    <span className={styles.stepNumber}>{number}</span>
                    <span className={styles.phase}>{phase}</span>
                  </div>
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
              <h2 id="result-heading">En forside, der gør det let at tage første skridt</h2>
            </div>
            <div className={styles.resultContent}>
              <figure className={styles.detailFigure}>
                <div className={styles.detailWell}>
                  <div className={styles.detailCrop}>
                    <Image
                      src={laptopImage}
                      alt="Udsnit af NaboNær-forsidens handlinger og hverdagsfoto"
                      width={1629}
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
            <Link className={styles.nextLink} href="/projekter/tatpanaturen">
              Næste projekt: TætPåNaturen&nbsp; →
            </Link>
          </footer>
        </Container>
      </main>
    </div>
  );
}
