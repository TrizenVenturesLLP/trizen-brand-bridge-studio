import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Heart,
  MapPin,
  Megaphone,
  MessageCircle,
  MessageSquare,
  Phone,
  Users,
  Video,
} from "lucide-react";
import "./home-services.css";

function SocialIcon() {
  return (
    <>
      <MessageSquare />
      <Heart className="service-heart" />
    </>
  );
}

function WhatsAppIcon() {
  return (
    <>
      <MessageCircle />
      <Phone className="service-phone" />
    </>
  );
}

const services = [
  {
    title: "Social media management",
    description: "We plan and publish your posts, reels and stories.",
    slug: "social-media",
    icon: SocialIcon,
  },
  {
    title: "Content creation",
    description: "Turn your products and services into photos, videos and captions.",
    slug: "content-marketing",
    icon: Video,
  },
  {
    title: "Local SEO",
    description: "Help nearby customers find you on Google Search and Maps.",
    slug: "seo",
    icon: MapPin,
  },
  {
    title: "Paid advertising",
    description: "Reach local audiences with Google and Meta ads.",
    slug: "performance-marketing",
    icon: Megaphone,
  },
  {
    title: "WhatsApp marketing",
    description: "Share offers and updates with your subscribers.",
    slug: "whatsapp-marketing",
    icon: WhatsAppIcon,
  },
  {
    title: "Influencer marketing",
    description: "Partner with creators your customers follow.",
    slug: "influencer-marketing",
    icon: Users,
  },
];

export function HomeServices() {
  return (
    <section aria-labelledby="marketing-heading" className="home-services">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="services-intro">
          <div>
            <p className="services-label">Our services</p>
            <h2 id="marketing-heading">
              Every channel.
              <em>
                One clear{" "}
                <span>
                  strategy
                  <svg aria-hidden="true" viewBox="0 0 160 14">
                    <path
                      d="M3 11Q78 -2 157 11"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                .
              </em>
            </h2>
          </div>
          <div className="services-summary">
            <p>
              We help local businesses stay visible online and reach customers in their
              neighbourhood.
            </p>
            <div className="services-actions">
              <Link to="/contact">
                Build your campaign <ArrowUpRight aria-hidden="true" />
              </Link>
              <Link to="/services">
                View all services <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
        <ul className="services-list">
          {services.map(({ title, description, slug, icon: Icon }) => (
            <li key={slug}>
              <Link to="/services/$slug" params={{ slug }}>
                <span className="service-symbol" aria-hidden="true">
                  <Icon />
                </span>
                <h3>
                  {title} <ArrowRight aria-hidden="true" />
                </h3>
                <p>{description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
