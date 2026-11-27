/**
 * Scroll hikâyesinin anahtar pozları. Zaman çizelgesi `t` (0..5) iki poz arasında
 * smoothstep ile örneklenir, CameraRig de sonucu her karede yumuşatarak uygular.
 *
 * t = 0 Hero · 1 Adım 1 (erişte) · 2 Adım 2 (kemik suyu) · 3 Adım 3 (taze dokunuşlar)
 *     4 Customizer · 5 Çıkış (menü bölümü)
 */
export type Vec3 = [number, number, number];

export interface Pose {
  camPos: Vec3;
  camLook: Vec3;
  bowlPos: Vec3;
  bowlRot: Vec3;
  bowlScale: number;
  explode: number;
  noodleLift: number;
  steam: number;
  glow: number;
  parallax: number;
  interact: number;
}

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
const lerp = (a: number, b: number, f: number) => a + (b - a) * f;
const smooth = (x: number) => x * x * (3 - 2 * x);

export function createPose(): Pose {
  return {
    camPos: [0, 2, 6.4],
    camLook: [0, 0.2, 0],
    bowlPos: [0, 0, 0],
    bowlRot: [0, 0, 0],
    bowlScale: 1,
    explode: 0,
    noodleLift: 0,
    steam: 0.7,
    glow: 0.3,
    parallax: 1,
    interact: 0,
  };
}

/** Yatay ekranlar: kase metnin karşı tarafında durur. */
function landscapePoses(aspect: number): Pose[] {
  // Dar ekranlarda yatay kaydırmalar ve ölçek küçülür
  const k = clamp((aspect - 0.9) / 0.88, 0.55, 1);
  const s = clamp(aspect / 1.6, 0.82, 1);
  return [
    // 0 · Hero: kase sağda, fareye tepki verir
    {
      camPos: [0, 2.05, 6.4],
      camLook: [0, 0.15, 0],
      bowlPos: [1.6 * k, -0.3, 0],
      bowlRot: [0.1, -0.55, 0],
      bowlScale: s * 1.3,
      explode: 0,
      noodleLift: 0,
      steam: 0.75,
      glow: 0.35,
      parallax: 1,
      interact: 0,
    },
    // 1 · El yapımı erişte: kase solda döner, malzemeler yukarı ayrılır (kart sağda)
    {
      camPos: [0, 1.9, 6.0],
      camLook: [0, 0.6, 0],
      bowlPos: [-0.95 * k, -0.35, 0],
      bowlRot: [0.2, 0.75, 0],
      bowlScale: s * 1.05,
      explode: 1,
      noodleLift: 1,
      steam: 0.45,
      glow: 0.45,
      parallax: 0.3,
      interact: 0,
    },
    // 2 · Kemik suyu: kamera üstten açıyla yaklaşır, parlama ve buhar artar (kart solda)
    {
      camPos: [0.2, 4.4, 3.1],
      camLook: [0.2, -0.15, 0],
      bowlPos: [1.15 * k, -0.2, 0],
      bowlRot: [0, 1.7, 0],
      bowlScale: s * 1.1,
      explode: 0.85,
      noodleLift: 0,
      steam: 1.15,
      glow: 1,
      parallax: 0.15,
      interact: 0,
    },
    // 3 · Taze dokunuşlar: malzemeler kaseye geri yerleşir (kart sağda)
    {
      camPos: [0, 2.1, 5.9],
      camLook: [0, 0.25, 0],
      bowlPos: [-1.25 * k, -0.15, 0],
      bowlRot: [0.14, 6.03, 0],
      bowlScale: s * 1.15,
      explode: 0,
      noodleLift: 0,
      steam: 0.8,
      glow: 0.55,
      parallax: 0.25,
      interact: 0,
    },
    // 4 · Customizer: kase solda, sürüklenebilir
    {
      camPos: [0, 2.0, 6.3],
      camLook: [0, 0.2, 0],
      bowlPos: [-1.75 * k, -0.2, 0],
      bowlRot: [0.16, 6.63, 0],
      bowlScale: s * 1.2,
      explode: 0,
      noodleLift: 0,
      steam: 0.8,
      glow: 0.45,
      parallax: 0.12,
      interact: 1,
    },
    // 5 · Çıkış: menü bölümü gelirken yukarı süzülür
    {
      camPos: [0, 2.0, 6.3],
      camLook: [0, 0.2, 0],
      bowlPos: [-1.75 * k, 3.4, 0],
      bowlRot: [0.5, 7.5, 0],
      bowlScale: s,
      explode: 0,
      noodleLift: 0,
      steam: 0.3,
      glow: 0.3,
      parallax: 0,
      interact: 0,
    },
  ];
}

/** Dikey ekranlar (telefon): kase ortada, metin ve kartlar üstte/altta. */
function portraitPoses(aspect: number): Pose[] {
  const s = clamp(aspect * 1.3, 0.56, 0.92);
  return [
    {
      camPos: [0, 2.0, 7.2],
      camLook: [0, 0, 0],
      bowlPos: [0, -1.0, 0],
      bowlRot: [0.12, -0.55, 0],
      bowlScale: s,
      explode: 0,
      noodleLift: 0,
      steam: 0.75,
      glow: 0.35,
      parallax: 0.6,
      interact: 0,
    },
    {
      camPos: [0, 1.7, 6.6],
      camLook: [0, 0.5, 0],
      bowlPos: [0, 0.3, 0],
      bowlRot: [0.2, 0.75, 0],
      bowlScale: s,
      explode: 1,
      noodleLift: 1,
      steam: 0.45,
      glow: 0.45,
      parallax: 0.2,
      interact: 0,
    },
    {
      camPos: [0, 4.8, 4.0],
      camLook: [0, 0, 0],
      bowlPos: [0, 0.45, -0.6],
      bowlRot: [0, 1.7, 0],
      bowlScale: s * 1.05,
      explode: 0.85,
      noodleLift: 0,
      steam: 1.15,
      glow: 1,
      parallax: 0.1,
      interact: 0,
    },
    {
      camPos: [0, 2.0, 7.0],
      camLook: [0, 0.2, 0],
      bowlPos: [0, 0.75, 0],
      bowlRot: [0.14, 6.03, 0],
      bowlScale: s,
      explode: 0,
      noodleLift: 0,
      steam: 0.8,
      glow: 0.55,
      parallax: 0.2,
      interact: 0,
    },
    {
      camPos: [0, 2.0, 7.2],
      camLook: [0, 0.2, 0],
      bowlPos: [0, 1.0, 0],
      bowlRot: [0.16, 6.63, 0],
      bowlScale: s,
      explode: 0,
      noodleLift: 0,
      steam: 0.8,
      glow: 0.45,
      parallax: 0.1,
      interact: 1,
    },
    {
      camPos: [0, 2.0, 7.2],
      camLook: [0, 0.2, 0],
      bowlPos: [0, 4.4, 0],
      bowlRot: [0.5, 7.5, 0],
      bowlScale: s * 0.9,
      explode: 0,
      noodleLift: 0,
      steam: 0.3,
      glow: 0.3,
      parallax: 0,
      interact: 0,
    },
  ];
}

export function getPoses(aspect: number): Pose[] {
  return aspect < 0.9 ? portraitPoses(aspect) : landscapePoses(aspect);
}

function lerp3(out: Vec3, a: Vec3, b: Vec3, f: number) {
  out[0] = lerp(a[0], b[0], f);
  out[1] = lerp(a[1], b[1], f);
  out[2] = lerp(a[2], b[2], f);
}

/** `t` anındaki pozu `out` içine yazar (her karede çağrılır, bellek ayırmaz). */
export function samplePose(poses: Pose[], t: number, out: Pose): Pose {
  const max = poses.length - 1;
  const tc = clamp(t, 0, max);
  const i = Math.min(Math.floor(tc), max - 1);
  const f = smooth(tc - i);
  const a = poses[i];
  const b = poses[i + 1];
  lerp3(out.camPos, a.camPos, b.camPos, f);
  lerp3(out.camLook, a.camLook, b.camLook, f);
  lerp3(out.bowlPos, a.bowlPos, b.bowlPos, f);
  lerp3(out.bowlRot, a.bowlRot, b.bowlRot, f);
  out.bowlScale = lerp(a.bowlScale, b.bowlScale, f);
  out.explode = lerp(a.explode, b.explode, f);
  out.noodleLift = lerp(a.noodleLift, b.noodleLift, f);
  out.steam = lerp(a.steam, b.steam, f);
  out.glow = lerp(a.glow, b.glow, f);
  out.parallax = lerp(a.parallax, b.parallax, f);
  out.interact = lerp(a.interact, b.interact, f);
  return out;
}
