import { PhishingRule } from '../../../model/phishing-rule';

export const WHITELIST_BELGIAN_ISP: PhishingRule[] = [
  {
    name: 'proximus_exclude_rule',
    description: 'A proximus phishing exclude rule',
    phishingRuleType: 'host',
    value: 'proximus.be',
    weight: 99
  },
  {
    name: 'telenet_exclude_rule',
    description: 'A telenet phishing exclude rule',
    phishingRuleType: 'host',
    value: 'telenet.be',
    weight: 99
  },
  {
    name: 'orange_exclude_rule',
    description: 'An orange phishing exclude rule',
    phishingRuleType: 'host',
    value: 'orange.be',
    weight: 99
  },
  {
    name: 'voo_exclude_rule',
    description: 'A voo phishing exclude rule',
    phishingRuleType: 'host',
    value: 'voo.be',
    weight: 99
  },
  {
    name: 'digi_exclude_rule',
    description: 'A digi phishing exclude rule',
    phishingRuleType: 'host',
    value: 'digi-belgium.be',
    weight: 99
  }
];
