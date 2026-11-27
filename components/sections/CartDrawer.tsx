"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { getExtra, getMenuItem, getRamen, SAMPLE_DATA, SPICE_LEVELS } from "@/data/menu";
import { formatPrice } from "@/lib/format";
import { cartCount, cartTotal, lineUnitPrice } from "@/lib/pricing";
import { scrollToSection } from "@/lib/scrollTo";
import { useNoodleStore, type CartLine } from "@/store/useNoodleStore";
import { BagIcon, CloseIcon, MinusIcon, PlusIcon, TrashIcon } from "../ui/icons";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Sağdan kayan sepet çekmecesi (demo sipariş akışı). */
export default function CartDrawer() {
  const open = useNoodleStore((s) => s.cartOpen);
  const close = useNoodleStore((s) => s.closeCart);
  const cart = useNoodleStore((s) => s.cart);
  const [notice, setNotice] = useState(false);
  const closeButton = useRef<HTMLButtonElement>(null);

  // Açıkken: arka planı etkileşime kapat, kaydırmayı kilitle, Esc ile kapat, odağı yönet
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const inertTargets = Array.from(document.querySelectorAll<HTMLElement>("[data-modal-inert]"));
    inertTargets.forEach((el) => el.setAttribute("inert", ""));
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    const raf = requestAnimationFrame(() => closeButton.current?.focus());

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKey);
      inertTargets.forEach((el) => el.removeAttribute("inert"));
      root.style.overflow = prevOverflow;
      previous?.focus();
    };
  }, [open, close]);

  const count = cartCount(cart);
  const total = cartTotal(cart);

  return (
    <AnimatePresence onExitComplete={() => setNotice(false)}>
      {open && (
        <div key="cart" className="fixed inset-0 z-50">
          <motion.div
            className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={close}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="sepet-baslik"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 36 }}
            className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col border-l border-white/10 bg-coal-2/95 shadow-[-30px_0_80px_-20px_rgba(0,0,0,0.7)] backdrop-blur-xl"
          >
            <header className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <div>
                <h2 id="sepet-baslik" className="font-display text-2xl font-semibold">
                  Sepetim
                </h2>
                <p className="text-xs text-cream/50">{count > 0 ? `${count} ürün` : "Henüz ürün yok"}</p>
              </div>
              <button
                ref={closeButton}
                type="button"
                onClick={close}
                aria-label="Sepeti kapat"
                className="grid size-10 place-items-center rounded-full border border-white/10 text-cream/80 transition-colors hover:border-amber/50 hover:text-amber"
              >
                <CloseIcon className="size-5" />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto overscroll-contain px-6 py-2">
              {cart.length === 0 ? (
                <EmptyCart
                  onStart={() => {
                    close();
                    scrollToSection("tasarla");
                  }}
                />
              ) : (
                <ul className="divide-y divide-white/[0.07]">
                  <AnimatePresence initial={false}>
                    {cart.map((line) => (
                      <CartRow key={line.key} line={line} />
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            <footer className="border-t border-white/10 px-6 py-5">
              <div className="flex items-baseline justify-between">
                <span className="field-label">Ara Toplam</span>
                <span className="font-display text-2xl font-semibold">{formatPrice(total)}</span>
              </div>
              <p className="mt-1 text-xs text-cream/45">Teslimat ve indirimler siparişte hesaplanır.</p>

              <AnimatePresence>
                {notice && (
                  <motion.p
                    role="status"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    className="mt-4 rounded-2xl border border-amber/30 bg-amber/10 px-4 py-3 text-sm leading-relaxed text-cream/90"
                  >
                    Bu bir demo sepettir; online sipariş çok yakında aktif olacak. İlginiz için
                    teşekkürler!
                  </motion.p>
                )}
              </AnimatePresence>

              <button
                type="button"
                disabled={cart.length === 0}
                onClick={() => setNotice(true)}
                className="btn-primary mt-4 w-full justify-center px-6 py-3.5 text-[0.95rem]"
              >
                Siparişi Tamamla
              </button>
              {SAMPLE_DATA && (
                <p className="mt-3 text-center text-[0.7rem] text-cream/35">Fiyatlar örnektir.</p>
              )}
            </footer>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

function describeLine(line: CartLine) {
  if (line.kind === "bowl") {
    const base = getRamen(line.baseId);
    const extras = line.extras
      .map((id) => getExtra(id)?.name)
      .filter((name): name is string => Boolean(name));
    const details = [`Acılık: ${SPICE_LEVELS[line.spice - 1]}`];
    if (extras.length) details.push(`Ekstra: ${extras.join(", ")}`);
    return {
      title: base?.name ?? "Özel Kase",
      details: details.join(" · "),
      swatch: base
        ? `radial-gradient(circle at 35% 30%, ${base.broth.oil}, ${base.broth.color} 70%)`
        : "#2a2a2e",
    };
  }
  const item = getMenuItem(line.itemId);
  return {
    title: item?.name ?? "Ürün",
    details: "",
    swatch: item?.accent ? `radial-gradient(circle at 35% 30%, #fff3, ${item.accent} 70%)` : "#2a2a2e",
  };
}

function CartRow({ line }: { line: CartLine }) {
  const increment = useNoodleStore((s) => s.increment);
  const decrement = useNoodleStore((s) => s.decrement);
  const removeLine = useNoodleStore((s) => s.removeLine);
  const info = describeLine(line);

  return (
    <motion.li
      layout
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 24 }}
      transition={{ duration: 0.35, ease: EASE }}
      className="flex gap-4 py-4"
    >
      <span
        aria-hidden
        className="mt-1 size-11 shrink-0 rounded-2xl ring-1 ring-white/10"
        style={{ background: info.swatch }}
      />
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <p className="font-semibold leading-snug">{info.title}</p>
          <p className="shrink-0 font-semibold text-amber">
            {formatPrice(lineUnitPrice(line) * line.qty)}
          </p>
        </div>
        {info.details && <p className="mt-1 text-xs leading-relaxed text-cream/55">{info.details}</p>}
        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center rounded-full border border-white/10">
            <button
              type="button"
              onClick={() => decrement(line.key)}
              aria-label={`${info.title} adedini azalt`}
              className="grid size-8 place-items-center text-cream/80 transition-colors hover:text-amber"
            >
              <MinusIcon className="size-4" />
            </button>
            <span className="w-7 text-center text-sm font-semibold tabular-nums">{line.qty}</span>
            <button
              type="button"
              onClick={() => increment(line.key)}
              aria-label={`${info.title} adedini artır`}
              className="grid size-8 place-items-center text-cream/80 transition-colors hover:text-amber"
            >
              <PlusIcon className="size-4" />
            </button>
          </div>
          <button
            type="button"
            onClick={() => removeLine(line.key)}
            aria-label={`${info.title} ürününü sepetten çıkar`}
            className="inline-flex items-center gap-1.5 text-xs text-cream/45 transition-colors hover:text-ember"
          >
            <TrashIcon className="size-4" />
            Kaldır
          </button>
        </div>
      </div>
    </motion.li>
  );
}

function EmptyCart({ onStart }: { onStart: () => void }) {
  return (
    <div className="flex h-full flex-col items-center justify-center py-16 text-center">
      <span className="grid size-16 place-items-center rounded-full bg-white/5 text-amber">
        <BagIcon className="size-7" />
      </span>
      <p className="mt-5 font-display text-xl font-semibold">Sepetin henüz boş</p>
      <p className="mt-2 max-w-xs text-sm text-cream/55">
        Kendi kaseni tasarla ya da menüden bir lezzet seç.
      </p>
      <button type="button" onClick={onStart} className="btn-primary mt-6 px-6 py-3 text-sm">
        Kaseni Tasarla
      </button>
    </div>
  );
}
