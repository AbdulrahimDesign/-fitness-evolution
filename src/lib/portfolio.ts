import reelPoster from "@/assets/work/design-reel-poster.jpg.asset.json";
import reel from "@/assets/work/design-reel.mp4.asset.json";
import mockupAlkrida from "@/assets/work/mockup-alkrida.jpg.asset.json";
import mockupClosets from "@/assets/work/mockup-closets.jpg.asset.json";
import mockupDesignsMove from "@/assets/work/mockup-designs-move.jpg.asset.json";
import mockupYasmin from "@/assets/work/mockup-yasmin.jpg.asset.json";
import storeAlkrida from "@/assets/work/store-alkrida.jpg.asset.json";
import storeKhazain from "@/assets/work/store-khazain.jpg.asset.json";
import storeOud from "@/assets/work/store-oud.jpg.asset.json";
import storePerry from "@/assets/work/store-perry.jpg.asset.json";
import storeYasmin from "@/assets/work/store-yasmin.jpg.asset.json";

export const OWNER_NAME = "عبدالرحيم";
export const OWNER_ROLE = "مبدع واجهات سلة";

const WHATSAPP_NUMBER = "966567070468";
export const PHONE_DISPLAY = "0567070468";

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_MESSAGE = "السلام عليكم، أرغب في الاستفسار عن تصميم واجهة لمتجري.";

export type Store = {
  slug: string;
  name: string;
  category: string;
  img: string;
  width: number;
  height: number;
};

export const stores: Store[] = [
  {
    slug: "alkrida",
    name: "متجر الكريدا للتمور",
    category: "تمور ومحاصيل",
    img: storeAlkrida.url,
    width: 600,
    height: 3212,
  },
  {
    slug: "yasmin",
    name: "وردة الياسمين",
    category: "زهور وهدايا",
    img: storeYasmin.url,
    width: 600,
    height: 3311,
  },
  {
    slug: "khazain",
    name: "خزائن",
    category: "أثاث منزلي",
    img: storeKhazain.url,
    width: 600,
    height: 3514,
  },
  {
    slug: "perry",
    name: "Perry Winkle Flowers",
    category: "ورد وهدايا",
    img: storePerry.url,
    width: 600,
    height: 3110,
  },
  {
    slug: "oud",
    name: "عود الشعلان",
    category: "عود ومعطرات",
    img: storeOud.url,
    width: 600,
    height: 3105,
  },
];

export const creative = {
  alkrida: {
    title: "متجر الكريدا للتمور",
    alt: "عرض متجر الكريدا للتمور على لابتوب",
    src: mockupAlkrida.url,
    width: 900,
    height: 1125,
  },
  yasmin: {
    title: "وردة الياسمين",
    alt: "عرض موقع وردة الياسمين على لابتوب",
    src: mockupYasmin.url,
    width: 900,
    height: 675,
  },
  closets: {
    title: "خزائن وأكثر",
    alt: "واجهة متجر خزائن وأكثر للأثاث تنسدل من شاشة لابتوب",
    src: mockupClosets.url,
    width: 1600,
    height: 1200,
  },
  designsMove: {
    title: "ديزاين موف",
    alt: "واجهة متجر ديزاين موف للأثاث على لابتوب وجوال",
    src: mockupDesignsMove.url,
    width: 1254,
    height: 1254,
  },
  reel: {
    title: "مقطع تصميم",
    src: reel.url,
    poster: reelPoster.url,
    width: 1024,
    height: 682,
  },
};

export const services = [
  {
    icon: "layout",
    title: "تصميم واجهات متاجر سلة",
    desc: "واجهات مخصصة تعكس روح علامتك وترفع معدلات التحويل.",
  },
  {
    icon: "palette",
    title: "تطوير الهوية البصرية",
    desc: "شعار، ألوان، خطوط، ونظام بصري متكامل لمتجرك.",
  },
  {
    icon: "image",
    title: "تصميم البنرات الإعلانية",
    desc: "بنرات واضحة الرسالة تجذب العين وتدفع للنقر.",
  },
  {
    icon: "landing",
    title: "صفحات الهبوط",
    desc: "صفحات مركّزة لإطلاق منتج أو عرض، مصممة لتبيع.",
  },
  {
    icon: "sparkles",
    title: "تحسين تجربة المستخدم",
    desc: "تدقيق وتحسين UX/UI لرحلة شراء أسهل وأجمل.",
  },
] as const;

export const navLinks = [
  { id: "work", label: "الأعمال" },
  { id: "about", label: "من أنا" },
  { id: "services", label: "الخدمات" },
  { id: "contact", label: "تواصل" },
] as const;
