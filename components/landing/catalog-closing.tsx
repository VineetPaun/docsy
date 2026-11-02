import Link from "next/link";
import { Button } from "@/components/ui/button";
import { IndexCard } from "./index-card";
import { CTA, PRIVACY } from "./content";

const REPO_URL = "https://github.com/VineetPaun/docsy";

/**
 * The end of the page: the privacy card, then the drawer front, whose brass
 * pull is the last call to action.
 */
export function CatalogClosing() {
  return (
    <>
      <section
        aria-labelledby="cat-privacy-title"
        className="mx-auto grid max-w-6xl gap-10 px-5 pb-24 sm:px-8 md:grid-cols-2 md:items-center lg:pb-32"
      >
        <h2
          id="cat-privacy-title"
          className="max-w-md text-[clamp(2rem,1.4rem+2.2vw,3.25rem)] leading-[1.08] font-bold text-balance"
        >
          Only you can open your notebooks.
        </h2>
        <IndexCard className="-rotate-[0.6deg]" heading="Privacy">
          <p>{PRIVACY}</p>
        </IndexCard>
      </section>

      <section
        aria-labelledby="cat-front-title"
        className="mx-auto max-w-6xl px-5 pb-16 sm:px-8"
      >
        {/* A drawer front: label holder above, brass pull below, centred
            the way the furniture is. */}
        <div className="cat-front cat-grain flex flex-col items-center gap-7 px-6 py-14 text-center sm:py-20">
          <h2
            id="cat-front-title"
            className="cat-holder text-[clamp(1.375rem,1.1rem+1vw,1.875rem)] leading-tight font-bold"
          >
            Start a notebook
          </h2>
          <p className="max-w-lg text-lg leading-[1.6]">
            Bring the PDFs, links and videos you already have. Your first
            sourced answer is one question away.
          </p>
          <Button asChild className="cat-pull">
            <Link href={CTA.create.href}>{CTA.create.label}</Link>
          </Button>
        </div>
      </section>
    </>
  );
}

/** Small print: what Docsy is, and the two places a visitor might go next. */
export function CatalogFooter() {
  return (
    <footer className="mx-auto flex max-w-6xl flex-col gap-4 px-5 pb-12 text-[0.9375rem] text-[var(--cat-on-wood-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-8">
      <p>Docsy. Ask your documents and see where every answer came from.</p>
      <nav aria-label="Footer">
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li>
            <Link href={CTA.signIn.href} className="cat-link">
              {CTA.signIn.label}
            </Link>
          </li>
          <li>
            <a href={REPO_URL} className="cat-link">
              Source code on GitHub
            </a>
          </li>
        </ul>
      </nav>
    </footer>
  );
}
