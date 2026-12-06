import { createFileRoute } from "@tanstack/react-router";

import {
  About,
  Contact,
  Hero,
  Services,
  SiteFooter,
  WhatsAppFab,
} from "@/components/portfolio/Sections";
import { Loader } from "@/components/portfolio/Loader";
import { SiteHeader } from "@/components/portfolio/SiteHeader";
import { Works } from "@/components/portfolio/Works";

const title = "عبدالرحيم | مبدع واجهات سلة";
const description = "عبدالرحيم — مصمم واجهات متاجر سلة، بنرات إعلانية، وهويات بصرية.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Loader />
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:text-primary-foreground"
      >
        انتقل إلى الأعمال
      </a>
      <SiteHeader />
      <main>
        <Hero />
        <Works />
        <About />
        <Services />
        <Contact />
      </main>
      <SiteFooter />
      <WhatsAppFab />
    </>
  );
}
