import { useSyncExternalStore } from "react";

let browserHydrated = false;

function subscribeHydration(callback: () => void) {
  if (!browserHydrated) {
    browserHydrated = true;
    queueMicrotask(callback);
  }
  return () => {};
}

function getHydrationSnapshot() {
  return browserHydrated;
}

/** False on the server and first paint, true once clicks are handled. */
export function useHydrated(): boolean {
  return useSyncExternalStore(subscribeHydration, getHydrationSnapshot, () => false);
}
