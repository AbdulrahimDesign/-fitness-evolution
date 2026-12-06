import { useEffect, useState } from "react";

const DURATION = 1800;
const EXIT = 900;

// Full-screen intro shown once per visit: counter 000 → 100, the name rises
// into view, then the overlay slides up to reveal the page.
export function Loader() {
  const [count, setCount] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const body = document.documentElement;
    if (reduce) {
      setGone(true);
      return;
    }

    body.style.overflow = "hidden";
    const start = performance.now();
    let frame = 0;
    let exitTimer: ReturnType<typeof setTimeout> | undefined;

    const tick = (now: number) => {
      const t = Math.min((now - start) / DURATION, 1);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      setCount(Math.round(eased * 100));
      if (t < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setExiting(true);
        exitTimer = setTimeout(() => {
          body.style.overflow = "";
          setGone(true);
        }, EXIT);
      }
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(exitTimer);
      body.style.overflow = "";
    };
  }, []);

  if (gone) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col justify-between bg-[#070707] p-5 text-white transition-transform ease-[cubic-bezier(.76,0,.24,1)] md:p-10 ${
        exiting ? "-translate-y-full duration-[900ms]" : "translate-y-0 duration-0"
      }`}
    >
      <div className="flex items-center justify-between text-xs text-white/40">
        <span>عبدالرحيم</span>
        <span dir="ltr" className="tracking-widest">
          PORTFOLIO ©2026
        </span>
      </div>

      <div className="overflow-hidden">
        <div className="loader-rise font-display text-5xl font-light tracking-tight text-white/90 sm:text-7xl">
          مبدع واجهات <span className="text-brand">سلة</span>
        </div>
      </div>

      <div>
        <div className="flex items-end justify-between">
          <span className="text-xs text-white/40">جارٍ تحضير المعرض</span>
          <span
            dir="ltr"
            className="font-display text-6xl font-normal tabular-nums tracking-tight md:text-8xl"
          >
            {String(count).padStart(3, "0")}
          </span>
        </div>
        <div className="mt-4 h-px bg-white/10">
          <div
            className="h-px origin-right bg-brand transition-transform duration-100 ease-linear"
            style={{ transform: `scaleX(${count / 100})` }}
          />
        </div>
      </div>
    </div>
  );
}
