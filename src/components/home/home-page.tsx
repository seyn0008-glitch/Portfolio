import Image from "next/image";
import { SiteNavigation } from "@/components/layout/site-navigation";
import { ButtonLink } from "@/components/ui/button-link";
import styles from "./home-page.module.css";

const projectTags = ["UX/UI Design", "Konceptudvikling", "Prototyping"];

export function HomePage() {
  return (
    <div className={styles.page}>
      <SiteNavigation activeHref="/" variant="home" />
      <main>
        <section className={styles.hero} aria-labelledby="home-title">
          <div className={styles.intro}>
            <h1 className={styles.title} id="home-title"><span>S</span>eynab Ali</h1>
            <p className={styles.eyebrow}>Multimediedesigner</p>
            <p className={styles.description}>
              Multimediedesigner med fokus på Digital Product Design, UX/UI og udvikling af brugervenlige digitale løsninger.
            </p>
            <div className={styles.actions}>
              <ButtonLink className={styles.primaryAction} href="/projekter" variant="home">
                <span>Se mine projekter</span>
                <Image src="/images/arrow-right.svg" alt="" width={51} height={48} className={styles.actionArrow} />
              </ButtonLink>
              <ButtonLink className={styles.secondaryAction} href="/om-mig" variant="outline">Om mig</ButtonLink>
            </div>
          </div>
          <Image
            className={styles.heroImage}
            src="/images/home-hero-still-life.png"
            alt="Kreativt arbejdsbord med skitsebog, farver og planter"
            width={419}
            height={383}
            priority
          />
        </section>

        <section className={styles.featured} aria-labelledby="featured-title">
          <Image className={styles.decorationVector} src="/images/home-decoration-vector.svg" alt="" width={482} height={334} />
          <Image className={styles.decorationCircle} src="/images/home-decoration-circle.svg" alt="" width={617} height={371} />
          <div className={styles.featureCopy}>
            <p className={styles.featureEyebrow}>FEATURED PROJECT</p>
            <h2 id="featured-title">NaboNær</h2>
            <p className={styles.featureDescription}>
              En digital platform, der gør det lettere for familier i lokalområdet at koordinere børneafhentning og hjælpe hinanden i hverdagen. Med fokus på tryghed, samarbejde og stærkere lokale fællesskaber.
            </p>
            <div className={styles.tags} aria-label="Projektområder">
              {projectTags.map((tag) => <span className={styles.tag} key={tag}>{tag}</span>)}
              <ButtonLink className={styles.moreProjects} href="/projekter" variant="home">Se flere projekter →</ButtonLink>
            </div>
          </div>
          <Image
            className={styles.featureImage}
            src="/images/nabonaer-featured-mockup.png"
            alt="NaboNær platform vist på en bærbar computer og mobiltelefon"
            width={444}
            height={263}
          />
        </section>
      </main>
    </div>
  );
}
