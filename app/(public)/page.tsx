import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  Code,
  TrendingUp,
  Shield,
  Workflow,
  Mail,
  Phone,
  CalendarCheck,
  MessageSquare,
  Clock,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/shared";
import { COMPANY, METHODOLOGY } from "@/lib/constants";
import StructuredData from "@/components/seo/StructuredData";
import { generateLocalBusinessSchema } from "@/lib/seo/structured-data";
import { SITE_URL } from "@/lib/seo/site";
import ConsultationCard from "@/components/public/hero/ConsultationCard";
import QuickContactForm from "@/components/public/QuickContactForm";
import BizTrackShowcase from "@/components/public/BizTrackShowcase";

export const metadata: Metadata = {
  title: { absolute: "VeyraTech Kenya | Technology Consulting & Software Engineering Firm" },
  description: "VeyraTech is a technology consulting and software engineering firm based in Nairobi, Kenya, working with businesses in Africa and around the world. Technology strategy, AI adoption, digital transformation and custom software, from first advice to delivery.",
  keywords: ["VeyraTech", "technology consulting firm", "IT consulting company", "digital transformation consulting", "AI consulting", "software engineering company", "technology consulting Africa", "technology consulting Kenya", "IT consulting Nairobi", "custom software development Kenya", "software development company Kenya", "business management systems Kenya", "POS systems Kenya", "website development Kenya", "mobile app development Kenya", "system integration Kenya", "AI automation Kenya"],
};

const CAPABILITIES = [
  "Technology Strategy",
  "Digital Transformation",
  "AI Adoption",
  "Custom Software",
  "Cloud & Infrastructure",
  "Systems Integration",
  "Payments & M-Pesa",
  "Web & Mobile",
  "Process Automation",
];

const VALUES = [
  { title: "We listen first", text: "We learn your team's actual workflow before suggesting anything." },
  { title: "Root causes, not symptoms", text: "We fix what's really slowing you down, not just what's visible." },
  { title: "Fits your budget", text: "The simplest solution that solves the problem — no oversized systems." },
  { title: "Plain English", text: "No jargon. You'll always understand what we're building and why." },
];

const SERVICES = [
  { icon: TrendingUp, title: "Technology Strategy", description: "Roadmaps, architecture and investment advice for your biggest technology decisions.", href: "/services" },
  { icon: Lightbulb, title: "AI Consulting", description: "Find where AI creates measurable value in your business, then put it to work responsibly.", href: "/solutions/ai-automation" },
  { icon: Shield, title: "Digital Transformation", description: "Modernise operations, connect systems and move to the cloud without disrupting the business.", href: "/services" },
  { icon: Code, title: "Custom Software", description: "Business and enterprise systems engineered around how your organisation actually works.", href: "/solutions/custom-software" },
  { icon: Workflow, title: "Automation & Integration", description: "Connect your platforms, payments and data, and remove manual work between them.", href: "/solutions/system-integration" },
  { icon: Sparkles, title: "Web & Mobile Products", description: "Customer-facing websites and apps, designed and engineered to international standards.", href: "/solutions/website-development" },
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
  "An honest answer — including if you don't need us",
];

export default function HomePage() {
  return (
    <>
      <StructuredData data={generateLocalBusinessSchema()} />
      <StructuredData data={BIZTRACK_SCHEMA} />

      {/* ================================================================ */}
      {/* HOME / HERO                                                       */}
      {/* ================================================================ */}
      <section id="home" className="relative -mt-20 overflow-hidden">
        {/* Photo background: an African team in a consulting session (Pexels licence) */}
        <div className="relative pt-20">
          <Image
            src="/images/hero-consultation-team.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[50%_30%]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-primary-dark/95 via-primary-dark/85 to-primary-dark/70 lg:via-primary-dark/65 lg:to-primary-dark/30" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-primary-dark/70 via-transparent to-primary-dark" aria-hidden="true" />

        <div className="container-custom relative pb-14 pt-10 md:pt-14 lg:pb-20 2xl:pb-28 2xl:pt-20">
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12 2xl:gap-24">
            <div className="animate-rise text-center lg:text-left">
              <span className="eyebrow">
                <span className="h-1.5 w-1.5 rounded-full bg-secondary shadow-[0_0_10px_rgba(252,132,54,0.9)]" />
                Technology consulting, from Nairobi to the world
              </span>

              <h1 className="mt-6 text-4xl font-bold leading-[1.05] sm:text-5xl md:text-6xl xl:text-[4.5rem] 2xl:text-[5.5rem]">
                Technology consulting that{" "}
                <span className="relative whitespace-nowrap text-secondary">
                  transforms
                  <svg className="absolute -bottom-2 left-0 w-full" height="12" viewBox="0 0 200 12" fill="none" aria-hidden="true" preserveAspectRatio="none">
                    <path d="M2 10C60 2, 140 2, 198 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </span>{" "}
                your business
              </h1>

              <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-text-secondary/90 md:text-xl lg:mx-0 2xl:max-w-2xl 2xl:text-2xl">
                VeyraTech is a technology consulting and software engineering firm based in Nairobi, working with
                businesses in Kenya and around the world. We help you decide what to build, then we build it:
                strategy, AI adoption, digital transformation and custom software.
              </p>

              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
                <Button href="/book-consultation" variant="primary" size="lg">
                  Book a Consultation Today
                  <ArrowRight size={20} aria-hidden="true" />
                </Button>
                <Button href="#services" variant="secondary" size="lg">
                  Explore Services
                </Button>
              </div>

              <ul className="mt-7 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-text-muted/80 lg:justify-start">
                {["Strategy through delivery", "Remote engagements worldwide", "Plain-English advice"].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-success" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <ConsultationCard />
          </div>
        </div>
        </div>

        {/* Capability strip */}
        <div className="relative border-y border-white/5 bg-primary-dark/60 py-4 backdrop-blur-sm">
          <div className="container-custom">
            <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm font-medium text-text-muted/70">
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
      {/* SERVICES                                                          */}
      {/* ================================================================ */}
      <section id="services" className="section scroll-mt-20 border-y border-white/5 bg-primary-dark pt-12 md:pt-16">
        <div className="container-custom">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="eyebrow">Services</span>
              <h2 className="section-heading mt-5">Advisory and engineering under one roof</h2>
              <p className="section-lead">We advise on the right technology decisions, then engineer the solution, so strategy and delivery never drift apart.</p>
            </div>
            <Button href="/services" variant="secondary" className="flex-shrink-0">
              All Services
              <ArrowRight size={18} aria-hidden="true" />
            </Button>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:gap-6">
            {SERVICES.map(({ icon: Icon, title, description, href }) => (
              <Link
                key={title}
                href={href}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-primary/50 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-secondary/50 hover:shadow-[0_20px_40px_-20px_rgba(252,132,54,0.35)]"
              >
                <span className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-secondary/0 blur-2xl transition-colors duration-500 group-hover:bg-secondary/15" aria-hidden="true" />
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/10 text-secondary ring-1 ring-secondary/20 transition-colors group-hover:bg-secondary group-hover:text-white">
                  <Icon size={24} aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-xl">{title}</h3>
                <p className="mt-2 flex-1 leading-relaxed text-text-secondary/85">{description}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-secondary">
                  Learn more
                  <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>

          {/* How it works */}
          <div className="mt-20">
            <h3 className="text-center text-2xl md:text-3xl">How it works</h3>
            <ol className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {METHODOLOGY.slice(0, 4).map((stage, i, arr) => (
                <li key={stage.number} className="relative">
                  {i < arr.length - 1 && (
                    <span className="absolute left-[calc(50%+2rem)] right-[calc(-50%+2rem)] top-7 hidden h-px bg-gradient-to-r from-secondary/50 to-white/5 xl:block" aria-hidden="true" />
                  )}
                  <div className="text-center">
                    <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-secondary/40 bg-secondary/10 font-sora text-lg font-bold text-secondary">
                      {stage.number}
                    </span>
                    <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-secondary/80">{stage.phase}</p>
                    <h4 className="mt-2 text-lg">{stage.title}</h4>
                    <p className="mx-auto mt-2 max-w-xs text-[15px] leading-relaxed text-text-secondary/80">{stage.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* OUR PRODUCTS                                                      */}
      {/* ================================================================ */}
      <section id="products" className="section scroll-mt-20">
        <div className="container-custom">
          <div className="max-w-2xl">
            <span className="eyebrow">Our products</span>
            <h2 className="section-heading mt-5">Built by us, live on the market</h2>
            <p className="section-lead">We don&apos;t only advise. We build and run our own software, used by businesses every day.</p>
          </div>

          <div className="relative mt-14 overflow-hidden rounded-3xl border border-white/10 bg-primary-dark">
            <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" aria-hidden="true" />
            <div className="relative grid gap-10 p-8 md:p-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-success/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-success">
                  <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
                  Live
                </span>
                <h3 className="mt-5 text-3xl md:text-4xl">BizTrack</h3>
                <p className="mt-2 font-sora text-lg font-semibold text-secondary">You sell. AI runs the rest.</p>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-text-secondary/90">
                  An AI-powered business management system for Kenyan shops — point of sale, M-Pesa payments,
                  inventory, expenses, staff and reports in one browser-based app.
                </p>
                <Button href="https://biztrack.veyratech.co.ke" variant="primary" size="lg" className="mt-8">
                  Visit BizTrack
                  <ArrowRight size={20} aria-hidden="true" />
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
      {/* ABOUT US                                                          */}
      {/* ================================================================ */}
      <section id="about" className="section scroll-mt-20 border-y border-white/5 bg-primary-dark">
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <span className="eyebrow">About us</span>
              <h2 className="section-heading mt-5">Independent advice, engineered results</h2>
              <div className="mt-6 space-y-5 text-lg leading-relaxed text-text-secondary/90">
                <p>
                  Many technology firms sell large, expensive systems when a simpler change would do. VeyraTech works
                  differently: we diagnose first, recommend what genuinely fits, and only then build. The approach is the
                  same for a growing business in Nairobi and an established company abroad.
                </p>
                <p>
                  <strong className="text-text-primary">Our promise:</strong> we&apos;ll tell you if you don&apos;t need
                  us, and we&apos;ll always recommend the simplest solution that solves your problem.
                </p>
              </div>
              <Button href="/about" variant="secondary" className="mt-8">
                More About Us
                <ArrowRight size={18} aria-hidden="true" />
              </Button>
            </div>

            <div className="grid content-start gap-4 sm:grid-cols-2 2xl:gap-5">
              {VALUES.map((v, i) => (
                <div key={v.title} className="panel p-6 transition-colors hover:border-secondary/30">
                  <span className="font-sora text-sm font-semibold text-secondary">0{i + 1}</span>
                  <h3 className="mt-3 text-lg">{v.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-text-secondary/85">{v.text}</p>
                </div>
              ))}
              <blockquote className="sm:col-span-2 rounded-2xl border-l-4 border-secondary bg-secondary/[0.07] p-6 font-sora text-lg font-semibold leading-snug text-text-primary">
                &ldquo;Good technology should be invisible. It should just make your work easier and your business run
                better.&rdquo;
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* BOOK CONSULTATION                                                 */}
      {/* ================================================================ */}
      <section id="book" className="section scroll-mt-20">
        <div className="container-custom">
          <div className="relative overflow-hidden rounded-3xl border border-secondary/25 bg-gradient-to-br from-secondary/20 via-primary-dark to-primary-dark">
            <div className="pointer-events-none absolute inset-0 bg-grid opacity-60" aria-hidden="true" />
            <div className="relative grid gap-10 p-8 md:p-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <div>
                <span className="eyebrow">
                  <CalendarCheck size={14} aria-hidden="true" />
                  Book a consultation
                </span>
                <h2 className="mt-6 text-4xl md:text-5xl">Let&apos;s talk about your business</h2>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-text-secondary/90">
                  An honest conversation about your challenges and how technology can help, online from anywhere in the
                  world or in person in Nairobi. No sales pitch, no jargon.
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
                <div className="space-y-4">
                  {[
                    { icon: CalendarCheck, title: "Pick a time", text: "Choose a date that suits you" },
                    { icon: MessageSquare, title: "Tell us your challenge", text: "A few details so we come prepared" },
                    { icon: Clock, title: "Meet online or in person", text: "Google Meet from anywhere, or in person in Nairobi" },
                  ].map(({ icon: Icon, title, text }) => (
                    <div key={title} className="flex items-center gap-4">
                      <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                        <Icon size={20} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-semibold text-text-primary">{title}</p>
                        <p className="text-sm text-text-muted/80">{text}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Button href="/book-consultation" variant="primary" size="lg" className="mt-7 w-full">
                  Book a Consultation Today
                  <ArrowRight size={20} aria-hidden="true" />
                </Button>
                <p className="mt-3 text-center text-xs text-text-muted/60">60 minutes · KSH 15,000 (excl. VAT) · pay after we confirm</p>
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
              <span className="eyebrow">Contact</span>
              <h2 className="section-heading mt-5">Prefer to send a message?</h2>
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
