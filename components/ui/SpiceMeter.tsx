"use client";

import type { CSSProperties } from "react";
import { SPICE_LEVELS } from "@/data/menu";
import type { SpiceLevel } from "@/store/useNoodleStore";
import { ChiliIcon } from "./icons";

/** Acılık 1 → 5: kehribardan kor kırmızısına */
export const SPICE_COLORS = ["#FFB347", "#FF9A3C", "#FF7A30", "#FF5A26", "#FF3B1F"];

export default function SpiceMeter({
  level,
  onChange,
}: {
  level: SpiceLevel;
  onChange: (level: SpiceLevel) => void;
}) {
  const label = SPICE_LEVELS[level - 1];
  const color = SPICE_COLORS[level - 1];

  return (
    <div>
      <div className="flex items-center justify-between">
        <label htmlFor="acilik" className="field-label">
          Acılık Seviyesi
        </label>
        <span className="text-sm font-bold transition-colors duration-300" style={{ color }}>
          {label}
        </span>
      </div>

      <div className="mt-2.5 flex items-center gap-1" aria-hidden>
        {SPICE_COLORS.map((c, i) => {
          const on = i < level;
          return (
            <ChiliIcon
              key={c}
              className={`size-6 transition-all duration-300 ${on ? "scale-100" : "scale-90 opacity-20"}`}
              style={{
                color: on ? c : "#F5EBDD",
                filter: on ? `drop-shadow(0 0 ${3 + level * 2}px ${color}99)` : "none",
              }}
            />
          );
        })}
      </div>

      <input
        id="acilik"
        type="range"
        min={1}
        max={5}
        step={1}
        value={level}
        onChange={(e) => onChange(Number(e.target.value) as SpiceLevel)}
        aria-valuetext={label}
        className="spice-range mt-3"
        style={{ "--fill": `${((level - 1) / 4) * 100}%`, "--thumb": color } as CSSProperties}
      />
    </div>
  );
}
