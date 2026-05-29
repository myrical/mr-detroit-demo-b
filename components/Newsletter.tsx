"use client";

import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <section className="border-y border-line bg-concrete/40">
      <div className="mx-auto max-w-4xl px-5 py-20 text-center">
        <span className="eyebrow text-safety">Clock In</span>
        <h2 className="mt-4 font-display text-[clamp(2.25rem,5vw,4rem)] leading-[0.92]">
          Join the <span className="text-safety">Night Shift</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted">
          New builds, restocks and detailing drops — straight to your inbox. No spam, just
          shine.
        </p>

        {done ? (
          <p className="mono mt-8 text-sm uppercase tracking-widest text-safety">
            ✓ You're on the line. Welcome aboard.
          </p>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (email.includes("@")) setDone(true);
            }}
            className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              className="mono flex-1 border border-line2 bg-ink px-4 py-3 text-sm text-fg outline-none placeholder:text-muted focus:border-safety"
            />
            <button type="submit" className="btn-safety plate px-7 py-3 text-sm">
              Sign Me Up
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
