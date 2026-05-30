"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { formatPrice, kits, zones, type Kit } from "@/lib/products";
import { useStore } from "./StoreProvider";
import Reveal from "./Reveal";
import { asset } from "@/lib/asset";

function KitCard({ kit, index }: { kit: Kit; index: number }) {
  const { addToCart } = useStore();
  const [hover, setHover] = useState(false);

  return (
    <Reveal delay={(index % 3) * 0.08}>
      <motion.article
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        className="group relative flex h-full flex-col border border-line bg-panel transition-colors duration-300 hover:border-line2"
        style={hover ? { boxShadow: `0 0 0 1px ${kit.accent}55, 0 18px 50px -24px ${kit.accent}` } : undefined}
      >
        {/* Station tag */}
        <div className="flex items-center justify-between border-b border-line px-4 py-2">
          <span className="mono text-[11px] uppercase tracking-widest text-muted">
            STATION {kit.station}
          </span>
          <span
            className="mono text-[11px] uppercase tracking-widest"
            style={{ color: kit.accent }}
          >
            {kit.zone}
          </span>
        </div>

        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-gradient-to-b from-concrete to-ink">
          <div className="bp-grid absolute inset-0 opacity-40" />
          <img
            src={asset(kit.image)}
            alt={`${kit.name} — ${kit.subtitle}`}
            className="relative h-full w-full object-contain p-6 transition-transform duration-500 group-hover:scale-105"
          />
          <span
            className="absolute left-0 top-4 px-3 py-1 mono text-[11px] font-bold uppercase tracking-wider text-black"
            style={{ background: kit.accent }}
          >
            {kit.pieces}-piece
          </span>
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-display text-3xl leading-none">{kit.name}</h3>
          <p className="mt-1 text-sm text-muted">{kit.subtitle}</p>

          <div className="mt-3 flex items-center gap-2">
            <span className="text-sm" style={{ color: kit.accent }}>
              {"★".repeat(Math.round(kit.rating))}
            </span>
            <span className="mono text-[11px] text-muted">
              {kit.rating} · {kit.reviews} reviews
            </span>
          </div>

          <div className="mt-auto flex items-end justify-between pt-5">
            <div>
              <p className="mono text-[10px] uppercase tracking-widest text-muted">Price</p>
              <p className="font-display text-2xl text-fg">{formatPrice(kit.price)}</p>
            </div>
            <button
              onClick={() => addToCart(kit)}
              className="btn-safety plate px-5 py-3 text-xs"
            >
              Add to Line +
            </button>
          </div>
        </div>
      </motion.article>
    </Reveal>
  );
}

export default function Lineup() {
  return (
    <section id="lineup" className="mx-auto max-w-7xl px-5 py-24">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-8">
          <div>
            <span className="eyebrow text-safety">The Lineup · {kits.length} Builds</span>
            <h2 className="mt-3 font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.9]">
              Pick Your <span className="text-safety">Build</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted">
            Every kit is a complete station — sourced, spec'd and bundled so you wash,
            clean and finish without a single missing piece.
          </p>
        </div>
      </Reveal>

      {zones.map((zone) => {
        const group = kits.filter((k) => k.zone === zone);
        if (group.length === 0) return null;
        return (
          <div key={zone} className="mt-16 first:mt-12">
            <Reveal>
              <div className="mb-6 flex items-center gap-4">
                <span className="hazard-orange h-4 w-10 plate" />
                <h3 className="font-display text-2xl leading-none sm:text-3xl">{zone}</h3>
                <span className="mono text-[11px] uppercase tracking-widest text-muted">
                  {group.length.toString().padStart(2, "0")}{" "}
                  {group.length === 1 ? "build" : "builds"}
                </span>
                <span className="h-px flex-1 bg-line" />
              </div>
            </Reveal>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {group.map((kit, i) => (
                <KitCard key={kit.id} kit={kit} index={i} />
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}
