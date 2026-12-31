import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import styles from "./social-hero.module.css";

const campaigns = [
  {
    industry: "Cafés",
    title: "Product reels",
    photo: "coffee",
    alt: "A creator films espresso pouring into an iced latte with a phone on a gimbal.",
  },
  {
    industry: "Salons",
    title: "Transformation reels",
    photo: "style",
    alt: "A creator records a stylist revealing a client’s new waves.",
  },
  {
    industry: "Fashion",
    title: "Fashion campaigns",
    photo: "fashion",
    alt: "A photographer captures a coral dress in a sunlit boutique.",
  },
  {
    industry: "Home Services",
    title: "Service promotions",
    photo: "service",
    alt: "A creator films a technician demonstrating how to remove an AC filter.",
  },
  {
    industry: "Retail",
    title: "Product photography",
    photo: "jewellery",
    alt: "A photographer frames a gold necklace under studio lighting.",
  },
];

const number = (value: number) => String(value).padStart(2, "0");

function CampaignMedia({
  campaign,
  active,
  first,
}: {
  campaign: (typeof campaigns)[number];
  active: boolean;
  first: boolean;
}) {
  const { photo, alt } = campaign;
  return (
    <img
      width={1536}
      height={1024}
      src={`/hero/${photo}-wide.webp`}
      srcSet={`/hero/${photo}-small.webp 800w, /hero/${photo}-wide.webp 1536w`}
      sizes="(max-width: 760px) 110vw, (max-width: 1180px) 90vw, 66vw"
      fetchPriority={first ? "high" : "low"}
      decoding="async"
      alt={alt}
      aria-hidden={!active}
    />
  );
}

export function SocialHero() {
  const [index, setIndex] = useState(0);
  const [cycle, setCycle] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hidden, setHidden] = useState(true);
  const [visible, setVisible] = useState(0);
  const photos = useRef<HTMLDivElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const campaign = campaigns[visible]!;

  // Keep the last frame painted until the next responsive source is ready.
  useEffect(() => {
    const image = photos.current?.querySelectorAll("img")[index];
    if (!image || image.complete) {
      setVisible(index);
      return;
    }
    let cancelled = false;
    const reveal = () => {
      if (!cancelled) setVisible(index);
    };
    image.decode().then(reveal, reveal);
    return () => {
      cancelled = true;
    };
  }, [index]);
  const Toggle = paused ? Play : Pause;

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setPaused(query.matches);
    };
    const visibility = () => setHidden(document.hidden);
    sync();
    visibility();
    query.addEventListener("change", sync);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      query.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);

  function select(next: number) {
    setIndex((next + campaigns.length) % campaigns.length);
    setCycle((n) => n + 1);
  }

  return (
    <section className={styles["hero"]} aria-labelledby="home-hero-heading">
      <div className={styles["scene"]}>
        <div
          className={styles["showcase"]}
          ref={photos}
          role="region"
          aria-label="Campaign photography"
          aria-roledescription="carousel"
          onTouchStart={(event) => {
            const touch = event.touches[0];
            start.current =
              touch && event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
          }}
          onTouchCancel={() => {
            start.current = null;
          }}
          onTouchEnd={(event) => {
            const origin = start.current;
            start.current = null;
            const touch = event.changedTouches[0];
            if (!origin || !touch) return;
            const dx = touch.clientX - origin.x;
            if (Math.abs(dx) > 45 && Math.abs(dx) > 1.4 * Math.abs(touch.clientY - origin.y))
              select(index + (dx < 0 ? 1 : -1));
          }}
        >
          {campaigns.map((item, i) => (
            <CampaignMedia
              key={item.photo}
              campaign={item}
              first={i === 0}
              active={i === visible}
            />
          ))}
          <div className={styles["controls"]}>
            <div aria-live={paused ? "polite" : "off"} aria-atomic="true">
              <div className={styles["counter"]}>
                {number(visible + 1)} / {number(campaigns.length)} <span>{campaign.industry}</span>
              </div>
              <strong>{campaign.title}</strong>
            </div>
            <div className={styles["buttons"]}>
              <button
                type="button"
                aria-label="Previous campaign"
                onClick={() => select(index - 1)}
              >
                <ChevronLeft />
              </button>
              <button
                type="button"
                aria-label={paused ? "Play campaigns" : "Pause campaigns"}
                onClick={() => setPaused((v) => !v)}
              >
                <Toggle size={20} />
              </button>
              <button type="button" aria-label="Next campaign" onClick={() => select(index + 1)}>
                <ChevronRight />
              </button>
              <div className={styles["progress"]} aria-hidden="true">
                <span
                  key={cycle}
                  style={{
                    animationPlayState:
                      paused || hidden || visible !== index ? "paused" : "running",
                  }}
                  onAnimationEnd={() => select(index + 1)}
                />
              </div>
            </div>
          </div>
        </div>
        <div className={styles["copy"]}>
          <p className={styles["label"]}>Social media for local businesses</p>
          <h1 id="home-hero-heading">
            You run your business. <span>We run your socials.</span>
          </h1>
          <p className={styles["description"]}>
            We plan, design and publish posts, reels and stories that help local customers discover
            your business.
          </p>
          <div className={styles["actions"]}>
            <Link to="/contact">
              Book a Consultation <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link to="/our-work">
              See Our Work <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
