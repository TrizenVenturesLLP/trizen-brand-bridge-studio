import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, ArrowDown, ArrowUp, Plus, Minus, Check } from "lucide-react";
import { serviceDetails, type Service } from "@/data/service-details";
import { PageFrame } from "./marketing-site";
import { ServiceHeroVisual, OverviewVisual } from "./service-visuals";
import "./service-detail.css";

type Props = { service: Service };
const wrap = "mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10";
const space = "sd-space";
const heading = "sd-heading";

function ServiceAction({ service: s, booking }: Props & { booking: boolean }) {
  const label = (
    <>
      {s.action}
      <ArrowUpRight size={18} aria-hidden="true" />
    </>
  );
  if (s.destination === "packages" || (s.destination === "booking" && booking))
    return (
      <a className="sd-button" href={"#" + s.destination}>
        {label}
      </a>
    );
  if (s.destination === "booking")
    return (
      <Link className="sd-button" to="/band-explorers" hash="booking">
        {label}
      </Link>
    );
  return (
    <Link className="sd-button" to="/contact">
      {label}
    </Link>
  );
}

function ServiceHero({ service: s, booking }: Props & { booking: boolean }) {
  return (
    <section className="sd-hero">
      <div className={wrap + " sd-pair"}>
        <div>
          <nav aria-label="Breadcrumb">
            <Link to="/">Home</Link> /{" "}
            <Link to="/services" hash="services-grid">
              Services
            </Link>{" "}
            / <span aria-current="page">{s.name}</span>
          </nav>
          <h1>{s.name}</h1>
          <p>{s.description}</p>
          <div className="sd-actions">
            <ServiceAction service={s} booking={booking} />
            <a href="#offers">
              {s.secondary}
              <ArrowDown size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
        <ServiceHeroVisual service={s} />
      </div>
    </section>
  );
}

function ServiceSectionNavigation({ service, booking }: Props & { booking: boolean }) {
  const items = [
    ["details", "Overview"],
    ["offers", "What We Offer"],
    ["process", "How We Work"],
    ...(service.destination === "packages" ? [["packages", "Packages"]] : []),
    ...(booking ? [["occasions", "Occasions"]] : []),
    ["faqs", "FAQs"],
    ["related", "Related Services"],
    ...(booking ? [["booking", "Booking"]] : []),
  ] as const;
  const [active, setActive] = useState("details");
  const bar = useRef<HTMLElement>(null);
  useEffect(() => {
    const nav = bar.current!;
    const sections = Array.from(nav.querySelectorAll("a"), (a) =>
      document.getElementById(a.hash.slice(1))!,
    );
    const sync = () => {
      let current = "details",
        lastTop = -Infinity;
      const threshold = nav.offsetHeight + 28;
      for (const section of sections) {
        const top = section.getBoundingClientRect().top;
        if (top <= threshold && top > lastTop) {
          current = section.id;
          lastTop = top;
        }
      }
      // FAQs and related services share the same vertical position on wide screens.
      if (
        current === "faqs" &&
        location.hash === "#related" &&
        document.getElementById("related")!.getBoundingClientRect().top <= threshold
      )
        current = "related";
      setActive(current);
    };
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    window.addEventListener("hashchange", sync);
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
      window.removeEventListener("hashchange", sync);
    };
  }, []);
  useEffect(() => {
    const a = bar.current?.querySelector<HTMLElement>("[aria-current]");
    if (a && a.parentElement)
      a.parentElement.scrollLeft = a.offsetLeft - (a.parentElement.clientWidth - a.offsetWidth) / 2;
  }, [active]);
  return (
    <nav className="sd-tabs" ref={bar} aria-label="Service sections">
      <div className={wrap}>
        {items.map(([id, label]) => (
          <a key={id} href={"#" + id} aria-current={active === id ? "location" : undefined}>
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}

function ServiceOverview({ service: s }: Props) {
  return (
    <section id="details" className={wrap + " sd-pair sd-space"}>
      <OverviewVisual service={s} />
      <div>
        <span className="sd-label">About the service</span>
        <h2 className={heading}>{s.heading}</h2>
        <p>{s.overview}</p>
        <ul>
          {s.benefits.map((item) => (
            <li key={item}>
              <Check size={21} aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
        <Link to="/our-work" className="sd-work">
          See Our Work <ArrowUpRight size={16} />
        </Link>
      </div>
    </section>
  );
}

function ServiceOfferings({ service: { offers } }: Props) {
  const [expanded, setExpanded] = useState(false);
  const Icon = expanded ? ArrowUp : ArrowDown;
  return (
    <section id="offers">
      <div className={wrap + " sd-space"}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className={heading}>What we offer</h2>
          {offers.length > 6 && (
            <button
              type="button"
              aria-expanded={expanded}
              aria-controls="offer-list"
              onClick={() => setExpanded(!expanded)}
            >
              {expanded ? "Show less" : "View all " + offers.length}
              <Icon size={17} />
            </button>
          )}
        </div>
        <ul id="offer-list">
          {offers.slice(0, expanded ? offers.length : 6).map(({ title, Icon, copy }) => (
            <li key={title}>
              <span>
                <Icon size={23} aria-hidden="true" />
              </span>
              <div>
                <h3>
                  {title === "Live Band Performances" ? (
                    <Link to="/band-explorers">{title} ↗</Link>
                  ) : (
                    title
                  )}
                </h3>
                <p>{copy}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
function ServiceProcess({ service: s }: Props) {
  return (
    <section id="process" className={wrap + " sd-space"}>
      <h2 className={heading}>How we work</h2>
      <ol>
        {s.steps.map(([title, text], i) => (
          <li key={title}>
            <span>0{i + 1}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
function ServiceFAQ({ service: s }: Props) {
  const [open, setOpen] = useState(-1);
  const questions = [
    ...s.questions,
    [
      "What does the service include?",
      s.points.join(", ") + ". We tailor the scope to your audience, objectives and budget.",
    ],
    [
      "How do you measure performance?",
      "We agree on goals before work begins and review " +
        s.metrics +
        " with your team throughout the project.",
    ],
    ["Can we combine this with other services?", s.combination],
  ];

  return (
    <section id="faqs">
      <h2 className={heading}>Frequently asked questions</h2>
      {questions.map(([question, answer], i) => {
        const active = open === i,
          Toggle = active ? Minus : Plus;
        return (
          <div key={question} className="sd-question">
            <h3>
              <button
                type="button"
                aria-expanded={active}
                aria-controls={"answer-" + i}
                onClick={() => setOpen(active ? -1 : i)}
              >
                {question}
                <Toggle size={19} aria-hidden="true" />
              </button>
            </h3>
            <div id={"answer-" + i} aria-hidden={!active}>
              <div>
                <p>{answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
function RelatedServices({ service: s }: Props) {
  return (
    <section id="related">
      <h2 className={heading}>Related services</h2>
      {s.related.map((slug) => (
        <Link key={slug} to="/services/$slug" params={{ slug }}>
          {serviceDetails.find((item) => item.slug === slug)?.label}
          <ArrowRight size={18} />
        </Link>
      ))}
    </section>
  );
}
function SocialPackages() {
  return (
    <section id="packages" className="bg-[#f6f8fc]">
      <div className={wrap + " " + space}>
        <h2 className={heading}>Pricing & packages</h2>
        <div className="mt-8 grid gap-7 md:grid-cols-3">
          {[
            ["Presence", "₹12,999", "For consistent visibility"],
            ["Growth", "₹16,999", "For active audience growth"],
            ["Premium", "₹24,999", "For a connected campaign"],
          ].map(([name, price, text]) => (
            <div key={name}>
              <h3 className="text-lg font-bold">{name}</h3>
              <p className="my-2 text-2xl font-bold text-trizen-blue">
                {price}
                <span className="text-sm">/month</span>
              </p>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCTA({ service: s, booking }: Props & { booking: boolean }) {
  return (
    <div className={wrap + " sd-end"}>
      <section>
        <h2>{s.cta}</h2>
        <ServiceAction service={s} booking={booking} />
      </section>
    </div>
  );
}
export function ServiceDetailPage({
  service,
  occasions,
  bookingForm,
}: Props & { occasions?: ReactNode; bookingForm?: ReactNode }) {
  const booking = Boolean(bookingForm);
  return (
    <PageFrame showFooterCTA={false}>
      <div className="sd">
        <ServiceHero service={service} booking={booking} />
        <ServiceSectionNavigation service={service} booking={booking} />
        <ServiceOverview service={service} />
        <ServiceOfferings service={service} />
        <ServiceProcess service={service} />
        {service.destination === "packages" && <SocialPackages />}
        {occasions}
        <div className={wrap + " sd-bottom sd-space"}>
          <ServiceFAQ service={service} />
          <RelatedServices service={service} />
        </div>
        <ServiceCTA service={service} booking={booking} />
        {bookingForm}
      </div>
    </PageFrame>
  );
}
