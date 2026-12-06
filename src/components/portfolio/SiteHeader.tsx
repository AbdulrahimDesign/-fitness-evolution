import { Menu, Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { navLinks, OWNER_NAME } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

function toggleTheme() {
  const dark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {
    // Private mode: the choice just lasts for this visit.
  }
}

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    for (const link of navLinks) {
      const el = document.getElementById(link.id);
      if (el) observer.observe(el);
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b bg-background/80 backdrop-blur-md transition-colors duration-300",
        scrolled ? "border-border" : "border-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 md:px-10">
        <a
          href="#top"
          aria-label={`${OWNER_NAME} — العودة للأعلى`}
          className="font-display text-xl font-medium tracking-tight md:text-2xl"
        >
          {OWNER_NAME}
          <span className="text-brand-ink">.</span>
        </a>

        <nav aria-label="التنقل الرئيسي" className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              aria-current={active === link.id ? "true" : undefined}
              className={cn(
                "rounded-full px-4 py-2 text-sm transition-colors",
                active === link.id
                  ? "bg-secondary text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="تبديل المظهر بين الفاتح والداكن"
            className="grid size-11 place-items-center rounded-full border border-border text-foreground transition-colors hover:bg-secondary"
          >
            <Moon className="size-4 dark:hidden" strokeWidth={1.5} />
            <Sun className="hidden size-4 dark:block" strokeWidth={1.5} />
          </button>
          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-full border border-border px-4 py-2.5 text-sm transition-colors hover:bg-secondary sm:inline-flex"
          >
            <span className="size-2 rounded-full bg-brand ring-2 ring-brand-ink/30" />
            متاح لمشاريع جديدة
          </a>
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger
              aria-label="فتح القائمة"
              className="grid size-11 place-items-center rounded-full border border-border transition-colors hover:bg-secondary md:hidden"
            >
              <Menu className="size-4" strokeWidth={1.5} />
            </SheetTrigger>
            <SheetContent side="top" className="px-5 pb-8 pt-16">
              <SheetTitle className="sr-only">القائمة</SheetTitle>
              <SheetDescription className="sr-only">روابط أقسام الصفحة</SheetDescription>
              <nav aria-label="قائمة الجوال" className="flex flex-col font-display text-3xl">
                {navLinks.map((link) => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      "border-b border-border py-4",
                      active === link.id && "text-brand-ink",
                    )}
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
