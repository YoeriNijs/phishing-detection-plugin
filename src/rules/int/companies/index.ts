import { PhishingRules } from '../../../model/phishing-rules';
import { BREWERIES_RULES } from './_breweries';
import { WETRANSFER_RULES } from './_wetransfer';
import { AMAZON_RULES } from './_amazon';

export const INT_COMPANIES: PhishingRules[] = [
  AMAZON_RULES,
  BREWERIES_RULES,
  WETRANSFER_RULES
];
