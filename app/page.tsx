import type { Metadata } from "next";
import { Courier_Prime, Zilla_Slab } from "next/font/google";
import {
  CatalogClosing,
  CatalogFooter,
} from "@/components/landing/catalog-closing";
import { CatalogDrawer } from "@/components/landing/catalog-drawer";
import { CatalogHeader } from "@/components/landing/catalog-header";
import { CatalogHero } from "@/components/landing/catalog-hero";
import { cn } from "@/lib/utils";
import "@/components/landing/catalog.css";

/*
 * The home page: Card Catalog, a library index drawer. Chosen from five
 * drafts; the design record is docs/plans/2026-10-28-home-page-variants.md §3.
 *
 * Fonts are declared here, not in the root layout, so only this page
 * downloads them.
 */

/** Headline and labels: reads as an engraved brass label holder. */
const zillaSlab = Zilla_Slab({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-cat-slab",
});

/** Everything typed onto a card. */
const courierPrime = Courier_Prime({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-cat-type",
});

export const metadata: Metadata = {
  title: "Docsy - Every answer, filed with its source",
  description:
    "Put your PDFs, notes, web pages and YouTube videos in one notebook and ask it anything. Every answer cites the passage it came from.",
};

/** Header, the hero card, the drawer of steps, the closing call to action. */
export default function Page() {
  return (
    <div
      className={cn(
        zillaSlab.variable,
        courierPrime.variable,
        "home-catalog cat-grain min-h-screen"
      )}
    >
      <CatalogHeader />
      <main>
        <CatalogHero />
        <CatalogDrawer />
        <CatalogClosing />
      </main>
      <CatalogFooter />
    </div>
  );
}
