import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";

import { PageFrame } from "@/components/marketing-site";
import {
  campaignImages,
  portfolioClients,
  portfolioPosts,
  type PortfolioHandle,
} from "@/data/portfolio";

export const Route = createFileRoute("/our-work")({
  component: OurWorkPage,
  head: () => ({
    meta: [
      { title: "Our Work | Trizen Marketing" },
      {
        name: "description",
        content:
          "Explore campaign highlights created for brands across communities, education, healthcare, and local services.",
      },
      { property: "og:title", content: "Our Work | Trizen Marketing" },
      {
        property: "og:description",
        content:
          "Explore campaign highlights created for brands across communities, education, healthcare, and local services.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

const clientHandles = [...new Set(portfolioPosts.map((post) => post.handle))];

function OurWorkPage() {
  const [activeClient, setActiveClient] = useState<PortfolioHandle | "all">("all");
  const visiblePosts = campaignImages.filter(
    (post) => activeClient === "all" || post.handle === activeClient,
  );

  return (
    <PageFrame>
      <section className="bg-foreground text-background">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1fr_auto] lg:items-end lg:px-12 lg:py-24">
          <div className="max-w-4xl">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-background/70">
              Our work
            </p>
            <h1 className="font-display text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Campaigns that connect brands with people.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-background/70 sm:text-lg sm:leading-8">
              A selection of work across communities, education, healthcare, and local services.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex h-12 items-center justify-center gap-2 justify-self-start rounded-md bg-background px-5 text-sm font-bold text-foreground transition-transform hover:-translate-y-0.5 lg:justify-self-end"
          >
            Plan a campaign <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
          <div className="flex gap-10 border-t border-background/20 pt-5 lg:col-span-2">
            <div>
              <p className="font-display text-3xl font-extrabold">{portfolioPosts.length}</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-background/60">
                Featured posts
              </p>
            </div>
            <div>
              <p className="font-display text-3xl font-extrabold">{clientHandles.length}</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-background/60">
                Brands
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="portfolio-grid-heading"
        className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20"
      >
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-trizen-blue">
              Campaign highlights
            </p>
            <h2
              id="portfolio-grid-heading"
              className="font-display text-3xl font-extrabold sm:text-4xl"
            >
              Work made for real audiences.
            </h2>
          </div>
          <p className="text-sm font-semibold text-muted-foreground" aria-live="polite">
            Showing {visiblePosts.length} of {portfolioPosts.length} posts
          </p>
        </div>

        <div role="group" aria-label="Filter work by brand" className="mb-8 flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={activeClient === "all"}
            onClick={() => setActiveClient("all")}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
              activeClient === "all"
                ? "border-foreground bg-foreground text-background"
                : "border-border bg-background text-foreground hover:bg-secondary"
            }`}
          >
            All work
          </button>
          {clientHandles.map((handle) => (
            <button
              key={handle}
              type="button"
              aria-pressed={activeClient === handle}
              onClick={() => setActiveClient(handle)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                activeClient === handle
                  ? "border-foreground bg-foreground text-background"
                  : "border-border bg-background text-foreground hover:bg-secondary"
              }`}
            >
              {portfolioClients[handle]}
            </button>
          ))}
        </div>

        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visiblePosts.map((post, index) => (
            <li key={`${post.image}-${post.title}`}>
              <a
                href={post.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${post.title} on Instagram`}
                className="group block overflow-hidden rounded-xl border border-border bg-background transition-shadow hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-trizen-blue focus-visible:ring-offset-2"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                  <img
                    src={post.src}
                    alt={post.title}
                    loading={index < 6 ? "eager" : "lazy"}
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute right-3 top-3 inline-flex size-9 items-center justify-center rounded-full bg-background text-foreground opacity-0 shadow transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                  </span>
                </div>
                <div className="flex min-h-28 items-start justify-between gap-4 p-5">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-trizen-blue">
                      {portfolioClients[post.handle]}
                    </p>
                    <h3 className="mt-2 font-display text-lg font-bold leading-snug text-foreground">
                      {post.title}
                    </h3>
                  </div>
                  <span className="pt-0.5 text-xs font-semibold text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </PageFrame>
  );
}
