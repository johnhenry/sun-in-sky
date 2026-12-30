import { useCallback, useMemo, useSyncExternalStore } from 'react';
import { getStorageItem, readRaw, setStorageItem, subscribe } from '../utils/localStorage';

/**
 * State stored in localStorage and shared by every component using the same key.
 * The setter keeps its identity between renders, and accepts a value or an
 * updater function like useState.
 *
 * @param {string} key
 * @param {*} initialValue used while the key is absent; pass a stable value
 */
export function useLocalStorage(key, initialValue) {
  const raw = useSyncExternalStore(
    subscribe,
    () => readRaw(key),
    () => null,
  );

  const value = useMemo(
    () => (raw === null ? initialValue : getStorageItem(key, initialValue)),
    [raw, key, initialValue],
  );

  const setValue = useCallback(
    (next) => {
      const current = getStorageItem(key, initialValue);
      const resolved = next instanceof Function ? next(current) : next;
      if (resolved !== current) setStorageItem(key, resolved);
    },
    [key, initialValue],
  );

  return [value, setValue];
}
