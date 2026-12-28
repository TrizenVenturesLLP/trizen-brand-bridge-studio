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
  Mail,
  Phone,
  MapPin,
  Megaphone,
  Menu,
  Radio,
  Sparkles,
  X,
} from "lucide-react";
import { Link, useLocation } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";

export const CONTACT_EMAIL = "contact@trizenventures.com";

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

const serviceMenuSlugs: Record<string, string> = {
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
    <header className={`${location.pathname === "/" ? "home-header" : "relative"} z-50 w-full border-b border-zinc-200/90 bg-background`}>
      <div className="border-b border-zinc-100 bg-zinc-50/80">
        <div className="mx-auto flex h-9 max-w-[1400px] items-center justify-between px-5 text-[11px] font-semibold text-zinc-600 sm:px-8 lg:px-12">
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
            <div className="hidden items-center gap-2 text-zinc-500 sm:flex">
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
            <Link to="/services" aria-current={location.pathname.startsWith("/services") ? "page" : undefined} className={`group relative inline-flex min-h-10 items-center gap-1 rounded-lg px-3 text-sm font-medium transition-colors duration-200 ${location.pathname.startsWith("/services") ? "text-indigo-700" : "text-zinc-600 hover:text-indigo-700"}`}><span className="relative">Services<span aria-hidden="true" className="absolute inset-x-0 -bottom-2 h-px origin-left bg-indigo-600 scale-x-0 transition-transform duration-300 group-aria-[current=page]:scale-x-100" /></span><ChevronDown className="size-3 opacity-70" /></Link>
            <div className={`absolute left-1/2 top-full z-50 mt-2 w-[min(940px,calc(100vw-2rem))] -translate-x-1/2 rounded-2xl border border-zinc-200 bg-white p-4 shadow-[0_14px_36px_rgba(15,23,42,.12)] transition-all duration-200 ${desktopServicesOpen ? "visible translate-y-0 opacity-100" : "invisible translate-y-2 opacity-0"}`}>
              <div className="mb-4 flex items-end justify-between border-b border-zinc-100 pb-3"><div><p className="text-[10px] font-bold uppercase tracking-[0.18em] text-indigo-600">Strategy · Creative · Growth</p><p className="mt-1 text-sm font-semibold text-zinc-900">Find the right service for your next move.</p></div><Link to="/services" className="text-xs font-bold text-indigo-600 hover:text-indigo-800">View all →</Link></div>
              <div className="grid grid-cols-4 gap-x-6 gap-y-4">{marketingServiceMenu.map(([title, items]) => <div key={title}><Link to="/services/$slug" params={{ slug: serviceMenuSlugs[title] }} className="text-[11px] font-extrabold text-zinc-900 hover:text-indigo-700">{title}</Link><ul className="mt-1.5 space-y-0.5">{items.map((item) => <li key={item}><Link to="/services/$slug" params={{ slug: serviceMenuSlugs[title] }} className="text-[10px] leading-4 text-zinc-500 hover:text-trizen-blue">{item}</Link></li>)}</ul></div>)}</div>
            </div>
          </div>
          <div className="group relative"><Link to="/industries" aria-current={location.pathname.startsWith("/industries") ? "page" : undefined} className={`nav-dropdown-trigger inline-flex min-h-10 items-center gap-1 rounded-lg px-3 text-sm font-medium transition-colors ${location.pathname.startsWith("/industries") ? "text-indigo-700" : "text-zinc-600 hover:text-indigo-700"}`}><span className="relative">Industries<span aria-hidden="true" className="absolute inset-x-0 -bottom-2 h-px origin-left scale-x-0 bg-indigo-600 transition-transform duration-300 group-aria-[current=page]:scale-x-100" /></span><ChevronDown className="size-3 opacity-70" /></Link><div className="invisible absolute left-0 top-full z-50 mt-3 w-56 translate-y-2 border border-zinc-200 bg-white p-2 shadow-xl opacity-0 transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">{["Real Estate & Communities", "Retail & Food", "Corporate & B2B", "Events & Entertainment"].map((item) => <Link key={item} to="/industries" className="block px-3 py-2 text-xs font-semibold text-zinc-600 hover:bg-indigo-50 hover:text-indigo-700">{item}</Link>)}</div></div>
          <div className="group relative"><Link to="/our-work" aria-current={location.pathname === "/our-work" ? "page" : undefined} className={`nav-simple-link inline-flex min-h-10 items-center rounded-lg px-3 text-sm font-medium ${location.pathname === "/our-work" ? "text-indigo-700" : "text-zinc-600 hover:text-indigo-700"}`}>Our Work<span aria-hidden="true" /></Link><div className="invisible absolute left-0 top-full z-50 mt-3 w-44 translate-y-2 border border-zinc-200 bg-white p-2 opacity-0 shadow-xl transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">{["Campaigns", "Case Studies", "Creative Showcase"].map((item) => <Link key={item} to="/our-work" className="block py-2 px-3 text-xs font-semibold text-zinc-600 hover:bg-indigo-50 hover:text-indigo-700">{item}</Link>)}</div></div>
          <Link to="/band-explorers" aria-current={location.pathname === "/band-explorers" ? "page" : undefined} className={`nav-simple-link inline-flex min-h-10 items-center rounded-lg px-3 text-sm font-semibold ${location.pathname === "/band-explorers" ? "text-indigo-700" : "text-zinc-700 hover:text-indigo-700"}`}>Band Explorers<span aria-hidden="true" /></Link>
          <Link to="/pricing" aria-current={location.pathname === "/pricing" ? "page" : undefined} className={`nav-simple-link inline-flex min-h-10 items-center rounded-lg px-3 text-sm font-medium ${location.pathname === "/pricing" ? "text-indigo-700" : "text-zinc-600 hover:text-indigo-700"}`}>Pricing<span aria-hidden="true" /></Link>
          <Link to="/about" aria-current={location.pathname === "/about" ? "page" : undefined} className="nav-simple-link inline-flex min-h-10 items-center rounded-lg px-3 text-sm font-medium text-zinc-600 hover:text-indigo-700">About Us<span aria-hidden="true" /></Link>
        </nav>
        <div className="flex shrink-0 items-center justify-self-end gap-2">
          <Link to="/contact" aria-current={location.pathname === "/contact" ? "page" : undefined} className="btn-book hidden h-10 items-center gap-2 rounded-lg px-4 text-sm font-semibold shadow-md shadow-blue-950/20 transition-transform hover:-translate-y-0.5 xl:inline-flex">
            Contact Us <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl text-zinc-700 transition-colors hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 xl:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav aria-label="Mobile navigation" className="absolute inset-x-0 top-full border-b border-zinc-200 bg-white px-5 pb-5 pt-2 shadow-xl xl:hidden">
          <Link to="/about" onClick={() => setMenuOpen(false)} className="flex min-h-12 items-center rounded-lg px-4 text-base font-medium text-zinc-700">About Us</Link>
          <Link to="/services" onClick={() => setMenuOpen(false)} className="flex min-h-12 items-center rounded-lg px-4 text-base font-medium text-zinc-700">Services</Link>
          <Link to="/contact" onClick={() => setMenuOpen(false)} className="flex min-h-12 items-center rounded-lg px-4 text-base font-medium text-zinc-700">Industries</Link>
          <Link to="/our-work" aria-current={location.pathname === "/our-work" ? "page" : undefined} onClick={() => setMenuOpen(false)} className={`flex min-h-12 items-center rounded-lg px-4 text-base font-medium ${location.pathname === "/our-work" ? "text-indigo-700" : "text-zinc-700"}`}>Our Work</Link>
          <Link to="/services" onClick={() => setMenuOpen(false)} className="flex min-h-12 items-center rounded-lg px-4 text-base font-bold text-trizen-red">Band Explorers</Link>
          <Link to="/" hash="pricing" onClick={() => setMenuOpen(false)} className="flex min-h-12 items-center rounded-lg px-4 text-base font-medium text-zinc-700">Pricing</Link>
          {navigation.map((item) => {
            if (item.label === "What we do") return null;
            const active = location.pathname === item.to;
            return (
                <Link key={`${item.to}-${item.label}`} to={item.to} aria-current={active ? "page" : undefined} onClick={() => setMenuOpen(false)} className={`flex min-h-12 items-center rounded-lg px-4 text-base font-medium ${active ? "text-indigo-700" : "text-zinc-700"}`}>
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

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-zinc-200 bg-[linear-gradient(180deg,#fff_0%,rgba(238,242,255,.8)_100%)] text-zinc-900">
      <div className="mx-auto px-5 py-10 sm:px-8 lg:px-12 lg:py-12" style={{ maxWidth: "1400px" }}>
        <div className="grid gap-10 border-b border-zinc-200 pb-8 md:grid-cols-[1.1fr_1.1fr_1fr_1fr]">
          <div>
            <Link to="/" aria-label="Trizen Marketing home" className="inline-flex">
              <img src="/lovable-uploads/trizen-logo.png" alt="Trizen" width={1713} height={393} className="h-7 w-auto" />
            </Link>
            <p className="mt-4 max-w-sm text-sm font-semibold leading-6">Connected marketing for brands ready to grow.</p>
            <p className="mt-2 max-w-sm text-sm leading-6 text-zinc-600">Strategy, media, outdoor, digital, creator, event, and campaign solutions built around real business goals.</p>
          </div>
          <nav aria-label="Marketing services">
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-indigo-700">Services</h2>
            <div className="grid grid-cols-2 gap-x-5 gap-y-2">{marketingServiceMenu.map(([title]) => <Link key={title} to="/services/$slug" params={{ slug: serviceMenuSlugs[title] }} className="text-sm text-zinc-600 transition-colors hover:text-indigo-700">{title}</Link>)}</div>
          </nav>
          <nav aria-label="Marketing navigation">
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-indigo-700">Explore</h2>
            <ul className="space-y-2">
              <li><Link className="text-sm text-zinc-600 transition-colors hover:text-indigo-700" to="/">Home</Link></li>
              <li><Link className="text-sm text-zinc-600 transition-colors hover:text-indigo-700" to="/services">What we do</Link></li>
              <li><Link className="text-sm text-zinc-600 transition-colors hover:text-indigo-700" to="/about">Who we are</Link></li>
              <li><Link className="text-sm text-zinc-600 transition-colors hover:text-indigo-700" to="/contact">Get in touch</Link></li>
            </ul>
          </nav>
          <div>
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-indigo-700">Contact</h2>
            <a className="flex items-center gap-2 text-sm text-zinc-600 transition-colors hover:text-indigo-700" href={`mailto:${CONTACT_EMAIL}`}>
              <Mail aria-hidden="true" className="size-4" /> {CONTACT_EMAIL}
            </a>
            <div className="mt-5 flex items-center gap-2">
              {[
                { label: "LinkedIn", href: "https://www.linkedin.com/company/trizenventuresllp/", icon: Linkedin },
                { label: "Instagram", href: "https://www.instagram.com/trizenventures", icon: Instagram },
                { label: "Facebook", href: "https://www.facebook.com/trizenventures/", icon: Facebook },
              ].map(({ label, href, icon: Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="inline-flex size-9 items-center justify-center rounded-md border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600">
                  <Icon aria-hidden="true" className="size-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="flex flex-col items-start justify-between gap-3 pt-5 sm:flex-row sm:items-center">
          <p className="text-sm text-zinc-500">© {new Date().getFullYear()} Trizen Ventures LLP. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-4 text-sm text-zinc-500">
            <Link to="/contact" className="transition-colors hover:text-indigo-600">Contact</Link>
            <a href={`mailto:${CONTACT_EMAIL}`} className="transition-colors hover:text-indigo-600">{CONTACT_EMAIL}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function PageFrame({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const pageClass = location.pathname === "/" ? "page-home" : `page-${location.pathname.replace(/^\//, "").replace(/[^a-z0-9]+/gi, "-").replace(/-$/, "")}`;
  return (
    <>
      <SiteHeader />
      <main className={`marketing-main ${pageClass}`}>{children}</main>
      <ExpandedFooter />
    </>
  );
}

function ExpandedFooter() {
  const groups = [
    ["Search & Growth", ["SEO Services", "Performance Marketing", "Social Media Marketing", "Marketing Automation"]],
    ["Creative & Content", ["Content Marketing", "Photography & Video", "Influencer Marketing", "Marketing Collateral"]],
    ["Community & Entertainment", ["Apartment Marketing", "WhatsApp Marketing", "Band Explorers", "Email & SMS Marketing"]],
    ["Company", ["About Us", "Our Work", "Pricing", "Contact Us"]],
  ];
  return <footer className="bg-[#080b16] text-white"><div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20"><div className="grid gap-12 border-b border-white/10 pb-14 lg:grid-cols-[1.2fr_2.8fr]"><div><Link to="/" className="inline-flex"><img src="/lovable-uploads/trizen-logo.png" alt="Trizen Marketing" className="h-8 w-auto brightness-0 invert" /></Link><p className="mt-5 max-w-xs text-sm leading-7 text-white/60">Connected marketing for brands ready to grow across digital, media, content, communities, and live experiences.</p><div className="mt-6 flex gap-3">{[{ label: "LinkedIn", href: "https://www.linkedin.com/company/trizenventuresllp/" }, { label: "Instagram", href: "https://www.instagram.com/trizenventures" }, { label: "Facebook", href: "https://www.facebook.com/trizenventures/" }].map(({ label, href }) => <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="rounded-full border border-white/15 px-3 py-2 text-xs text-white/70 transition hover:border-[#2857e8] hover:text-white">{label}</a>)}</div><div className="mt-7 space-y-2 text-sm text-white/70"><a className="block hover:text-white" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a><Link className="block hover:text-white" to="/contact">Talk to our team</Link></div></div><div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">{groups.map(([title, links]) => <div key={title}><h2 className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-[#8db7ff]">{title}</h2>  <ul className="space-y-3">{links.map((item) => <li key={item}><Link to={item === "Band Explorers" ? "/band-explorers" : item === "Contact Us" ? "/contact" : item === "About Us" ? "/about" : item === "Our Work" ? "/our-work" : "/services"} className="text-sm text-white/65 transition hover:text-white">{item}</Link></li>)}</ul></div>)}</div></div><div className="grid gap-10 border-b border-white/10 py-12 md:grid-cols-3"><div><h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#8db7ff]">Industries</h2><p className="mt-5 text-sm leading-7 text-white/60">Real Estate · Healthcare · Education · Hospitality · Retail · Automotive · Technology · Beauty & Wellness · Local Businesses</p></div><div><h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#8db7ff]">Products & Differentiators</h2><p className="mt-5 text-sm leading-7 text-white/60">Trizen Dialog · Band Explorers · Social Media Packages · Custom Marketing Campaigns</p></div><div><h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#8db7ff]">Explore</h2><p className="mt-5 text-sm leading-7 text-white/60">Blogs · FAQs · Client Spotlights · Marketing Insights · Request a Consultation</p></div></div><div className="footer-discovery-grid"><div><h2>Explore</h2><p>SEO Services · Social Media Marketing · Performance Marketing · Content Marketing · Influencer Marketing · Video Production · WhatsApp Marketing · Lead Generation · Marketing Analytics</p></div><div><h2>Industries</h2><p>Real Estate · Healthcare · Education · Restaurants & Cafés · Hospitality · Retail & Fashion · Automotive · Technology & Startups · Beauty & Wellness · Local Businesses</p></div><div><h2>Locations</h2><p>Hyderabad · Visakhapatnam · Vijayawada · Bengaluru · Chennai · Mumbai · Delhi NCR · Pune · Goa · Pan-India marketing</p></div></div><div className="flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row"><p>© {new Date().getFullYear()} Trizen Ventures LLP. All rights reserved.</p><div className="flex gap-5"><Link to="/contact" className="hover:text-white">Privacy Policy</Link><Link to="/contact" className="hover:text-white">Terms & Conditions</Link><Link to="/contact" className="hover:text-white">Sitemap</Link></div></div></div></footer>;
}

function FooterLinkDirectory() {
  return <div className="footer-link-directory"><div><h2>Explore</h2>{["SEO Services", "Social Media Marketing", "Performance Marketing", "Content Marketing", "Influencer Marketing", "Video Production", "WhatsApp Marketing", "Lead Generation", "Marketing Analytics"].map((item) => <Link key={item} to="/services">{item}</Link>)}</div><div><h2>Industries</h2>{["Real Estate", "Healthcare", "Education", "Restaurants & Cafés", "Hospitality", "Retail & Fashion", "Automotive", "Technology & Startups", "Beauty & Wellness", "Local Businesses"].map((item) => <Link key={item} to="/contact">{item}</Link>)}</div><div><h2>Locations</h2>{["Hyderabad", "Visakhapatnam", "Vijayawada", "Bengaluru", "Chennai", "Mumbai", "Delhi NCR", "Pune", "Goa", "Pan-India marketing"].map((item) => <Link key={item} to="/contact">{item}</Link>)}</div></div>;
}

export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest ${light ? "text-background/75" : "text-trizen-blue"}`}>
      <span className={`size-2 rounded-full ${light ? "bg-trizen-lime" : "bg-trizen-red"}`} />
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
