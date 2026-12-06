import {
  ArrowDown,
  ArrowUp,
  ArrowUpLeft,
  Check,
  Copy,
  Image as ImageIcon,
  LayoutTemplate,
  MessageCircle,
  MonitorSmartphone,
  Palette,
  Sparkles,
} from "lucide-react";
import { useState, type CSSProperties } from "react";

import {
  DEFAULT_MESSAGE,
  OWNER_NAME,
  OWNER_ROLE,
  PHONE_DISPLAY,
  services,
  stores,
  whatsappLink,
} from "@/lib/portfolio";

import { PhoneFrame } from "./Works";

const serviceIcons = {
  layout: LayoutTemplate,
  palette: Palette,
  image: ImageIcon,
  landing: MonitorSmartphone,
  sparkles: Sparkles,
};

const primaryButton =
  "inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90";
const outlineButton =
  "inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border px-6 text-sm font-medium transition-colors hover:bg-secondary";

function floatStyle(duration: string, delay: string, tilt: string) {
  return {
    "--float-duration": duration,
    "--float-delay": delay,
    "--float-tilt": tilt,
  } as CSSProperties;
}

export function Hero() {
  const [first, second, third] = stores;
  return (
    <section id="top" className="relative overflow-hidden pt-16">
      <div
        aria-hidden="true"
        className="absolute -top-40 left-1/2 -z-10 size-[44rem] -translate-x-1/2 rounded-full bg-brand/40 blur-3xl dark:bg-brand/10"
      />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-12 md:px-10 md:py-20 lg:grid-cols-2 lg:gap-8 lg:py-24">
        <div>
          <p className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            <span dir="ltr" className="tracking-widest">
              SALLA STOREFRONT DESIGNER
            </span>
            <span className="h-px w-8 bg-border" />
            <span>أعمال ٢٠٢٥ — ٢٠٢٦</span>
          </p>
          <h1 className="mt-6 font-display">
            <span className="block text-6xl font-bold leading-[1.15] tracking-tight sm:text-8xl xl:text-9xl">
              {OWNER_NAME}
            </span>
            <span className="mt-3 block text-3xl font-light text-muted-foreground sm:text-5xl">
              مبدع واجهات <span className="font-medium text-brand-ink">سلة</span>
            </span>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
            أحوّل الأفكار إلى تجارب رقمية تترك انطباعاً.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#work" className={primaryButton}>
              استكشف أعمالي
              <ArrowDown className="size-4" />
            </a>
            <a
              href={whatsappLink(DEFAULT_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className={outlineButton}
            >
              <MessageCircle className="size-4" />
              لنتعاون معاً
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md pb-10 pt-4 lg:max-w-lg">
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 -z-10 size-3/4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/60 blur-3xl dark:bg-brand/15"
          />
          <div className="flex items-center justify-center">
            {third && (
              <div
                className="phone-float w-1/3 translate-x-6"
                style={floatStyle("7s", "-2.5s", "1deg")}
              >
                <PhoneFrame store={third} priority className="-rotate-6" />
              </div>
            )}
            {first && (
              <div
                className="phone-float relative z-10 w-[42%]"
                style={floatStyle("6s", "0s", "0deg")}
              >
                <PhoneFrame store={first} priority />
              </div>
            )}
            {second && (
              <div
                className="phone-float w-1/3 -translate-x-6"
                style={floatStyle("8s", "-5s", "-1deg")}
              >
                <PhoneFrame store={second} priority className="rotate-6" />
              </div>
            )}
          </div>
          <div
            aria-hidden="true"
            className="phone-shadow absolute inset-x-[18%] bottom-0 h-6 rounded-[100%] bg-foreground/25 blur-xl"
          />
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="aboutTitle"
      className="border-y border-border bg-secondary/50"
    >
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-12">
        <span className="text-sm text-muted-foreground lg:col-span-3">
          <span dir="ltr">(02)</span> — من أنا
        </span>
        <div className="reveal lg:col-span-9">
          <h2
            id="aboutTitle"
            className="font-display text-4xl font-medium leading-tight tracking-tight sm:text-6xl"
          >
            وراء كل واجهة تجربة تستحق <span className="text-brand-ink">أن تُعاش.</span>
          </h2>
          <p className="mt-8 max-w-3xl text-lg leading-loose text-muted-foreground md:text-2xl md:leading-loose">
            أنا عبدالرحيم، متخصص في ابتكار وتصميم واجهات متاجر سلة. أهتم بصناعة تجارب رقمية تجمع بين
            الجمال البصري وسهولة الاستخدام، وأؤمن أن التصميم الناجح ليس مجرد شكل جميل، بل تجربة
            متكاملة تترك أثراً لدى العميل.
          </p>
        </div>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="servicesTitle"
      className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28"
    >
      <div className="reveal flex flex-col justify-between gap-6 pb-10 md:flex-row md:items-end">
        <div>
          <span className="mb-4 block text-sm text-muted-foreground">
            <span dir="ltr">(03)</span> — الخدمات
          </span>
          <h2
            id="servicesTitle"
            className="font-display text-5xl font-medium leading-tight tracking-tight sm:text-7xl"
          >
            ما الذي أصنعه <span className="text-muted-foreground/60">لمتجرك.</span>
          </h2>
        </div>
        <p className="max-w-sm text-base leading-relaxed text-muted-foreground md:text-lg">
          من الفكرة الأولى إلى آخر بكسل، خدمات متكاملة تبني حضوراً رقمياً يبيع.
        </p>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, i) => {
          const Icon = serviceIcons[service.icon];
          return (
            <li key={service.title} className="reveal">
              <a
                href={whatsappLink(`السلام عليكم، أرغب في خدمة: ${service.title}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full min-h-64 flex-col justify-between rounded-3xl border border-border bg-card p-7 transition-colors hover:border-brand-ink"
              >
                <div className="flex items-start justify-between">
                  <span className="grid size-12 place-items-center rounded-full border border-border transition-colors group-hover:border-transparent group-hover:bg-brand group-hover:text-brand-foreground">
                    <Icon className="size-5" strokeWidth={1.5} />
                  </span>
                  <span className="text-sm text-muted-foreground" dir="ltr">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="mt-10">
                  <h3 className="font-display text-2xl tracking-tight">{service.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{service.desc}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-brand-ink">
                    اطلب الخدمة
                    <ArrowUpLeft className="size-4 transition-transform group-hover:-translate-x-1 group-hover:-translate-y-1" />
                  </span>
                </div>
              </a>
            </li>
          );
        })}
        <li className="reveal">
          <a
            href="#contact"
            className="flex h-full min-h-64 flex-col justify-between rounded-3xl bg-brand p-7 text-brand-foreground transition-opacity hover:opacity-90"
          >
            <MessageCircle className="size-8" strokeWidth={1.5} />
            <div>
              <h3 className="font-display text-2xl tracking-tight">لديك طلب مختلف؟</h3>
              <p className="mt-3 leading-relaxed">أخبرني بما يحتاجه متجرك ونبدأ من هناك.</p>
            </div>
          </a>
        </li>
      </ul>
    </section>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PHONE_DISPLAY);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the number stays visible to copy by hand.
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contactTitle"
      className="relative overflow-hidden border-t border-border"
    >
      <div
        aria-hidden="true"
        className="absolute -bottom-64 left-1/2 -z-10 h-[30rem] w-[60rem] -translate-x-1/2 rounded-full bg-brand/40 blur-3xl dark:bg-brand/10"
      />
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-32">
        <span className="mb-6 block text-sm text-muted-foreground">
          <span dir="ltr">(04)</span> — تواصل
        </span>
        <h2
          id="contactTitle"
          className="reveal font-display text-5xl font-medium leading-tight tracking-tight sm:text-7xl lg:text-8xl"
        >
          لديك فكرة؟
          <span className="block text-muted-foreground/60">دعنا نحولها</span>
          إلى <span className="text-brand-ink">واقع.</span>
        </h2>
        <p className="mt-8 text-xl leading-relaxed text-muted-foreground md:text-2xl">
          مشروعك القادم يستحق واجهة استثنائية.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={whatsappLink(DEFAULT_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-14 items-center justify-center gap-3 rounded-full bg-primary px-8 text-base font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            <MessageCircle className="size-5" />
            تواصل عبر واتساب
          </a>
          <button
            type="button"
            onClick={copy}
            className="inline-flex h-14 items-center justify-center gap-3 rounded-full border border-border bg-background px-6 text-base transition-colors hover:bg-secondary"
          >
            <span dir="ltr">{PHONE_DISPLAY}</span>
            {copied ? <Check className="size-4 text-brand-ink" /> : <Copy className="size-4" />}
            <span className="text-sm text-muted-foreground" aria-live="polite">
              {copied ? "تم النسخ" : "نسخ الرقم"}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-5 py-8 text-sm text-muted-foreground md:flex-row md:items-center md:px-10">
        <span className="font-display text-base text-foreground">
          {OWNER_NAME} <span className="text-muted-foreground">|</span> {OWNER_ROLE}
        </span>
        <span>جميع الحقوق محفوظة © 2026</span>
        <a
          href="#top"
          className="inline-flex h-11 items-center gap-2 rounded-full border border-border px-4 transition-colors hover:bg-secondary hover:text-foreground"
        >
          العودة للأعلى
          <ArrowUp className="size-3.5" />
        </a>
      </div>
    </footer>
  );
}

export function WhatsAppFab() {
  return (
    <a
      href={whatsappLink(DEFAULT_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="تواصل سريع عبر واتساب"
      className="fixed bottom-5 left-5 z-30 grid size-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-foreground/20 transition-transform hover:scale-105 md:hidden"
    >
      <MessageCircle className="size-6" />
    </a>
  );
}
