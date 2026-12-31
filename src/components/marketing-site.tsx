import { useEffect, useState } from "react";
import {
  ArrowRight,
  Building2,
  CalendarDays,
  ChartNoAxesCombined,
  ChevronDown,
  ClipboardList,
  Compass,
  Facebook,
  Instagram,
  Linkedin,
  ArrowUp,
  ArrowUpRight,
  Phone,
  MapPin,
  Megaphone,
  Menu,
  Radio,
  Sparkles,
  X,
} from "lucide-react";
import { Link, useLocation } from "@tanstack/react-router";

import "./footer.css";
import { Button } from "@/components/ui/button";

export const CONTACT_EMAIL = "contact@trizenventures.com";

const workSections = [
  { label: "Campaigns", hash: "campaigns" },
  { label: "Creative Showcase", hash: "creative-showcase" },
] as const;

export const marketingServiceMenu = [
  ["SEO", ["On-Page SEO", "Technical SEO", "Local SEO", "AEO & GEO"]],
  ["Social Media", ["Instagram & Facebook", "LinkedIn", "YouTube Optimization", "Community Management"]],
  ["Performance Marketing", ["Google Ads", "Meta Ads", "YouTube Ads", "Lead Generation"]],
  ["Influencer & Creator", ["Nano to Macro Influencers", "Creator Collaborations", "Campaign Management"]],
  ["Content Marketing", ["Creative Design", "SEO Copywriting", "Video Scripts", "Marketing Collateral"]],
  ["Photography & Video", ["Product Photography", "Reels & Short-Form Video", "Corporate Films", "Post-Production"]],
  ["WhatsApp Marketing", ["Business API Integration", "Bulk Campaigns", "Broadcast Management", "Read Analytics"]],
  ["Email & SMS", ["Email Campaigns", "Newsletters", "Bulk SMS", "Re-engagement"]],
  ["Marketing Automation", ["Chatbot Automation", "Lead Nurturing", "CRM Integration", "Campaign Workflows"]],
  ["Apartment & Community", ["Society Branding", "Lift & Lobby Advertising", "Stall Promotions", "Hyperlocal Marketing"]],
  ["Band Explorers", ["Live Band Performances", "Corporate Music Events", "Private Parties", "Brand Promotions"]],
  ["Strategy & Analytics", ["360° Marketing Strategy", "Market Research", "KPI Tracking", "ROI Analysis"]],
] as const;

const serviceMenuSlugs: Record<(typeof marketingServiceMenu)[number][0], string> = {
  SEO: "seo",
  "Social Media": "social-media",
  "Performance Marketing": "performance-marketing",
  "Influencer & Creator": "influencer-marketing",
  "Content Marketing": "content-marketing",
  "Photography & Video": "photography-video",
  "WhatsApp Marketing": "whatsapp-marketing",
  "Email & SMS": "email-sms",
  "Marketing Automation": "marketing-automation",
  "Apartment & Community": "community-marketing",
  "Band Explorers": "band-explorers",
  "Strategy & Analytics": "strategy-analytics",
};

export const services = [
  {
    number: "01",
    title: "Brand strategy & positioning",
    description: "Define who you serve and why they should choose your brand.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Media planning & buying",
    description: "Choose channels, negotiate rates and book ad placements.",
    icon: Radio,
  },
  {
    number: "03",
    title: "Outdoor & transit advertising",
    description: "Reach commuters with billboards and ads along their daily routes.",
    icon: MapPin,
  },
  {
    number: "04",
    title: "Digital & performance marketing",
    description: "Run search and social ads, then adjust spend based on results.",
    icon: ChartNoAxesCombined,
  },
  {
    number: "05",
    title: "Influencer & creator collaborations",
    description: "Partner with creators your audience already follows and trusts.",
    icon: Megaphone,
  },
  {
    number: "06",
    title: "Apartment & community advertising",
    description: "Reach residents through lobby ads, lift displays and local promotions.",
    icon: Building2,
  },
  {
    number: "07",
    title: "Events & brand activations",
    description: "Give people a chance to try your products at live events.",
    icon: Sparkles,
  },
  {
    number: "08",
    title: "Advertising campaign management",
    description: "Coordinate creative work, deadlines and reporting across channels.",
    icon: ClipboardList,
  },
];

const navigation = [
  { to: "/services" as const, label: "What we do" },
  { to: "/contact" as const, label: "Get in touch" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [desktopServicesOpen, setDesktopServicesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className={`${location.pathname === "/" ? "home-header" : "relative"} z-50 w-full border-b border-border/90 bg-white`}>
      <div className="border-b border-border bg-white">
        <div className="mx-auto flex h-9 max-w-[1400px] items-center justify-between px-5 text-[11px] font-semibold text-body-text sm:px-8 lg:px-12">
          <div className="flex items-center gap-5">
            <Link to="/about" className="hover:text-trizen-blue">Blogs</Link>
          </div>
          <div className="flex items-center gap-3 sm:gap-5">
            <Link to="/contact" className="flex items-center gap-1.5 hover:text-trizen-blue">
              <Phone className="size-3" /> Talk to our team
            </Link>
            <a href={`mailto:${CONTACT_EMAIL}`} className="hidden hover:text-trizen-blue md:inline">
              {CONTACT_EMAIL}
            </a>
            <div className="hidden items-center gap-2 text-muted-foreground sm:flex">
              <a href="https://www.linkedin.com/company/trizenventuresllp/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <Linkedin className="size-3.5 hover:text-trizen-blue" />
              </a>
              <a href="https://www.instagram.com/trizenventures" target="_blank" rel="noreferrer" aria-label="Instagram">
                <Instagram className="size-3.5 hover:text-trizen-blue" />
              </a>
              <a href="https://www.facebook.com/trizenventures/" target="_blank" rel="noreferrer" aria-label="Facebook">
                <Facebook className="size-3.5 hover:text-trizen-blue" />
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto grid h-[72px] w-full max-w-[1400px] grid-cols-[1fr_auto] items-center gap-4 px-5 sm:px-8 xl:grid-cols-[1fr_auto_1fr] lg:px-12 home-nav-inner">
        <Link to="/" aria-label="Trizen Marketing home" onClick={() => setMenuOpen(false)} className="group flex items-center gap-2.5">
          <img
            src="/lovable-uploads/trizen-logo.png"
            alt="Trizen"
            width={1713}
            height={393}
            className="h-7 w-auto sm:h-8"
          />
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center justify-self-center gap-1 xl:flex">
          <div className="group relative" onMouseEnter={() => setDesktopServicesOpen(true)} onMouseLeave={() => setDesktopServicesOpen(false)} onClick={() => setDesktopServicesOpen(false)}>
            <Link to="/services" aria-current={location.pathname.startsWith("/services") ? "page" : undefined} className={`group relative inline-flex min-h-10 items-center gap-1 rounded-lg px-3 text-sm font-medium transition-colors duration-200 ${location.pathname.startsWith("/services") ? "text-primary" : "text-body-text hover:text-primary"}`}><span className="relative">Services<span aria-hidden="true" className="absolute inset-x-0 -bottom-2 h-px origin-left bg-primary scale-x-0 transition-transform duration-300 group-aria-[current=page]:scale-x-100" /></span><ChevronDown className="size-3 opacity-70" /></Link>
            <div className={`absolute left-1/2 top-full z-50 mt-2 w-[min(940px,calc(100vw-2rem))] -translate-x-1/2 rounded-2xl border border-border bg-white p-4 shadow-[0_14px_36px_rgba(20,21,27,.12)] transition-all duration-200 ${desktopServicesOpen ? "visible translate-y-0 opacity-100" : "invisible translate-y-2 opacity-0"}`}>
              <div className="mb-4 flex items-end justify-between border-b border-border pb-3"><div><p className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">Strategy · Creative · Growth</p><p className="mt-1 text-sm font-semibold text-foreground">Find the right service for your next move.</p></div><Link to="/services" className="text-xs font-bold text-primary hover:text-primary-hover">View all →</Link></div>
              <div className="grid grid-cols-4 gap-x-6 gap-y-4">{marketingServiceMenu.map(([title, items]) => <div key={title}><Link to="/services/$slug" params={{ slug: serviceMenuSlugs[title] }} className="text-[11px] font-extrabold text-foreground hover:text-primary">{title}</Link><ul className="mt-1.5 space-y-0.5">{items.map((item) => <li key={item}><Link to="/services/$slug" params={{ slug: serviceMenuSlugs[title] }} className="text-[10px] leading-4 text-muted-foreground hover:text-trizen-blue">{item}</Link></li>)}</ul></div>)}</div>
            </div>
          </div>
          <div className="group relative"><Link to="/industries" aria-current={location.pathname.startsWith("/industries") ? "page" : undefined} className={`nav-dropdown-trigger inline-flex min-h-10 items-center gap-1 rounded-lg px-3 text-sm font-medium transition-colors ${location.pathname.startsWith("/industries") ? "text-primary" : "text-body-text hover:text-primary"}`}><span className="relative">Industries<span aria-hidden="true" className="absolute inset-x-0 -bottom-2 h-px origin-left scale-x-0 bg-primary transition-transform duration-300 group-aria-[current=page]:scale-x-100" /></span><ChevronDown className="size-3 opacity-70" /></Link><div className="invisible absolute left-0 top-full z-50 mt-3 w-56 translate-y-2 border border-border bg-white p-2 shadow-xl opacity-0 transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">{["Real Estate & Communities", "Retail & Food", "Corporate & B2B", "Events & Entertainment"].map((item) => <Link key={item} to="/industries" className="block px-3 py-2 text-xs font-semibold text-body-text hover:bg-secondary hover:text-primary">{item}</Link>)}</div></div>
          <div className="group relative"><Link to="/our-work" aria-current={location.pathname === "/our-work" ? "page" : undefined} className={`nav-simple-link inline-flex min-h-10 items-center rounded-lg px-3 text-sm font-medium ${location.pathname === "/our-work" ? "text-primary" : "text-body-text hover:text-primary"}`}>Our Work<span aria-hidden="true" /></Link><div className="invisible absolute left-0 top-full z-50 mt-3 w-44 translate-y-2 border border-border bg-white p-2 opacity-0 shadow-xl transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">{workSections.map(({ label, hash }) => <Link key={label} to="/our-work" hash={hash} className="block py-2 px-3 text-xs font-semibold text-body-text hover:bg-secondary hover:text-primary">{label}</Link>)}</div></div>
          <Link to="/band-explorers" aria-current={location.pathname === "/band-explorers" ? "page" : undefined} className={`nav-simple-link inline-flex min-h-10 items-center rounded-lg px-3 text-sm font-semibold ${location.pathname === "/band-explorers" ? "text-primary" : "text-body-text hover:text-primary"}`}>Band Explorers<span aria-hidden="true" /></Link>
          <Link to="/pricing" aria-current={location.pathname === "/pricing" ? "page" : undefined} className={`nav-simple-link inline-flex min-h-10 items-center rounded-lg px-3 text-sm font-medium ${location.pathname === "/pricing" ? "text-primary" : "text-body-text hover:text-primary"}`}>Pricing<span aria-hidden="true" /></Link>
          <Link to="/about" aria-current={location.pathname === "/about" ? "page" : undefined} className="nav-simple-link inline-flex min-h-10 items-center rounded-lg px-3 text-sm font-medium text-body-text hover:text-primary">About Us<span aria-hidden="true" /></Link>
        </nav>
        <div className="flex shrink-0 items-center justify-self-end gap-2">
          <Link to="/contact" aria-current={location.pathname === "/contact" ? "page" : undefined} className="btn-book hidden h-10 items-center gap-2 rounded-lg px-4 text-sm font-semibold shadow-md shadow-navy/20 transition-transform hover:-translate-y-0.5 xl:inline-flex">
            Contact Us <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl text-body-text transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary xl:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav aria-label="Mobile navigation" className="absolute inset-x-0 top-full border-b border-border bg-white px-5 pb-5 pt-2 shadow-xl xl:hidden">
          <Link to="/about" onClick={() => setMenuOpen(false)} className="flex min-h-12 items-center rounded-lg px-4 text-base font-medium text-body-text">About Us</Link>
          <Link to="/services" onClick={() => setMenuOpen(false)} className="flex min-h-12 items-center rounded-lg px-4 text-base font-medium text-body-text">Services</Link>
          <Link to="/contact" onClick={() => setMenuOpen(false)} className="flex min-h-12 items-center rounded-lg px-4 text-base font-medium text-body-text">Industries</Link>
          <Link to="/our-work" aria-current={location.pathname === "/our-work" ? "page" : undefined} onClick={() => setMenuOpen(false)} className={`flex min-h-12 items-center rounded-lg px-4 text-base font-medium ${location.pathname === "/our-work" ? "text-primary" : "text-body-text"}`}>Our Work</Link>
          <div className="ml-4 border-l border-border pl-3 xl:hidden">
            {workSections.map(({ label, hash }) => (
              <Link key={label} to="/our-work" hash={hash} onClick={() => setMenuOpen(false)} className="flex min-h-10 items-center rounded-lg px-4 text-sm font-medium text-body-text hover:text-primary">{label}</Link>
            ))}
          </div>
          <Link to="/services" onClick={() => setMenuOpen(false)} className="flex min-h-12 items-center rounded-lg px-4 text-base font-bold text-primary">Band Explorers</Link>
          <Link to="/" hash="pricing" onClick={() => setMenuOpen(false)} className="flex min-h-12 items-center rounded-lg px-4 text-base font-medium text-body-text">Pricing</Link>
          {navigation.map((item) => {
            if (item.label === "What we do") return null;
            const active = location.pathname === item.to;
            return (
                <Link key={`${item.to}-${item.label}`} to={item.to} aria-current={active ? "page" : undefined} onClick={() => setMenuOpen(false)} className={`flex min-h-12 items-center rounded-lg px-4 text-base font-medium ${active ? "text-primary" : "text-body-text"}`}>
                {item.label === "Get in touch" ? "Contact Us" : item.label}
              </Link>
            );
          })}
          <Button asChild className="mt-5 h-11 w-full">
            <Link to="/contact" onClick={() => setMenuOpen(false)}>Get a Free Consultation <CalendarDays aria-hidden="true" /></Link>
          </Button>
        </nav>
      )}
    </header>
  );
}

const footerServices: [keyof typeof serviceMenuSlugs, string][] = [
  ["Social Media", "Social Media Marketing"],
  ["Performance Marketing", "Performance Marketing"],
  ["SEO", "SEO Services"],
  ["Content Marketing", "Content Marketing"],
  ["WhatsApp Marketing", "WhatsApp Marketing"],
];

const footerIndustries = ["Restaurants & Cafés", "Healthcare", "Retail & Fashion", "Real Estate", "Education"];

function FooterWordmark() {
  return (
    <svg aria-hidden="true" className="footer-wordmark" viewBox="0 0 1050 134">
      <defs>
        <pattern id="footer-dots" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.94" fill="white" />
        </pattern>
        <pattern id="footer-dots-mobile" width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="4" r="2.7" fill="white" />
        </pattern>
      </defs>
      <text x="-2" y="102" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="143"
        textLength="1034" lengthAdjust="spacingAndGlyphs" letterSpacing="-4"
        fill="url(#footer-dots)" stroke="url(#footer-dots)" strokeWidth="1.5">Trizen Marketing</text>
      <circle cx="1039" cy="92" r="9.5" fill="#FF632E" />
    </svg>
  );
}

export function SiteFooter({ showCTA = true }: { showCTA?: boolean }) {
  return (
    <footer className="marketing-footer">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {showCTA && <div className="footer-cta">
          <h2>Ready to grow your brand?
            <em>Let's make it <span className="relative inline-block">happen
              <svg aria-hidden="true" viewBox="0 0 140 17">
                <path fill="#FF632E" d="M1 16C22 5 100 -3 133 2Q142 4 138 7C89 5 33 10 1 16Z" />
              </svg>
            </span>.</em>
          </h2>
          <Link to="/contact" className="footer-book">
            Book a Consultation <ArrowUpRight aria-hidden="true" size={19} />
          </Link>
        </div>}
        <div className="footer-columns">
          <div aria-hidden="true" className="footer-symbol" />
          <div className="footer-brand">
            <Link to="/" className="inline-block">
              <img width="1713" height="393" src="/lovable-uploads/trizen-logo.png" alt="Trizen Marketing" className="w-44 brightness-0 invert" />
            </Link>
            <p>We help local businesses get discovered through social media and creative content.</p>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            <div className="mt-4 flex items-center gap-5 text-white">
              {[
                { label: "Instagram", href: "https://www.instagram.com/trizenventures", icon: Instagram },
                { label: "LinkedIn", href: "https://www.linkedin.com/company/trizenventuresllp/", icon: Linkedin },
                { label: "Facebook", href: "https://www.facebook.com/trizenventures/", icon: Facebook },
              ].map(({ label, href, icon: Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                  <Icon aria-hidden="true" size={21} />
                </a>
              ))}
              <a href="tel:+918639648822" aria-label="Call +91 86396 48822"><Phone aria-hidden="true" size={19} /></a>
            </div>
          </div>
          <nav aria-label="Services">
            <h3>Services</h3>
            {footerServices.map(([key, label]) => (
              <Link key={key} to="/services/$slug" params={{ slug: serviceMenuSlugs[key] }}>{label}</Link>
            ))}
            <Link to="/services">View all services <ArrowUpRight aria-hidden="true" /></Link>
          </nav>
          <nav aria-label="Industries">
            <h3>Industries</h3>
            {footerIndustries.map((name) => (
              <a key={name} href={`/industries#industries:~:text=${encodeURIComponent(name)}`}>{name}</a>
            ))}
            <Link to="/industries">View all industries <ArrowUpRight aria-hidden="true" /></Link>
          </nav>
          <nav aria-label="Company">
            <h3>Company</h3>
            <Link to="/about">About Us</Link>
            <Link to="/our-work">Our Work</Link>
            <Link to="/pricing">Pricing</Link>
            <Link to="/contact">Contact Us</Link>
          </nav>
          <nav aria-label="Explore">
            <h3>Explore</h3>
            <a href="https://trizenventures.com/insights/">Blogs</a>
            <Link to="/" hash="faq-heading">FAQs</Link>
            <a href="https://dialog.trizenventures.com/">Trizen Dialog</a>
            <Link to="/band-explorers">Band Explorers</Link>
          </nav>
        </div>
        <FooterWordmark />
        <div className="footer-legal">
          <p>© {new Date().getFullYear()} Trizen Ventures LLP. All rights reserved.</p>
          <a href="https://trizenventures.com/privacy/">Privacy Policy</a>
          <a href="https://trizenventures.com/terms/">Terms &amp; Conditions</a>
          <details>
            <summary>Sitemap</summary>
            <nav aria-label="Sitemap">
              <Link to="/">Home</Link>
              <Link to="/about">About Us</Link>
              <Link to="/our-work">Our Work</Link>
              <Link to="/pricing">Pricing</Link>
              <Link to="/contact">Contact Us</Link>
              <Link to="/industries">Industries</Link>
              <Link to="/band-explorers">Band Explorers</Link>
              <Link to="/services">Services</Link>
              {marketingServiceMenu.map(([title]) => (
                <Link key={title} to="/services/$slug" params={{ slug: serviceMenuSlugs[title] }}>{title}</Link>
              ))}
              <a href="https://wa.me/918639648822">Chat on WhatsApp</a>
              <a href="mailto:sales@trizenventures.com">Email sales</a>
            </nav>
          </details>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })}>
            Back to top <ArrowUp aria-hidden="true" size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}

export function PageFrame({
  children,
  showFooterCTA = true,
}: {
  children: React.ReactNode;
  showFooterCTA?: boolean;
}) {
  const location = useLocation();
  const pageClass = location.pathname === "/" ? "page-home" : `page-${location.pathname.replace(/^\//, "").replace(/[^a-z0-9]+/gi, "-").replace(/-$/, "")}`;
  return (
    <>
      <SiteHeader />
      <main className={`marketing-main ${pageClass}`}>{children}</main>
      <SiteFooter showCTA={showFooterCTA} />
    </>
  );
}

export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest ${light ? "text-secondary" : "text-trizen-blue"}`}>
      <span className={`size-2 rounded-full bg-orange`} />
      {children}
    </p>
  );
}

export function ContactButton({ children = "Talk to our team" }: { children?: React.ReactNode }) {
  return (
    <Button asChild size="lg" className="h-12 rounded-md px-6">
      <Link to="/contact">{children} <ArrowRight aria-hidden="true" /></Link>
    </Button>
  );
}
