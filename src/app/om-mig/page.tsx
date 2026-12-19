import Image from "next/image";
import Link from "next/link";
import { SiteNavigation } from "@/components/layout/site-navigation";
import styles from "./om-mig-page.module.css";

const skills = ["Figma", "UX/UI", "Research", "Prototyping", "HTML & CSS", "AI-værktøjer"];

export default function AboutPage() {
  return (
    <main className={styles.page}>
      <SiteNavigation activeHref="/om-mig" variant="standard" />

      <div className={styles.canvas}>
        <section className={styles.intro} aria-labelledby="about-title">
          <span className={styles.accent} aria-hidden="true" />
          <h1 className={styles.title} id="about-title">Lidt om mig</h1>
          <p className={styles.subtitle}>
            Multimediedesignstuderende med interesse for Digital Product Design, UX/UI og teknologi.
          </p>
        </section>

        <section className={styles.profile} aria-labelledby="approach-title">
          <div className={styles.approach}>
            <h2 id="approach-title">Min tilgang</h2>
            <p>Brugercentreret design, kreativ problemløsning og nysgerrighed på teknologi.</p>
          </div>
          <figure className={styles.workspace}>
            <Image
              src="/images/seynab-portrait.jpg"
              alt="Portræt af Seynab Ali"
              fill
              priority
              sizes="(max-width: 600px) calc(100vw - 40px), (max-width: 1023px) 342px, 439px"
            />
          </figure>
        </section>

        <div className={styles.divider} aria-hidden="true" />

        <section className={styles.education} aria-labelledby="education-title">
          <h2 id="education-title">Uddannelse og erfaring</h2>
          <ul>
            <li>Multimediedesign – Zealand</li>
            <li>AI-træning og digitale arbejdsprocesser</li>
            <li>UX/UI, research og prototyping</li>
          </ul>
        </section>

        <section className={styles.skills} aria-labelledby="skills-title">
          <h2 id="skills-title">Kompetencer</h2>
          <ul className={styles.skillList}>
            {skills.map((skill) => <li key={skill}><span>{skill}</span></li>)}
          </ul>
        </section>

        <aside className={styles.contactCard} aria-labelledby="contact-title">
          <h2 id="contact-title">Lad os skabe noget sammen</h2>
          <p>Jeg er altid interesseret i at lære nyt og udvikle mine kompetencer.</p>
          <Link href="/kontakt">Kontakt mig →</Link>
        </aside>
      </div>
    </main>
  );
}
