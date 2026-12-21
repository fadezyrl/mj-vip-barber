import { en } from "@/data/dictionaries/en";
import { ur } from "@/data/dictionaries/ur";
import type { Dictionary, Locale } from "@/data/dictionaries/types";

export const dictionaries: Record<Locale, Dictionary> = {
  EN: en,
  UR: ur,
};

export const DEFAULT_LOCALE: Locale = "EN";

export const getDictionary = (locale: Locale = DEFAULT_LOCALE): Dictionary => {
  return dictionaries[locale] ?? dictionaries[DEFAULT_LOCALE];
};

export type { Dictionary, Locale };
