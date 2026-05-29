import { asset } from "@/lib/asset";

const cols = [
  {
    title: "Shop",
    links: ["Car Care Kits", "Foam Blasters", "Microfiber Towels", "Wheels & Tires", "Interior"],
  },
  {
    title: "Support",
    links: ["Track Order", "Shipping", "14-Day Returns", "Contact", "FAQ"],
  },
  {
    title: "Company",
    links: ["Our Story", "Reviews", "Wholesale", "Careers"],
  },
];

export default function Footer() {
  return (
    <footer className="bg-ink">
      <div className="hazard h-2 w-full" />
      <div className="mx-auto max-w-7xl px-5 py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <img src={asset("/images/logo.jpg")} alt="Mr Detroit" className="h-12 w-12 object-contain" />
              <div className="leading-none">
                <p className="font-display text-xl">Mr Detroit</p>
                <p className="mono text-[9px] uppercase tracking-[0.35em] text-safety">
                  Premium Wash
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-xs text-sm text-muted">
              Pro-grade car care, built in the Motor City. From soaps and brushes to
              finishing touches — everything you need to keep your car looking its best.
            </p>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <p className="mono text-xs uppercase tracking-widest text-safety">{c.title}</p>
              <ul className="mt-4 space-y-2">
                {c.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm text-muted transition-colors hover:text-fg">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-line pt-6 sm:flex-row">
          <p className="mono text-[11px] uppercase tracking-wider text-muted">
            © {new Date().getFullYear()} Mr Detroit. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="mono text-[11px] uppercase tracking-wider text-muted">
              Secure payments
            </span>
            <span className="mono text-[11px] uppercase tracking-wider text-muted">
              Free shipping
            </span>
            <span className="mono text-[11px] uppercase tracking-wider text-muted">
              14-day returns
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
