"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

import { type VocabularyFilterState } from "@/features/vocabulary/types";
import {
  parseVocabularyUrlState,
  serializeVocabularyUrlState,
} from "@/features/vocabulary/utils";

export const useInitialVocabularyUrlState = () => {
  const searchParams = useSearchParams();
  const [initialState] = useState(() =>
    parseVocabularyUrlState(new URLSearchParams(searchParams.toString())),
  );

  return initialState;
};

export const useSyncVocabularyUrlState = (state: VocabularyFilterState) => {
  const { page, search, sourceLanguageId, targetLanguageId, status } = state;
  const { sortBy, sortAscending } = state;

  useEffect(() => {
    const query = serializeVocabularyUrlState({
      page,
      search,
      sourceLanguageId,
      targetLanguageId,
      status,
      sortBy,
      sortAscending,
    }).toString();
    window.history.replaceState(
      null,
      "",
      query ? `?${query}` : window.location.pathname,
    );
  }, [
    page,
    search,
    sourceLanguageId,
    targetLanguageId,
    status,
    sortBy,
    sortAscending,
  ]);
};
