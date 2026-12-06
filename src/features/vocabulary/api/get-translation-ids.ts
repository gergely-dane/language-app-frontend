import { queryOptions } from "@tanstack/react-query";

import {
  type TranslationFilter,
  translationIdsSchema,
} from "@/features/vocabulary/types";
import { apiClient } from "@/lib/api-client";

export const translationIdsQueryKey = ["translations", "ids"];

export const getTranslationIdsQueryOptions = (filter: TranslationFilter) =>
  queryOptions({
    queryKey: [...translationIdsQueryKey, filter],
    queryFn: async () => {
      const { data } = await apiClient.get<unknown>("/translations/ids", {
        params: filter,
      });
      return translationIdsSchema.parse(data);
    },
    staleTime: 0,
  });
