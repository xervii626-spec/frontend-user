export type Locale = "mm" | "en";

export const LOCALE_STORAGE_KEY = "sd_locale";
export const DEFAULT_LOCALE: Locale = "mm";

export const LOCALES: {
  id: Locale;
  label: string;
  short: string;
  flagSrc: string;
}[] = [
  {
    id: "mm",
    label: "မြန်မာ",
    short: "MM",
    flagSrc: "/brand/flags/myanmar.png",
  },
  {
    id: "en",
    label: "English",
    short: "EN",
    flagSrc: "/brand/flags/usa.png",
  },
];

export function isLocale(value: unknown): value is Locale {
  return value === "mm" || value === "en";
}

export function loadStoredLocale(): Locale {
  if (typeof window === "undefined") return DEFAULT_LOCALE;
  try {
    const raw = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    return isLocale(raw) ? raw : DEFAULT_LOCALE;
  } catch {
    return DEFAULT_LOCALE;
  }
}

export function saveStoredLocale(locale: Locale) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // ignore quota / private mode
  }
}

export function localeMeta(locale: Locale) {
  return LOCALES.find((l) => l.id === locale) ?? LOCALES[0]!;
}
