import * as THREE from "three";

/**
 * Kasenin yerel ölçüleri (dünya birimi). Kase tabanı y=0, ağız yarıçapı ~1.02.
 * Profil noktaları (yarıçap, yükseklik) bir spline ile yumuşatılıp LatheGeometry ile döndürülür.
 * DEPTH tüm yükseklikleri ölçekler (ramen kasesi derin olur).
 */
const DEPTH = 1.3;
export const BROTH_Y = 0.36 * DEPTH;
export const RIM_Y = 0.578 * DEPTH;

const OUTER_PROFILE: [number, number][] = [
  [0, 0],
  [0.34, 0],
  [0.4, 0.02],
  [0.42, 0.06],
  [0.5, 0.085],
  [0.7, 0.17],
  [0.86, 0.3],
  [0.96, 0.43],
  [1.01, 0.53],
  [1.02, 0.565],
];

const INNER_PROFILE: [number, number][] = [
  [1.02, 0.565],
  [0.995, 0.578],
  [0.965, 0.55],
  [0.92, 0.47],
  [0.84, 0.37],
  [0.72, 0.28],
  [0.55, 0.2],
  [0.32, 0.145],
  [0, 0.13],
];

function smoothProfile(points: [number, number][], divisions: number) {
  const curve = new THREE.SplineCurve(points.map(([x, y]) => new THREE.Vector2(x, y * DEPTH)));
  return curve.getPoints(divisions);
}

export const OUTER_POINTS = smoothProfile(OUTER_PROFILE, 48);
export const INNER_POINTS = smoothProfile(INNER_PROFILE, 48);

/** Profilin verilen yükseklikteki yarıçapı (doğrusal ara değer). */
function radiusAt(points: THREE.Vector2[], y: number) {
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i];
    const b = points[i + 1];
    if (a.y !== b.y && (y - a.y) * (y - b.y) <= 0) {
      return a.x + ((y - a.y) / (b.y - a.y)) * (b.x - a.x);
    }
  }
  return points[points.length - 1].x;
}

/** Et suyu diskinin yarıçapı: iç duvara hafifçe gömülür ki boşluk görünmesin. */
export const BROTH_R = radiusAt(INNER_POINTS, BROTH_Y) + 0.004;

/** Kasenin dışındaki dekoratif sır bantlarının yükseklikleri */
export const BAND_HEIGHTS = [0.47 * DEPTH, 0.425 * DEPTH];

export const bandRadius = (y: number) => radiusAt(OUTER_POINTS, y) + 0.004;
