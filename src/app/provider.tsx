"use client";

import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { NextIntlClientProvider } from "next-intl";
import { ThemeProvider } from "next-themes";
import { type ReactNode } from "react";

import { TooltipProvider } from "@/components/ui/tooltip";
import { AlertProvider } from "@/context/alert-context";
import { AuthProvider } from "@/context/auth-context";
import { useBrowserTimeZone } from "@/hooks/use-browser-time-zone";
import { type I18nConfig } from "@/interfaces/i18n-config.interface";
import { getQueryClient } from "@/lib/query-client";

type AppProviderProps = {
  i18nConfig: I18nConfig;
  children: ReactNode;
};

export const AppProvider = ({ i18nConfig, children }: AppProviderProps) => {
  const isDevEnvironment = process.env.NODE_ENV === "development";
  const queryClient = getQueryClient();
  const timeZone = useBrowserTimeZone(i18nConfig.timeZone);

  return (
    <QueryClientProvider client={queryClient}>
      {isDevEnvironment && <ReactQueryDevtools initialIsOpen={false} />}
      <AuthProvider>
        <NextIntlClientProvider
          locale={i18nConfig.locale}
          messages={i18nConfig.messages}
          timeZone={timeZone}
        >
          <ThemeProvider attribute="class" enableSystem>
            <TooltipProvider>
              <AlertProvider>{children}</AlertProvider>
            </TooltipProvider>
          </ThemeProvider>
        </NextIntlClientProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
};
