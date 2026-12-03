import { PhishingRules } from '../../../model/phishing-rules';
import { mapWordToWordVariationsRegex } from '../../__helpers__/rule-helpers';

export const WETRANSFER_RULES: PhishingRules = {
  threshold: 1,
  include: [
    {
      name: 'wetransfer_rule',
      description: 'Detect WeTransfer scams',
      weight: 0.5,
      phishingRuleType: 'regex',
      value: mapWordToWordVariationsRegex('wetransfer')
    },
    {
      name: 'wetransfer_rule',
      description: 'Detect WeTransfer scams',
      weight: 1,
      phishingRuleType: 'contains',
      value: 'download-wetransfer'
    },
    {
      name: 'wetransfer_rule',
      description: 'Detect WeTransfer scams',
      weight: 1,
      phishingRuleType: 'contains',
      value: '/wetr/'
    },
    {
      name: 'wetransfer_rule',
      description: 'Detect WeTransfer scams',
      weight: 1,
      phishingRuleType: 'contains',
      value: 'wetr11'
    },
    {
      name: 'wetransfer_rule',
      description: 'Detect WeTransfer scams',
      weight: 0.5,
      phishingRuleType: 'host',
      value: 'onrender.com'
    },
    {
      name: 'wetransfer_rule',
      description: 'Detect WeTransfer scams',
      weight: 0.5,
      phishingRuleType: 'host',
      value: 'amazonaws.com'
    }
  ],
  exclude: [
    {
      name: 'wetransfer_rule',
      description: 'Detect WeTransfer scams',
      weight: 99,
      phishingRuleType: 'host',
      value: 'wetransfer.com'
    }
  ]
};
