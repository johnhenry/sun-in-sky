/** localStorage access with JSON parsing, plus same-tab change notification. */

export const STORAGE_VERSION = 2;

export const getStorageKeys = (appId = 'sun-in-sky') => ({
  VERSION: `${appId}:version`,
  LESSON_PROGRESS: `${appId}:lesson-progress`,
  QUIZ_STATE: `${appId}:quiz-state`,
  BADGES: `${appId}:badges`,
  EXPLORATION: `${appId}:exploration`,
  PREFERENCES: `${appId}:preferences`,
});

const listeners = new Set();
const notify = (key) => listeners.forEach((listener) => listener(key));

export function subscribe(listener) {
  listeners.add(listener);
  // Changes made in another tab.
  const onStorage = (e) => listener(e.key);
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

export function readRaw(key) {
  try {
    return localStorage.getItem(key);
  } catch (error) {
    console.error(`Error reading from localStorage (${key}):`, error);
    return null;
  }
}

export function getStorageItem(key, defaultValue = null) {
  const item = readRaw(key);
  if (!item) return defaultValue;
  try {
    return JSON.parse(item);
  } catch (error) {
    console.error(`Error parsing localStorage item (${key}):`, error);
    return defaultValue;
  }
}

export function setStorageItem(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error writing to localStorage (${key}):`, error);
    return false;
  }
  notify(key);
  return true;
}

/** Bring data written by earlier versions up to date. */
export function initializeStorage(appId = 'sun-in-sky') {
  const keys = getStorageKeys(appId);
  if (getStorageItem(keys.VERSION, 0) >= STORAGE_VERSION) return;

  // Version 1 kept badges under a key shared with other apps.
  const oldBadges = getStorageItem('shared:badges');
  if (oldBadges && !getStorageItem(keys.BADGES)) setStorageItem(keys.BADGES, oldBadges);
  try {
    localStorage.removeItem('shared:badges');
    localStorage.removeItem(`${appId}:last-updated`);
  } catch (error) {
    console.error('Error cleaning up old storage keys:', error);
  }
  setStorageItem(keys.VERSION, STORAGE_VERSION);
}
