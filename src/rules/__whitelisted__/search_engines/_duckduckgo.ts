import { PhishingRule } from '../../../model/phishing-rule';

export const WHITELIST_DUCKDUCKGO: PhishingRule[] = [
  {
    name: 'ddg_exclude_rule_1',
    description: 'A ddg phishing exclude rule',
    phishingRuleType: 'regex',
    value:
      'duckduckgo\\.(?:com|at|be|bg|ch|cy|cz|de|dk|ee|es|fi|fr|gr|hr|hu|ie|is|it|li|lt|lu|lv|me|mk|mt|nl|no|pl|pt|ro|rs|se|si|sk|ua|\.co\.uk|ae|af|am|az|bd|bh|bn|bt|cn|ge|hk|id|il|in|iq|ir|jo|jp|kg|kh|kp|kr|kz|la|lb|lk|mm|mn|mo|mv|my|np|om|ph|pk|ps|qa|sa|sg|sy|th|tj|tm|tr|tw|uz|vn|ye)',
    weight: 99
  },
  {
    name: 'ddg_exclude_rule_2',
    description: 'A ddg phishing exclude rule',
    phishingRuleType: 'host',
    value: 'duck.ai',
    weight: 99
  }
];
