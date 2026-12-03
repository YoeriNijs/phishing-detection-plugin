import { PhishingRule } from '../../../model/phishing-rule';

export const WHITELIST_SOCIAL_MEDIA: PhishingRule[] = [
  {
    name: 'facebook_exclude_rule_1',
    description: 'A facebook phishing exclude rule',
    phishingRuleType: 'host',
    value: 'facebook.com',
    weight: 99
  },
  {
    name: 'twitter_exclude_rule_1',
    description: 'A twitter phishing exclude rule',
    phishingRuleType: 'host',
    value: 'twitter.com',
    weight: 99
  },
  {
    name: 'x_exclude_rule_1',
    description: 'An X phishing exclude rule',
    phishingRuleType: 'host',
    value: 'x.com',
    weight: 99
  },
  {
    name: 'reddit_exclude_rule_1',
    description: 'A Reddit phishing exclude rule',
    phishingRuleType: 'host',
    value: 'reddit.com',
    weight: 99
  }
];
