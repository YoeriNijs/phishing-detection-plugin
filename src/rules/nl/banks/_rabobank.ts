import { PhishingRules } from '../../../model/phishing-rules';
import { PhishingRule } from '../../../model/phishing-rule';
import { mapWordToWordVariationsRegex } from '../../__helpers__/rule-helpers';

const SPECIFIC_RABOBANK_RULES: PhishingRule[] = [
  {
    name: 'rabo_phishing_include_rule_1',
    description: 'A phishing rule to detect rabobank phishing attempts',
    phishingRuleType: 'regex',
    value: mapWordToWordVariationsRegex('rabo'),
    weight: 0.5
  },
  {
    name: 'rabo_phishing_include_rule_2',
    description: 'A phishing rule to detect rabobank phishing attempts',
    phishingRuleType: 'regex',
    value: mapWordToWordVariationsRegex('rabobank'),
    weight: 1
  }
];

export const RABOBANK_RULES: PhishingRules = {
  threshold: 1,
  include: [...SPECIFIC_RABOBANK_RULES],
  exclude: [
    {
      name: 'rabo_phishing_exclude_rule',
      description: 'A phishing rule to detect rabobank phishing attempts',
      phishingRuleType: 'host',
      value: 'rabobank.nl',
      weight: 99
    },
    {
      name: 'rabo_phishing_exclude_rule',
      description: 'A phishing rule to detect rabobank phishing attempts',
      phishingRuleType: 'host',
      value: 'rabo-clubsupport.nl',
      weight: 99
    },
    {
      name: 'rabo_phishing_exclude_rule',
      description: 'A phishing rule to detect rabobank phishing attempts',
      phishingRuleType: 'startswith',
      value: 'media.rabobank.com',
      weight: 99
    }
  ]
};
