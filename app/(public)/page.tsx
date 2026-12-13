import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, Check, Compass, Hammer, Mail, Phone, Plus } from "lucide-react";
import { Button } from "@/components/shared";
import { COMPANY, METHODOLOGY } from "@/lib/constants";
import StructuredData from "@/components/seo/StructuredData";
import { generateLocalBusinessSchema, generateFAQSchema } from "@/lib/seo/structured-data";
import { SITE_URL } from "@/lib/seo/site";
import ConnectedDay from "@/components/public/hero/ConnectedDay";
import QuickContactForm from "@/components/public/QuickContactForm";
import BizTrackShowcase from "@/components/public/BizTrackShowcase";

export const metadata: Metadata = {
  title: { absolute: "VeyraTech | Technology Consulting & Custom Software in Kenya" },
  description: "VeyraTech is a Nairobi technology consulting and software development company. We find what's slowing your business down and build the system that fixes it: business management systems, POS and inventory, websites, mobile apps and AI automation.",
  keywords: ["VeyraTech", "technology consulting Kenya", "IT consulting Nairobi", "custom software development Kenya", "software development company Kenya", "business management systems Kenya", "POS systems Kenya", "website development Kenya", "mobile app development Kenya", "system integration Kenya", "AI automation Kenya"],
};

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const CAPABILITIES = ["Websites", "Mobile apps", "POS systems", "Inventory", "CRM", "M-Pesa integration", "Business automation", "AI solutions", "Cloud & hosting"];

/** Diagnostic list: a problem the client recognises, and what we do about it. */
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

type ServiceItem = { title: string; text: string; href: string };

const ADVISE: ServiceItem[] = [
  { title: "Technology strategy", text: "A practical roadmap for your next big technology decision, with costs and priorities you can act on.", href: "/services" },
  { title: "AI consulting", text: "Where AI will pay off in your business, where it won't, and how to start small.", href: "/solutions/ai-automation" },
  { title: "Digital transformation", text: "Moving paper and manual processes onto systems in stages, without stopping the business.", href: "/services" },
];

const BUILD: ServiceItem[] = [
  { title: "Custom software & business systems", text: "POS, inventory, CRM and management systems built around how your team already works.", href: "/solutions/custom-software" },
  { title: "Websites & mobile apps", text: "Fast, professional sites and apps that win customers and take M-Pesa and card payments.", href: "/solutions/website-development" },
  { title: "Automation & integration", text: "Connect the tools you already use and remove the repetitive work in between.", href: "/solutions/system-integration" },
];

const VALUES = [
  { title: "We listen first", text: "We learn your team's actual workflow before suggesting anything." },
  { title: "Root causes, not symptoms", text: "We fix what's really slowing you down, not just what's visible." },
  { title: "Sized to your budget", text: "The simplest solution that solves the problem, never an oversized system." },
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

const BIZTRACK_FEATURES = [
  { title: "Point of sale", text: "M-Pesa STK push, cash and card, with printed or WhatsApp receipts" },
  { title: "Inventory", text: "Live stock levels and low-stock alerts" },
  { title: "AI business manager", text: "A morning plan and an end-of-day report by SMS and email" },
  { title: "M-Pesa money watch", text: "Till, paybill and Pochi payments matched against sales" },
  { title: "Branches & staff", text: "Each person sees only what the owner allows" },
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

/* ------------------------------------------------------------------ */
/* Small building blocks                                               */
/* ------------------------------------------------------------------ */

/** Solid navy button for light sections (the shared Button is styled for dark backgrounds). */
function InkButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex flex-shrink-0 items-center gap-2 rounded-lg bg-primary-dark px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-primary focus-visible:outline-ember"
    >
      {children}
    </Link>
  );
}

function ServicePanel({ icon: Icon, heading, intro, items }: { icon: typeof Compass; heading: string; intro: string; items: ServiceItem[] }) {
  return (
    <div className="rounded-3xl border border-line bg-white p-7 md:p-10">
      <div className="flex items-center gap-4">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-white">
          <Icon size={22} aria-hidden="true" />
        </span>
        <div>
          <h3 className="text-2xl text-primary-dark">{heading}</h3>
          <p className="text-[15px] text-ink-muted">{intro}</p>
        </div>
      </div>
      <ul className="mt-8 divide-y divide-line border-t border-line">
        {items.map((item) => (
          <li key={item.title}>
            <Link href={item.href} className="group flex items-start justify-between gap-6 rounded-md py-6 focus-visible:outline-ember">
              <span>
                <span className="block text-lg font-semibold text-primary-dark transition-colors group-hover:text-ember">{item.title}</span>
                <span className="mt-1.5 block leading-relaxed text-ink-muted">{item.text}</span>
              </span>
              <ArrowUpRight size={20} className="mt-1 flex-shrink-0 text-line transition-colors group-hover:text-ember" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function HomePage() {
  return (
    <>
      <StructuredData data={generateLocalBusinessSchema()} />
      <StructuredData data={BIZTRACK_SCHEMA} />
      <StructuredData data={generateFAQSchema(FAQS)} />

      {/* ============================ HERO (dark) ============================ */}
      <section id="home" className="relative -mt-20 overflow-hidden bg-primary-dark pt-20">
        <div className="pointer-events-none absolute inset-0 bg-glow" aria-hidden="true" />

        <div className="container-custom relative pb-14 pt-12 md:pt-16 lg:pb-20">
          <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <div className="text-center lg:text-left">
              <p className="text-[15px] font-medium text-white/60">Technology consulting and software, Nairobi</p>
              <h1 className="mt-5 text-[2.5rem] font-bold leading-[1.04] tracking-[-0.035em] sm:text-6xl xl:text-[4.1rem]">
                We find what&apos;s slowing your business down, and build the system that fixes it.
              </h1>
              <p className="mx-auto mt-7 max-w-[34rem] text-lg leading-relaxed text-white/75 md:text-xl lg:mx-0">
                We learn how your business actually runs, recommend the simplest fix, then deliver it: software,
                automation, or a clear plan your team can follow.
              </p>

              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
                <Button href="/book-consultation" variant="primary" size="lg">
                  Book a consultation
                  <ArrowRight size={20} aria-hidden="true" />
                </Button>
                <Button href="#approach" variant="secondary" size="lg">
                  See how we work
                </Button>
              </div>

              <p className="mt-6 text-sm text-white/55">A 60-minute session. No sales pitch, no jargon.</p>
            </div>

            <ConnectedDay />
          </div>
        </div>

        {/* Capability line */}
        <div className="relative border-t border-white/[0.07]">
          <div className="container-custom py-5">
            <ul className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-sm text-white/50" aria-label="What we work on">
              {CAPABILITIES.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* BizTrack slide box */}
        <div className="container-custom relative pb-12 pt-2">
          <BizTrackShowcase />
        </div>
      </section>

      {/* ============================ LIGHT BAND 1 ============================ */}
      <div className="bg-mist text-ink-muted">
        {/* Where businesses get stuck */}
        <section id="challenges" className="scroll-mt-20 pb-20 pt-20 md:pb-24 md:pt-28">
          <div className="container-custom">
            <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
              <h2 className="text-4xl leading-[1.08] tracking-[-0.03em] text-primary-dark md:text-5xl">Where Kenyan businesses get stuck</h2>
              <p className="max-w-xl self-end text-lg leading-relaxed md:text-xl">
                Most of the problems we&apos;re called in for look like one of these. Each one has a practical fix, and
                it&apos;s rarely the most expensive one.
              </p>
            </div>

            <div className="mt-14">
              <div className="hidden grid-cols-[0.9fr_1.1fr] gap-12 pb-4 text-sm font-semibold text-ink-muted lg:grid" aria-hidden="true">
                <span>What you&apos;re dealing with</span>
                <span>What we do about it</span>
              </div>
              <ul className="border-t-2 border-primary-dark">
                {CHALLENGES.map((c) => (
                  <li key={c.problem} className="grid gap-3 border-b border-line py-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
                    <p className="font-sora text-xl font-semibold leading-snug tracking-[-0.015em] text-primary-dark md:text-[1.6rem]">{c.problem}</p>
                    <div className="lg:pt-1">
                      <p className="text-lg leading-relaxed">{c.fix}</p>
                      <Link href={c.link.href} className="mt-3 inline-flex items-center gap-1.5 text-[15px] font-semibold text-ember hover:underline">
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

        {/* Advise + build */}
        <section id="services" className="scroll-mt-20 pb-24 md:pb-32">
          <div className="container-custom">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <h2 className="text-4xl leading-[1.08] tracking-[-0.03em] text-primary-dark md:text-5xl">Advice and delivery from one team</h2>
                <p className="mt-5 text-lg leading-relaxed md:text-xl">
                  Some clients need a plan. Some need a system built. Most need both, so we do both, and you never get
                  handed off between firms.
                </p>
              </div>
              <InkButton href="/services">All services</InkButton>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <ServicePanel icon={Compass} heading="We advise" intro="For decisions you want to get right before spending money." items={ADVISE} />
              <ServicePanel icon={Hammer} heading="We build" intro="For when the answer is a system, built properly." items={BUILD} />
            </div>
          </div>
        </section>
      </div>

      {/* ============================ DARK BAND ============================ */}
      <div className="bg-primary">
        {/* How an engagement works */}
        <section id="approach" className="scroll-mt-20 py-24 md:py-32">
          <div className="container-custom">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <h2 className="text-4xl leading-[1.08] tracking-[-0.03em] md:text-5xl">How an engagement works</h2>
                <p className="mt-5 text-lg leading-relaxed text-white/70 md:text-xl">
                  Every engagement starts with a consultation and follows the same four stages, so you always know
                  what&apos;s happening and what you&apos;ll receive.
                </p>
              </div>
              <Button href="/how-we-work" variant="secondary" className="flex-shrink-0">
                Our process in detail
              </Button>
            </div>

            <ol className="relative mt-16 grid gap-12 md:grid-cols-2 xl:grid-cols-4 xl:gap-8">
              <span className="absolute left-5 right-5 top-5 hidden h-px bg-gradient-to-r from-secondary via-secondary/40 to-white/10 xl:block" aria-hidden="true" />
              {METHODOLOGY.slice(0, 4).map((stage) => (
                <li key={stage.number} className="relative">
                  <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-secondary font-sora text-sm font-bold text-white ring-8 ring-primary">
                    {Number(stage.number)}
                  </span>
                  <h3 className="mt-6 text-2xl">{stage.phase}</h3>
                  <p className="mt-1 font-semibold text-white/85">{stage.title}</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-white/60">{stage.description}</p>
                  <p className="mt-6 text-sm font-semibold text-white/50">You receive</p>
                  <ul className="mt-3 space-y-2">
                    {stage.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2.5 text-[15px] text-white/90">
                        <Check size={16} className="mt-1 flex-shrink-0 text-secondary" strokeWidth={3} aria-hidden="true" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* BizTrack feature */}
        <section id="products" className="scroll-mt-20 pb-24 md:pb-32">
          <div className="container-custom">
            <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-primary-dark">
              <div className="grid lg:grid-cols-2">
                <div className="p-8 md:p-14">
                  <p className="text-[15px] font-medium text-white/60">We build what we recommend</p>
                  <h2 className="mt-4 flex items-center gap-4 text-4xl tracking-[-0.03em] md:text-5xl">
                    BizTrack
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-success/15 px-3 py-1 font-inter text-sm font-semibold tracking-normal text-success">
                      <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
                      Live
                    </span>
                  </h2>
                  <p className="mt-3 font-sora text-xl font-semibold text-secondary">You sell. AI runs the rest.</p>
                  <p className="mt-6 max-w-md text-lg leading-relaxed text-white/75">
                    Our own business management system for Kenyan shops, pharmacies, hardware stores and wholesalers.
                    Built, run and supported by our team.
                  </p>
                  <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <Button href="https://biztrack.veyratech.co.ke" variant="primary" size="lg">
                      Visit BizTrack
                      <ArrowUpRight size={20} aria-hidden="true" />
                    </Button>
                    <span className="text-sm text-white/55">Plans from KSh 3,000 a month</span>
                  </div>
                </div>

                <ul className="divide-y divide-white/10 border-t border-white/10 bg-white/[0.03] px-8 py-4 md:px-14 lg:border-l lg:border-t-0 lg:py-10">
                  {BIZTRACK_FEATURES.map((f) => (
                    <li key={f.title} className="flex items-start gap-4 py-5">
                      <Check size={18} className="mt-1 flex-shrink-0 text-success" strokeWidth={3} aria-hidden="true" />
                      <div>
                        <p className="font-semibold text-white">{f.title}</p>
                        <p className="mt-0.5 text-[15px] text-white/60">{f.text}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ============================ LIGHT BAND 2 ============================ */}
      <div className="bg-mist text-ink-muted">
        {/* Why VeyraTech */}
        <section id="about" className="scroll-mt-20 pb-20 pt-24 md:pt-32">
          <div className="container-custom">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
              <div>
                <h2 className="text-4xl leading-[1.08] tracking-[-0.03em] text-primary-dark md:text-5xl">
                  Technology that makes your work easier, not harder
                </h2>
                <div className="mt-7 space-y-5 text-lg leading-relaxed">
                  <p>
                    Many technology firms will sell you a large enterprise system when a small workflow change would do.
                    We started VeyraTech because we kept seeing businesses pay for consultants who put billable hours
                    ahead of results.
                  </p>
                  <p className="border-l-4 border-secondary pl-5 font-sora text-xl font-semibold leading-snug text-primary-dark">
                    We&apos;ll tell you if you don&apos;t need us, and we&apos;ll always recommend the simplest solution
                    that solves your problem.
                  </p>
                </div>
                <div className="mt-9">
                  <InkButton href="/about">More about us</InkButton>
                </div>
              </div>

              <dl className="grid content-start gap-x-10 sm:grid-cols-2">
                {VALUES.map((v) => (
                  <div key={v.title} className="border-t border-line py-7">
                    <dt className="font-sora text-xl font-semibold text-primary-dark">{v.title}</dt>
                    <dd className="mt-2 leading-relaxed">{v.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-20 pb-24 pt-8 md:pb-32">
          <div className="container-custom">
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
              <div>
                <h2 className="text-4xl leading-[1.08] tracking-[-0.03em] text-primary-dark md:text-5xl">Questions we&apos;re often asked</h2>
                <p className="mt-5 text-lg">
                  Something else on your mind?{" "}
                  <Link href="#contact" className="font-semibold text-ember hover:underline">Send us a message</Link>.
                </p>
              </div>
              <div className="border-t-2 border-primary-dark">
                {FAQS.map((f) => (
                  <details key={f.question} className="group border-b border-line">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-md py-6 text-lg font-semibold text-primary-dark focus-visible:outline-ember md:text-xl [&::-webkit-details-marker]:hidden">
                      {f.question}
                      <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-line bg-white text-ember transition-transform duration-200 group-open:rotate-45">
                        <Plus size={18} aria-hidden="true" />
                      </span>
                    </summary>
                    <p className="max-w-2xl pb-7 text-[17px] leading-relaxed">{f.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ============================ BOOK + CONTACT (dark) ============================ */}
      <section id="contact" className="relative scroll-mt-20 overflow-hidden bg-primary-dark py-24 md:py-32">
        <div className="container-custom relative">
          <div className="grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
            <div id="book" className="scroll-mt-20">
              <h2 className="text-4xl leading-[1.05] tracking-[-0.03em] md:text-6xl">Let&apos;s talk about your business</h2>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/75">
                Book a 60-minute consultation. You&apos;ll get a clear picture of what&apos;s slowing the business down,
                practical options that fit your budget, and an honest answer, including if you don&apos;t need us.
              </p>

              <div className="mt-9">
                <Button href="/book-consultation" variant="primary" size="lg">
                  Book a consultation
                  <ArrowRight size={20} aria-hidden="true" />
                </Button>
                <p className="mt-3 text-sm text-white/55">KSH 15,000 (excl. VAT), paid after we confirm. Online, by phone or at your office.</p>
              </div>

              <ul className="mt-12 grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-2">
                <li>
                  <a href={`mailto:${COMPANY.email}`} className="group flex items-center gap-3">
                    <Mail size={18} className="text-secondary" aria-hidden="true" />
                    <span className="font-semibold text-white group-hover:text-secondary">{COMPANY.email}</span>
                  </a>
                </li>
                <li>
                  <a href={`tel:${COMPANY.phone}`} className="group flex items-center gap-3">
                    <Phone size={18} className="text-secondary" aria-hidden="true" />
                    <span className="font-semibold text-white group-hover:text-secondary">{COMPANY.phone}</span>
                  </a>
                </li>
              </ul>
            </div>

            <div className="rounded-[1.75rem] border border-white/10 bg-primary p-6 md:p-9">
              <h3 className="text-2xl">Prefer to send a message?</h3>
              <p className="mt-2 text-white/65">Tell us what you&apos;re working on and we&apos;ll get back to you.</p>
              <div className="mt-6">
                <QuickContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
