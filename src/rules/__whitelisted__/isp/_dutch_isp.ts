import { PhishingRule } from '../../../model/phishing-rule';

export const WHITELIST_DUTCH_ISP: PhishingRule[] = [
  {
    name: 'kpn_exclude_rule',
    description: 'A kpn phishing exclude rule',
    phishingRuleType: 'host',
    value: 'kpn.com',
    weight: 99
  },
  {
    name: 'ziggo_exclude_rule',
    description: 'A ziggo phishing exclude rule',
    phishingRuleType: 'host',
    value: 'ziggo.nl',
    weight: 99
  },
  {
    name: 'odido_exclude_rule',
    description: 'An odido phishing exclude rule',
    phishingRuleType: 'host',
    value: 'odido.nl',
    weight: 99
  },
  {
    name: 'delta_exclude_rule',
    description: 'A delta phishing exclude rule',
    phishingRuleType: 'host',
    value: 'delta.nl',
    weight: 99
  },
  {
    name: 'freedom_exclude_rule',
    description: 'A freedom phishing exclude rule',
    phishingRuleType: 'host',
    value: 'freedom.nl',
    weight: 99
  },
  {
    name: 'youfone_exclude_rule',
    description: 'A youfone phishing exclude rule',
    phishingRuleType: 'host',
    value: 'youfone.nl',
    weight: 99
  },
  {
    name: 'budgetthuis_exclude_rule',
    description: 'A budgetthuis phishing exclude rule',
    phishingRuleType: 'host',
    value: 'budgetthuis.nl',
    weight: 99
  },
  {
    name: 'online_exclude_rule',
    description: 'An online phishing exclude rule',
    phishingRuleType: 'host',
    value: 'online.nl',
    weight: 99
  },
  {
    name: 'vodafone_exclude_rule',
    description: 'A vodafone phishing exclude rule',
    phishingRuleType: 'host',
    value: 'vodafone.nl',
    weight: 99
  }
];
