import { useQuery } from "@tanstack/react-query";

import {
  translationListPageSchema,
  type TranslationStatus,
} from "@/features/vocabulary/types";
import { apiClient } from "@/lib/api-client";

interface GetTranslationsQuery {
  search?: string;
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortAscending?: boolean;
  sourceLanguageId?: number | null;
  targetLanguageId?: number | null;
  status?: TranslationStatus | null;
}

export const translationListQueryKey = ["translations", "list"];

export const useTranslations = (params: GetTranslationsQuery) =>
  useQuery({
    queryKey: [...translationListQueryKey, params],
    queryFn: async () => {
      const { data } = await apiClient.get<unknown>("/translations", {
        params,
      });
      return translationListPageSchema.parse(data);
    },
  });
