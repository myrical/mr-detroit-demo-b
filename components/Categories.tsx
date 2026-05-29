"use client";

import { categories } from "@/lib/products";
import Reveal from "./Reveal";
import { asset } from "@/lib/asset";

export default function Categories() {
  return (
    <section id="categories" className="bp-grid border-y border-line bg-concrete/40">
      <div className="mx-auto max-w-7xl px-5 py-24">
        <Reveal>
          <div className="mb-10 flex items-end justify-between">
            <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.9]">
              Shop the <span className="text-safety">Floor</span>
            </h2>
            <span className="eyebrow hidden text-muted sm:block">Departments</span>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {categories.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.08}>
              <a
                href={c.href}
                className="group relative block aspect-[4/5] overflow-hidden border border-line"
              >
                <img
                  src={asset(c.image)}
                  alt={c.name}
                  className="absolute inset-0 h-full w-full object-cover opacity-80 transition-all duration-500 group-hover:scale-105 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <span className="mono text-[11px] uppercase tracking-widest text-safety">
                    {c.count}
                  </span>
                  <h3 className="font-display text-3xl leading-none">{c.name}</h3>
                  <span className="mono mt-3 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-fg opacity-0 transition-opacity group-hover:opacity-100">
                    Browse →
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
