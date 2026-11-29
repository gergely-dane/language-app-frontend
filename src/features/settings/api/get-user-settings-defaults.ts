import { queryOptions, useQuery } from "@tanstack/react-query";

import { userSettingsSchema } from "@/features/settings/types";
import { apiClient } from "@/lib/api-client";

export const getUserSettingsDefaultsQueryOptions = () =>
  queryOptions({
    queryKey: ["user-settings-defaults"],
    queryFn: async () => {
      const { data } = await apiClient.get<unknown>(
        "/users/me/settings/defaults",
      );
      return userSettingsSchema.parse(data);
    },
    staleTime: Infinity,
  });

export const useGetUserSettingsDefaults = () =>
  useQuery(getUserSettingsDefaultsQueryOptions());
