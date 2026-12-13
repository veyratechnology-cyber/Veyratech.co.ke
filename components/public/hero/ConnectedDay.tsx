"use client";

import React, { useEffect, useState } from "react";
import { Check, ShoppingBag, Smartphone, PackageCheck, FileBarChart } from "lucide-react";

/**
 * Hero illustration: one day in a connected Kenyan shop, played as a timed sequence.
 * Each event lights up in turn, then the sequence holds and restarts.
 * Visitors who prefer reduced motion see the finished state.
 */
const EVENTS = [
  { time: "10:42", icon: ShoppingBag, title: "Sale rung up at the till", detail: "2 items, KES 2,450", tone: "neutral" },
  { time: "10:42", icon: Smartphone, title: "M-Pesa payment matched", detail: "Confirmed and recorded against the sale", tone: "paid" },
  { time: "10:43", icon: PackageCheck, title: "Stock updated", detail: "Cooking oil 5L: 3 left, reorder sent to supplier", tone: "neutral" },
  { time: "21:00", icon: FileBarChart, title: "Owner gets the day's report", detail: "112 sales, KES 186,300, sent by SMS and email", tone: "neutral" },
] as const;

const STEP_MS = 1700;
const HOLD_MS = 3200;

export default function ConnectedDay() {
  // Number of events that have happened (0..EVENTS.length)
  const [done, setDone] = useState<number>(EVENTS.length);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let step = 0;
    let timer: number;
    const tick = () => {
      step = step >= EVENTS.length ? 0 : step + 1;
      setDone(step);
      timer = window.setTimeout(tick, step === EVENTS.length ? HOLD_MS : step === 0 ? 500 : STEP_MS);
    };
    timer = window.setTimeout(tick, 600);
    return () => window.clearTimeout(timer);
  }, []);

  const progress = done === 0 ? 0 : ((done - 1) / (EVENTS.length - 1)) * 100;

  return (
    <figure className="relative mx-auto w-full max-w-[480px]" aria-label="Example: a day in a connected shop">
      <div className="absolute -inset-6 rounded-[2.5rem] bg-secondary/10 blur-3xl" aria-hidden="true" />
      <div className="relative rounded-[1.75rem] border border-white/10 bg-[#0A1F3A]/90 p-6 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)] backdrop-blur sm:p-7">
        <figcaption className="flex items-center justify-between gap-4">
          <span className="font-sora text-[15px] font-semibold text-white">A day in a connected shop</span>
          <span className="rounded-full border border-white/15 px-2.5 py-1 text-xs text-white/60">Example</span>
        </figcaption>

        <ol className="relative mt-7">
          {/* Rail */}
          <span className="absolute bottom-6 left-[19px] top-5 w-px bg-white/10" aria-hidden="true">
            <span
              className="absolute inset-x-0 top-0 bg-secondary transition-[height] duration-700 ease-out"
              style={{ height: `${progress}%` }}
            />
          </span>

          {EVENTS.map((e, i) => {
            const happened = i < done;
            const current = i === done - 1;
            const Icon = e.icon;
            return (
              <li
                key={e.title}
                className={`relative flex gap-4 pb-6 last:pb-0 transition-opacity duration-500 ${happened ? "opacity-100" : "opacity-35"}`}
              >
                <span
                  className={`relative z-10 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border transition-colors duration-500 ${
                    happened
                      ? e.tone === "paid"
                        ? "border-success bg-success text-[#06281A]"
                        : "border-secondary bg-secondary text-white"
                      : "border-white/15 bg-[#0A1F3A] text-white/60"
                  } ${current ? "shadow-[0_0_0_6px_rgba(252,132,54,0.18)]" : ""}`}
                >
                  {happened && e.tone === "paid" ? <Check size={18} strokeWidth={3} aria-hidden="true" /> : <Icon size={18} aria-hidden="true" />}
                </span>
                <div className="min-w-0 pt-0.5">
                  <div className="flex items-baseline gap-3">
                    <span className="font-sora text-sm font-semibold tabular-nums text-white/50">{e.time}</span>
                    <span className="text-[15px] font-semibold text-white">{e.title}</span>
                  </div>
                  <p className="mt-1 text-sm leading-snug text-white/65">{e.detail}</p>
                </div>
              </li>
            );
          })}
        </ol>

        <p className="mt-7 border-t border-white/10 pt-5 text-sm leading-relaxed text-white/60">
          Till, payments, stock and reporting working as one system. This is the kind of system we design and build.
        </p>
      </div>
    </figure>
  );
}
