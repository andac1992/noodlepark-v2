/**
 * NoodlePark menü verisi: sitedeki tüm ürün, fiyat ve fotoğraf bilgisinin TEK KAYNAĞI.
 *
 * ⚠️ ÖRNEK VERİ: Gerçek Trendyol menüsü geldiğinde yalnızca bu dosyayı güncelleyin:
 *  - Fotoğrafları `public/menu/` altına koyun ve ürüne `image: "/menu/dosya-adi.jpg"` yazın.
 *  - Fiyatlar TL cinsindendir (389.9 → ₺389,90).
 *  - `RAMEN` listesi özelleştiricideki "çorba / sos tabanları"dır. `broth` alanı 3D et suyunun
 *    rengini ve parlaklığını belirler.
 *  - `EXTRAS` özelleştiricide toggle olarak görünür. `model` alanı 3D kasede hangi parçanın
 *    görüneceğini seçer (egg | chashu | nori | corn). Karşılığı yoksa `model` yazmayın.
 *  - Gerçek veri girildiğinde `SAMPLE_DATA` değerini `false` yapın ("Fiyatlar örnektir" notu kalkar).
 */
export const SAMPLE_DATA = true;

export type CategoryId = "ramen" | "yan" | "icecek";

export interface Category {
  id: CategoryId;
  name: string;
}

export interface MenuItem {
  id: string;
  category: CategoryId;
  name: string;
  description: string;
  /** TL cinsinden fiyat */
  price: number;
  /** `public/` altındaki fotoğraf yolu. Boşsa stilize bir yer tutucu çizilir. */
  image?: string;
  tags?: string[];
  /** Yer tutucu görselin ana rengi */
  accent?: string;
}

export interface BrothStyle {
  /** Et suyu rengi */
  color: string;
  /** 0 = ayna gibi parlak, 1 = mat */
  roughness: number;
  /** Yüzeydeki yağ damlalarının rengi */
  oil: string;
}

export interface RamenItem extends MenuItem {
  category: "ramen";
  broth: BrothStyle;
}

export type ExtraModel = "egg" | "chashu" | "nori" | "corn";

export interface Extra {
  id: string;
  name: string;
  price: number;
  model?: ExtraModel;
}

export const CATEGORIES: Category[] = [
  { id: "ramen", name: "Ramen" },
  { id: "yan", name: "Yan Lezzetler" },
  { id: "icecek", name: "İçecekler" },
];

export const RAMEN: RamenItem[] = [
  {
    id: "tonkotsu",
    category: "ramen",
    name: "Tonkotsu Usulü Kremalı",
    description:
      "Dana kemiğinden uzun saatler demlenen kremamsı et suyu, el yapımı erişte ve marine yumurta.",
    price: 389.9,
    tags: ["Şefin Seçimi"],
    broth: { color: "#E6CDA0", roughness: 0.3, oil: "#F4E3BE" },
  },
  {
    id: "miso",
    category: "ramen",
    name: "Miso Ramen",
    description: "Fermente miso ile derinleşen umami, tatlı mısır ve bol taze soğan.",
    price: 349.9,
    broth: { color: "#C4843A", roughness: 0.26, oil: "#E2A552" },
  },
  {
    id: "tantanmen",
    category: "ramen",
    name: "Baharatlı Tantanmen",
    description: "Susam ezmesi ve acı biber yağıyla hazırlanan, kıymalı ve cesur bir kase.",
    price: 379.9,
    tags: ["Acı"],
    broth: { color: "#B83A18", roughness: 0.2, oil: "#E2552A" },
  },
  {
    id: "siyah-sarimsak",
    category: "ramen",
    name: "Siyah Sarımsaklı",
    description: "Kavrulmuş siyah sarımsak yağı (mayu) ile isli, koyu ve yoğun bir lezzet.",
    price: 399.9,
    broth: { color: "#2E2017", roughness: 0.14, oil: "#5A3D27" },
  },
];

export const EXTRAS: Extra[] = [
  { id: "yumurta", name: "Ekstra Yumurta", price: 39.9, model: "egg" },
  { id: "chashu", name: "Dana Chashu", price: 99.9, model: "chashu" },
  { id: "nori", name: "Ekstra Nori", price: 24.9, model: "nori" },
  { id: "misir", name: "Tatlı Mısır", price: 29.9, model: "corn" },
];

export const OTHER_ITEMS: MenuItem[] = [
  {
    id: "gyoza",
    category: "yan",
    name: "Tavuklu Gyoza (5 adet)",
    description: "Tavada çıtırlaştırılmış, sebzeli tavuk dolgulu mantı; ponzu sos ile.",
    price: 189.9,
    accent: "#D9A066",
  },
  {
    id: "karaage",
    category: "yan",
    name: "Tavuk Karaage",
    description: "Zencefil ve soya ile marine edilmiş çıtır tavuk, yuzu mayonez.",
    price: 219.9,
    accent: "#C7782F",
  },
  {
    id: "edamame",
    category: "yan",
    name: "Deniz Tuzlu Edamame",
    description: "Buharda pişmiş genç soya fasulyesi, iri deniz tuzu.",
    price: 129.9,
    accent: "#7FA650",
  },
  {
    id: "ramune",
    category: "icecek",
    name: "Ramune Limonata",
    description: "Japon usulü misketli gazoz.",
    price: 119.9,
    accent: "#8EC5E8",
  },
  {
    id: "yesil-cay",
    category: "icecek",
    name: "Soğuk Yeşil Çay",
    description: "Demlenmiş sencha, limon ve nane.",
    price: 79.9,
    accent: "#A6C46B",
  },
];

export const MENU: MenuItem[] = [...RAMEN, ...OTHER_ITEMS];

/** Acılık seviyeleri (1–5) */
export const SPICE_LEVELS = ["Hafif", "Orta", "Acı", "Çok Acı", "Ateş"] as const;

export const DEFAULT_BASE_ID = RAMEN[0].id;

export const getRamen = (id: string) => RAMEN.find((r) => r.id === id);
export const getExtra = (id: string) => EXTRAS.find((e) => e.id === id);
export const getMenuItem = (id: string) => MENU.find((m) => m.id === id);
