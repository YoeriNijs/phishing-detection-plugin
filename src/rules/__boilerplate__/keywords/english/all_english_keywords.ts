import { PhishingRule } from '../../../../model/phishing-rule';

export const ALL_ENGLISH_KEYWORDS: PhishingRule[] = [
  {
    name: 'verify_phishing_include_rule_1',
    description: 'A phishing rule to detect verify phishing attempts',
    phishingRuleType: 'contains',
    value: '-verify',
    weight: 0.5
  },
  {
    name: 'verify_phishing_include_rule_2',
    description: 'A phishing rule to detect verify phishing attempts',
    phishingRuleType: 'contains',
    value: 'verify-',
    weight: 0.5
  }
];
