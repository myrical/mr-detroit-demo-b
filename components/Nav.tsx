"use client";

import { useEffect, useState } from "react";
import { useStore } from "./StoreProvider";
import { asset } from "@/lib/asset";

const links = [
  { label: "The Lineup", href: "#lineup" },
  { label: "Shop", href: "#categories" },
  { label: "Our Story", href: "#story" },
  { label: "Why Pro-Grade", href: "#why" },
];

export default function Nav() {
  const { count, openCart } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Announcement marquee */}
      <div className="overflow-hidden border-b border-black/40 bg-safety no-bar">
        <div className="marquee-track py-1.5">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i} className="mono text-[11px] font-bold uppercase tracking-[0.25em] text-black">
              {[
                "Free fast shipping",
                "14-day satisfaction guarantee",
                "Built for all weather",
                "1,000s of happy customers",
                "Pro-grade, delivered to your door",
              ].map((t) => (
                <span key={t} className="mx-6">
                  ◆ {t}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-line bg-ink/85 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
          <a href="#top" className="flex items-center gap-3">
            <img src={asset("/images/logo.jpg")} alt="Mr Detroit" className="h-11 w-11 object-contain" />
            <span className="hidden flex-col leading-none sm:flex">
              <span className="font-display text-lg tracking-wide">Mr Detroit</span>
              <span className="mono text-[9px] uppercase tracking-[0.35em] text-safety">
                Premium Wash
              </span>
            </span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="mono text-xs uppercase tracking-widest text-muted transition-colors hover:text-fg"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={openCart}
              className="relative flex items-center gap-2 border border-line2 px-4 py-2 transition-colors hover:border-safety"
            >
              <span className="mono text-xs uppercase tracking-widest">Cart</span>
              <span className="flex h-5 min-w-5 items-center justify-center bg-safety px-1 text-xs font-bold text-black">
                {count}
              </span>
            </button>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="mono text-xs uppercase tracking-widest text-muted md:hidden"
            >
              {menuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div className="border-t border-line bg-panel md:hidden">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="mono block border-b border-line px-5 py-4 text-sm uppercase tracking-widest text-muted"
              >
                {l.label}
              </a>
            ))}
          </div>
        )}
      </header>
    </>
  );
}
