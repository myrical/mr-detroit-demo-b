"use client";

import { motion } from "framer-motion";
import { asset } from "@/lib/asset";

export default function Hero() {
  return (
    <section id="top" className="relative grain overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        {/* Foam-covered car sits on the right; dark negative space on the left for the headline */}
        {/* Mobile: contain so the whole car is visible (zoomed out); Desktop: cover */}
        <img
          src={asset("/images/hero.png")}
          alt="Foam-covered car being detailed in a Detroit garage"
          className="h-full w-full object-contain object-top sm:object-cover sm:object-right"
          style={{ filter: "contrast(1.05) saturate(1.06)" }}
        />
        {/* Scrim: reinforce the dark left behind the text, keep the car clear on the right */}
        <div className="absolute inset-0 bg-gradient-to-r from-ink from-10% via-ink/35 via-55% to-transparent to-95%" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/30" />
        {/* Mobile only: extra scrim so the body copy stays readable over the car */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/25 sm:hidden" />
      </div>

      {/* Blueprint grid + scanlines */}
      <div className="bp-grid absolute inset-0 opacity-60" />

      <div className="relative mx-auto grid min-h-[88vh] max-w-7xl items-center px-5 py-24">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 flex items-center gap-3"
          >
            <span className="hazard-orange h-3 w-12 plate" />
            <span className="eyebrow text-safety">Est. Detroit · Pro-Grade Car Care</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="font-display text-[clamp(3rem,9vw,7.5rem)] leading-[0.98] sm:leading-[0.86]"
          >
            Detroit Built.
            <br />
            <span className="text-safety">Showroom</span> Finish.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-6 max-w-xl text-lg text-fg/90 [text-shadow:0_1px_12px_rgba(0,0,0,0.75)] sm:text-muted sm:[text-shadow:none]"
          >
            Engineered on the line, not the lab. Pro-grade soaps, foam cannons, microfiber
            and wheel care — assembled into kits that do the whole job. No guesswork.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a href="#lineup" className="btn-safety plate px-8 py-4 text-sm">
              Shop the Lineup
            </a>
            <a href="#story" className="btn-ghost px-8 py-4 text-sm">
              The Motor City Story
            </a>
          </motion.div>

          {/* Build-process steps */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-14 grid max-w-2xl grid-cols-3 divide-x divide-line border-y border-line"
          >
            {[
              { n: "01", t: "Pick a Build", d: "Kits by zone" },
              { n: "02", t: "We Ship Fast", d: "Free delivery" },
              { n: "03", t: "Showroom Shine", d: "Or money back" },
            ].map((s) => (
              <div key={s.n} className="px-4 py-4">
                <span className="mono text-xs text-safety">{s.n}</span>
                <p className="mt-1 font-display text-lg leading-none">{s.t}</p>
                <p className="mono mt-1 text-[10px] uppercase tracking-wider text-muted">
                  {s.d}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
