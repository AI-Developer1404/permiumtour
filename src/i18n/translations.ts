import { en } from './locales/en';
import { nl } from './locales/nl';
import { es } from './locales/es';
import { fr } from './locales/fr';
import { de } from './locales/de';

export type Translations = {
  [key: string]: any;
};

export const translations: Translations = {
  EN: en,
  NL: nl,
  ES: es,
  FR: fr,
  DE: de
};
