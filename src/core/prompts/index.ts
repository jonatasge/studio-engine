import type { PromptLanguage } from '../../types/prompt';
import { PROMPT_EN } from './en';
import { PROMPT_PT } from './pt';
import type { PromptLocale } from './types';

export type { PromptLocale } from './types';
export { PROMPT_PT } from './pt';
export { PROMPT_EN } from './en';

export const PROMPT_LOCALES: Record<PromptLanguage, PromptLocale> = {
  pt: PROMPT_PT,
  en: PROMPT_EN,
};

export function getPromptLocale(language: PromptLanguage): PromptLocale {
  return PROMPT_LOCALES[language];
}
