import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Hammer,
  Mail,
  Phone,
  CalendarCheck,
  MessageSquare,
  Clock,
  Plus,
} from "lucide-react";
import { Button } from "@/components/shared";
import { COMPANY, METHODOLOGY } from "@/lib/constants";
import StructuredData from "@/components/seo/StructuredData";
import { generateLocalBusinessSchema, generateFAQSchema } from "@/lib/seo/structured-data";
import { SITE_URL } from "@/lib/seo/site";
import HeroVisual from "@/components/public/hero/HeroVisual";
import QuickContactForm from "@/components/public/QuickContactForm";
import BizTrackShowcase from "@/components/public/BizTrackShowcase";

export const metadata: Metadata = {
  title: { absolute: "VeyraTech | Technology Consulting & Custom Software in Kenya" },
  description: "VeyraTech is a Nairobi technology consulting and software development company. We find what's slowing your business down and build the system that fixes it: business management systems, POS and inventory, websites, mobile apps and AI automation.",
  keywords: ["VeyraTech", "technology consulting Kenya", "IT consulting Nairobi", "custom software development Kenya", "software development company Kenya", "business management systems Kenya", "POS systems Kenya", "website development Kenya", "mobile app development Kenya", "system integration Kenya", "AI automation Kenya"],
};

const CAPABILITIES = [
  "Websites",
  "Mobile Apps",
  "POS Systems",
  "Inventory",
  "CRM",
  "M-Pesa Integration",
  "Business Automation",
  "AI Solutions",
  "Cloud & Hosting",
];

/** The diagnostic list: a problem the client recognises, and what we do about it. */
const CHALLENGES = [
  {
    problem: "Stock on the shelf never matches the books.",
    fix: "We set up a POS and inventory system that records every sale and stock movement as it happens.",
    link: { label: "POS & inventory systems", href: "/solutions/pos-inventory" },
  },
  {
    problem: "Someone spends hours matching M-Pesa statements to sales.",
    fix: "We connect M-Pesa to your system so payments are matched to sales automatically.",
    link: { label: "System integration", href: "/solutions/system-integration" },
  },
  {
    problem: "Your numbers live in Excel sheets, WhatsApp groups and paper books.",
    fix: "We bring them into one system, so you can see the whole business in one place.",
    link: { label: "Business management systems", href: "/solutions/business-systems" },
  },
  {
    problem: "You paid for software that nobody on the team uses.",
    fix: "We find out why, then fix it, replace it or train your people, whichever costs least.",
    link: { label: "Technology consulting", href: "/services" },
  },
  {
    problem: "Everyone is talking about AI, and you're not sure where it fits.",
    fix: "We find the one or two places where it saves real time or money, and skip the rest.",
    link: { label: "AI & automation", href: "/solutions/ai-automation" },
  },
  {
    problem: "Customers can't find you online, or can't pay you there.",
    fix: "We build a fast website or app that brings in enquiries and takes payments.",
    link: { label: "Websites & mobile apps", href: "/solutions/website-development" },
  },
];

const ADVISE = [
  { title: "Technology strategy", text: "A practical roadmap for your next big technology decision, with costs and priorities you can act on.", href: "/services" },
  { title: "AI consulting", text: "Where AI will pay off in your business, where it won't, and how to start small.", href: "/solutions/ai-automation" },
  { title: "Digital transformation", text: "Moving paper and manual processes onto systems, in stages, without stopping the business.", href: "/services" },
];

const BUILD = [
  { title: "Custom software & business systems", text: "POS, inventory, CRM and management systems built around how your team already works.", href: "/solutions/custom-software" },
  { title: "Websites & mobile apps", text: "Fast, professional sites and apps that win customers and take M-Pesa and card payments.", href: "/solutions/website-development" },
  { title: "Automation & integration", text: "Connect the tools you already use and remove the repetitive work in between.", href: "/solutions/system-integration" },
];

const VALUES = [
  { title: "We listen first", text: "We learn your team's actual workflow before suggesting anything." },
  { title: "Root causes, not symptoms", text: "We fix what's really slowing you down, not just what's visible." },
  { title: "Fits your budget", text: "The simplest solution that solves the problem, never an oversized system." },
  { title: "Plain English", text: "No jargon. You'll always understand what we're building and why." },
];

const FAQS = [
  {
    question: "What happens in the consultation?",
    answer: "It's a 60-minute session online, by phone or at your office. We go through how your business runs today, where time and money are being lost, and what we would recommend. You leave with practical next steps, whether or not you hire us.",
  },
  {
    question: "How much does it cost?",
    answer: "The consultation is KSH 15,000 (excluding VAT), paid after we confirm your booking. Any work after that is quoted separately, in writing, before anything starts.",
  },
  {
    question: "Do you only build software?",
    answer: "No. Sometimes the right answer is a process change, better use of software you already have, or an off-the-shelf tool. We recommend building only when it's the best option for you.",
  },
  {
    question: "Is my business too small to work with you?",
    answer: "Probably not. We size every solution to the budget, from a single shop to a business with several branches. BizTrack, our own system for Kenyan businesses, starts at KSH 3,000 a month.",
  },
  {
    question: "Do you work with businesses outside Nairobi?",
    answer: "Yes. We're based in Nairobi and work with businesses across Kenya and East Africa, mostly over Google Meet.",
  },
];

const BIZTRACK_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "BizTrack",
  url: "https://biztrack.veyratech.co.ke",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web browser",
  description: "AI-powered business management system for Kenyan businesses: point of sale, M-Pesa payments, inventory, expenses, staff and reports.",
  offers: { "@type": "Offer", price: "3000", priceCurrency: "KES" },
  author: { "@id": `${SITE_URL}/#organization` },
  publisher: { "@id": `${SITE_URL}/#organization` },
};

const BOOKING_BENEFITS = [
  "A clear picture of what's slowing your business down",
  "Practical options that fit your budget",
  "An honest answer, including if you don't need us",
];

function ServiceColumn({ icon: Icon, heading, intro, items }: { icon: typeof Compass; heading: string; intro: string; items: typeof ADVISE }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-primary/40 p-7 md:p-9">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-white">
          <Icon size={22} aria-hidden="true" />
        </span>
        <h3 className="text-2xl">{heading}</h3>
      </div>
      <p className="mt-4 text-text-secondary/80">{intro}</p>
      <ul className="mt-6 divide-y divide-white/10 border-t border-white/10">
        {items.map((item) => (
          <li key={item.title}>
            <Link href={item.href} className="group flex items-start justify-between gap-6 py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-md">
              <span>
                <span className="block text-lg font-semibold text-text-primary transition-colors group-hover:text-secondary">{item.title}</span>
                <span className="mt-1 block leading-relaxed text-text-secondary/80">{item.text}</span>
              </span>
              <ArrowUpRight size={20} className="mt-1 flex-shrink-0 text-text-muted/50 transition-colors group-hover:text-secondary" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <StructuredData data={generateLocalBusinessSchema()} />
      <StructuredData data={BIZTRACK_SCHEMA} />
      <StructuredData data={generateFAQSchema(FAQS)} />

      {/* ================================================================ */}
      {/* HERO                                                              */}
      {/* ================================================================ */}
      <section id="home" className="relative -mt-20 overflow-hidden pt-20">
        <div className="pointer-events-none absolute inset-0 bg-glow" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 bg-grid" aria-hidden="true" />

        <div className="container-custom relative pb-6 pt-8 md:pt-10 lg:pb-8">
          <div className="grid items-center gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
            <div className="animate-rise text-center lg:text-left">
              <h1 className="text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl xl:text-[3.6rem]">
                We find what&apos;s slowing your business down, and build the system that fixes it.
              </h1>

              <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-text-secondary/90 md:text-xl lg:mx-0">
                VeyraTech is a technology consultancy in Nairobi. We learn how your business actually runs, recommend
                the simplest fix, then deliver it: software, automation, or a clear plan your team can follow.
              </p>

              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
                <Button href="/book-consultation" variant="primary" size="lg">
                  Book a consultation
                  <ArrowRight size={20} aria-hidden="true" />
                </Button>
                <Button href="#approach" variant="secondary" size="lg">
                  See how we work
                </Button>
              </div>

              <ul className="mt-7 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-text-muted/80 lg:justify-start">
                {["60-minute expert session", "No sales pitch", "Plain-English advice"].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-success" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <HeroVisual />
          </div>
        </div>

        {/* Capability strip */}
        <div className="relative border-y border-white/5 bg-primary-dark/60 py-4 backdrop-blur-sm">
          <div className="container-custom">
            <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm font-medium text-text-muted/70" aria-label="What we work on">
              {CAPABILITIES.map((c) => (
                <li key={c} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-secondary" aria-hidden="true" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* BizTrack showcase */}
        <div className="container-custom relative py-6">
          <BizTrackShowcase />
        </div>
      </section>

      {/* ================================================================ */}
      {/* WHERE BUSINESSES GET STUCK (diagnostic list)                      */}
      {/* ================================================================ */}
      <section id="challenges" className="section scroll-mt-20 pt-10 md:pt-14">
        <div className="container-custom">
          <div className="max-w-2xl">
            <h2 className="section-heading">Where Kenyan businesses get stuck</h2>
            <p className="section-lead">Most of the problems we&apos;re called in for look like one of these. Each has a practical fix.</p>
          </div>

          <div className="mt-12">
            <div className="hidden grid-cols-[0.9fr_1.1fr] gap-12 pb-4 text-sm font-semibold text-text-muted/70 lg:grid" aria-hidden="true">
              <span>What you&apos;re dealing with</span>
              <span>What we do about it</span>
            </div>
            <ul className="border-t border-white/10">
              {CHALLENGES.map((c) => (
                <li key={c.problem} className="grid gap-3 border-b border-white/10 py-7 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
                  <p className="font-sora text-xl font-semibold leading-snug text-text-primary md:text-2xl">{c.problem}</p>
                  <div>
                    <p className="text-lg leading-relaxed text-text-secondary/85">{c.fix}</p>
                    <Link href={c.link.href} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-secondary hover:underline">
                      {c.link.label}
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* SERVICES: ADVISE + BUILD                                          */}
      {/* ================================================================ */}
      <section id="services" className="section scroll-mt-20 border-y border-white/5 bg-primary-dark">
        <div className="container-custom">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2 className="section-heading">Advice and delivery from one team</h2>
              <p className="section-lead">
                Some clients need a plan. Some need a system built. Most need both, so we do both, and you never get
                handed off between firms.
              </p>
            </div>
            <Button href="/services" variant="secondary" className="flex-shrink-0">
              All services
            </Button>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <ServiceColumn icon={Compass} heading="We advise" intro="For decisions you want to get right before spending money." items={ADVISE} />
            <ServiceColumn icon={Hammer} heading="We build" intro="For when the answer is a system, and you want it done properly." items={BUILD} />
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* HOW AN ENGAGEMENT WORKS                                           */}
      {/* ================================================================ */}
      <section id="approach" className="section scroll-mt-20">
        <div className="container-custom">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2 className="section-heading">How an engagement works</h2>
              <p className="section-lead">
                Every engagement starts with a consultation and follows the same four stages, so you always know
                what&apos;s happening and what you&apos;ll receive.
              </p>
            </div>
            <Button href="/how-we-work" variant="secondary" className="flex-shrink-0">
              Our process in detail
            </Button>
          </div>

          <ol className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-2 xl:grid-cols-4">
            {METHODOLOGY.slice(0, 4).map((stage) => (
              <li key={stage.number} className="flex flex-col bg-primary p-7">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-secondary/50 font-sora text-sm font-bold text-secondary">
                    {stage.number}
                  </span>
                  <span className="font-sora text-lg font-semibold text-text-primary">{stage.phase}</span>
                </div>
                <h3 className="mt-5 text-base font-semibold text-text-primary/90">{stage.title}</h3>
                <p className="mt-2 flex-1 text-[15px] leading-relaxed text-text-secondary/75">{stage.description}</p>
                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="text-sm font-semibold text-text-muted/70">You receive</p>
                  <ul className="mt-3 space-y-2">
                    {stage.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2 text-sm text-text-primary/90">
                        <CheckCircle2 size={16} className="mt-0.5 flex-shrink-0 text-secondary" aria-hidden="true" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ================================================================ */}
      {/* ABOUT / WHY US                                                    */}
      {/* ================================================================ */}
      <section id="about" className="section scroll-mt-20 border-y border-white/5 bg-primary-dark">
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className="section-heading">Technology that makes your work easier, not harder</h2>
              <div className="mt-6 space-y-5 text-lg leading-relaxed text-text-secondary/90">
                <p>
                  Many technology firms will sell you a large enterprise system when a small workflow change would do.
                  We started VeyraTech because we kept seeing businesses pay for consultants who put billable hours
                  ahead of results.
                </p>
                <p>
                  <strong className="text-text-primary">Our promise:</strong> we&apos;ll tell you if you don&apos;t need
                  us, and we&apos;ll always recommend the simplest solution that solves your problem.
                </p>
              </div>
              <Button href="/about" variant="secondary" className="mt-8">
                More about us
              </Button>
            </div>

            <div>
              <dl className="grid gap-x-10 sm:grid-cols-2">
                {VALUES.map((v) => (
                  <div key={v.title} className="border-t border-white/10 py-6">
                    <dt className="font-sora text-lg font-semibold text-text-primary">{v.title}</dt>
                    <dd className="mt-2 text-[15px] leading-relaxed text-text-secondary/80">{v.text}</dd>
                  </div>
                ))}
              </dl>
              <blockquote className="mt-4 rounded-2xl border-l-4 border-secondary bg-secondary/[0.07] p-6 font-sora text-lg font-semibold leading-snug text-text-primary">
                &ldquo;Good technology should be invisible. It should just make your work easier and your business run
                better.&rdquo;
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* OUR PRODUCTS                                                      */}
      {/* ================================================================ */}
      <section id="products" className="section scroll-mt-20">
        <div className="container-custom">
          <div className="max-w-2xl">
            <h2 className="section-heading">We build what we recommend</h2>
            <p className="section-lead">BizTrack is our own product, built and run by our team and used by Kenyan businesses every day.</p>
          </div>

          <div className="relative mt-12 overflow-hidden rounded-3xl border border-white/10 bg-primary-dark">
            <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" aria-hidden="true" />
            <div className="relative grid gap-10 p-8 md:p-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-success/10 px-3 py-1 text-xs font-semibold text-success">
                  <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
                  Live
                </span>
                <h3 className="mt-5 text-3xl md:text-4xl">BizTrack</h3>
                <p className="mt-2 font-sora text-lg font-semibold text-secondary">You sell. AI runs the rest.</p>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-text-secondary/90">
                  An AI-powered business management system for Kenyan shops: point of sale, M-Pesa payments,
                  inventory, expenses, staff and reports in one browser-based app.
                </p>
                <Button href="https://biztrack.veyratech.co.ke" variant="primary" size="lg" className="mt-8">
                  Visit BizTrack
                  <ArrowUpRight size={20} aria-hidden="true" />
                </Button>
              </div>

              <ul className="space-y-3">
                {[
                  "Point of sale with M-Pesa STK push, cash and card",
                  "Live stock levels and low-stock alerts",
                  "AI morning plan and end-of-day report by SMS and email",
                  "M-Pesa payments matched against sales",
                  "Branches and staff permissions",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-3 rounded-xl border border-white/10 bg-primary/50 p-4 text-text-primary/90">
                    <CheckCircle2 size={20} className="mt-0.5 flex-shrink-0 text-success" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* FAQ                                                               */}
      {/* ================================================================ */}
      <section id="faq" className="section scroll-mt-20 pt-0">
        <div className="container-custom">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <h2 className="section-heading">Questions we&apos;re often asked</h2>
              <p className="section-lead">
                Something else on your mind?{" "}
                <Link href="#contact" className="font-semibold text-secondary hover:underline">Send us a message</Link>.
              </p>
            </div>
            <div className="divide-y divide-white/10 border-y border-white/10">
              {FAQS.map((f) => (
                <details key={f.question} className="group py-1">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-md py-5 text-lg font-semibold text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary [&::-webkit-details-marker]:hidden">
                    {f.question}
                    <Plus size={20} className="flex-shrink-0 text-secondary transition-transform duration-200 group-open:rotate-45" aria-hidden="true" />
                  </summary>
                  <p className="max-w-2xl pb-6 leading-relaxed text-text-secondary/85">{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* BOOK CONSULTATION                                                 */}
      {/* ================================================================ */}
      <section id="book" className="section scroll-mt-20 pt-0">
        <div className="container-custom">
          <div className="relative overflow-hidden rounded-3xl border border-secondary/25 bg-gradient-to-br from-secondary/20 via-primary-dark to-primary-dark">
            <div className="pointer-events-none absolute inset-0 bg-grid opacity-60" aria-hidden="true" />
            <div className="relative grid gap-10 p-8 md:p-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <div>
                <h2 className="text-4xl md:text-5xl">Let&apos;s talk about your business</h2>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-text-secondary/90">
                  An honest conversation about your challenges and how technology can help. No sales pitch, no jargon.
                </p>
                <ul className="mt-8 space-y-3">
                  {BOOKING_BENEFITS.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-text-primary/90">
                      <CheckCircle2 size={20} className="mt-0.5 flex-shrink-0 text-success" aria-hidden="true" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-white/10 bg-primary/70 p-7 backdrop-blur">
                <ol className="space-y-4">
                  {[
                    { icon: CalendarCheck, title: "Pick a time", text: "Choose a date that suits you" },
                    { icon: MessageSquare, title: "Tell us your challenge", text: "A few details so we come prepared" },
                    { icon: Clock, title: "Meet online or in person", text: "Google Meet, phone, or at your office" },
                  ].map(({ icon: Icon, title, text }) => (
                    <li key={title} className="flex items-center gap-4">
                      <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                        <Icon size={20} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-semibold text-text-primary">{title}</p>
                        <p className="text-sm text-text-muted/80">{text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <Button href="/book-consultation" variant="primary" size="lg" className="mt-7 w-full">
                  Book a consultation
                  <ArrowRight size={20} aria-hidden="true" />
                </Button>
                <p className="mt-3 text-center text-xs text-text-muted/60">60 minutes. KSH 15,000 (excl. VAT), paid after we confirm.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* CONTACT                                                           */}
      {/* ================================================================ */}
      <section id="contact" className="section scroll-mt-20 pt-0">
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div>
              <h2 className="section-heading">Prefer to send a message?</h2>
              <p className="section-lead">Tell us what you&apos;re working on and we&apos;ll get back to you.</p>

              <ul className="mt-10 space-y-4">
                <li>
                  <a href={`mailto:${COMPANY.email}`} className="group flex items-center gap-4 rounded-2xl border border-white/10 p-5 transition-colors hover:border-secondary/40">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                      <Mail size={20} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-sm text-text-muted/70">Email</span>
                      <span className="font-semibold text-text-primary group-hover:text-secondary">{COMPANY.email}</span>
                    </span>
                  </a>
                </li>
                <li>
                  <a href={`tel:${COMPANY.phone}`} className="group flex items-center gap-4 rounded-2xl border border-white/10 p-5 transition-colors hover:border-secondary/40">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                      <Phone size={20} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-sm text-text-muted/70">Phone</span>
                      <span className="font-semibold text-text-primary group-hover:text-secondary">{COMPANY.phone}</span>
                    </span>
                  </a>
                </li>
              </ul>
              <Link href="/contact" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-secondary hover:underline">
                Full contact page <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <div className="rounded-3xl border border-white/10 bg-primary-dark p-6 md:p-8">
              <QuickContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
