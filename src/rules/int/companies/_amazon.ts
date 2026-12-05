import { PhishingRules } from '../../../model/phishing-rules';
import { mapWordToWordVariationsRegex } from '../../__helpers__/rule-helpers';

export const AMAZON_RULES: PhishingRules = {
  threshold: 1,
  include: [
    {
      name: 'amazon_include_rule',
      description: 'Amazon include rule',
      weight: 0.5,
      phishingRuleType: 'regex',
      value: mapWordToWordVariationsRegex('amazon')
    },
    {
      name: 'amazon_include_rule',
      description: 'Amazon include rule',
      weight: 0.5,
      phishingRuleType: 'regex',
      value: mapWordToWordVariationsRegex('aws')
    },
    {
      name: 'amazon_include_rule',
      description: 'Amazon include rule',
      weight: 0.5,
      phishingRuleType: 'regex',
      value: mapWordToWordVariationsRegex('s3')
    }
  ],
  exclude: [
    {
      name: 'amazon_include_rule',
      description: 'Amazon include rule',
      weight: 99,
      phishingRuleType: 'host',
      value: 'amazon.com'
    }
  ]
};
