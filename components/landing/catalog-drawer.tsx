import type { CSSProperties } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { IndexCard } from "./index-card";
import { DRAWER } from "./content";

/**
 * "How it works" as an open catalog drawer. Each step is a divider (a shadcn
 * tab, re-skinned in catalog.css as a raised manila tab); the cards filed
 * behind it explain the step. Steps are numbered because they are the real
 * order of use.
 */
export function CatalogDrawer() {
  return (
    <section
      aria-labelledby="cat-drawer-title"
      className="mx-auto max-w-6xl px-5 pb-24 sm:px-8 lg:pb-32"
    >
      <div className="mb-10 max-w-2xl">
        <h2
          id="cat-drawer-title"
          className="text-[clamp(2rem,1.4rem+2.2vw,3.25rem)] leading-[1.08] font-bold text-balance"
        >
          How a notebook works
        </h2>
        <p className="mt-4 text-lg leading-[1.6] text-[var(--cat-on-wood-muted)]">
          File what you have, ask about it, then listen back. Open a divider to
          see what each step does.
        </p>
      </div>

      {/* Cards inside the drawer sit on the deeper wood, so their punched
          holes must show that colour. */}
      <div
        className="cat-drawer cat-grain px-3 pt-3 pb-8 sm:px-6 sm:pb-10"
        style={{ "--hole": "var(--cat-wood-deep)" } as CSSProperties}
      >
        <Tabs defaultValue={DRAWER[0].value} className="cat-tabs gap-0">
          <TabsList aria-label="Steps">
            {DRAWER.map((section) => (
              <TabsTrigger key={section.value} value={section.value}>
                <span className="cat-type text-sm font-bold">
                  {section.step}
                </span>
                {section.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {DRAWER.map((section) => (
            <TabsContent
              key={section.value}
              value={section.value}
              className="pt-8"
            >
              <div className="cat-drawer-grid grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {section.cards.map((card) => (
                  <IndexCard key={card.title} heading={<h3>{card.title}</h3>}>
                    <p>{card.body}</p>
                  </IndexCard>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
