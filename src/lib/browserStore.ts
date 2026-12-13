import { useSyncExternalStore } from "react";

/**
 * State that survives a refresh by living in localStorage.
 * The server (and the first client render) sees `fallback`, so hydration always matches.
 * `parse` checks whatever was saved, since it may be old or hand-edited.
 */
export function createBrowserStore<T>(key: string, fallback: T, parse: (saved: unknown) => T) {
  let value = fallback;
  let loaded = false;
  const listeners = new Set<() => void>();

  function load() {
    loaded = true;
    try {
      value = parse(JSON.parse(localStorage.getItem(key) ?? "null"));
    } catch {
      value = fallback;
    }
  }

  function get() {
    if (!loaded) load();
    return value;
  }

  function set(next: T) {
    loaded = true;
    value = next;
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      // storage blocked or full: keep working from memory
    }
    listeners.forEach((listener) => listener());
  }

  function subscribe(listener: () => void) {
    // fires when another tab changes the same key
    function onStorage(event: StorageEvent) {
      if (event.key !== key && event.key !== null) return;
      load();
      listener();
    }
    listeners.add(listener);
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  }

  return { get, set, useValue: () => useSyncExternalStore(subscribe, get, () => fallback) };
}
