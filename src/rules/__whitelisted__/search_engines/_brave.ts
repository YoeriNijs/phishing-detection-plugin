import { PhishingRule } from '../../../model/phishing-rule';

export const WHITELIST_BRAVE: PhishingRule[] = [
  {
    name: 'brave_exclude_rule_1',
    description: 'A brave phishing exclude rule',
    phishingRuleType: 'host',
    value: 'brave.com',
    weight: 99
  }
];
