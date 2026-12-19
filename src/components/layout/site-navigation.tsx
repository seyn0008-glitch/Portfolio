import Link from "next/link";

const primaryLinks = [
  { href: "/", label: "Forside" },
  { href: "/projekter", label: "Projekter" },
  { href: "/om-mig", label: "Om mig" },
  { href: "/kontakt", label: "Kontakt" },
] as const;

type NavigationVariant = "standard" | "projects" | "home" | "case-study";

type SiteNavigationProps = {
  activeHref?: (typeof primaryLinks)[number]["href"];
  variant?: NavigationVariant;
};

export function SiteNavigation({
  activeHref,
  variant = "standard",
}: SiteNavigationProps) {
  if (variant === "case-study") {
    return (
      <header className="site-navigation site-navigation--case-study">
        <div className="site-container site-navigation__inner">
          <Link className="site-navigation__brand" href="/" aria-label="Seynab Ali, forside">
            Seynab Ali
          </Link>
          <Link className="site-navigation__back" href="/projekter">
            ← Alle projekter
          </Link>
        </div>
      </header>
    );
  }

  return (
      <header className={`site-navigation site-navigation--${variant}`}>
      <div className="site-container site-navigation__inner">
        <Link className="site-navigation__brand" href="/" aria-label="Seynab Ali, forside">
          {variant === "home" ? <><span>S</span>eynab Ali</> : "Seynab Ali"}
        </Link>

        <nav className="site-navigation__links" aria-label="Hovednavigation">
          {primaryLinks.map(({ href, label }) => (
            <Link
              aria-current={activeHref === href ? "page" : undefined}
              className="site-navigation__link"
              href={href}
              key={href}
            >
              {label}
            </Link>
          ))}
        </nav>

        {variant === "home" ? (
          <Link className="site-navigation__contact" href="/kontakt">
            Kontakt mig
          </Link>
        ) : null}
      </div>
    </header>
  );
}
