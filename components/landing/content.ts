/**
 * Copy and example data for the Card Catalog home page (`/`).
 *
 * The words are this page's own, but every product claim must stay true.
 * Every claim below is checked against the code it describes:
 * - formats: `lib/source-upload.ts` (PDF, DOCX, TXT, Markdown)
 * - "says so instead of guessing": the system prompt in `app/api/chat/route.ts`
 * - page numbers on PDF citations: page attribution in `lib/qdrant.ts`
 * - YouTube: the transcript is stored as plain text, so its citations carry
 *   no timestamp (`app/api/process-url/route.ts`)
 * - audio: one narrator, script saved alongside (`app/api/audio-overview`)
 */

/** Where the calls to action lead. */
export const CTA = {
  create: { label: "Create a notebook", href: "/dashboard" },
  signIn: { label: "Sign in", href: "/sign-in" },
} as const;

/** One source filed in the example notebook. */
export type CatalogSource = {
  id: string;
  title: string;
  kind: "PDF" | "Web page" | "YouTube";
};

/** One citation in the example answer, with the passage it opens. */
export type CatalogCitation = {
  n: number;
  sourceId: string;
  /** A page for PDFs; transcripts have none. */
  locator?: string;
  passage: string;
};

/** A piece of the example answer: plain text, or a citation marker. */
export type AnswerPart = string | { cite: number };

export const EXAMPLE_NOTEBOOK = "Broad Street, 1854";

export const EXAMPLE_SOURCES: CatalogSource[] = [
  {
    id: "snow",
    title: "snow-on-the-mode-of-communication-of-cholera.pdf",
    kind: "PDF",
  },
  { id: "pump", title: "The Broad Street pump", kind: "Web page" },
  { id: "lecture", title: "Mapping the outbreak", kind: "YouTube" },
];

export const EXAMPLE_QUESTION =
  "Why did John Snow suspect the Broad Street pump?";

export const EXAMPLE_ANSWER: AnswerPart[] = [
  "Almost every death was within a short walk of the pump ",
  { cite: 1 },
  ", and the brewery workers next door, who had their own well, were spared ",
  { cite: 2 },
  ".",
];

export const EXAMPLE_CITATIONS: CatalogCitation[] = [
  {
    n: 1,
    sourceId: "snow",
    locator: "p. 40",
    passage:
      "On proceeding to the spot, I found that nearly all the deaths had taken place within a short distance of the pump.",
  },
  {
    n: 2,
    sourceId: "lecture",
    passage:
      "The brewery on Broad Street had its own well. Its men drank from that, or drank the beer, and not one of them died.",
  },
];

/** Looks up an example source by id; the ids above are fixed. */
export function exampleSource(id: string): CatalogSource {
  return EXAMPLE_SOURCES.find((s) => s.id === id) ?? EXAMPLE_SOURCES[0];
}

/** One card in the drawer. */
export type DrawerCard = { title: string; body: string };

/** One divider in the drawer. The order is the real order of use. */
export type DrawerSection = {
  value: string;
  step: number;
  label: string;
  cards: DrawerCard[];
};

export const DRAWER: DrawerSection[] = [
  {
    value: "add",
    step: 1,
    label: "Add sources",
    cards: [
      {
        title: "Files",
        body: "PDF, Word, plain text and Markdown. Drop in several at once and each one is read and filed.",
      },
      {
        title: "Web pages",
        body: "Paste a link. Docsy saves the page's text as a source in your notebook.",
      },
      {
        title: "YouTube videos",
        body: "Paste a video link. Its transcript becomes a source you can ask about.",
      },
    ],
  },
  {
    value: "ask",
    step: 2,
    label: "Ask",
    cards: [
      {
        title: "Only from your sources",
        body: "Docsy answers only from what is in the notebook. If the answer isn't there, it says so instead of guessing.",
      },
      {
        title: "Citations that open",
        body: "Every claim carries a number. Select it to read the passage it came from, with the page for PDFs.",
      },
      {
        title: "Your choice of model",
        body: "Pick which AI model answers. Switch between questions if one suits the material better.",
      },
    ],
  },
  {
    value: "listen",
    step: 3,
    label: "Listen",
    cards: [
      {
        title: "Audio overview",
        body: "Turn a notebook into a spoken summary: one narrator walking through what your sources say.",
      },
      {
        title: "Read along",
        body: "The script is saved with the recording, so you can read it instead of listening.",
      },
    ],
  },
];

/** Kept honest on purpose: sources do reach the AI providers. */
export const PRIVACY =
  "Every notebook is private to your account, and no other user can read your sources. They reach our AI providers only to answer your own questions.";
