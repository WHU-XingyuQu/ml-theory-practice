export const locales = ["en", "zh"] as const;

export type Locale = (typeof locales)[number];

export type LocalizedString = Record<Locale, string>;

export function resolveLocalizedString(value: LocalizedString, locale: Locale) {
  return value[locale];
}
