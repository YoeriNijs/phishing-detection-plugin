import { PhishingRule } from '../../../model/phishing-rule';

export const WHITELIST_YOUTUBE: PhishingRule[] = [
  {
    name: 'youtube_exclude_rule_1',
    description: 'A youtube phishing exclude rule',
    phishingRuleType: 'host',
    value: 'youtube.com',
    weight: 99
  },
  {
    name: 'youtube_exclude_rule_2',
    description: 'A youtube phishing exclude rule',
    phishingRuleType: 'host',
    value: 'youtu.be',
    weight: 99
  }
];
