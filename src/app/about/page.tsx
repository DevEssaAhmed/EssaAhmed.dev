import AboutPage from "./AboutPage";
import { buildPageMetadata } from "@/lib/metadata";
import { getPublicSiteShellData } from "@/lib/site-data";

export const revalidate = 120;

export const metadata = buildPageMetadata({
  title: "About",
  description:
    "Learn about Essa Ahmed, an Industrial & Systems Engineer specializing in Workflow Automation, Supply Chain S&OP & Decision Analytics.",
  path: "/about",
});

export default async function Page() {
  const { profile: data, availability } = await getPublicSiteShellData();

  const person: any = data || {};
  const sameAs = Array.from(
    new Set(
      [
        person.github_url,
        person.linkedin_url,
        person.website_url,
        "https://github.com/DevEssaAhmed",
        "https://www.linkedin.com/in/essa-ahmed/",
      ].filter(
        (value): value is string =>
          typeof value === "string" && value.startsWith("https://")
      )
    )
  );
  const profileJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": "https://essaahmed.dev/about#profile",
    url: "https://essaahmed.dev/about",
    name: "About " + (person.name || "Essa Ahmed"),
    mainEntity: {
      "@type": "Person",
      "@id": "https://essaahmed.dev/#person",
      name: person.name || "Essa Ahmed",
      url: "https://essaahmed.dev/about",
      ...(person.title ? { jobTitle: person.title } : {}),
      description:
        person.bio ||
        "Workflow Automation, Supply Chain S&OP & Decision Analytics",
      sameAs,
      image: "https://essaahmed.dev/avatar-3d-persona.png",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(profileJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <AboutPage
        initialProfile={data || undefined}
        hasProjects={availability.projectsCount > 0}
      />
    </>
  );
}

