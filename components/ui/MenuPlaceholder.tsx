import type { MenuItem, RamenItem } from "@/data/menu";

const isRamen = (item: MenuItem): item is RamenItem =>
  item.category === "ramen" && "broth" in item;

/**
 * Fotoğrafı henüz olmayan ürünler için stilize çizim. Ramen kaseleri kendi et suyu
 * rengini, diğer ürünler `accent` rengini kullanır. `image` alanı doldurulunca otomatik kalkar.
 */
export default function MenuPlaceholder({ item }: { item: MenuItem }) {
  return (
    <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_50%_38%,#2b211a_0%,#141416_72%)] transition-transform duration-700 group-hover:scale-105">
      <svg viewBox="0 0 200 150" className="h-[82%] w-[82%]" aria-hidden>
        {isRamen(item) ? (
          <BowlArt broth={item.broth.color} oil={item.broth.oil} />
        ) : item.category === "yan" ? (
          <PlateArt color={item.accent ?? "#D9A066"} />
        ) : (
          <GlassArt color={item.accent ?? "#8EC5E8"} />
        )}
      </svg>
    </div>
  );
}

function Steam() {
  return (
    <g stroke="#F5EBDD" strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round" fill="none">
      <path className="steam-line" d="M80 36c-6-7 6-11 0-19" />
      <path className="steam-line" d="M100 32c-6-7 6-11 0-19" />
      <path className="steam-line" d="M120 36c-6-7 6-11 0-19" />
    </g>
  );
}

function BowlArt({ broth, oil }: { broth: string; oil: string }) {
  return (
    <g>
      <Steam />
      <ellipse cx="100" cy="134" rx="66" ry="7" fill="#000" opacity="0.45" />
      <path d="M30 66h140a70 62 0 0 1-140 0z" fill="#1C1B20" />
      <path d="M38 84q62 26 124 0" stroke="#C2461F" strokeWidth="2.2" fill="none" />
      <path d="M42 92q58 22 116 0" stroke="#C2461F" strokeWidth="1.2" fill="none" opacity="0.8" />
      <ellipse cx="100" cy="66" rx="70" ry="15" fill="#EFE5D3" />
      <ellipse cx="100" cy="67.5" rx="63" ry="12" fill={broth} />
      <ellipse cx="84" cy="66" rx="9" ry="2.4" fill={oil} opacity="0.7" />
      <ellipse cx="118" cy="71" rx="6" ry="1.8" fill={oil} opacity="0.6" />
      <path
        d="M52 68q8-7 16 0t16 0t16 0t16 0t16 0"
        stroke="#F1C76A"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M62 73q8-6 16 0t16 0t16 0t16 0"
        stroke="#E5B452"
        strokeWidth="2.6"
        fill="none"
        strokeLinecap="round"
      />
      <rect x="64" y="44" width="17" height="24" rx="2" fill="#1D2A1D" transform="rotate(-12 72 56)" />
      <ellipse cx="127" cy="64" rx="13" ry="7.5" fill="#F7F0E2" />
      <ellipse cx="127" cy="64.6" rx="6.4" ry="3.8" fill="#F29A1A" />
      <circle cx="104" cy="62" r="2" fill="#8FCF5F" />
      <circle cx="97" cy="64" r="1.6" fill="#5FAE45" />
      <circle cx="110" cy="66" r="1.7" fill="#8FCF5F" />
      <path d="M44 40 150 58" stroke="#BF8A55" strokeWidth="3" strokeLinecap="round" />
      <path d="M48 34 152 54" stroke="#BF8A55" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

function PlateArt({ color }: { color: string }) {
  const pieces: [number, number][] = [
    [74, 88],
    [100, 82],
    [126, 88],
    [87, 98],
    [113, 98],
  ];
  return (
    <g>
      <Steam />
      <ellipse cx="100" cy="128" rx="74" ry="9" fill="#000" opacity="0.45" />
      <ellipse cx="100" cy="100" rx="82" ry="28" fill="#232228" />
      <ellipse cx="100" cy="96" rx="72" ry="22" fill="#EFE5D3" />
      <ellipse cx="100" cy="97" rx="58" ry="15" fill="#E2D5BF" />
      {pieces.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <ellipse cx={x} cy={y} rx="16" ry="10" fill={color} />
          <ellipse cx={x - 4} cy={y - 4} rx="6" ry="2.4" fill="#fff" opacity="0.28" />
        </g>
      ))}
      <ellipse cx="150" cy="104" rx="11" ry="5" fill="#1A120C" />
      <ellipse cx="150" cy="103" rx="8" ry="3.4" fill="#3B2414" />
    </g>
  );
}

function GlassArt({ color }: { color: string }) {
  return (
    <g>
      <ellipse cx="100" cy="134" rx="40" ry="6" fill="#000" opacity="0.45" />
      <path d="M112 16 103 72" stroke="#FFB347" strokeWidth="4" strokeLinecap="round" />
      <path
        d="M72 30h56l-7 100a6 6 0 0 1-6 5H85a6 6 0 0 1-6-5z"
        fill="#fff"
        fillOpacity="0.07"
        stroke="#fff"
        strokeOpacity="0.25"
        strokeWidth="1.5"
      />
      <path d="M75.5 58h49l-5 72a5 5 0 0 1-5 4H85.5a5 5 0 0 1-5-4z" fill={color} opacity="0.85" />
      <circle cx="92" cy="96" r="2.4" fill="#fff" opacity="0.5" />
      <circle cx="106" cy="84" r="1.8" fill="#fff" opacity="0.45" />
      <circle cx="98" cy="112" r="1.6" fill="#fff" opacity="0.4" />
      <circle cx="124" cy="50" r="10" fill="#F5E27A" opacity="0.9" />
      <circle cx="124" cy="50" r="6.5" fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="1.2" />
    </g>
  );
}
