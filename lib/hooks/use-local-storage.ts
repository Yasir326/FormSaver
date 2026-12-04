
"use client";

import { useCallback, useSyncExternalStore } from "react";

const CHANGE_EVENT = "formsaver-storage-change";

export function useLocalStorage<T>(key: string, fallback: T) {
  const subscribe = useCallback((callback: () => void) => {
    window.addEventListener("storage", callback);
    window.addEventListener(CHANGE_EVENT, callback);

    return () => {
      window.removeEventListener("storage", callback);
      window.removeEventListener(CHANGE_EVENT, callback);
    };
  }, []);

  const getSnapshot = useCallback(() => {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }, [key]);

  const stored = useSyncExternalStore(
    subscribe,
    getSnapshot,
    () => null
  );

  let value = fallback;

  if (stored !== null) {
    try {
      value = JSON.parse(stored) as T;
    } catch {
      value = fallback;
    }
  }

  function setValue(next: T) {
    try {
      window.localStorage.setItem(key, JSON.stringify(next));
      window.dispatchEvent(new Event(CHANGE_EVENT));
    } catch {
      // Browser storage may be unavailable.
    }
  }

  function remove() {
    try {
      window.localStorage.removeItem(key);
      window.dispatchEvent(new Event(CHANGE_EVENT));
    } catch {
      // Browser storage may be unavailable.
    }
  }

  return {
    value,
    setValue,
    remove,
    hasSaved: stored !== null,
  };
}
