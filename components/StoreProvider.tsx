"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { formatPrice, type Kit } from "@/lib/products";
import { asset } from "@/lib/asset";

type CartLine = { kit: Kit; qty: number };

type StoreContextValue = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  addToCart: (kit: Kit) => void;
  removeFromCart: (id: string) => void;
  openCart: () => void;
};

const StoreContext = createContext<StoreContextValue | null>(null);

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
};

export default function StoreProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const addToCart = useCallback((kit: Kit) => {
    setLines((prev) => {
      const existing = prev.find((l) => l.kit.id === kit.id);
      if (existing) {
        return prev.map((l) =>
          l.kit.id === kit.id ? { ...l, qty: l.qty + 1 } : l
        );
      }
      return [...prev, { kit, qty: 1 }];
    });
    setToast(`${kit.name} added to the line`);
    setCartOpen(true);
    window.clearTimeout((addToCart as any)._t);
    (addToCart as any)._t = window.setTimeout(() => setToast(null), 2600);
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setLines((prev) => prev.filter((l) => l.kit.id !== id));
  }, []);

  const count = lines.reduce((s, l) => s + l.qty, 0);
  const subtotal = lines.reduce((s, l) => s + l.qty * l.kit.price, 0);

  const value = useMemo<StoreContextValue>(
    () => ({
      lines,
      count,
      subtotal,
      addToCart,
      removeFromCart,
      openCart: () => setCartOpen(true),
    }),
    [lines, count, subtotal, addToCart, removeFromCart]
  );

  return (
    <StoreContext.Provider value={value}>
      {children}

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 24, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 24, x: "-50%" }}
            className="fixed bottom-6 left-1/2 z-[60] flex items-center gap-3 border border-safety bg-ink/95 px-5 py-3 plate"
          >
            <span className="h-2 w-2 animate-pulse bg-safety" />
            <span className="mono text-sm uppercase tracking-wider text-fg">{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cart Drawer */}
      <AnimatePresence>
        {cartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCartOpen(false)}
              className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="fixed right-0 top-0 z-[80] flex h-full w-full max-w-md flex-col border-l border-line bg-panel"
            >
              <div className="hazard-orange h-2 w-full" />
              <div className="flex items-center justify-between border-b border-line px-6 py-5">
                <div>
                  <p className="eyebrow text-safety">Your Build</p>
                  <h3 className="font-display text-2xl">The Line ({count})</h3>
                </div>
                <button
                  onClick={() => setCartOpen(false)}
                  className="mono text-sm text-muted hover:text-fg"
                >
                  CLOSE ✕
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-4">
                {lines.length === 0 ? (
                  <div className="mt-20 text-center">
                    <p className="mono text-sm uppercase tracking-widest text-muted">
                      The conveyor is empty
                    </p>
                    <button
                      onClick={() => setCartOpen(false)}
                      className="btn-ghost mt-6 px-6 py-3 text-sm"
                    >
                      Browse the lineup
                    </button>
                  </div>
                ) : (
                  <ul className="space-y-4">
                    {lines.map((l) => (
                      <li
                        key={l.kit.id}
                        className="flex gap-4 border border-line bg-concrete p-3"
                      >
                        <img
                          src={asset(l.kit.image)}
                          alt={l.kit.name}
                          className="h-20 w-20 shrink-0 object-contain"
                        />
                        <div className="flex flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="font-display text-lg leading-none">{l.kit.name}</p>
                              <p className="mono mt-1 text-[11px] uppercase tracking-wider text-muted">
                                {l.kit.zone} · {l.kit.pieces}pc
                              </p>
                            </div>
                            <button
                              onClick={() => removeFromCart(l.kit.id)}
                              className="mono text-xs text-muted hover:text-safety"
                            >
                              ✕
                            </button>
                          </div>
                          <div className="mt-auto flex items-center justify-between">
                            <span className="mono text-xs text-muted">QTY {l.qty}</span>
                            <span className="mono text-sm text-fg">
                              {formatPrice(l.kit.price * l.qty)}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {lines.length > 0 && (
                <div className="border-t border-line px-6 py-5">
                  <div className="flex items-center justify-between">
                    <span className="mono text-sm uppercase tracking-widest text-muted">
                      Subtotal
                    </span>
                    <span className="font-display text-2xl text-safety">
                      {formatPrice(subtotal)}
                    </span>
                  </div>
                  <button className="btn-safety mt-4 w-full plate py-4">
                    Ship It → Checkout
                  </button>
                  <p className="mono mt-3 text-center text-[11px] uppercase tracking-wider text-muted">
                    Free shipping · 14-day returns · Secure payments
                  </p>
                </div>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </StoreContext.Provider>
  );
}
