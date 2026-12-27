export const SPLASH_KEY = "abbassi-splash-seen";

/** Delay (ms) before hero animations start: waits for the splash on first visit */
export const introDelay: number = (() => {
  try {
    return sessionStorage.getItem(SPLASH_KEY) === "1" ? 0 : 2500;
  } catch {
    return 2500;
  }
})();
