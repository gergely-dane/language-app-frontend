import { useMutation, useQueryClient } from "@tanstack/react-query";

import { invalidateDeletedTranslationQueries } from "@/features/vocabulary/api/delete-translations-bulk";
import { apiClient } from "@/lib/api-client";

export const useDeleteTranslation = (id?: number) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      await apiClient.delete(`/translations/${id}`);
    },
    onSuccess: () => {
      void invalidateDeletedTranslationQueries(queryClient);
    },
  });
};
