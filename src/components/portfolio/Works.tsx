import { ChevronLeft, ChevronRight, Maximize2, MessageCircle, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { creative, stores, whatsappLink, type Store } from "@/lib/portfolio";

const pad = (n: number) => String(n).padStart(2, "0");

// Transparent PNG frame; the screen window is measured from the image itself
// (left 13.71%, top 4.25%, width 72.26%, height 90.97%).
export function PhoneFrame({
  store,
  priority = false,
  className = "",
}: {
  store: Store;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={`relative mx-auto aspect-[941/1672] w-full max-w-[22rem] ${className}`}>
      <div className="absolute left-[13.71%] top-[4.25%] h-[90.97%] w-[72.26%] overflow-hidden bg-muted [container-type:size]"
        style={{ borderRadius: "11.76% / 5.26%" }}>
        <img
          src={store.img}
          alt={`واجهة ${store.name}`}
          width={store.width}
          height={store.height}
          {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
          decoding="async"
          className="absolute inset-x-0 top-0 h-auto w-full transition-transform duration-[7000ms] ease-linear motion-safe:group-hover:translate-y-[calc(-100%_+_100cqh)]"
        />
      </div>
      <img
        src="/assets/mockup/phone-frame.png"
        alt=""
        aria-hidden="true"
        draggable={false}
        className="pointer-events-none absolute inset-0 h-full w-full select-none"
      />
    </div>
  );
}

function CategoryHead({ index, title, count }: { index: string; title: string; count: string }) {
  return (
    <div className="reveal flex items-center gap-4 md:gap-6">
      <span className="text-sm text-brand-ink" dir="ltr">
        {index}
      </span>
      <h3 className="font-display text-2xl tracking-tight md:text-4xl">{title}</h3>
      <span className="h-px min-w-4 flex-1 bg-border" />
      <span className="whitespace-nowrap text-sm text-muted-foreground">{count}</span>
    </div>
  );
}

function StoreDialog({
  index,
  onChange,
}: {
  index: number | null;
  onChange: (index: number | null) => void;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const store = index === null ? undefined : stores[index];

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [index]);

  const step = (delta: number) => {
    if (index === null) return;
    onChange((index + delta + stores.length) % stores.length);
  };

  return (
    <Dialog open={store !== undefined} onOpenChange={(open) => !open && onChange(null)}>
      <DialogContent className="flex h-[92svh] max-w-md flex-col gap-0 overflow-hidden p-0">
        {store && (
          <>
            <div className="border-b border-border py-4 pe-5 ps-12 text-start">
              <DialogTitle className="font-display text-xl font-medium">{store.name}</DialogTitle>
              <DialogDescription className="mt-1">{store.category}</DialogDescription>
            </div>
            <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto bg-muted">
              <img
                key={store.slug}
                src={store.img}
                alt={`واجهة ${store.name} كاملة`}
                width={store.width}
                height={store.height}
                className="h-auto w-full"
              />
            </div>
            <div className="flex items-center gap-2 border-t border-border p-3">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="المشروع السابق"
                className="grid size-11 shrink-0 place-items-center rounded-full border border-border transition-colors hover:bg-secondary"
              >
                <ChevronRight className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="المشروع التالي"
                className="grid size-11 shrink-0 place-items-center rounded-full border border-border transition-colors hover:bg-secondary"
              >
                <ChevronLeft className="size-4" />
              </button>
              <a
                href={whatsappLink(
                  `السلام عليكم، أعجبتني واجهة «${store.name}» وأرغب في واجهة مشابهة لمتجري.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 min-w-0 flex-1 items-center justify-center gap-2 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                <MessageCircle className="size-4 shrink-0" />
                <span className="truncate">أريد واجهة مثل هذه</span>
              </a>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

function Reel() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) void video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.4 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) void video.play().catch(() => {});
    else video.pause();
  };

  return (
    <figure className="reveal overflow-hidden rounded-2xl border border-border bg-card">
      <div className="relative">
        <video
          ref={ref}
          src={creative.reel.src}
          poster={creative.reel.poster}
          width={creative.reel.width}
          height={creative.reel.height}
          muted
          loop
          playsInline
          preload="none"
          aria-label={creative.reel.title}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          className="block aspect-[3/2] h-auto w-full object-cover"
        />
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "إيقاف المقطع" : "تشغيل المقطع"}
          className="absolute bottom-3 left-3 grid size-11 place-items-center rounded-full bg-background/90 text-foreground shadow-md transition-transform hover:scale-105"
        >
          {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
        </button>
      </div>
      <figcaption className="border-t border-border px-4 py-3 text-sm text-muted-foreground">
        {creative.reel.title}
      </figcaption>
    </figure>
  );
}

function Mockup({
  item,
  fill = false,
}: {
  item: { title: string; alt: string; src: string; width: number; height: number };
  fill?: boolean;
}) {
  return (
    <figure className="reveal flex flex-col overflow-hidden rounded-2xl border border-border bg-card">
      <img
        src={item.src}
        alt={item.alt}
        width={item.width}
        height={item.height}
        loading="lazy"
        decoding="async"
        className={fill ? "h-auto w-full object-cover sm:min-h-0 sm:flex-1" : "h-auto w-full"}
      />
      <figcaption className="border-t border-border px-4 py-3 text-sm text-muted-foreground">
        {item.title}
      </figcaption>
    </figure>
  );
}

export function Works() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="work"
      aria-labelledby="workTitle"
      className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28"
    >
      <div className="reveal flex flex-col justify-between gap-6 border-b border-border pb-10 md:flex-row md:items-end">
        <div>
          <span className="mb-4 block text-sm text-muted-foreground">
            <span dir="ltr">(01)</span> — المعرض
          </span>
          <h2
            id="workTitle"
            className="font-display text-5xl font-medium leading-tight tracking-tight sm:text-7xl"
          >
            أعمال <span className="text-muted-foreground/60">مختارة</span>
          </h2>
        </div>
        <p className="max-w-sm text-base leading-relaxed text-muted-foreground md:text-lg">
          مجموعة منتقاة من واجهات المتاجر والحملات والتصاميم، صُمّم كلٌّ منها ليحكي قصة علامة ويحوّل
          الزيارة إلى شراء.
        </p>
      </div>

      <div className="pt-14 md:pt-20">
        <CategoryHead index="01" title="واجهات متاجر سلة" count={`${pad(stores.length)} مشاريع`} />
        <p className="mt-4 text-sm text-muted-foreground lg:hidden">
          اسحب لمشاهدة بقية المتاجر، واضغط على أي واجهة لعرضها كاملة.
        </p>
        <p className="mt-4 hidden text-sm text-muted-foreground lg:block">
          مرّر المؤشر على الواجهة لاستعراضها، أو اضغط لعرضها كاملة.
        </p>
        <ul className="scrollbar-none -mx-5 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:-mx-10 md:px-10 lg:mx-0 lg:grid lg:grid-cols-5 lg:gap-5 lg:overflow-visible lg:px-0">
          {stores.map((store, i) => (
            <li
              key={store.slug}
              className="w-[62vw] shrink-0 snap-center sm:w-[38vw] md:w-[28vw] lg:w-auto"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(i)}
                className="group block w-full rounded-[2rem] text-start focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                <div className="relative">
                  <PhoneFrame store={store} />
                  <span className="absolute inset-x-4 bottom-4 inline-flex items-center justify-center gap-2 rounded-full bg-background/95 px-3 py-2.5 text-sm font-medium text-foreground shadow-md transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Maximize2 className="size-3.5" />
                    عرض الواجهة كاملة
                  </span>
                </div>
                <span className="mt-4 block font-display text-lg font-medium leading-snug">
                  {store.name}
                </span>
                <span className="mt-1 block text-sm text-muted-foreground">{store.category}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="pt-20 md:pt-28">
        <CategoryHead index="02" title="التصاميم الإبداعية" count="05 أعمال" />
        <div className="mt-8 grid gap-4 sm:grid-cols-7 md:gap-6">
          <div className="grid sm:col-span-4">
            <Mockup item={creative.closets} />
          </div>
          <div className="grid sm:col-span-3">
            <Mockup item={creative.designsMove} fill />
          </div>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-[6fr_5fr] md:mt-6 md:gap-6">
          <Mockup item={creative.alkrida} fill />
          <div className="grid gap-4 md:gap-6">
            <Mockup item={creative.yasmin} />
            <Reel />
          </div>
        </div>
      </div>

      <StoreDialog index={openIndex} onChange={setOpenIndex} />
    </section>
  );
}
