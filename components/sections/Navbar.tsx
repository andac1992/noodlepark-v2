"use client";

import { useEffect, useState } from "react";
import { cartCount } from "@/lib/pricing";
import { scrollToSection } from "@/lib/scrollTo";
import { useNoodleStore } from "@/store/useNoodleStore";
import { BagIcon } from "../ui/icons";
import { LogoMark, Wordmark } from "../ui/Logo";

const LINKS = [
  { id: "hikaye", label: "Hikâyemiz" },
  { id: "tasarla", label: "Kaseni Tasarla" },
  { id: "menu", label: "Menü" },
];

export default function Navbar() {
  const count = useNoodleStore((s) => cartCount(s.cart));
  const openCart = useNoodleStore((s) => s.openCart);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-modal-inert
      className={`fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color,backdrop-filter] duration-500 ${
        scrolled ? "border-white/5 bg-coal/60 backdrop-blur-xl" : "border-transparent"
      }`}
    >
      <nav
        aria-label="Ana menü"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 md:h-20 lg:px-8"
      >
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("hero");
          }}
          className="flex items-center gap-2.5"
          aria-label="NoodlePark ana sayfa"
        >
          <LogoMark className="size-8" />
          <Wordmark className="text-xl" />
        </a>

        <ul className="hidden items-center gap-9 text-sm font-medium text-cream/70 md:flex">
          {LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.id);
                }}
                className="transition-colors hover:text-amber"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={openCart}
          aria-label={`Sepeti aç (${count} ürün)`}
          className="glass relative inline-flex size-11 items-center justify-center rounded-full text-cream transition-transform hover:-translate-y-0.5"
        >
          <BagIcon className="size-5" />
          {count > 0 && (
            <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-amber px-1 text-[11px] font-bold text-coal">
              {count}
            </span>
          )}
        </button>
      </nav>
    </header>
  );
}
