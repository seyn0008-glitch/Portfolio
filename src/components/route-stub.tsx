import { SiteNavigation } from "@/components/layout/site-navigation";

type NavigationVariant = "standard" | "projects" | "home" | "case-study";

type RouteStubProps = {
  title: string;
  activeHref?: "/" | "/projekter" | "/om-mig" | "/kontakt";
  navigation?: NavigationVariant;
};

export function RouteStub({
  title,
  activeHref,
  navigation = "standard",
}: RouteStubProps) {
  return (
    <>
      <SiteNavigation activeHref={activeHref} variant={navigation} />
      <main className="route-stub">
        <h1>{title}</h1>
      </main>
    </>
  );
}
