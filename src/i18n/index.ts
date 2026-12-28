import { en, type Dict } from './en';
import { id } from './id';
import type { Locale } from '../site.config';

const dicts: Record<Locale, Dict> = { en, id };

export const t = (locale: Locale): Dict => dicts[locale];
export type { Dict };
