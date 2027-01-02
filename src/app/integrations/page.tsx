import { trail } from "@/lib/crumbs";
import { toUrl } from "@/lib/urls";
import type { Metadata } from "next";
import { Container, JsonLd, PageHero } from "@/components/ui";
import { IntegrationsDirectory } from "@/components/integrations-directory";
import { DIRECTORY } from "@/content/integrations-directory";
import { SITE } from "@/lib/site";

const n = DIRECTORY.length;
const description = `Browse ${n} MyIQChecker integrations and connection points: the REST API and webhooks, CSV and magic-link invites, PDF reports, billing and security.`;

export const metadata: Metadata = {
  title: "Integrations Directory",
  description,
  alternates: { canonical: toUrl("/integrations") },
  openGraph: { title: "MyIQChecker Integrations", description, url: "/integrations" },
};

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "MyIQChecker Integrations",
    url: `${SITE.url}/integrations`,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: n,
      itemListElement: DIRECTORY.map((d, i) => ({ "@type": "ListItem", position: i + 1, name: d.name, url: `${SITE.url}${toUrl(d.href)}` })),
    },
  };
  return (
    <>
      <PageHero
        eyebrow="Integrations"
        title="MyIQChecker Integrations"
        intro={`${n} ways MyIQChecker connects to the rest of your work: a REST API and webhooks, CSV and magic-link invites, PDF reports, local-currency billing and data-residency options. Each links to its full page.`}
        crumbs={trail("/integrations", "Integrations")}
        topic="network"
      />
      <Container className="py-14">
        <IntegrationsDirectory />
      </Container>
      <JsonLd data={ld} />
    </>
  );
}
