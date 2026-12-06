import { useSyncExternalStore } from "react";

const getBrowserTimeZone = () =>
  Intl.DateTimeFormat().resolvedOptions().timeZone;

export const useBrowserTimeZone = (serverTimeZone: string) =>
  useSyncExternalStore(
    () => () => {},
    getBrowserTimeZone,
    () => serverTimeZone,
  );
