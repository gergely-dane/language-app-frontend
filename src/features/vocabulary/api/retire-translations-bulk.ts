import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  type FlashcardDirection,
  retireTranslationsBulkResponseSchema,
} from "@/features/vocabulary/types";
import { apiClient } from "@/lib/api-client";

export interface RetireTranslationsBulkRequest {
  ids: number[];
  direction: FlashcardDirection;
  isRetired: boolean;
}

export const useRetireTranslationsBulk = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (body: RetireTranslationsBulkRequest) => {
      const { data } = await apiClient.post<unknown>(
        `/translations/retire-bulk`,
        body,
      );
      return retireTranslationsBulkResponseSchema.parse(data);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["translations"] });
      void queryClient.invalidateQueries({ queryKey: ["flashcards"] });
      void queryClient.invalidateQueries({ queryKey: ["statistics"] });
    },
    onError: (error) => {
      console.error("Failed to retire translations:", error);
    },
  });
};
