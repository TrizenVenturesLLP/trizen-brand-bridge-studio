import { createFileRoute, notFound } from "@tanstack/react-router";

import { ServiceDetailPage } from "@/components/service-detail";
import { serviceDetails } from "@/data/service-details";
import { catalog } from "@/data/services";
const slugAliases: Record<string, string> = {
  "social-media-marketing": "social-media",
  "photography-video-production": "photography-video",
  "whatsapp-marketing": "whatsapp-marketing",
  "email-sms-marketing": "email-sms",
  "marketing-strategy-analytics": "strategy-analytics",
};

export const Route = createFileRoute("/services_/$slug")({
  loader: ({ params }) =>
    catalog.find((service) => service.slug === (slugAliases[params.slug] ?? params.slug)) ??
    (() => {
      throw notFound();
    })(),
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.name ?? "Services"} | Trizen Marketing` },
      { name: "description", content: loaderData?.description },
    ],
  }),
  component: ServiceDetail,
});

function ServiceDetail() {
  const { slug } = Route.useLoaderData();
  const service = serviceDetails.find((item) => item.slug === slug);
  if (!service) throw notFound();
  return <ServiceDetailPage key={slug} service={service} />;
}
