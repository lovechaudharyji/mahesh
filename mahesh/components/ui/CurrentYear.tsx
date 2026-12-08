"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * Renders the current year after hydration.
 * Reading `new Date()` during prerender is disallowed under `cacheComponents`,
 * so the server snapshot is empty and the value resolves on the client.
 */
export function CurrentYear() {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => null,
  );

  return <>{year}</>;
}
