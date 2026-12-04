import { PhishingRule } from '../../../model/phishing-rule';

export const WHITELIST_STARTPAGE: PhishingRule[] = [
  {
    name: 'startpage_exclude_rule_1',
    description: 'A startpage phishing exclude rule',
    phishingRuleType: 'host',
    value: 'startpage.com',
    weight: 99
  }
];
