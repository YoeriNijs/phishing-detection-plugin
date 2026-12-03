import { PhishingRule } from '../../../model/phishing-rule';

export const WHITELIST_APP_STORES: PhishingRule[] = [
  {
    name: 'apple_exlude_rule',
    description: 'Rule to exclude App Store',
    phishingRuleType: 'contains',
    value: 'apps.apple.com',
    weight: 99
  },
  {
    name: 'google_exlude_rule',
    description: 'Rule to exclude Play Store',
    phishingRuleType: 'contains',
    value: 'play.google.com',
    weight: 99
  }
];
