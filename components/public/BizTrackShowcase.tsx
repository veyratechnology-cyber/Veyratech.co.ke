"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, Bot, Boxes, ShoppingCart, Smartphone, Users } from "lucide-react";

const BIZTRACK_URL = "https://biztrack.veyratech.co.ke";

const SLIDES = [
  { icon: ShoppingCart, title: "Point of sale", text: "M-Pesa STK push, cash and card" },
  { icon: Boxes, title: "Inventory", text: "Live stock and low-stock alerts" },
  { icon: Bot, title: "AI business manager", text: "Morning plan and end-of-day report" },
  { icon: Smartphone, title: "M-Pesa money watch", text: "Payments matched against sales" },
  { icon: Users, title: "Branches & staff", text: "Each person sees only what you allow" },
];

const INTERVAL_MS = 3200;

/** Compact, auto-sliding showcase card for BizTrack, shown under the homepage hero. */
export default function BizTrackShowcase() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <a
      href={BIZTRACK_URL}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-label="BizTrack by VeyraTech: AI business management system. Opens in a new tab."
      className="group animate-rise relative mx-auto flex w-full max-w-3xl flex-col gap-4 overflow-hidden rounded-2xl border border-white/10 bg-primary/70 p-4 backdrop-blur transition-all duration-300 [animation-delay:250ms] hover:border-secondary/50 hover:shadow-[0_20px_40px_-20px_rgba(252,132,54,0.45)] sm:flex-row sm:items-center sm:gap-5 sm:p-5"
    >
      {/* Sweep highlight */}
      <span
        className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent motion-safe:animate-[biztrackSweep_5s_ease-in-out_infinite]"
        aria-hidden="true"
      />

      {/* Brand */}
      <div className="flex flex-shrink-0 items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary font-sora text-lg font-bold text-white shadow-[0_8px_20px_-8px_rgba(252,132,54,0.8)]">
          B
        </span>
        <div>
          <div className="flex items-center gap-2">
            <span className="font-sora text-base font-semibold text-text-primary">BizTrack</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-success/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-success">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-success" />
              </span>
              Live
            </span>
          </div>
          <p className="text-xs text-text-muted/80">Our product · You sell. AI runs the rest.</p>
        </div>
      </div>

      <span className="hidden h-10 w-px bg-white/10 sm:block" aria-hidden="true" />

      {/* Sliding features */}
      <div className="relative min-w-0 flex-1 overflow-hidden" aria-live="off">
        <div
          className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {SLIDES.map(({ icon: Icon, title, text }, i) => (
            <div key={title} className="flex w-full flex-shrink-0 items-center gap-3" aria-hidden={i !== index}>
              <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-secondary/10 text-secondary ring-1 ring-secondary/20">
                <Icon size={18} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-text-primary">{title}</p>
                <p className="truncate text-xs text-text-secondary/80">{text}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-2 flex gap-1.5" aria-hidden="true">
          {SLIDES.map((s, i) => (
            <span
              key={s.title}
              className={`h-1 rounded-full transition-all duration-500 ${i === index ? "w-5 bg-secondary" : "w-1.5 bg-white/20"}`}
            />
          ))}
        </div>
      </div>

      {/* CTA */}
      <span className="inline-flex flex-shrink-0 items-center justify-center gap-1.5 rounded-lg bg-secondary/10 px-4 py-2 text-sm font-semibold text-secondary ring-1 ring-secondary/30 transition-colors group-hover:bg-secondary group-hover:text-white">
        Visit BizTrack
        <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
      </span>
    </a>
  );
}
