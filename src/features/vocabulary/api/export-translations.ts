import { useMutation } from "@tanstack/react-query";
import { z } from "zod";

import {
  type ExportFormat,
  type TranslationFilter,
} from "@/features/vocabulary/types";
import { apiClient } from "@/lib/api-client";

type ExportTranslationsRequest = Partial<TranslationFilter> & {
  format: ExportFormat;
  ids?: number[];
};

export const useExportTranslations = () =>
  useMutation({
    mutationFn: async (body: ExportTranslationsRequest) => {
      const { data } = await apiClient.post<unknown>(
        "/translations/export",
        body,
        { responseType: "blob" },
      );
      return z.instanceof(Blob).parse(data);
    },
    onError: (error) => {
      console.error("Failed to export translations:", error);
    },
  });
