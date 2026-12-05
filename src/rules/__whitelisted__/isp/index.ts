import { WHITELIST_DUTCH_ISP } from './_dutch_isp';
import { WHITELIST_BELGIAN_ISP } from './_belgian_isp';

export const ALL_WHITELISTED_ISPS = [
  ...WHITELIST_BELGIAN_ISP,
  ...WHITELIST_DUTCH_ISP
];
