import { type QueryClient } from "@tanstack/react-query";

import { apiClient } from "@/lib/api-client";

interface DeleteTranslationsBulkRequest {
  ids: number[];
}

const DELETE_TRANSLATIONS_BULK_URL = "/translations/delete-bulk";

export const deleteTranslationsBulk = async (
  body: DeleteTranslationsBulkRequest,
) => {
  await apiClient.post(DELETE_TRANSLATIONS_BULK_URL, body);
};

export const deleteTranslationsBulkOnUnload = (
  body: DeleteTranslationsBulkRequest,
) => apiClient.postOnUnload(DELETE_TRANSLATIONS_BULK_URL, body);

export const invalidateDeletedTranslationQueries = (queryClient: QueryClient) =>
  Promise.all([
    queryClient.invalidateQueries({ queryKey: ["translations"] }),
    queryClient.invalidateQueries({ queryKey: ["language-pairs"] }),
    queryClient.invalidateQueries({ queryKey: ["flashcards"] }),
    queryClient.invalidateQueries({ queryKey: ["statistics"] }),
  ]);
