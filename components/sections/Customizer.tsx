"use client";

import { motion } from "framer-motion";
import { useRef, type KeyboardEvent, type PointerEvent } from "react";
import { EXTRAS, RAMEN, SAMPLE_DATA } from "@/data/menu";
import { formatPrice } from "@/lib/format";
import { bowlUnitPrice } from "@/lib/pricing";
import { scrollState } from "@/lib/scrollState";
import { useNoodleStore } from "@/store/useNoodleStore";
import AnimatedPrice from "../ui/AnimatedPrice";
import { CheckIcon, RotateIcon } from "../ui/icons";
import SpiceMeter from "../ui/SpiceMeter";

const MAX_YAW = 1.05; // ~60°
const MAX_PITCH = 0.26; // ~15°
const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

export default function Customizer() {
  const baseId = useNoodleStore((s) => s.baseId);
  const spice = useNoodleStore((s) => s.spice);
  const extras = useNoodleStore((s) => s.extras);
  const setBase = useNoodleStore((s) => s.setBase);
  const setSpice = useNoodleStore((s) => s.setSpice);
  const toggleExtra = useNoodleStore((s) => s.toggleExtra);
  const addBowlToCart = useNoodleStore((s) => s.addBowlToCart);
  const total = bowlUnitPrice(baseId, extras);

  return (
    <section
      id="tasarla"
      aria-labelledby="tasarla-baslik"
      className="relative flex min-h-svh items-center pb-10 pt-20 md:py-24"
    >
      <div className="mx-auto grid w-full max-w-7xl gap-4 px-4 sm:px-6 md:grid-cols-[1fr_minmax(360px,440px)] md:gap-10 lg:px-8">
        <BowlStage />

        <div className="glass rounded-[28px] p-5 sm:p-7">
          <p className="kicker">Kendi Kaseni Tasarla</p>
          <h2
            id="tasarla-baslik"
            className="mt-2 font-display text-2xl font-semibold leading-tight sm:text-3xl"
          >
            Kasen, senin kuralların.
          </h2>

          {/* Çorba / sos bazı: menüdeki ramen kaseleri */}
          <fieldset className="mt-5 sm:mt-6">
            <legend className="field-label">Çorba / Sos Bazı</legend>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {RAMEN.map((r) => {
                const active = r.id === baseId;
                return (
                  <label
                    key={r.id}
                    className={`relative flex cursor-pointer flex-col rounded-2xl border px-3 py-2.5 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-amber ${
                      active ? "border-transparent" : "border-white/10 hover:border-white/25"
                    }`}
                  >
                    <input
                      type="radio"
                      name="corba-bazi"
                      value={r.id}
                      checked={active}
                      onChange={() => setBase(r.id)}
                      className="sr-only"
                    />
                    {active && (
                      <motion.span
                        layoutId="base-highlight"
                        className="absolute inset-0 rounded-2xl border border-amber/70 bg-amber/10"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="relative flex items-center gap-2">
                      <span
                        aria-hidden
                        className="size-4 shrink-0 rounded-full ring-2 ring-white/15"
                        style={{
                          background: `radial-gradient(circle at 35% 30%, ${r.broth.oil}, ${r.broth.color} 65%)`,
                        }}
                      />
                      <span className="text-[0.82rem] font-semibold leading-tight">{r.name}</span>
                    </span>
                    <span className="relative mt-1 pl-6 text-xs text-cream/55">
                      {formatPrice(r.price)}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div className="mt-5 sm:mt-6">
            <SpiceMeter level={spice} onChange={setSpice} />
          </div>

          {/* Ekstralar: seçilen malzeme 3D kasede belirir */}
          <fieldset className="mt-5 sm:mt-6">
            <legend className="field-label">Ekstra Malzemeler</legend>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {EXTRAS.map((extra) => {
                const on = extras.includes(extra.id);
                return (
                  <label
                    key={extra.id}
                    className={`flex cursor-pointer items-center gap-2.5 rounded-2xl border px-3 py-2.5 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-amber ${
                      on
                        ? "border-amber/60 bg-amber/10"
                        : "border-white/10 bg-white/[0.03] hover:border-white/25"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={on}
                      onChange={() => toggleExtra(extra.id)}
                      className="sr-only"
                    />
                    <span
                      aria-hidden
                      className={`grid size-5 shrink-0 place-items-center rounded-md border transition-colors ${
                        on ? "border-amber bg-amber text-coal" : "border-white/25"
                      }`}
                    >
                      {on && <CheckIcon className="size-3.5" />}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[0.82rem] font-semibold">{extra.name}</span>
                      <span className="block text-xs text-cream/55">+{formatPrice(extra.price)}</span>
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div className="mt-6 flex items-end justify-between gap-4 border-t border-white/10 pt-5">
            <div>
              <p className="field-label">Toplam</p>
              <AnimatedPrice value={total} className="mt-1 block font-display text-3xl font-semibold" />
            </div>
            <button
              type="button"
              onClick={addBowlToCart}
              className="btn-primary px-6 py-3.5 text-[0.95rem]"
            >
              Sepete Ekle
            </button>
          </div>
          {SAMPLE_DATA && <p className="mt-3 text-xs text-cream/40">Fiyatlar örnektir.</p>}
        </div>
      </div>
    </section>
  );
}

/**
 * Kasenin arkada göründüğü şeffaf alan. Sürükleme kaseyi açısı sınırlı olarak döndürür.
 * `touch-pan-y` sayesinde mobilde dikey kaydırma çalışmaya devam eder.
 */
function BowlStage() {
  const drag = useRef<{ id: number; x: number; y: number; yaw: number; pitch: number } | null>(null);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    drag.current = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      yaw: scrollState.drag.yaw,
      pitch: scrollState.drag.pitch,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    scrollState.drag.yaw = clamp(d.yaw + (e.clientX - d.x) * 0.008, -MAX_YAW, MAX_YAW);
    scrollState.drag.pitch = clamp(d.pitch + (e.clientY - d.y) * 0.004, -MAX_PITCH, MAX_PITCH);
  };

  const endDrag = (e: PointerEvent<HTMLDivElement>) => {
    if (drag.current?.id === e.pointerId) drag.current = null;
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = 0.15;
    const { drag: rot } = scrollState;
    if (e.key === "ArrowLeft") rot.yaw = clamp(rot.yaw - step, -MAX_YAW, MAX_YAW);
    else if (e.key === "ArrowRight") rot.yaw = clamp(rot.yaw + step, -MAX_YAW, MAX_YAW);
    else if (e.key === "ArrowUp") rot.pitch = clamp(rot.pitch - step / 2, -MAX_PITCH, MAX_PITCH);
    else if (e.key === "ArrowDown") rot.pitch = clamp(rot.pitch + step / 2, -MAX_PITCH, MAX_PITCH);
    else return;
    e.preventDefault();
  };

  return (
    <div
      role="group"
      tabIndex={0}
      aria-label="3D kase önizlemesi. Döndürmek için sürükleyin ya da ok tuşlarını kullanın."
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onKeyDown={onKeyDown}
      className="relative h-[36svh] cursor-grab touch-pan-y select-none rounded-[28px] outline-none focus-visible:ring-2 focus-visible:ring-amber/60 active:cursor-grabbing md:h-[72svh]"
    >
      <span className="glass pointer-events-none absolute bottom-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium text-cream/75">
        <RotateIcon className="size-4 text-amber" />
        Sürükleyerek çevir
      </span>
    </div>
  );
}
