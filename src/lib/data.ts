// Mağaza ve ürün verileri. Gerçek ürün fotoğrafları ve bilgileri geldiğinde bu dosyayı güncellemek yeterli.

const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const store = {
  name: "Bellona Tokat",
  tagline: "Yaşam alanlarınıza zarafet",
  phone: "+90 356 000 00 00",
  phoneHref: "tel:+903560000000",
  whatsapp: "https://wa.me/903560000000",
  email: "info@bellonatokat.com",
  address: "Merkez, Tokat",
  hours: [
    { day: "Pazartesi – Cumartesi", time: "09:00 – 20:00" },
    { day: "Pazar", time: "11:00 – 18:00" },
  ],
  instagram: "https://www.instagram.com/bellonatokat",
  instagramHandle: "@bellonatokat",
  mapEmbed:
    "https://www.google.com/maps?q=Bellona+Tokat&output=embed",
};

export type CategorySlug =
  | "koltuk-takimlari"
  | "kose-takimlari"
  | "yatak-odasi"
  | "yemek-odasi"
  | "genc-odasi"
  | "berjer";

export type Category = {
  slug: CategorySlug;
  name: string;
  description: string;
  image: string;
};

export const categories: Category[] = [
  {
    slug: "koltuk-takimlari",
    name: "Koltuk Takımları",
    description: "Salonunuzun karakterini belirleyen, konforla tasarlanmış takımlar.",
    image: u("photo-1555041469-a586c61ea9bc"),
  },
  {
    slug: "kose-takimlari",
    name: "Köşe Takımları",
    description: "Geniş aileler ve kalabalık sofralar için modüler çözümler.",
    image: u("photo-1493663284031-b7e3aefcae8e"),
  },
  {
    slug: "yatak-odasi",
    name: "Yatak Odası",
    description: "Huzurlu uykular için sakin dokular ve zamansız formlar.",
    image: u("photo-1505693416388-ac5ce068fe85"),
  },
  {
    slug: "yemek-odasi",
    name: "Yemek Odası",
    description: "Sofraların etrafında toplanan anlar için masa ve konsollar.",
    image: u("photo-1617806118233-18e1de247200"),
  },
  {
    slug: "genc-odasi",
    name: "Genç Odası",
    description: "Büyüyen hayallere eşlik eden fonksiyonel ve renkli tasarımlar.",
    image: u("photo-1522771739844-6a9f6d5f14af"),
  },
  {
    slug: "berjer",
    name: "Berjer & Tekli",
    description: "Okuma köşeniz için tek başına bir başyapıt.",
    image: u("photo-1567538096630-e0c55bd6374c"),
  },
];

export const styles = ["Modern", "Klasik", "Minimal", "Country"] as const;
export type Style = (typeof styles)[number];

export const colors = [
  { name: "Krem", hex: "#e9dfcf" },
  { name: "Antrasit", hex: "#3b3b3d" },
  { name: "Bej", hex: "#cbb79a" },
  { name: "Yeşil", hex: "#5c6b4f" },
  { name: "Ceviz", hex: "#6b4a32" },
  { name: "Gri", hex: "#a3a3a0" },
  { name: "Lacivert", hex: "#2b3550" },
] as const;
export type ColorName = (typeof colors)[number]["name"];

export type Product = {
  slug: string;
  name: string;
  category: CategorySlug;
  style: Style;
  colors: ColorName[];
  isNew?: boolean;
  featured?: boolean;
  summary: string;
  description: string;
  pieces: string[];
  materials: string[];
  images: string[];
};

export const products: Product[] = [
  {
    slug: "aurora-koltuk-takimi",
    name: "Aurora",
    category: "koltuk-takimlari",
    style: "Modern",
    colors: ["Yeşil", "Krem", "Antrasit"],
    isNew: true,
    featured: true,
    summary: "Kadife dokusu ve ince metal ayaklarıyla çağdaş bir salon.",
    description:
      "Aurora, yumuşak hatları ve derin oturum alanıyla günün yorgunluğunu alan bir koltuk takımı. Leke tutmayan kadife kumaşı ve pirinç detaylı metal ayakları, salonunuza sessiz bir lüks katar.",
    pieces: ["3'lü Kanepe", "3'lü Kanepe", "Berjer", "Orta Sehpa"],
    materials: ["Leke tutmaz kadife", "Kayın iskelet", "Pirinç kaplama ayak", "Yüksek yoğunluklu sünger"],
    images: [u("photo-1555041469-a586c61ea9bc"), u("photo-1586023492125-27b2c045efd7"), u("photo-1618220179428-22790b461013")],
  },
  {
    slug: "lusso-kose-takimi",
    name: "Lusso",
    category: "kose-takimlari",
    style: "Modern",
    colors: ["Gri", "Krem"],
    featured: true,
    summary: "Modüler yapısıyla her salona uyum sağlayan geniş köşe.",
    description:
      "Lusso, modüler parçalarıyla salonunuzun ölçüsüne göre şekillenir. Yataklı fonksiyonu ve sandıklı modülüyle şıklığı kullanışlılıkla buluşturur.",
    pieces: ["Köşe Modülü", "Uzatma Modülü", "Puf"],
    materials: ["Bouclé kumaş", "Metal mekanizma", "Elyaf takviyeli minder"],
    images: [u("photo-1493663284031-b7e3aefcae8e"), u("photo-1600210492486-724fe5c67fb0"), u("photo-1616594039964-ae9021a400a0")],
  },
  {
    slug: "serena-yatak-odasi",
    name: "Serena",
    category: "yatak-odasi",
    style: "Minimal",
    colors: ["Krem", "Ceviz"],
    isNew: true,
    featured: true,
    summary: "Ceviz dokulu başlık ve sade hatlarla dinginlik.",
    description:
      "Serena, doğal ceviz dokusunu krem lake yüzeylerle buluşturan bir yatak odası takımı. Gizli kulplu dolapları ve yumuşak kapanan çekmeceleri ile sessiz bir konfor sunar.",
    pieces: ["Karyola", "Gardırop", "Şifonyer", "Ayna", "2 Komodin"],
    materials: ["Ceviz kaplama", "Mat lake", "Yumuşak kapanan menteşe"],
    images: [u("photo-1505693416388-ac5ce068fe85"), u("photo-1595428774223-ef52624120d2"), u("photo-1522771739844-6a9f6d5f14af")],
  },
  {
    slug: "verona-yemek-odasi",
    name: "Verona",
    category: "yemek-odasi",
    style: "Klasik",
    colors: ["Ceviz", "Bej"],
    featured: true,
    summary: "Uzayan masası ve oymalı konsoluyla klasik bir sofra.",
    description:
      "Verona, misafirlerinizi ağırlarken gurur duyacağınız bir yemek odası. Açılır masa tablası 10 kişiye kadar genişler; konsolun el işçiliği detayları klasik çizgiyi modern konforla birleştirir.",
    pieces: ["Açılır Masa", "6 Sandalye", "Konsol", "Ayna"],
    materials: ["Masif kayın", "Ceviz kaplama", "Keten döşeme"],
    images: [u("photo-1617806118233-18e1de247200"), u("photo-1532372320572-cda25653a26d"), u("photo-1556228453-efd6c1ff04f6")],
  },
  {
    slug: "nova-genc-odasi",
    name: "Nova",
    category: "genc-odasi",
    style: "Modern",
    colors: ["Gri", "Lacivert"],
    isNew: true,
    summary: "Çalışma masası ve kitaplıkla bütünleşik genç odası.",
    description:
      "Nova, ders çalışmaktan dinlenmeye kadar her ihtiyaca cevap veren akıllı bir genç odası. Bol depolama alanı ve dayanıklı yüzeyleriyle yıllarca eşlik eder.",
    pieces: ["Karyola", "Gardırop", "Çalışma Masası", "Kitaplık", "Komodin"],
    materials: ["E1 sınıfı MDF", "Çizilmeye dayanıklı yüzey"],
    images: [u("photo-1522771739844-6a9f6d5f14af"), u("photo-1595428774223-ef52624120d2")],
  },
  {
    slug: "luna-berjer",
    name: "Luna",
    category: "berjer",
    style: "Minimal",
    colors: ["Bej", "Yeşil"],
    summary: "Okuma köşesinin vazgeçilmezi, kucaklayan formlu berjer.",
    description:
      "Luna, organik formu ve masif ahşap ayaklarıyla odanın odak noktası olur. Tek başına ya da takımlarınızla kombinleyebilirsiniz.",
    pieces: ["Berjer", "Puf (opsiyonel)"],
    materials: ["Bouclé kumaş", "Masif meşe ayak"],
    images: [u("photo-1567538096630-e0c55bd6374c"), u("photo-1598300042247-d088f8ab3a91")],
  },
  {
    slug: "milano-koltuk-takimi",
    name: "Milano",
    category: "koltuk-takimlari",
    style: "Klasik",
    colors: ["Krem", "Bej"],
    summary: "Kapitone sırt detayıyla zamansız bir klasik.",
    description:
      "Milano, kapitone sırt detayı ve oymalı ahşap ayaklarıyla klasik mobilya sevenlerin tercihi. Geniş kolçakları ve dolgun minderleriyle konforu ikinci plana atmaz.",
    pieces: ["3'lü Kanepe", "2'li Kanepe", "2 Berjer"],
    materials: ["Şönil kumaş", "Oymalı kayın ayak", "Kaz tüyü karışımlı minder"],
    images: [u("photo-1540574163026-643ea20ade25"), u("photo-1550581190-9c1c48d21d6c")],
  },
  {
    slug: "palermo-kose-takimi",
    name: "Palermo",
    category: "kose-takimlari",
    style: "Country",
    colors: ["Bej", "Ceviz"],
    summary: "Sıcak tonları ve doğal dokusuyla country esintisi.",
    description:
      "Palermo, keten görünümlü kumaşı ve ahşap detaylarıyla salonunuza bir dağ evinin sıcaklığını getirir.",
    pieces: ["Köşe Modülü", "Uzatma Modülü", "Berjer"],
    materials: ["Keten görünümlü kumaş", "Masif ahşap kasa"],
    images: [u("photo-1538688525198-9b88f6f53126"), u("photo-1586023492125-27b2c045efd7")],
  },
  {
    slug: "elegance-yatak-odasi",
    name: "Elegance",
    category: "yatak-odasi",
    style: "Klasik",
    colors: ["Krem", "Bej"],
    summary: "Kapitone başlık ve altın detaylarla saray zarafeti.",
    description:
      "Elegance, kapitone döşemeli başlığı ve ince altın varak detaylarıyla yatak odanıza zamansız bir ihtişam getirir.",
    pieces: ["Karyola", "6 Kapaklı Gardırop", "Şifonyer", "Ayna", "2 Komodin"],
    materials: ["Parlak lake", "Altın varak", "Kadife başlık"],
    images: [u("photo-1595428774223-ef52624120d2"), u("photo-1505693416388-ac5ce068fe85")],
  },
  {
    slug: "oslo-yemek-odasi",
    name: "Oslo",
    category: "yemek-odasi",
    style: "Minimal",
    colors: ["Gri", "Krem"],
    isNew: true,
    summary: "İskandinav çizgisinde ferah bir yemek odası.",
    description:
      "Oslo, açık tonlu ahşap dokusu ve yuvarlak hatlı sandalyeleriyle sofralarınıza ferahlık katar.",
    pieces: ["Sabit Masa", "4 Sandalye", "Konsol"],
    materials: ["Meşe kaplama", "Mat lake", "Kumaş döşeme"],
    images: [u("photo-1532372320572-cda25653a26d"), u("photo-1617806118233-18e1de247200")],
  },
  {
    slug: "loft-berjer",
    name: "Loft",
    category: "berjer",
    style: "Country",
    colors: ["Ceviz", "Antrasit"],
    summary: "Ahşap kolçaklı, deri görünümlü karakterli berjer.",
    description:
      "Loft, ahşap kolçakları ve dayanıklı döşemesiyle çalışma odasından salona her mekânda karakter sahibidir.",
    pieces: ["Berjer"],
    materials: ["Deri görünümlü döşeme", "Masif ceviz kolçak"],
    images: [u("photo-1503602642458-232111445657"), u("photo-1598300042247-d088f8ab3a91")],
  },
  {
    slug: "atlas-genc-odasi",
    name: "Atlas",
    category: "genc-odasi",
    style: "Minimal",
    colors: ["Krem", "Yeşil"],
    summary: "Yumuşak tonlarda, yer kazandıran genç odası.",
    description:
      "Atlas, sandıklı karyolası ve duvar tipi kitaplığıyla küçük odalarda bile ferahlık sağlar.",
    pieces: ["Sandıklı Karyola", "Gardırop", "Çalışma Masası", "Duvar Rafı"],
    materials: ["E1 sınıfı MDF", "Mat lake"],
    images: [u("photo-1595428774223-ef52624120d2"), u("photo-1522771739844-6a9f6d5f14af")],
  },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const heroImage = u("photo-1618220179428-22790b461013", 2400);
export const storyImage = u("photo-1616594039964-ae9021a400a0", 1600);
export const showroomImage = u("photo-1600210492486-724fe5c67fb0", 2000);
