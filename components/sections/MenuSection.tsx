"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { CATEGORIES, MENU, SAMPLE_DATA, type CategoryId, type MenuItem } from "@/data/menu";
import { SITE } from "@/data/site";
import { formatPrice } from "@/lib/format";
import { scrollToSection } from "@/lib/scrollTo";
import { useNoodleStore } from "@/store/useNoodleStore";
import { ArrowRightIcon, PlusIcon } from "../ui/icons";
import MenuPlaceholder from "../ui/MenuPlaceholder";

type Filter = "all" | CategoryId;

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "Tümü" },
  ...CATEGORIES.map((c) => ({ id: c.id, label: c.name })),
];

const EASE = [0.16, 1, 0.3, 1] as const;
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** Fiyat listesi ve ürün fotoğrafları (tümü data/menu.ts'den gelir). */
export default function MenuSection() {
  const [filter, setFilter] = useState<Filter>("all");
  const addItem = useNoodleStore((s) => s.addMenuItemToCart);
  const setBase = useNoodleStore((s) => s.setBase);
  const items = filter === "all" ? MENU : MENU.filter((m) => m.category === filter);

  return (
    <section
      id="menu"
      aria-labelledby="menu-baslik"
      className="relative z-10 bg-coal pb-24 pt-20 md:pb-28 md:pt-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-32 h-32 bg-linear-to-b from-transparent to-coal"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="kicker">Menü & Fiyat Listesi</p>
            <h2
              id="menu-baslik"
              className="mt-3 font-display text-4xl font-semibold leading-tight sm:text-5xl"
            >
              Bugün hangi kase?
            </h2>
            <p className="mt-3 max-w-lg text-sm text-cream/55">
              {SAMPLE_DATA
                ? "Fiyatlar ve görseller örnektir; NoodlePark'ın güncel menüsü yakında eklenecek."
                : "Tüm kaselerimiz siparişle taze hazırlanır."}
            </p>
          </div>

          <div
            role="group"
            aria-label="Menü kategorileri"
            className="glass flex w-full gap-1 overflow-x-auto rounded-full p-1 md:w-auto"
          >
            {FILTERS.map((f) => {
              const active = f.id === filter;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(f.id)}
                  className={`relative shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    active ? "text-coal" : "text-cream/70 hover:text-cream"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="menu-filter"
                      className="absolute inset-0 rounded-full bg-amber"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative">{f.label}</span>
                </button>
              );
            })}
          </div>
        </header>

        <motion.ul layout className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence initial={false}>
            {items.map((item) => (
              <MenuCard
                key={item.id}
                item={item}
                onAdd={() => addItem(item.id)}
                onCustomize={
                  item.category === "ramen"
                    ? () => {
                        setBase(item.id);
                        scrollToSection("tasarla");
                      }
                    : undefined
                }
              />
            ))}
          </AnimatePresence>
        </motion.ul>

        {SITE.trendyolUrl && (
          <div className="mt-12 flex justify-center">
            <a
              href={SITE.trendyolUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost px-6 py-3 text-sm"
            >
              Trendyol&apos;da da sipariş verebilirsiniz
              <ArrowRightIcon className="size-4" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

function MenuCard({
  item,
  onAdd,
  onCustomize,
}: {
  item: MenuItem;
  onAdd: () => void;
  onCustomize?: () => void;
}) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, ease: EASE }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-coal-2 transition-colors hover:border-amber/30"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        {item.image ? (
          <Image
            src={item.image.startsWith("/") ? `${BASE_PATH}${item.image}` : item.image}
            alt={item.name}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <MenuPlaceholder item={item} />
        )}
        {item.tags && item.tags.length > 0 && (
          <div className="absolute left-3 top-3 flex gap-1.5">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-coal/75 px-2.5 py-1 text-[0.7rem] font-semibold text-amber backdrop-blur"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl font-semibold leading-snug">{item.name}</h3>
          <span className="shrink-0 pt-0.5 font-bold text-amber">{formatPrice(item.price)}</span>
        </div>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-cream/60">{item.description}</p>
        <div className="mt-5 flex gap-2">
          <button
            type="button"
            onClick={onAdd}
            className="btn-primary flex-1 justify-center px-4 py-2.5 text-sm"
          >
            <PlusIcon className="size-4" />
            Sepete Ekle
          </button>
          {onCustomize && (
            <button type="button" onClick={onCustomize} className="btn-ghost px-4 py-2.5 text-sm">
              Özelleştir
            </button>
          )}
        </div>
      </div>
    </motion.li>
  );
}
