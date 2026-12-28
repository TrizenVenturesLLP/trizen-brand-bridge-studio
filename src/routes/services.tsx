import { useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Camera,
  ChartColumn,
  Check,
  ChevronDown,
  Compass,
  FilePenLine,
  Mail,
  MapPin,
  Megaphone,
  MessageCircle,
  Mic,
  Network,
  Search,
  Send,
  SlidersHorizontal,
  Target,
  UsersRound,
  Workflow,
} from "lucide-react";
import { Eyebrow, PageFrame } from "@/components/marketing-site";
import { catalog, featured, processSteps, serviceFaqs } from "@/data/services";
import { campaignImages, portfolioClients } from "@/data/portfolio";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Marketing Services | Trizen Marketing" },
      {
        name: "description",
        content:
          "Explore SEO, social media, performance marketing, WhatsApp campaigns, local promotions and live experiences for your business.",
      },
    ],
  }),
  component: ServicesPage,
});

const icons = [
  Search,
  UsersRound,
  Target,
  Megaphone,
  FilePenLine,
  Camera,
  MessageCircle,
  Mail,
  Workflow,
  MapPin,
  Mic,
  ChartColumn,
];
const processIcons = [Compass, Search, Network, FilePenLine, Send, SlidersHorizontal];
const filters = [
  "All Work",
  "Social Media",
  "Photography",
  "Reels & Videos",
  "Advertising Campaigns",
  "Influencer Marketing",
  "Live Performances",
];
const categories = [
  "Reels & Videos",
  "Social Media",
  "Advertising Campaigns",
  "Reels & Videos",
  "Social Media",
  "Advertising Campaigns",
];
const descriptions = [
  "A short creative about missed customer calls for Trizen India.",
  "Highlights from Trizen Community’s astronomy event.",
  "A local promotion introducing home cleaning services in Warangal.",
  "Project-selection guidance for final-year students.",
  "A recruitment creative introducing doctors to hospital opportunities.",
  "A Telugu-language promotion for local home services in Kakinada.",
];
const width = "mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12";
const section = width + " py-14 lg:py-20";
const heading =
  "max-w-3xl text-balance text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl";
const primary =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-trizen-blue px-5 text-sm font-bold text-white shadow-sm hover:brightness-95";
const secondary =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 text-sm font-bold text-slate-900 hover:bg-blue-50";
const textLink =
  "inline-flex min-h-11 items-center gap-2 text-sm font-bold text-trizen-blue underline-offset-4 hover:underline";

function Points({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-2 text-sm leading-6">
          <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-trizen-blue" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function FeatureVisual({ index }: { index: number }) {
  if (index === 0)
    return (
      <div className="flex min-h-80 items-center justify-center gap-3 overflow-hidden rounded-3xl bg-indigo-50 p-6">
        {["DhSmqr5iVeQ.jpg", "DhVUuL7BBhV.jpg"].map((file, i) => (
          <div
            key={file}
            className={
              "w-2/5 max-w-36 overflow-hidden rounded-[1.5rem] border-[5px] border-slate-900 bg-white shadow-xl " +
              (i ? "rotate-3 translate-y-3" : "-rotate-3 -translate-y-3")
            }
          >
            <img
              src={"/work/" + file}
              loading="lazy"
              alt={i ? "Trizen Academy project guidance post" : "ExtraHand home cleaning creative"}
              className="aspect-[9/16] w-full object-contain"
            />
          </div>
        ))}
      </div>
    );
  if (index === 1)
    return (
      <figure className="rounded-3xl border border-blue-100 bg-blue-50 p-4 sm:p-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <figcaption>
              <p className="font-bold">Campaign performance</p>
              <p className="mt-1 text-xs text-slate-500">Illustrative data · Enquiries by week</p>
            </figcaption>
            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-trizen-blue">+32%</span>
          </div>
          <div className="mt-6 space-y-4">
            {[['Week 1', 12], ['Week 2', 18], ['Week 3', 16], ['Week 4', 24]].map(([week, value]) => (
              <div key={String(week)}>
                <div className="mb-2 flex items-center justify-between text-xs font-semibold text-slate-600">
                  <span>{week}</span><span>{value} enquiries</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-blue-50">
                  <div className="h-full rounded-full bg-trizen-blue" style={{ width: `${Number(value) / 24 * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 border-t pt-5">
            <div><p className="text-xs text-slate-500">Total enquiries</p><p className="mt-1 text-2xl font-extrabold">70</p></div>
            <div><p className="text-xs text-slate-500">Best week</p><p className="mt-1 text-2xl font-extrabold">Week 4</p></div>
          </div>
        </div>
      </figure>
    );
  return (
    <div className="rounded-3xl border border-emerald-100 bg-emerald-50 p-5 sm:p-7">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold">Trizen Dialog</p>
            <p className="mt-1 text-xs text-slate-500">Campaign performance overview</p>
          </div>
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">Live</span>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3">
          {[["Messages sent", "100"], ["Delivery rate", "98.0%"], ["Read rate", "75.0%"], ["Events ingested", "12"]].map(([label, value]) => (
            <div key={label} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-semibold text-slate-500">{label}</p>
              <p className="mt-2 text-2xl font-extrabold tracking-tight">{value}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-xl bg-[#101b38] p-4 text-sm text-white">
          <p className="font-bold">Sample WhatsApp message</p>
          <p className="mt-1 text-white/75">Hi Priya, thanks for your enquiry. Would you like to see this month’s offers?</p>
        </div>
      </div>
    </div>
  );
}

function Portfolio() {
  const [filter, setFilter] = useState("All Work");
  const projects = campaignImages
    .slice(0, 6)
    .map((post, i) => ({ ...post, category: categories[i], description: descriptions[i] }));
  const visible = projects.filter((post) => filter === "All Work" || post.category === filter);
  return (
    <section className={section}>
      <Eyebrow>Our portfolio</Eyebrow>
      <h2 className={heading}>See Our Services in Action</h2>
      <p className="mt-4 text-muted-foreground">
        Explore the creative work and marketing campaigns we have delivered across different
        industries.
      </p>
      <div className="my-7 flex flex-wrap gap-2" aria-label="Filter projects">
        {filters.map((item) => (
          <button
            type="button"
            key={item}
            aria-pressed={filter === item}
            onClick={() => setFilter(item)}
            className="min-h-10 rounded-full border px-4 text-sm font-semibold aria-pressed:bg-slate-900 aria-pressed:text-white"
          >
            {item}
          </button>
        ))}
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((post) => (
          <article key={post.src} className="overflow-hidden rounded-2xl border bg-white">
            <img
              src={post.src}
              alt={post.title}
              loading="lazy"
              className="h-60 w-full bg-slate-50 object-contain"
            />
            <div className="p-5">
              <p className="text-xs font-bold text-trizen-blue">
                {portfolioClients[post.handle]} · {post.category}
              </p>
              <h3 className="mt-2 text-xl font-bold">{post.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{post.description}</p>
              <a href={post.href} target="_blank" rel="noreferrer" className={textLink}>
                {post.category === "Reels & Videos" ? "Watch on Instagram" : "View Project"}{" "}
                <ArrowRight size={15} />
              </a>
            </div>
          </article>
        ))}
      </div>
      {!visible.length && (
        <p role="status" className="rounded-xl border p-6 text-slate-600">
          There are no published projects in this selection.{" "}
          <button
            type="button"
            className="font-semibold text-trizen-blue"
            onClick={() => setFilter("All Work")}
          >
            Show all work
          </button>
        </p>
      )}
      <Link to="/our-work" className={textLink + " mt-5"}>
        View Full Portfolio <ArrowRight size={16} />
      </Link>
    </section>
  );
}

function ServicesPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  return (
    <PageFrame>
      <section className="border-b bg-white">
        <div className={section + " grid items-center gap-10 lg:grid-cols-[1.12fr_1fr]"}>
          <div>
            <Eyebrow>Our services</Eyebrow>
            <h1 className="max-w-3xl text-balance text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl">
              Marketing Solutions Built for Your Business
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground">
              From improving your Google visibility and managing your social media presence to
              generating qualified leads and engaging customers through WhatsApp, Trizen Marketing
              brings together creativity, technology and data-driven strategies to support your
              business growth.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#services-grid" className={primary}>
                Explore Our Services <ArrowRight size={16} />
              </a>
              <Link to="/contact" className={secondary}>
                Book a Free Consultation
              </Link>
            </div>
          </div>
          <div className="relative isolate grid grid-cols-[1fr_.65fr] items-center gap-3 rounded-3xl bg-blue-50 p-6 sm:p-9">
            <img
              src="/trizen-startup-team.png"
              alt="Creative team planning a marketing campaign"
              className="w-full mix-blend-multiply"
            />
            <div className="space-y-3 border-l border-blue-200 pl-3">
              {[
                [UsersRound, "Social media"],
                [Megaphone, "Advertising"],
                [ChartColumn, "Analytics"],
                [Camera, "Production"],
              ].map(([Icon, label]) => {
                const Glyph = Icon as typeof Camera;
                return (
                  <div
                    key={String(label)}
                    className="flex items-center gap-2 rounded-xl bg-white p-2 text-xs font-semibold shadow-sm sm:p-3"
                  >
                    <Glyph className="size-4 shrink-0 text-trizen-blue" />
                    {String(label)}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
      <section id="services-grid" className={section + " services-stack-section scroll-mt-8"}>
        <Eyebrow>What we offer</Eyebrow>
        <h2 className={heading}>Explore Our Marketing Services</h2>
        <p className="mt-4 text-muted-foreground">
          Discover our range of marketing services tailored to your business goals, audience and
          industry.
        </p>
        <div className="services-stack-grid mt-10">
          {catalog.map((service, i) => {
            const Icon = icons[i];
            return (
              <article
                key={service.slug}
                className="services-stack-card"
              >
                <span className="services-stack-number" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="relative z-10">
                  <span className="services-stack-category">
                    <Icon aria-hidden="true" className="size-4" />
                    Marketing service
                  </span>
                  <h3 className="mt-5 max-w-2xl text-2xl font-bold leading-snug sm:text-4xl">
                    {service.name}
                  </h3>
                  <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">
                    {service.description}
                  </p>
                  <div className="mt-6 grid gap-3 sm:grid-cols-3">
                    {service.points.map((point) => (
                      <div key={point} className="flex items-start gap-2 text-sm font-semibold">
                        <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-trizen-blue" />
                        {point}
                      </div>
                    ))}
                  </div>
                  <Link
                    to="/services/$slug"
                    params={{ slug: service.slug }}
                    className={textLink + " mt-7"}
                  >
                    {service.cta} <ArrowRight size={15} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <section className="border-y bg-white">
        <div className={section}>
          <Eyebrow>In focus</Eyebrow>
          <h2 className={heading}>Discover Our Featured Marketing Solutions</h2>
          <div className="mt-10 space-y-10">
            {featured.map((item, i) => (
              <article
                key={item.title}
                className="grid items-center gap-8 border-b border-slate-200 py-8 sm:py-10 lg:grid-cols-2 lg:gap-14 lg:py-12"
              >
                <div className={i % 2 ? "md:order-2" : ""}>
                  <FeatureVisual index={i} />
                </div>
                <div className={i % 2 ? "md:order-1" : ""}>
                  <p className="text-sm font-bold uppercase tracking-[0.12em] text-trizen-blue">{item.title}</p>
                  <h3 className="my-4 max-w-xl text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">{item.heading}</h3>
                  <Points items={item.points} />
                  {i === 0 ? (
                    <Link
                      to="/services/$slug"
                      params={{ slug: "social-media" }}
                      hash="packages"
                      className={textLink + " mt-6"}
                    >
                      {item.cta} <ArrowRight size={15} />
                    </Link>
                  ) : (
                    <Link to="/contact" className={textLink + " mt-6"}>
                      {item.cta} <ArrowRight size={15} />
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id="band-explorers" className="band-explorers-section min-h-screen bg-[#101b38] text-white">
        <div className="band-explorers-inner grid min-h-screen items-center gap-0 md:grid-cols-2">
          <div className="px-5 py-12 sm:px-8 lg:py-16 lg:pl-12 xl:pl-[max(3rem,calc((100vw-1360px)/2+3rem))]">
            <Eyebrow light>Live music &amp; entertainment</Eyebrow>
            <h2 className={heading}>Bring Your Events to Life with Band Explorers</h2>
            <p className="my-5 leading-7 text-slate-200">
              From corporate gatherings and community celebrations to weddings and restaurant
              evenings, Band Explorers brings live music and entertainment to your special
              occasions.
            </p>
            <ul className="space-y-1 text-sm">
              {[
                "Corporate Music Events",
                "Restaurant & Café Performances",
                "Weddings & Private Celebrations",
                "Apartment & Community Events",
                "Concerts & Live Shows",
              ].map((v) => (
                <li key={v}>• {v}</li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/services/$slug" params={{ slug: "band-explorers" }} className={secondary}>
                Explore Band Explorers
              </Link>
              <Link to="/contact" className={primary}>
                Book a Performance
              </Link>
            </div>
          </div>
          <img
            src="/band-explorers-midnight-blue.png"
            alt="Band silhouettes under blue concert lights"
            loading="lazy"
            className="band-explorers-image h-full min-h-[420px] w-full rounded-none object-cover md:min-h-screen"
          />
        </div>
      </section>
      <section className={section}>
        <Eyebrow>Our process</Eyebrow>
        <h2 className={heading}>From Understanding Your Business to Measuring Results</h2>
        <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-6 lg:gap-0">
          {processSteps.map(([n, title, detail], i) => {
            const Icon = processIcons[i];
            return (
              <li key={n} className="relative border-l pl-5 lg:border-l-0 lg:border-t lg:pt-5">
                <Icon aria-hidden="true" className="size-6 text-trizen-blue" />
                <h3 className="my-2 font-bold">
                  <span className="mr-1 text-xs text-trizen-blue">{n}</span> {title}
                </h3>
                <p className="text-sm leading-6 text-muted-foreground">{detail}</p>
              </li>
            );
          })}
        </ol>
      </section>
      <Portfolio />
      <section className="border-t bg-white">
        <div className={section + " grid items-start gap-8 lg:grid-cols-[.8fr_1.2fr]"}>
          <div>
            <Eyebrow>FAQs</Eyebrow>
            <h2 className={heading}>Everything You Need to Know About Our Services</h2>
          </div>
          <div className="divide-y rounded-2xl border bg-white px-5">
            {serviceFaqs.map(([q, a], i) => (
              <div key={q}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={openFaq === i}
                    aria-controls={`service-answer-${i}`}
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="flex w-full items-center justify-between gap-4 py-4 text-left text-sm font-bold"
                  >
                    {q}
                    <ChevronDown
                      aria-hidden="true"
                      className={"size-4 shrink-0 " + (openFaq === i ? "rotate-180" : "")}
                    />
                  </button>
                </h3>
                <p
                  id={`service-answer-${i}`}
                  hidden={openFaq !== i}
                  className="pb-5 text-sm leading-6 text-slate-600"
                >
                  {a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#101b38] text-white">
        <div className={section}>
          <h2 className={heading}>Not Sure Which Marketing Service You Need?</h2>
          <p className="mt-4 max-w-2xl leading-7 text-slate-200">
            Tell us about your business, challenges and goals. Our team will help you identify the
            right combination of marketing services for your requirements.
          </p>
          <div className="my-6 flex flex-wrap gap-3">
            <Link to="/contact" className={primary}>
              Book a Free Consultation
            </Link>
            <a href="https://wa.me/918639648822" className={secondary}>
              Chat on WhatsApp
            </a>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <a href="tel:+918639648822">+91 86396 48822</a>
            <a href="mailto:sales@trizenventures.com">sales@trizenventures.com</a>
          </div>
        </div>
      </section>
    </PageFrame>
  );
}
