import { useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, LayoutGrid } from "lucide-react";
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

const logos: Record<PortfolioHandle, string> = {
  trizenindia: "/clients/trizenindia.jpg",
  trizencommunity: "/clients/community.png",
  "extrahand.in": "/clients/extrahand.webp",
  trizenacademy: "/clients/academy.png",
  drstethos: "/clients/drstethos.png",
};

const filters = [
  { handle: "all" as const, label: "All work", count: portfolioPosts.length },
  ...clientHandles.map((handle) => ({
    handle,
    label: portfolioClients[handle],
    count: portfolioPosts.filter((post) => post.handle === handle).length,
  })),
];

const initialCount = 9;
const batchSize = 6;

// Some campaigns share an Instagram post. Show every distinct cover before repeating any.
const firstCovers = campaignImages.filter(
  (post, index) => campaignImages.findIndex((item) => item.src === post.src) === index,
);
const galleryPosts = [
  ...firstCovers,
  ...campaignImages.filter((post) => !firstCovers.includes(post)),
];

function WorkHero() {
  return (
    <section id="campaigns" className="scroll-mt-24 overflow-hidden bg-navy text-white">
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 py-14 sm:px-8 sm:py-16 md:grid-cols-2 md:gap-6 lg:gap-12 lg:px-12 lg:py-20 xl:py-24">
        <div className="relative z-10 text-center md:text-left">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-highlight">
            Our work
          </p>
          <h1 className="font-display text-[clamp(2rem,9.6vw,3.75rem)] font-extrabold leading-[1.08] tracking-[-0.045em] md:text-[clamp(2.25rem,5vw,4.5rem)]">
            Campaigns that <br />
            connect brands <br />
            <span className="text-highlight">with people.</span>
          </h1>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 max-[360px]:flex-col md:justify-start lg:mt-10 lg:gap-3">
            <Link
              to="/contact"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-3 text-[13px] font-bold text-white hover:bg-primary-hover max-[360px]:w-48 sm:text-sm lg:px-5"
            >
              Plan a campaign <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <a
              href="#creative-showcase"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/60 px-3 text-[13px] font-bold hover:border-white/70 hover:bg-white/10 max-[360px]:w-48 sm:text-sm lg:px-5"
            >
              Explore work <ArrowDown aria-hidden="true" className="size-4" />
            </a>
          </div>
        </div>
        <div className="relative isolate mx-auto flex w-full max-w-lg items-center justify-center md:max-w-none">
          <div
            aria-hidden="true"
            className="absolute -inset-x-1/3 -inset-y-1/2 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(37,75,238,0.22),transparent_68%)]"
          />
          <img
            src="/work/DerSe_MlOuM.webp"
            alt="DrStethos app for doctor jobs"
            width={640}
            height={640}
            className="w-[35%] shrink-0 -rotate-[9deg] rounded-xl object-contain shadow-2xl ring-1 ring-white/20 motion-safe:animate-[work-float_6s_ease-in-out_-2s_infinite] lg:rounded-2xl"
          />
          <img
            src="/work/DhVUuL7BBhV.jpg"
            alt="Trizen Academy final-year project advice"
            width={640}
            height={1138}
            fetchPriority="high"
            className="z-10 -mx-[3.5%] w-[36%] shrink-0 rounded-xl object-contain shadow-2xl ring-1 ring-white/25 motion-safe:animate-[work-float_7s_ease-in-out_infinite] lg:rounded-2xl"
          />
          <img
            src="/work/DhSmqr5iVeQ.jpg"
            alt="ExtraHand home cleaning in Warangal"
            width={640}
            height={800}
            className="w-[34%] shrink-0 rotate-[9deg] rounded-xl object-contain shadow-2xl ring-1 ring-white/20 motion-safe:animate-[work-float_6s_ease-in-out_-4s_infinite] lg:rounded-2xl"
          />
        </div>
      </div>
    </section>
  );
}

function OurWorkPage() {
  const [activeClient, setActiveClient] = useState<PortfolioHandle | "all">("all");
  const [limit, setLimit] = useState(initialCount);
  const visiblePosts =
    activeClient === "all"
      ? galleryPosts.slice(0, limit)
      : campaignImages.filter((post) => post.handle === activeClient);

  return (
    <PageFrame>
      <WorkHero />

      <section
        id="creative-showcase"
        aria-labelledby="portfolio-grid-heading"
        className="scroll-mt-24 mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20"
      >
        {/* Keep existing navigation links to the former brand section working. */}
        <div
          id="case-studies"
          className="scroll-mt-24 mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"
        >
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

        <div
          role="group"
          aria-label="Filter work by brand"
          className="mb-8 grid grid-cols-2 gap-2 max-[360px]:grid-cols-1 sm:flex sm:flex-wrap"
        >
          {filters.map(({ handle, label, count }) => (
            <button
              key={handle}
              type="button"
              aria-pressed={activeClient === handle}
              onClick={() => {
                setActiveClient(handle);
                if (handle === "all") setLimit(initialCount);
              }}
              className={`inline-flex min-h-12 items-center gap-1 rounded-full border px-2 py-2 text-left text-xs font-semibold transition-colors sm:gap-2 sm:px-3 sm:text-sm ${
                activeClient === handle
                  ? "border-trizen-blue bg-trizen-blue text-white"
                  : "border-border bg-white text-foreground hover:border-trizen-blue hover:bg-secondary"
              }`}
            >
              {handle === "all" ? (
                <LayoutGrid aria-hidden="true" className="size-4 shrink-0" />
              ) : (
                <img
                  src={logos[handle]}
                  alt=""
                  className="h-7 w-7 shrink-0 rounded-lg bg-white object-contain p-0.5 sm:w-10"
                />
              )}
              {label}
              <span
                className={`ml-auto min-w-5 rounded-full px-1 py-0.5 text-center text-xs tabular-nums sm:min-w-6 sm:px-1.5 ${
                  activeClient === handle ? "bg-primary-hover" : "bg-secondary text-trizen-blue"
                }`}
              >
                {count}
              </span>
            </button>
          ))}
        </div>

        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visiblePosts.map((post, index) => (
            <li
              key={`${post.href}-${post.title}`}
              className={
                index >= initialCount
                  ? "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-3 motion-safe:duration-500"
                  : undefined
              }
            >
              <a
                href={post.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${post.title} on Instagram`}
                className="group block overflow-hidden rounded-xl border border-border bg-white transition-shadow hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-trizen-blue focus-visible:ring-offset-2"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                  <img
                    src={post.src}
                    alt={post.title}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute right-3 top-3 inline-flex size-9 items-center justify-center rounded-full bg-white text-foreground opacity-0 shadow transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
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
        {activeClient === "all" && visiblePosts.length < galleryPosts.length && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setLimit((count) => count + batchSize)}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-7 text-sm font-bold text-white hover:bg-primary-hover"
            >
              Load More <ArrowDown aria-hidden="true" className="size-4" />
            </button>
          </div>
        )}
      </section>
    </PageFrame>
  );
}
