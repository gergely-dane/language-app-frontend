"use client";

import { IconTrash } from "@tabler/icons-react";
import { useQueryClient } from "@tanstack/react-query";
import { useCallback, useEffect, useRef, useState } from "react";

import { useAlert } from "@/context/alert-context";
import {
  deleteTranslationsBulk,
  deleteTranslationsBulkOnUnload,
  invalidateDeletedTranslationQueries,
} from "@/features/vocabulary/api/delete-translations-bulk";
import { useI18n } from "@/hooks/use-i18n";

export const useDeferredDelete = () => {
  const t = useI18n();
  const queryClient = useQueryClient();
  const { showAlert, dismissAlert } = useAlert();

  const [pendingIds, setPendingIds] = useState<ReadonlySet<number>>(
    () => new Set(),
  );
  const [hasUndoableDelete, setHasUndoableDelete] = useState(false);
  const lastDeleteRef = useRef<number[] | null>(null);
  const flushedIdsRef = useRef<number[] | null>(null);

  const setLastDelete = useCallback((ids: number[] | null) => {
    lastDeleteRef.current = ids;
    setHasUndoableDelete(ids !== null);
  }, []);

  const release = useCallback((ids: number[]) => {
    setPendingIds((previous) => {
      const next = new Set(previous);
      ids.forEach((id) => next.delete(id));
      return next;
    });
  }, []);

  const commit = useCallback(
    async (ids: number[]) => {
      if (lastDeleteRef.current !== ids) return;

      setLastDelete(null);

      try {
        await deleteTranslationsBulk({ ids });
        await invalidateDeletedTranslationQueries(queryClient);
      } catch {
        showAlert({
          title: t("vocabulary.deleteWords.error"),
          variant: "destructive",
        });
      } finally {
        release(ids);
      }
    },
    [queryClient, release, setLastDelete, showAlert, t],
  );

  const undo = useCallback(() => {
    const ids = lastDeleteRef.current;
    if (!ids) return;

    setLastDelete(null);
    release(ids);
  }, [release, setLastDelete]);

  const scheduleDelete = useCallback(
    (ids: number[]) => {
      if (!ids.length) return;

      if (lastDeleteRef.current) void commit(lastDeleteRef.current);

      setLastDelete(ids);
      setPendingIds((previous) => new Set([...previous, ...ids]));

      showAlert({
        title: t("vocabulary.deleteWords.deleted", { count: ids.length }),
        variant: "neutral",
        icon: IconTrash,
        action: { label: t("general.undo"), onClick: undo },
        onClose: (reason) => {
          if (reason !== "action") void commit(ids);
        },
      });
    },
    [commit, setLastDelete, showAlert, t, undo],
  );

  const undoDelete = useCallback(() => {
    undo();
    dismissAlert();
  }, [dismissAlert, undo]);

  useEffect(() => {
    const flushOnPageHide = () => {
      const ids = lastDeleteRef.current;
      if (!ids) return;

      deleteTranslationsBulkOnUnload({ ids });
      flushedIdsRef.current = ids;
      setLastDelete(null);
    };

    const syncAfterRestore = async (event: PageTransitionEvent) => {
      const ids = flushedIdsRef.current;
      if (!event.persisted || !ids) return;

      flushedIdsRef.current = null;
      dismissAlert();

      try {
        await invalidateDeletedTranslationQueries(queryClient);
      } finally {
        release(ids);
      }
    };

    const onPageShow = (event: PageTransitionEvent) =>
      void syncAfterRestore(event);

    window.addEventListener("pagehide", flushOnPageHide);
    window.addEventListener("pageshow", onPageShow);

    return () => {
      window.removeEventListener("pagehide", flushOnPageHide);
      window.removeEventListener("pageshow", onPageShow);
      if (lastDeleteRef.current) dismissAlert();
    };
  }, [dismissAlert, queryClient, release, setLastDelete]);

  return { pendingIds, hasUndoableDelete, scheduleDelete, undoDelete };
};
