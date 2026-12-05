import { WHITELIST_WIKIPEDIA } from './_wikipedia';
import { WHITELIST_CLAUDE } from './_claude';
import { WHITELIST_CHATGPT } from './_chatgpt';
import { WHITELIST_MISTRAL } from './_mistral';
import { WHITELIST_SOCIAL_MEDIA } from './_social_media';
import { WHITELIST_YOUTUBE } from './_youtube';

export const ALL_WHITELISTED_KNOWLEDGE_PLATFORMS = [
  ...WHITELIST_CLAUDE,
  ...WHITELIST_CHATGPT,
  ...WHITELIST_MISTRAL,
  ...WHITELIST_SOCIAL_MEDIA,
  ...WHITELIST_WIKIPEDIA,
  ...WHITELIST_YOUTUBE
];
