import { lazy, Suspense, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Building2,
  CarFront,
  Compass,
  ConciergeBell,
  Cpu,
  GraduationCap,
  HeartPulse,
  Layers3,
  Pause,
  Play,
  Rocket,
  ShoppingBag,
  ShoppingBasket,

  UsersRound,
} from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";

import {
  ContactButton,
  Eyebrow,
  PageFrame,
  services,
} from "@/components/marketing-site";
import { campaignImages } from "@/data/portfolio";
import campaignImage from "@/assets/trizen-city-campaign.jpg";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@700&display=swap",
      },
    ],
    meta: [
      { title: "Trizen Marketing | Connecting Brands with Markets" },
      {
        name: "description",
        content: "Marketing, media, and advertising that help ambitious brands reach new markets and the right audiences.",
      },
      { property: "og:title", content: "Trizen Marketing | Connecting Brands with Markets" },
      {
        property: "og:description",
        content: "Marketing, media, and advertising that help ambitious brands reach new markets and the right audiences.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

const marketingClients = [
  { name: "ExtraHand", href: "https://extrahand.in/", logo: "/clients/extrahand.webp" },
  { name: "DrStethos", href: "https://www.drstethos.com/", logo: "/clients/drstethos.png" },
  { name: "Trizenindia", href: "https://www.instagram.com/trizenindia/", logo: "/clients/trizenindia.jpg" },
  { name: "Trizen Academy", href: "https://academy.trizenventures.com/", logo: "/clients/academy.png" },
  { name: "Trizen Community", href: "https://community.trizenventures.com/", logo: "/clients/community.png" },
  { name: "BIZ Network", href: "https://www.instagram.com/biz_network_india/", logo: "/clients/biz-network.jpg" },
];

const InfiniteGallery = lazy(() => import("@/components/ui/3d-gallery-photography"));

function CampaignPortfolio() {
  const section = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [showList, setShowList] = useState(false);
  const [supportsMotion, setSupportsMotion] = useState(false);

  useEffect(() => {
    const element = section.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(element);
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const probe = document.createElement("canvas").getContext("webgl2");
    const supported = Boolean(probe);
    probe?.getExtension("WEBGL_lose_context")?.loseContext();
    const update = () => setSupportsMotion(supported && !preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", update);
    };
  }, []);

  const animated = supportsMotion && !showList;
  return (
    <section id="our-work" ref={section} data-gallery-scroll-section aria-labelledby="portfolio-heading" className="relative isolate overflow-hidden border-y border-slate-200 bg-white">
      {animated ? (
        <div className="relative h-svh">
          {visible && <Suspense fallback={null}><InfiniteGallery images={campaignImages} /></Suspense>}
          <div className="pointer-events-none absolute inset-0 grid place-items-center px-4 text-center text-white mix-blend-exclusion">
            <h2 id="portfolio-heading" className="font-serif text-5xl italic tracking-tight md:text-7xl">Our work</h2>
          </div>
          <p className="pointer-events-none absolute inset-x-3 bottom-7 text-center font-mono text-[11px] font-semibold uppercase tracking-wide">
            Scroll to explore 2-3 campaigns at a time
          </p>
        </div>
      ) : (
        <div className="mx-auto max-w-5xl px-5 py-14">
          <h2 id="portfolio-heading" className="mb-8 font-serif text-5xl italic">Our work</h2>
          <ul className="grid grid-cols-2 gap-5 sm:grid-cols-3">
            {campaignImages.map((image, index) => (
              <li key={`${image.src}-${index}`}><a href={image.href} target="_blank" rel="noreferrer">
                <img src={image.src} alt="" loading="lazy" className="h-44 w-full bg-slate-50 object-contain" />
                <span className="mt-2 block text-sm font-semibold">{image.title}</span>
              </a></li>
            ))}
          </ul>
        </div>
      )}
      {supportsMotion && <button type="button" onClick={() => setShowList(!showList)}
        className="absolute right-4 top-4 rounded-full border border-slate-200 bg-white/95 px-4 py-2 text-xs font-semibold">
        {showList ? "Explore in 3D" : "View post list"}
      </button>}
    </section>
  );
}

function HomePage() {
  return (
    <PageFrame>
      <section aria-labelledby="home-hero-heading" className="home-hero relative isolate overflow-hidden bg-[linear-gradient(135deg,#ffffff_0%,#f8fafc_58%,#eef2ff_100%)]">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_72%_18%,rgba(32,53,110,.12),transparent_28%),radial-gradient(circle_at_8%_85%,rgba(59,130,246,.10),transparent_24%)]" />
        <div className="mx-auto grid w-full max-w-[1400px] items-center gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:min-h-[680px] lg:grid-cols-[1.08fr_.92fr] lg:px-12 lg:py-24">
          <div className="max-w-[720px]">
            <Eyebrow>Trizen Marketing</Eyebrow>
            <h1 id="home-hero-heading" className="font-display text-[38px] font-extrabold leading-[1.06] tracking-[-0.035em] text-slate-950 sm:text-5xl lg:text-[60px]">
              Make your brand
              <span className="block text-indigo-600">impossible to miss.</span>
            </h1>
            <p className="mt-5 max-w-[560px] text-[15px] leading-6 text-slate-600 sm:text-base sm:leading-7">
              Connected marketing across outdoor, digital, media, creators, events, and communities—planned as one campaign and delivered around real business outcomes.
            </p>
            <div className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-3">
              <ContactButton>Book a marketing consultation</ContactButton>
              <Link to="/services" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-5 text-sm font-bold text-slate-700 transition-colors hover:border-indigo-200 hover:text-indigo-700">
                Explore our services <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-3 border-t border-slate-200 pt-4">
              {[
                ["360°", "Connected reach"],
                ["One plan", "Clear strategy"],
                ["Full team", "Campaign delivery"],
              ].map(([value, label], index) => (
                <div key={value} className={`pr-3 ${index > 0 ? "border-l border-slate-200 pl-3 sm:pl-5" : ""}`}>
                  <p className="font-display text-sm font-extrabold text-slate-900 sm:text-base">{value}</p>
                  <p className="mt-1 text-[10px] font-semibold uppercase leading-4 tracking-wider text-slate-500 sm:text-xs">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[560px] lg:justify-self-end">
            <div className="absolute -inset-4 -z-10 rounded-[32px] bg-indigo-100/70 blur-2xl" />
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_24px_70px_-28px_rgba(30,41,59,.38)]">
              <img
                src={campaignImage}
                alt="A large outdoor brand campaign in a busy city"
                className="h-[300px] w-full rounded-xl object-cover sm:h-[380px] lg:h-[450px]"
                fetchPriority="high"
              />
              <div className="absolute inset-x-5 bottom-5 rounded-xl border border-white/70 bg-white/95 p-4 shadow-lg backdrop-blur sm:bottom-6 sm:left-6 sm:right-auto sm:w-[270px]">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-700">Campaign coverage</p>
                <p className="mt-2 font-display text-lg font-extrabold text-slate-950">From first impression to action</p>
                <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-slate-600">
                  <span className="size-2 rounded-full bg-emerald-500" />
                  Integrated, measurable, market-ready
                </div>
              </div>
            </div>
            <div className="absolute -right-3 top-8 hidden rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-lg sm:block lg:-right-6">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Channels</p>
              <p className="mt-1 font-display text-base font-extrabold text-slate-900">One connected system</p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="band-explorers-heading" className="border-b border-border bg-foreground text-background">
        <div className="mx-auto grid max-w-[1440px] gap-6 px-5 py-8 sm:px-8 md:grid-cols-[1fr_auto] md:items-center lg:px-12">
          <div><p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-background">A Trizen original</p><h2 id="band-explorers-heading" className="font-display text-2xl font-extrabold sm:text-3xl">Band Explorers — live music that makes brands memorable.</h2><p className="mt-2 max-w-2xl text-sm leading-6 text-background/70">Corporate events, community activations, launches, celebrations, and music-led promotions.</p></div>
          <Link to="/services" className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-background px-5 text-sm font-bold text-foreground transition-transform hover:-translate-y-0.5">Explore Band Explorers <ArrowRight className="size-4" /></Link>
        </div>
      </section>

      <section
        aria-labelledby="marketing-heading"
        className="bg-linear-to-b from-white to-blue-50/60"
      >
        <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
          <div className="grid items-end gap-5 lg:grid-cols-2 lg:gap-12">
            <div>
              <Eyebrow>Full-spectrum marketing</Eyebrow>
              <h2
                id="marketing-heading"
                className="text-[clamp(1.75rem,7.6vw,3.5rem)] font-extrabold leading-[1.12] lg:text-[clamp(2.5rem,3.9vw,3.5rem)]"
              >
                Every channel.
                <span className="block text-trizen-blue">One clear strategy.</span>
              </h2>
            </div>
            <div className="max-w-xl lg:justify-self-end">
              <p className="text-base leading-7 text-muted-foreground">
                We plan where to reach your audience, create the ads and track how each
                channel contributes to your campaign goals.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
                <ContactButton>Build your campaign</ContactButton>
                <Link
                  to="/services"
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-trizen-blue underline-offset-4 hover:underline"
                >
                  View all services <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(({ number, title, description, icon: Icon }) => (
              <article
                key={number}
                className="grid grid-cols-[auto_1fr] gap-x-4 bg-white p-5 hover:bg-blue-50 sm:row-span-3 sm:grid-cols-1 sm:grid-rows-subgrid sm:p-6 lg:p-5 xl:p-7"
              >
                <div className="row-span-2 flex items-start justify-between sm:row-span-1 sm:mb-4 sm:items-center">
                  <span className="grid size-10 place-items-center rounded-xl bg-blue-50 text-trizen-blue sm:size-12">
                    <Icon aria-hidden="true" className="size-6" strokeWidth={1.8} />
                  </span>
                  <span aria-hidden="true" className="hidden text-xs font-semibold tracking-widest text-slate-500 sm:block">
                    {number}
                  </span>
                </div>
                <h3 className="text-base font-bold leading-snug tracking-tight text-balance sm:text-lg">
                  {title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground sm:mt-2">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="industries-heading" className="bg-secondary">
        <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Eyebrow>Industries we serve</Eyebrow>
              <h2 id="industries-heading" className="max-w-2xl font-display text-4xl font-extrabold leading-tight sm:text-5xl">Built for different markets. Designed for real outcomes.</h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-muted-foreground">Category knowledge helps us find the right audience, the right context, and the right route to conversion.</p>
          </div>
          <IndustryMarquee />
        </div>
      </section>

      <section aria-labelledby="clients-heading" className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-8 sm:py-14">
          <header className="mb-6 text-center sm:mb-8">
            <h2 id="clients-heading" className="text-xs font-bold uppercase tracking-[0.18em] text-trizen-blue">
              Our marketing clients
            </h2>
            <p className="mt-2 text-balance text-2xl font-medium tracking-tight text-slate-500 sm:text-4xl">
              Companies we <strong className="font-semibold text-slate-950">collaborate</strong> with.
            </p>
          </header>
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-3">
            {marketingClients.map(({ name, href, logo }) => (
              <li key={name} className="bg-slate-50 even:bg-white">
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative flex h-full flex-col items-center justify-center gap-2 px-3 py-4 text-center hover:bg-blue-50 focus-visible:bg-blue-50 focus-visible:outline-offset-[-3px] sm:py-5"
                >
                  <img
                    src={logo}
                    alt=""
                    width={144}
                    height={56}
                    loading="lazy"
                    decoding="async"
                    className="h-12 w-28 object-contain sm:h-14 sm:w-36"
                  />
                  <span className="text-sm font-semibold leading-tight tracking-tight text-slate-800 sm:text-base">
                    {name}
                  </span>
                  <ArrowRight aria-hidden="true" className="absolute right-3 top-3 size-4 -rotate-45 text-trizen-blue opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="about-trizen-heading" className="border-y border-slate-200 bg-white text-zinc-950">
        <div className="mx-auto grid max-w-[1440px] items-center gap-9 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:px-12 lg:py-24">
          <div>
            <Eyebrow>ABOUT TRIZEN MARKETING</Eyebrow>
            <h2 id="about-trizen-heading" className="max-w-xl text-balance font-display text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
              Creativity, technology, and marketing <span className="text-trizen-blue">under one roof.</span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-600">
              Trizen Marketing helps businesses build visibility, connect with the right audiences,
              and turn marketing activity into measurable growth. We combine strategy, creative
              production, digital marketing, media, community activations, and live experiences
              into one connected marketing approach.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link to="/about" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-trizen-blue px-5 text-sm font-semibold text-white shadow-sm hover:brightness-95">
                Know More About Us <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <Link to="/contact" className="inline-flex min-h-12 items-center justify-center rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-zinc-800 hover:border-blue-300 hover:bg-blue-50">
                Start a Conversation
              </Link>
            </div>
          </div>
          <div className="grid gap-3 rounded-3xl border border-blue-100/70 bg-[radial-gradient(ellipse_at_top_right,#dce7ff,transparent_65%),linear-gradient(145deg,#fafcff,#eff5ff)] p-3 sm:p-6">
            {[
              { title: "Strategy-led marketing", icon: Compass, detail: "Every campaign starts with a clear business objective, audience, and practical plan." },
              { title: "Creative and technical expertise", icon: Layers3, detail: "We combine compelling content with performance-focused digital execution." },
              { title: "One accountable team", icon: UsersRound, detail: "From the first brief to campaign reporting, one team manages the complete marketing journey." },
            ].map(({ title, icon: Icon, detail }) => (
              <article key={title} className="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_3px_14px_rgba(30,64,120,0.05)] sm:gap-4 sm:p-5">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-blue-50 text-trizen-blue">
                  <Icon aria-hidden="true" strokeWidth={1.7} className="size-5" />
                </span>
                <div>
                  <h3 className="font-display text-base font-bold leading-snug sm:text-lg">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="why-trizen-heading" className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <Eyebrow>Why Choose Trizen</Eyebrow>
        <h2 id="why-trizen-heading" className="max-w-3xl text-balance font-display text-4xl font-extrabold leading-tight sm:text-5xl">
          The clarity to plan. The team to deliver.
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-7 text-muted-foreground">
          Trizen Marketing brings strategy, creativity, technology, and execution together under one connected marketing partner&mdash;helping brands move from visibility to measurable growth.
        </p>
        <ul className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ["Customized Strategy", "Marketing plans built around your business goals, audience, category, and budget."],
            ["One Connected Marketing Team", "Strategy, content, media, performance, events, and reporting managed together."],
            ["Creative That Drives Results", "Strong visuals, campaigns, videos, and messaging designed to attract attention and action."],
            ["Local Market Understanding", "Campaigns built for Hyderabad, apartment communities, local businesses, and regional audiences."],
            ["Transparent Reporting", "Clear communication, campaign updates, performance tracking, and measurable outcomes."],
            ["End-to-End Execution", "From planning and production to publishing, optimization, and final reporting."],
          ].map(([title, description]) => (
            <li key={title} className="bg-white p-5 sm:p-7">
              <h3 className="font-display text-lg font-bold leading-snug">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="trizen-dialog-heading" className="bg-foreground text-background"><div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-16 sm:px-8 md:grid-cols-[1fr_auto] md:items-center lg:px-12"><div><Eyebrow light>Trizen Dialog</Eyebrow><h2 id="trizen-dialog-heading" className="font-display text-4xl font-extrabold">WhatsApp marketing, built for better conversations.</h2><p className="mt-4 max-w-xl text-sm leading-7 text-background/70">Plan bulk campaigns, interactive messages, and performance tracking with a team that can support your customer engagement goals.</p></div><ContactButton>Request a demo</ContactButton></div></section>

      <CampaignPortfolio />

      <section id="pricing" aria-labelledby="pricing-heading" className="bg-secondary"><div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24"><div className="mb-10"><Eyebrow>Pricing & packages</Eyebrow><h2 id="pricing-heading" className="font-display text-3xl font-extrabold sm:text-4xl">Marketing support that fits your next stage.</h2><p className="mt-3 text-sm text-muted-foreground">Package details can be finalized with the latest approved pricing.</p></div><div className="grid gap-4 md:grid-cols-3">{[["Presence", "₹12,999", "For consistent visibility"], ["Growth", "₹16,999", "For active audience growth"], ["Premium", "₹24,999", "For a more connected campaign"]].map(([name, price, text]) => <article key={name} className="border border-border bg-background p-6"><h3 className="font-display text-xl font-extrabold">{name}</h3><p className="mt-4 font-display text-3xl font-extrabold text-trizen-blue">{price}<span className="text-sm text-muted-foreground"> / month</span></p><p className="mt-2 text-sm text-muted-foreground">{text}</p><Link to="/contact" aria-label={`Discuss the ${name} package`} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-trizen-blue">Discuss package <ArrowRight className="size-4" /></Link></article>)}</div></div></section>

      <InfiniteTestimonials />

      <LandingFaqs />

      <section aria-labelledby="home-cta-heading" className="bg-trizen-blue text-primary-foreground">
        <div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-16 sm:px-8 md:grid-cols-[1fr_auto] md:items-center lg:px-12 lg:py-20">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-primary-foreground/75">Let’s build visibility</p>
            <h2 id="home-cta-heading" className="font-display text-3xl font-extrabold leading-tight sm:text-5xl">Ready to move your brand forward?</h2>
          </div>
          <ContactButton>Start a conversation</ContactButton>
        </div>
      </section>
    </PageFrame>
  );
}

const industries = [
  { name: "Real Estate", icon: Building2 },
  { name: "Education", icon: GraduationCap },
  { name: "Healthcare", icon: HeartPulse },
  { name: "Automotive", icon: CarFront },
  { name: "Retail", icon: ShoppingBag },
  { name: "FMCG", icon: ShoppingBasket },
  { name: "Hospitality", icon: ConciergeBell },
  { name: "Technology", icon: Cpu },
  { name: "Startups", icon: Rocket },
  { name: "Community", icon: UsersRound },
];

function IndustryMarquee() {
  const [paused, setPaused] = useState(false);
  const ControlIcon = paused ? Play : Pause;

  return (
    <div className="flex items-center gap-3 border-y border-border py-6 sm:gap-5 sm:py-9">
      <div className="industry-viewport min-w-0 flex-1">
        <div
          className="industry-track flex w-max"
          style={{ animationPlayState: paused ? "paused" : "running" }}
        >
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="industry-list flex items-center">
              {industries.map(({ name, icon: Icon }) => (
                <li key={name} className="flex items-center gap-3 whitespace-nowrap sm:gap-4">
                  <span className="grid size-12 place-items-center rounded-full bg-trizen-blue/8 text-trizen-blue sm:size-16">
                    <Icon aria-hidden="true" strokeWidth={1.8} className="size-6 sm:size-8" />
                  </span>
                  {name}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <button
        type="button"
        aria-pressed={paused}
        aria-label={paused ? "Resume industry scrolling" : "Pause industry scrolling"}
        onClick={() => setPaused((current) => !current)}
        className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-border text-trizen-blue transition-colors hover:bg-trizen-blue hover:text-white motion-reduce:hidden"
      >
        <ControlIcon aria-hidden="true" className="size-4 fill-current" />
      </button>
    </div>
  );
}

const marqueeQuotes = [
  "A clear, practical team that helped us bring the product story together.",
  "The campaign direction felt focused, thoughtful, and easy to act on.",
  "A responsive partner from the first conversation through delivery.",
  "The team made our next marketing steps feel much clearer.",
];

function InfiniteTestimonials() {
  const [paused, setPaused] = useState(false);
  const rows = [marqueeQuotes, [...marqueeQuotes.slice(2), ...marqueeQuotes.slice(0, 2)]];

  return (
    <section aria-labelledby="feedback-heading" className="border-y border-border bg-white px-4 py-14 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-7 text-center">
          <Eyebrow>Client feedback</Eyebrow>
          <h2 id="feedback-heading" className="text-balance text-3xl font-extrabold sm:text-4xl">
            Good work should be easy to talk about.
          </h2>
        </div>
        <div className="testimonial-marquee" data-paused={paused}>
          {rows.map((quotes, rowIndex) => (
            <div key={rowIndex} className="testimonial-viewport">
              <div className="testimonial-row">
                {[0, 1].map((copy) => (
                  <div key={copy} aria-hidden={copy === 1 || rowIndex === 1} className="testimonial-group">
                    {quotes.map((quote) => (
                      <blockquote key={quote} className="testimonial-card">
                        <span aria-hidden="true">&ldquo;</span>
                        <p>{quote}</p>
                      </blockquote>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <button type="button" aria-pressed={paused} onClick={() => setPaused(!paused)}
          className="mx-auto mt-5 flex min-h-11 items-center gap-2 rounded-full border border-border px-4 text-sm font-semibold hover:bg-blue-50 motion-reduce:hidden">
          {paused ? <Play aria-hidden="true" size={15} /> : <Pause aria-hidden="true" size={15} />}
          {paused ? "Resume scrolling" : "Pause scrolling"}
        </button>
      </div>
    </section>
  );
}

function LandingFaqs() {
  const [open, setOpen] = useState<number | null>(null);
  const questions = [
    {
      question: "What services does Trizen Marketing provide?",
      answer: "We support brand strategy, media planning, outdoor advertising, digital campaigns, creator collaborations, content, events, community marketing, WhatsApp, email, and SMS.",
    },
    {
      question: "Do you provide digital marketing services in Hyderabad?",
      answer: "Yes. We work with businesses in Hyderabad and can plan campaigns for local, regional, and broader audiences.",
    },
    {
      question: "Can I choose an individual marketing service?",
      answer: "Yes. We can scope an individual service or coordinate multiple channels around your campaign goals.",
    },
    {
      question: "How much do your marketing services cost?",
      answer: "The packages above are a starting point. Final scope and pricing depend on your channels, deliverables, campaign duration, and goals.",
    },
    {
      question: "How long does SEO take to show results?",
      answer: "Timing depends on your website, competition, and the work required. We can set realistic milestones and report progress, but no ranking can be guaranteed.",
    },
    {
      question: "Is advertising spend included in your packages?",
      answer: "Campaign fees and media budgets can vary. We clarify what is included and any separate advertising spend before work begins.",
    },
    {
      question: "Do you provide WhatsApp marketing services?",
      answer: "Yes. Our WhatsApp marketing support includes Business API integration, campaigns, broadcast management, and analytics.",
    },
    {
      question: "How can I book Band Explorers for an event?",
      answer: "Contact our team with your event date, location, audience, and requirements so we can discuss availability and scope.",
    },
  ];
  return (
    <section aria-labelledby="faq-heading" className="landing-faq-section bg-white">
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mb-10 max-w-2xl">
          <Eyebrow>Frequently asked questions</Eyebrow>
          <h2 id="faq-heading" className="font-display text-4xl font-extrabold sm:text-5xl">
            Answers before you take the next step.
          </h2>
        </div>
        <div className="grid gap-x-12 md:grid-cols-2">
          {questions.map(({ question, answer }, index) => (
            <details
              key={question}
              open={open === index}
              onToggle={(event) => {
                const isOpen = event.currentTarget.open;
                setOpen((current) =>
                  isOpen ? index : current === index ? null : current,
                );
              }}
              className="landing-faq-item group border-t border-border py-5"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-bold">
                {question}
                <span aria-hidden="true" className="text-xl font-normal text-trizen-blue transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-lg text-sm leading-6 text-muted-foreground">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
