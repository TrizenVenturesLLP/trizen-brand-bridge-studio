import { useState } from "react";
import { ArrowRight, Check, ChevronDown, Lightbulb, MessageCircle, Target, UsersRound } from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { Eyebrow, PageFrame } from "@/components/marketing-site";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({ meta: [{ title: "About Trizen Marketing | Creativity Meets Technology" }, { name: "description", content: "Get to know Trizen Marketing, a Hyderabad-based marketing partner combining creativity, technology and data-driven strategy." }] }),
});

const values = [
  ["Creativity", "Fresh ideas and meaningful ways to communicate your brand's story."],
  ["Innovation", "Emerging technologies and marketing approaches that create new opportunities."],
  ["Transparency", "Clear communication, defined deliverables and honest reporting."],
  ["Collaboration", "Close partnerships that turn business challenges into suitable solutions."],
  ["Accountability", "Ownership of commitments, campaign execution and performance."],
  ["Continuous improvement", "Learning from data, customers and industry developments."],
];
const faqs = [
  ["What does Trizen Marketing do?", "We combine creative, digital and technology capabilities to help businesses build visibility, reach customers and grow."],
  ["Do you work with startups and small businesses?", "Yes. We tailor our solutions to the business stage, objectives, audience and budget."],
  ["What makes Trizen different?", "We bring marketing, customer engagement, automation and live experiences together under one connected ecosystem."],
];

function AboutPage() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <PageFrame>
      <section className="overflow-hidden bg-[#101b38] text-white">
        <div className="mx-auto grid min-h-[680px] max-w-[1440px] items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.02fr_.98fr] lg:px-12 lg:py-20">
          <div>
            <Eyebrow light>About Trizen Marketing</Eyebrow>
            <h1 className="mt-5 max-w-3xl text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-7xl">Creativity meets technology. <span className="text-blue-300">Ideas become impact.</span></h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-white/70">We bring creative thinking, technology and data-driven strategies together to help businesses build their presence, connect with their audience and grow.</p>
            <div className="mt-9 flex flex-wrap gap-3"><Link to="/services" className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-white px-5 text-sm font-bold text-[#101b38]">Explore Our Services <ArrowRight size={16}/></Link><Link to="/contact" className="inline-flex min-h-12 items-center rounded-lg border border-white/25 px-5 text-sm font-bold text-white">Let's Work Together</Link></div>
            <div className="mt-14 grid max-w-lg grid-cols-3 gap-5 border-t border-white/15 pt-5 text-xs font-semibold uppercase tracking-wider text-white/55"><span>Creative<br/><b className="text-white">thinking</b></span><span>Digital<br/><b className="text-white">expertise</b></span><span>Technology<br/><b className="text-white">powered</b></span></div>
          </div>
          <div className="relative rounded-[2rem] border border-white/10 bg-white/5 p-4 sm:p-6"><div className="absolute -right-16 -top-16 size-48 rounded-full bg-blue-500/20 blur-3xl"/><img src="/trizen-startup-team.png" alt="Trizen team collaborating on a marketing strategy" className="relative w-full rounded-2xl object-contain mix-blend-screen"/></div>
        </div>
      </section>

      <section className="bg-white"><div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[.85fr_1.15fr] lg:px-12 lg:py-28"><div className="relative rounded-[2rem] bg-blue-50 p-8"><div className="absolute left-0 top-10 h-24 w-1 bg-trizen-blue"/><img src="/trizen-sme-business.png" alt="Business growth illustration" className="w-full object-contain"/></div><div className="max-w-2xl"><Eyebrow>Get to know us</Eyebrow><h2 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">The team behind your brand's growth.</h2><p className="mt-6 text-base leading-8 text-muted-foreground">Every business deserves a marketing strategy that reflects its identity, understands its audience and supports its ambitions. As part of Trizen Ventures, we combine content, advertising, SEO, customer engagement and automation into practical solutions.</p><ul className="mt-7 grid gap-3 sm:grid-cols-2">{["Integrated digital marketing", "Creative content & production", "Technology-powered marketing", "Online & community engagement", "Customized business strategies"].map((item) => <li key={item} className="flex gap-2 text-sm font-semibold"><Check className="mt-0.5 size-4 shrink-0 text-trizen-blue"/>{item}</li>)}</ul><Link to="/services" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-trizen-blue">Discover our capabilities <ArrowRight size={16}/></Link></div></div></section>

      <section className="border-y bg-slate-50"><div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24"><div className="max-w-2xl"><Eyebrow>Our purpose</Eyebrow><h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">What drives us forward.</h2></div><div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 lg:grid-cols-3">{[["Our vision", "To become a trusted marketing and technology partner for businesses across India."], ["Our mission", "To help businesses strengthen their presence, reach the right audience and achieve measurable growth."], ["Our commitment", "To build long-term relationships through transparency, communication and continuous improvement."]].map(([title, text], i) => <article key={title} className="bg-white p-7 sm:p-9"><span className="text-xs font-extrabold tracking-[.2em] text-trizen-blue">0{i + 1}</span><h3 className="mt-12 text-2xl font-bold">{title}</h3><p className="mt-3 leading-7 text-muted-foreground">{text}</p></article>)}</div></div></section>

      <section className="bg-white"><div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24"><div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end"><div><Eyebrow>What we believe in</Eyebrow><h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">Principles behind our work.</h2></div><p className="max-w-sm text-sm leading-6 text-muted-foreground">The standards that shape how we think, create and work with every client.</p></div><div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{values.map(([title, text], i) => <article key={title} className="group rounded-2xl border border-slate-200 p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_12px_30px_rgba(15,23,42,.06)]"><div className="flex items-center justify-between"><Lightbulb className="size-6 text-trizen-blue"/><span className="text-xs font-bold text-slate-400">0{i + 1}</span></div><h3 className="mt-8 text-xl font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p></article>)}</div></div></section>

      <section className="bg-[#101b38] text-white"><div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24"><div className="max-w-3xl"><Eyebrow light>Beyond marketing</Eyebrow><h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">Marketing, technology & entertainment together.</h2><p className="mt-5 leading-7 text-white/65">Explore the capabilities that complement our marketing services and create additional opportunities for customer engagement.</p></div><div className="mt-12 grid gap-4 lg:grid-cols-3">{[["Trizen Marketing", "Creative & digital marketing", "Helping businesses build visibility, attract customers and communicate their brand.", "/services", Target], ["Trizen Dialog", "WhatsApp marketing & communication", "Personalized campaigns, customer communication and campaign analytics.", "/services", MessageCircle], ["Band Explorers", "Live music & entertainment", "Memorable live music for corporate gatherings, restaurants and celebrations.", "/services", UsersRound]].map(([name, title, text, href, Icon]) => { const Glyph = Icon as typeof Target; return <article key={String(name)} className="rounded-2xl border border-white/10 bg-white/5 p-7"><Glyph className="size-7 text-blue-300"/><p className="mt-10 text-sm font-bold text-blue-300">{name as string}</p><h3 className="mt-2 text-2xl font-bold">{title as string}</h3><p className="mt-3 text-sm leading-6 text-white/65">{text as string}</p><Link to={href as "/services"} className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-white">Explore <ArrowRight size={15}/></Link></article>; })}</div></div></section>

      <section className="bg-white"><div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[.7fr_1.3fr] lg:px-12 lg:py-24"><div><Eyebrow>FAQs</Eyebrow><h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">Questions about Trizen.</h2></div><div className="divide-y border-y">{faqs.map(([question, answer], i) => <div key={question}><button type="button" onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-6 py-6 text-left font-bold">{question}<ChevronDown className={`size-4 shrink-0 transition-transform ${open === i ? "rotate-180" : ""}`}/></button>{open === i && <p className="max-w-2xl pb-6 text-sm leading-7 text-muted-foreground">{answer}</p>}</div>)}</div></div></section>

      <section className="bg-[#101b38] text-white"><div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-8 px-5 py-16 sm:px-8 lg:flex-row lg:items-end lg:px-12 lg:py-20"><div><Eyebrow light>Let's build something together</Eyebrow><h2 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">Ready to take your business forward?</h2><p className="mt-4 max-w-2xl leading-7 text-white/65">Tell us about your business, challenges and ambitions. Let's discover how the right marketing strategy can support your next stage of growth.</p></div><div className="flex shrink-0 flex-wrap gap-3"><Link to="/contact" className="inline-flex min-h-12 items-center rounded-lg bg-white px-5 text-sm font-bold text-[#101b38]">Book a Free Consultation</Link><a href="https://wa.me/918639648822" className="inline-flex min-h-12 items-center rounded-lg bg-trizen-blue px-5 text-sm font-bold text-white">Chat on WhatsApp</a></div></div></section>
    </PageFrame>
  );
}
