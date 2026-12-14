"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Clock, Globe2 } from "lucide-react";

/**
 * Hero card: what a client gets from the first consultation.
 * On load the agenda ticks off once, step by step; reduced-motion visitors see it complete.
 */
const AGENDA = [
  { title: "Understand your business", text: "How you work today, your goals and your constraints" },
  { title: "Find what's holding you back", text: "Where time, money and data are being lost" },
  { title: "Recommend the right fix", text: "Practical options, sized to your budget" },
  { title: "Agree clear next steps", text: "An action plan you can use, with or without us" },
];

export default function ConsultationCard() {
  const [done, setDone] = useState<number>(AGENDA.length);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setDone(0);
    const timers = AGENDA.map((_, i) => window.setTimeout(() => setDone(i + 1), 700 + i * 650));
    return () => timers.forEach(window.clearTimeout);
  }, []);

  return (
    <div className="relative mx-auto w-full max-w-[460px] 2xl:max-w-[540px] lg:ml-auto lg:mr-0">
      <div className="rounded-3xl border border-white/15 bg-primary-dark/75 p-6 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)] backdrop-blur-md sm:p-8">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl font-semibold">Your first consultation</h2>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary/15 px-3 py-1 text-sm font-semibold text-secondary">
            <Clock size={14} aria-hidden="true" />
            60 min
          </span>
        </div>
        <p className="mt-2 text-sm text-white/65">What we cover together, before you commit to anything.</p>

        <ol className="mt-6 space-y-4">
          {AGENDA.map((item, i) => {
            const ticked = i < done;
            return (
              <li key={item.title} className="flex gap-4">
                <span
                  className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border text-sm font-bold transition-all duration-500 ${
                    ticked ? "border-secondary bg-secondary text-white" : "border-white/20 text-white/60"
                  }`}
                >
                  {ticked ? <Check size={16} strokeWidth={3} aria-hidden="true" /> : i + 1}
                </span>
                <div>
                  <p className="font-semibold text-white">{item.title}</p>
                  <p className="mt-0.5 text-sm leading-snug text-white/65">{item.text}</p>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mt-7 border-t border-white/10 pt-6">
          <Link
            href="/book-consultation"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-secondary px-5 py-3.5 font-semibold text-white transition-colors hover:bg-secondary-hover"
          >
            Book your session
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <p className="mt-3 flex items-center justify-center gap-2 text-xs text-white/60">
            <Globe2 size={14} aria-hidden="true" />
            Online worldwide, or in person in Nairobi. KSH 15,000 (excl. VAT)
          </p>
        </div>
      </div>
    </div>
  );
}
