import * as THREE from "three";
import { createRng } from "@/lib/rng";

/**
 * Tamamen kodla üretilen dokular: dışarıdan görsel indirilmez.
 * Her doku ilk kullanımda bir kez oluşturulur ve tüm örnekler arasında paylaşılır.
 */

function makeCanvas(size: number) {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("2D canvas desteklenmiyor");
  return { canvas, ctx };
}

function colorTexture(canvas: HTMLCanvasElement) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

let eggCut: THREE.Texture | null = null;
/** Yarım yumurtanın kesit yüzü: beyaz halka ve kıvamlı (jammy) sarı. */
export function getEggCutTexture() {
  if (eggCut) return eggCut;
  const { canvas, ctx } = makeCanvas(256);
  ctx.fillStyle = "#F7F0E2";
  ctx.beginPath();
  ctx.arc(128, 128, 128, 0, Math.PI * 2);
  ctx.fill();

  const yolk = ctx.createRadialGradient(128, 136, 6, 128, 132, 82);
  yolk.addColorStop(0, "#FFA41F");
  yolk.addColorStop(0.55, "#F28B12");
  yolk.addColorStop(0.82, "#EBA43A");
  yolk.addColorStop(1, "rgba(247,240,226,0)");
  ctx.fillStyle = yolk;
  ctx.beginPath();
  ctx.arc(128, 132, 84, 0, Math.PI * 2);
  ctx.fill();

  // Soya marinasyonunun bıraktığı kahverengi kenar
  ctx.strokeStyle = "rgba(176,112,52,0.6)";
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.arc(128, 128, 122, 0, Math.PI * 2);
  ctx.stroke();

  eggCut = colorTexture(canvas);
  return eggCut;
}

let chashu: THREE.Texture | null = null;
/** Rulo et dilimi: spiral yağ katmanları ve kızarmış kenar. */
export function getChashuTexture() {
  if (chashu) return chashu;
  const { canvas, ctx } = makeCanvas(256);
  ctx.fillStyle = "#9A5530";
  ctx.beginPath();
  ctx.arc(128, 128, 128, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#F0D3AC";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.beginPath();
  for (let a = 0; a < Math.PI * 8; a += 0.05) {
    const r = 8 + a * 4.3;
    const x = 128 + Math.cos(a) * r;
    const y = 128 + Math.sin(a) * r;
    if (a === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  ctx.strokeStyle = "#5C2C14";
  ctx.lineWidth = 16;
  ctx.beginPath();
  ctx.arc(128, 128, 120, 0, Math.PI * 2);
  ctx.stroke();

  const sear = ctx.createRadialGradient(128, 128, 40, 128, 128, 128);
  sear.addColorStop(0, "rgba(255,225,190,0.12)");
  sear.addColorStop(1, "rgba(70,25,8,0.4)");
  ctx.fillStyle = sear;
  ctx.fillRect(0, 0, 256, 256);

  chashu = colorTexture(canvas);
  return chashu;
}

let nori: THREE.Texture | null = null;
/** Nori yaprağı: koyu yeşil zemin ve lifli doku. */
export function getNoriTexture() {
  if (nori) return nori;
  const { canvas, ctx } = makeCanvas(256);
  const rng = createRng(11);
  ctx.fillStyle = "#18251A";
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1600; i++) {
    const x = rng() * 256;
    const y = rng() * 256;
    const len = 2 + rng() * 7;
    const ang = rng() * Math.PI;
    const g = 60 + Math.floor(rng() * 55);
    ctx.strokeStyle = `rgba(${30 + Math.floor(rng() * 35)},${g},${38 + Math.floor(rng() * 30)},${0.2 + rng() * 0.35})`;
    ctx.lineWidth = 0.6 + rng();
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
    ctx.stroke();
  }
  nori = colorTexture(canvas);
  return nori;
}

let shadow: THREE.Texture | null = null;
/** Kasenin altındaki yumuşak temas gölgesi. */
export function getShadowTexture() {
  if (shadow) return shadow;
  const { canvas, ctx } = makeCanvas(128);
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "rgba(0,0,0,0.7)");
  g.addColorStop(0.4, "rgba(0,0,0,0.42)");
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  shadow = new THREE.CanvasTexture(canvas);
  return shadow;
}

let ripple: THREE.DataTexture | null = null;
/** Et suyu yüzeyindeki hafif dalgalanma için döşenebilir normal haritası. */
export function getRippleNormalMap() {
  if (ripple) return ripple;
  const size = 128;
  const data = new Uint8Array(size * size * 4);
  const height = (x: number, y: number) => {
    const u = (x / size) * Math.PI * 2;
    const v = (y / size) * Math.PI * 2;
    return (
      Math.sin(u * 3 + Math.sin(v * 2) * 1.2) * 0.5 +
      Math.sin(v * 4 + u) * 0.35 +
      Math.sin((u + v) * 6) * 0.15
    );
  };
  const n = new THREE.Vector3();
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = height(x + 1, y) - height(x - 1, y);
      const dy = height(x, y + 1) - height(x, y - 1);
      n.set(-dx * 2, -dy * 2, 1).normalize();
      const i = (y * size + x) * 4;
      data[i] = (n.x * 0.5 + 0.5) * 255;
      data[i + 1] = (n.y * 0.5 + 0.5) * 255;
      data[i + 2] = (n.z * 0.5 + 0.5) * 255;
      data[i + 3] = 255;
    }
  }
  ripple = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  ripple.wrapS = THREE.RepeatWrapping;
  ripple.wrapT = THREE.RepeatWrapping;
  ripple.repeat.set(2, 2);
  ripple.magFilter = THREE.LinearFilter;
  ripple.minFilter = THREE.LinearMipmapLinearFilter;
  ripple.generateMipmaps = true;
  ripple.needsUpdate = true;
  return ripple;
}
