import { notFound } from "next/navigation";
import ServicePageContent from "@/components/ServicePageContent";
import JsonLd from "@/components/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import {
  serviceSchema,
  faqSchema,
  breadcrumbSchema,
  localBusinessSchema,
  offerSchema,
} from "@/lib/schema";
import { getService } from "@/data/services";

const SLUG = "traitement-hydrofuge-toiture-bordeaux";
const service = getService(SLUG)!;

export const metadata = buildMetadata({
  title: service.title,
  description: service.metaDescription,
  path: `/${SLUG}`,
});

export default function Page() {
  if (!service) return notFound();
  return (
    <>
      <ServicePageContent service={service} />
      <JsonLd
        data={[
          localBusinessSchema(),
          serviceSchema({
            name: service.name,
            description: service.metaDescription,
            url: `/${SLUG}`,
          }),
          offerSchema({
            serviceName: service.name,
            description: service.metaDescription,
            url: `/${SLUG}`,
          }),
          faqSchema(service.faq),
          breadcrumbSchema([
            { name: "Accueil", path: "/" },
            { name: service.shortName, path: `/${SLUG}` },
          ]),
        ]}
      />
    </>
  );
}
