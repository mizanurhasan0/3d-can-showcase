"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * True while the media query matches, e.g. useMediaQuery("(min-width: 64rem)").
 * The server render (and the first client render) uses `serverValue`.
 */
export function useMediaQuery(query: string, serverValue = false) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => serverValue,
  );
}
