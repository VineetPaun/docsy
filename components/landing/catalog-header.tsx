import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { CTA } from "./content";

/**
 * Top bar: the wordmark as a manila label in a brass holder, then sign-in,
 * the theme switch and the primary action. The primary action hides on
 * phones, where the hero's own button is one thumb away.
 */
export function CatalogHeader() {
  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-6 sm:px-8">
      <Link
        href="/"
        className="cat-holder ml-3.5 text-xl leading-tight font-bold"
      >
        Docsy
      </Link>
      <nav aria-label="Account" className="flex items-center gap-3 sm:gap-5">
        <Link href={CTA.signIn.href} className="cat-link">
          {CTA.signIn.label}
        </Link>
        <ThemeToggle className="cat-toggle" />
        <Button asChild className="cat-btn hidden sm:inline-flex">
          <Link href={CTA.create.href}>{CTA.create.label}</Link>
        </Button>
      </nav>
    </header>
  );
}
