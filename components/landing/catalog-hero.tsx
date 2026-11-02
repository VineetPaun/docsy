import Link from "next/link";
import type { CSSProperties } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CitedCard } from "./cited-card";
import { IndexCard } from "./index-card";
import { CTA, EXAMPLE_SOURCES } from "./content";

/** How far apart the fanned source cards sit; the answer card starts below. */
const FAN_STEP_REM = 2.5;

/** Per-card lean and inset, back card first. Never more than ~1°. */
const FAN = [
  { rotate: "-1.2deg", inset: "mx-6", dim: 0.92 },
  { rotate: "0.9deg", inset: "mx-3", dim: 0.96 },
  { rotate: "-0.5deg", inset: "mx-1", dim: 1 },
];

/**
 * The opening screen: the pitch on the left, and on the right the notebook's
 * sources fanned up behind the stamped answer card.
 */
export function CatalogHero() {
  return (
    <section
      aria-labelledby="cat-hero-title"
      className="mx-auto grid max-w-6xl gap-14 px-5 pt-8 pb-24 sm:px-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:items-center md:gap-12 lg:pt-14 lg:pb-32"
    >
      <div>
        <h1
          id="cat-hero-title"
          className="text-[clamp(2.75rem,1.6rem+4.6vw,4.75rem)] leading-[1.02] font-bold tracking-[-0.01em] text-balance"
        >
          Every answer, filed with its source.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-[1.6] sm:text-xl">
          Put your PDFs, notes, web pages and YouTube videos in one notebook and
          ask it anything. Docsy answers only from what you filed, and every
          claim carries a number that opens the passage behind it.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Button asChild className="cat-btn">
            <Link href={CTA.create.href}>{CTA.create.label}</Link>
          </Button>
          <Link href={CTA.signIn.href} className="cat-link text-lg">
            {CTA.signIn.label}
          </Link>
        </div>
        <p className="mt-8 max-w-md text-[0.9375rem] leading-relaxed text-[var(--cat-on-wood-muted)]">
          Takes PDF, Word, plain text and Markdown files, plus links to web
          pages and YouTube videos.
        </p>
      </div>

      <div>
        {/* The sources rise out from behind the answer card on load (see
            .cat-fan). Only their heading strip shows; the rest is under the
            card in front. */}
        <ul
          aria-label="Sources in this notebook"
          className="relative"
          style={{ height: `${FAN_STEP_REM * EXAMPLE_SOURCES.length}rem` }}
        >
          {EXAMPLE_SOURCES.map((source, i) => (
            <li
              key={source.id}
              className={`cat-fan absolute inset-x-0 top-0 ${FAN[i].inset}`}
              style={
                {
                  "--fan-y": `${i * FAN_STEP_REM}rem`,
                  "--fan-r": FAN[i].rotate,
                  "--fan-from": `${EXAMPLE_SOURCES.length * FAN_STEP_REM}rem`,
                  "--fan-delay": `${i * 90}ms`,
                  filter: `brightness(${FAN[i].dim})`,
                } as CSSProperties
              }
            >
              <IndexCard
                className="h-56"
                style={{ "--head": `${FAN_STEP_REM}rem` } as CSSProperties}
                heading={source.title}
                aside={
                  <Badge className="cat-tag shrink-0">{source.kind}</Badge>
                }
              />
            </li>
          ))}
        </ul>
        <CitedCard />
      </div>
    </section>
  );
}
