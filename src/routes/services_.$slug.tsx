import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { ContactButton, Eyebrow, PageFrame } from "@/components/marketing-site";
import { catalog, serviceFaqs } from "@/data/services";

export const Route = createFileRoute("/services_/$slug")({
  loader: ({ params }) =>
    catalog.find((service) => service.slug === params.slug) ??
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
  const service = Route.useLoaderData();
  const social = service.slug === "social-media";
  const faq = social
    ? serviceFaqs[4]
    : service.slug === "band-explorers"
      ? serviceFaqs[7]
      : serviceFaqs[1];
  return (
    <PageFrame>
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8">
        <Link
          to="/services"
          hash="services-grid"
          className="text-sm font-semibold text-trizen-blue"
        >
          ← All services
        </Link>
        <h1 className="mt-8 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-6xl">
          {service.name}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
          {service.description}
        </p>
        <section className="my-10 rounded-2xl border bg-white p-6 sm:p-8">
          <Eyebrow>Service details</Eyebrow>
          <h2 className="text-2xl font-bold">What we can deliver</h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2">
            {service.details.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-trizen-blue" />
                {item}
              </li>
            ))}
          </ul>
        </section>
        {social && (
          <section id="packages" className="mb-10 scroll-mt-24">
            <h2 className="mb-4 text-2xl font-bold">Social media packages</h2>
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                ["Presence", "₹12,999", "For consistent visibility"],
                ["Growth", "₹16,999", "For active audience growth"],
                ["Premium", "₹24,999", "For a more connected campaign"],
              ].map(([name, price, description]) => (
                <div key={name} className="rounded-xl border bg-white p-5">
                  <h3 className="font-bold">{name}</h3>
                  <p className="my-2 text-xl font-semibold text-trizen-blue">{price}/month</p>
                  <p className="text-sm">{description}</p>
                </div>
              ))}
            </div>
          </section>
        )}
        <details className="mb-8 border-y py-4">
          <summary className="cursor-pointer font-semibold">{faq[0]}</summary>
          <p className="mt-3 text-muted-foreground">{faq[1]}</p>
        </details>
        <ContactButton>Discuss this service</ContactButton>
      </div>
    </PageFrame>
  );
}
