/**
 * Site metinleri ve iletişim bilgileri.
 * ⚠️ Hero ve hikâye metinlerindeki iddialar ("12 saat", "el yapımı" vb.) örnek prompt'tan geliyor;
 * NoodlePark için doğru değilse buradan değiştirin.
 */
export interface SiteInfo {
  name: string;
  tagline: string;
  description: string;
  /** Trendyol mağaza/restoran linki. Boşsa link gösterilmez. */
  trendyolUrl: string;
  phone: string;
  address: string;
  hours: string;
  instagram: string;
}

export const SITE: SiteInfo = {
  name: "NoodlePark",
  tagline: "Buharı tüten ramen kaseleri",
  description:
    "NoodlePark: el yapımı erişte, uzun saatler demlenen kemik suyu ve taze malzemelerle hazırlanan ramen kaseleri. Kaseni 3D olarak tasarla, sepete ekle.",
  trendyolUrl: "",
  phone: "",
  address: "Adres bilgisi yakında",
  hours: "Her gün 11:00 – 23:00",
  instagram: "",
};

export const HERO = {
  eyebrow: "El yapımı erişte · 12 saatlik kemik suyu",
  titleTop: "12 Saatlik",
  titleMiddle: "Sabrın",
  titleAccent: "Kasesi",
  lead: "Her sabah elde açılan erişte, gece boyu demlenen et suyu ve servisten hemen önce eklenen taze dokunuşlar. Kaseni kendin tasarla, buharı tütmeye devam etsin.",
  stats: [
    { value: "4", label: "imza çorba" },
    { value: "5", label: "acılık seviyesi" },
    { value: "Günlük", label: "taze erişte" },
  ],
};

export interface StoryStep {
  kicker: string;
  title: string;
  body: string;
  chips: string[];
  /** Masaüstünde kartın duracağı taraf (kase diğer tarafta olur) */
  side: "left" | "right";
}

export const STORY_STEPS: StoryStep[] = [
  {
    kicker: "Adım 01",
    title: "El Yapımı Erişte",
    body: "Un, su ve bir tutam sabırla yoğrulan hamur her sabah elde açılır. Dalgalı yapısı sosu tutar, ısırıkta hafifçe direnir.",
    chips: ["Günlük taze", "Dalgalı kesim", "Al dente doku"],
    side: "right",
  },
  {
    kicker: "Adım 02",
    title: "12 Saatlik Kemik Suyu",
    body: "Dana kemikleri 12 saat boyunca kısık ateşte demlenir. Kolajenle koyulaşan, kremamsı ve derin bir et suyu kaseye can verir.",
    chips: ["12 saat demleme", "Kolajen zengini", "Katkısız"],
    side: "left",
  },
  {
    kicker: "Adım 03",
    title: "Taze Dokunuşlar",
    body: "Marine yumurta, çıtır nori ve taze soğan servisten hemen önce eklenir. Her malzeme kasedeki yerini bilir.",
    chips: ["Ajitama yumurta", "Çıtır nori", "Taze soğan"],
    side: "right",
  },
];
