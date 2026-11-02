"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { IndexCard } from "./index-card";
import {
  EXAMPLE_ANSWER,
  EXAMPLE_CITATIONS,
  EXAMPLE_NOTEBOOK,
  EXAMPLE_QUESTION,
  exampleSource,
} from "./content";

/**
 * The hero's answer card: a typed question and answer whose `[n]` markers
 * work the way they do in the product. Choosing one slides out a slip with
 * the passage it came from. Citation 1 starts open so the passage is visible
 * without a click.
 */
export function CitedCard() {
  const [open, setOpen] = useState(EXAMPLE_CITATIONS[0].n);
  const citation =
    EXAMPLE_CITATIONS.find((c) => c.n === open) ?? EXAMPLE_CITATIONS[0];
  const source = exampleSource(citation.sourceId);

  return (
    <div className="relative">
      <IndexCard
        className="relative z-10"
        heading={EXAMPLE_NOTEBOOK}
        aside={
          // Decorative: the citations it vouches for are right there in text.
          <span className="cat-stamp" aria-hidden="true">
            <span className="block text-[1.375rem] font-bold">Sourced</span>
            <span className="block text-[0.8125rem] font-semibold">
              {EXAMPLE_CITATIONS.length} citations
            </span>
          </span>
        }
      >
        <p className="grid grid-cols-[2.25rem_1fr]">
          <span>Q.</span>
          <span>{EXAMPLE_QUESTION}</span>
        </p>
        <p className="grid grid-cols-[2.25rem_1fr]">
          <span>A.</span>
          <span>
            {EXAMPLE_ANSWER.map((part, i) =>
              typeof part === "string" ? (
                part
              ) : (
                <button
                  key={i}
                  type="button"
                  className="cat-cite"
                  aria-pressed={open === part.cite}
                  aria-controls="cat-passage"
                  aria-label={`Citation ${part.cite}: show the passage`}
                  onClick={() => setOpen(part.cite)}
                >
                  [{part.cite}]
                </button>
              )
            )}
          </span>
        </p>
      </IndexCard>

      {/* Tucked under the answer card. Keyed by citation so each choice
          replays the slide-out and the live region announces the new
          passage. */}
      <div
        id="cat-passage"
        aria-live="polite"
        className="relative -mt-3 ml-5 rotate-[0.8deg] sm:ml-12"
      >
        <IndexCard
          key={citation.n}
          className="cat-slip"
          heading={
            <span>
              [{citation.n}] {source.title}
            </span>
          }
          aside={
            <Badge className="cat-tag shrink-0">
              {citation.locator ?? source.kind}
            </Badge>
          }
        >
          <blockquote>&ldquo;{citation.passage}&rdquo;</blockquote>
        </IndexCard>
      </div>
    </div>
  );
}
