import Reveal from "./Reveal";
import { asset } from "@/lib/asset";

export default function Story() {
  return (
    <section id="story" className="relative grain overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={asset("/images/story-bg.jpg")}
          alt="Foam-covered car at night"
          className="h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-28 md:grid-cols-[1.1fr_1fr] md:items-center">
        <div>
          <span className="eyebrow text-safety">Born in the Motor City</span>
          <h2 className="mt-4 font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.88]">
            We Don't Cut
            <br />
            <span className="text-safety">Corners.</span> We
            <br />
            Detail Them.
          </h2>
          <p className="mt-6 max-w-lg text-muted">
            Mr Detroit was built by people who grew up around engines, garages and the
            grind of the assembly line. We took that same obsession — do it right, build it
            to last — and poured it into car care. Pro-grade formulas, built for all
            weather, trusted by enthusiasts and everyday drivers alike.
          </p>

          <div className="mt-9 grid max-w-md grid-cols-3 gap-4">
            {[
              { k: "1,000s", v: "Happy customers" },
              { k: "14-Day", v: "Guarantee" },
              { k: "All-Weather", v: "Tested" },
            ].map((s) => (
              <div key={s.k} className="border-l-2 border-safety pl-3">
                <p className="font-display text-2xl leading-none">{s.k}</p>
                <p className="mono mt-1 text-[10px] uppercase tracking-wider text-muted">
                  {s.v}
                </p>
              </div>
            ))}
          </div>
        </div>

        <Reveal className="flex justify-center">
          <div className="relative">
            <div className="hazard-orange absolute -inset-3 plate opacity-90" />
            <div className="relative border border-line bg-ink p-10 plate">
              <img
                src={asset("/images/logo.jpg")}
                alt="Mr Detroit badge"
                className="h-56 w-56 object-contain"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
