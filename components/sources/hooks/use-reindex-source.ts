"use client";

/**
 * Re-embed stored sources into the current Qdrant collection, one or all.
 *
 * Two jobs share this path: retrying a source whose indexing failed, and
 * moving sources indexed before the hybrid-search collection bump
 * (`docsy_documents_v3`, `lib/qdrant.ts`) into the collection chat now reads.
 * A source in the old collection is invisible to retrieval, so a notebook
 * created before the bump answers nothing until every source is reindexed —
 * which is why "all" exists, not just the row action.
 *
 * The text comes from Convex, never from the file again: the full extracted
 * text is in storage (or inline on rows written before that split), so there is
 * nothing to re-extract. `/api/embeddings` deletes the document's old chunks
 * before writing, so a reindex never duplicates.
 */

import * as React from "react";
import { useConvex, useMutation } from "convex/react";
import { toast } from "sonner";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";
import { mapWithConcurrency } from "@/lib/concurrency";
import {
  MIN_INDEXABLE_CHARS,
  indexDocument,
  type IndexStatus,
} from "@/lib/source-upload";
import type { SourceDocument } from "../types";

/** Same pool width as uploads: each job is one embeddings round trip. */
const REINDEX_CONCURRENCY = 3;

/** Sources with no usable text can never be indexed, so "all" skips them. */
const hasIndexableText = (doc: SourceDocument) =>
  (doc.contentLength ?? doc.content?.length ?? 0) >= MIN_INDEXABLE_CHARS;

export function useReindexSource(notebookId: string) {
  const convex = useConvex();
  const setIndexStatus = useMutation(api.documents.setIndexStatus);
  // Ids in flight, so a row can show a spinner and refuse a double click.
  const [pending, setPending] = React.useState<ReadonlySet<string>>(new Set());
  // Finished-of-total for a bulk run; null when none is running.
  const [progress, setProgress] = React.useState<{
    done: number;
    total: number;
  } | null>(null);

  const markPending = React.useCallback((id: string, on: boolean) => {
    setPending((prev) => {
      const next = new Set(prev);
      if (on) next.add(id);
      else next.delete(id);
      return next;
    });
  }, []);

  /**
   * Reindex one source and record the outcome on its row. Never throws — a
   * failure comes back as "failed" so a bulk run keeps going (the contract
   * `mapWithConcurrency` needs).
   */
  const reindexOne = React.useCallback(
    async (doc: SourceDocument): Promise<IndexStatus> => {
      markPending(doc._id, true);

      try {
        const documentId = doc._id as Id<"documents">;

        // Null for a row written before the text moved to storage — its
        // `content` is still the whole text.
        const url = doc.contentStorageId
          ? await convex.query(api.documents.getContentUrl, { documentId })
          : null;

        let content = doc.content ?? "";
        if (url) {
          const response = await fetch(url);
          // Indexing the 2,000-char snippet would silently drop the rest of
          // the source from retrieval, which is worse than failing loudly.
          if (!response.ok) return "failed";
          content = await response.text();
        }

        const status = await indexDocument({
          documentId: doc._id,
          notebookId,
          content,
          documentName: doc.name,
        });

        await setIndexStatus({ documentId, status });
        return status;
      } catch {
        return "failed";
      } finally {
        markPending(doc._id, false);
      }
    },
    [convex, markPending, notebookId, setIndexStatus]
  );

  /** Row action: reindex one source, with a toast for the outcome. */
  const reindex = React.useCallback(
    async (doc: SourceDocument) => {
      const status = await reindexOne(doc);

      if (status === "indexed") toast.success(`Reindexed ${doc.name}`);
      else if (status === "skipped")
        toast.error(`${doc.name} has too little text to index`);
      else toast.error(`Couldn't reindex ${doc.name}. Try again.`);
    },
    [reindexOne]
  );

  /** Header action: reindex every source that has text, three at a time. */
  const reindexAll = React.useCallback(
    async (docs: readonly SourceDocument[]) => {
      const targets = docs.filter(hasIndexableText);
      if (targets.length === 0) {
        toast.error("No sources with text to reindex");
        return;
      }

      setProgress({ done: 0, total: targets.length });

      const results = await mapWithConcurrency(
        targets,
        REINDEX_CONCURRENCY,
        async (doc) => {
          const status = await reindexOne(doc);
          setProgress((p) => p && { ...p, done: p.done + 1 });
          return status;
        }
      );

      setProgress(null);

      const failed = results.filter((s) => s !== "indexed").length;
      if (failed === 0) {
        toast.success(
          `Reindexed ${targets.length} source${targets.length === 1 ? "" : "s"}`
        );
      } else {
        toast.error(
          `${failed} of ${targets.length} sources couldn't be reindexed. They're marked "Not indexed".`
        );
      }
    },
    [reindexOne]
  );

  return { reindex, reindexAll, pending, progress };
}
