import {
  type QueryKey,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import type { FlashcardQueue } from "@/features/flashcards/types";
import { translationListQueryKey } from "@/features/vocabulary/api/get-translations";
import {
  type Translation,
  type TranslationListPage,
  translationSchema,
  type UpdateTranslationRequest,
} from "@/features/vocabulary/types";
import { applyTranslationUpdate } from "@/features/vocabulary/utils";
import { apiClient } from "@/lib/api-client";

type UseUpdateTranslationOptions = {
  flashcardQueryKey?: QueryKey;
};

export const useUpdateTranslation = (
  id?: number,
  options: UseUpdateTranslationOptions = {},
) => {
  const queryClient = useQueryClient();
  const { flashcardQueryKey } = options;

  const setFlashcardTranslation = (
    getTranslation: (current: Translation) => Translation,
  ) => {
    if (!flashcardQueryKey) return;

    queryClient.setQueryData<FlashcardQueue>(flashcardQueryKey, (queue) =>
      queue?.flashcard
        ? {
            ...queue,
            flashcard: {
              ...queue.flashcard,
              translation: getTranslation(queue.flashcard.translation),
            },
          }
        : queue,
    );
  };

  return useMutation({
    mutationFn: async (update: UpdateTranslationRequest) => {
      const { data } = await apiClient.put<unknown>(
        `/translations/${id}`,
        update,
      );
      return translationSchema.parse(data);
    },
    onMutate: async (update) => {
      await queryClient.cancelQueries({ queryKey: translationListQueryKey });

      const previousPages = queryClient.getQueriesData<TranslationListPage>({
        queryKey: translationListQueryKey,
      });
      const previousQueue = flashcardQueryKey
        ? queryClient.getQueryData<FlashcardQueue>(flashcardQueryKey)
        : undefined;

      queryClient.setQueriesData<TranslationListPage>(
        { queryKey: translationListQueryKey },
        (page) =>
          page && {
            ...page,
            data: page.data.map((row) =>
              row.id === id ? applyTranslationUpdate(row, update) : row,
            ),
          },
      );
      setFlashcardTranslation((current) =>
        applyTranslationUpdate(current, update),
      );

      return { previousPages, previousQueue };
    },
    onError: (_error, _update, context) => {
      context?.previousPages.forEach(([queryKey, page]) =>
        queryClient.setQueryData(queryKey, page),
      );
      if (flashcardQueryKey && context?.previousQueue) {
        queryClient.setQueryData(flashcardQueryKey, context.previousQueue);
      }
    },
    onSuccess: (updatedTranslation) => {
      if (flashcardQueryKey) {
        setFlashcardTranslation(() => updatedTranslation);
      } else {
        void queryClient.invalidateQueries({ queryKey: ["flashcards"] });
      }
    },
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: ["translations"] });
      void queryClient.invalidateQueries({ queryKey: ["language-pairs"] });
      void queryClient.invalidateQueries({ queryKey: ["statistics"] });
    },
  });
};
